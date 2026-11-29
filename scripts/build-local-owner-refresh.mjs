import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';

const showMain = (path) => execFileSync('git', ['show', `origin/main:${path}`], {
  encoding: 'utf8', maxBuffer: 80 * 1024 * 1024,
});
const html = showMain('index.html');
const manifest = JSON.parse(showMain('release-evidence/owner-provisional-batch.json'));
const match = /const provisionalBatchChapters=(\{[^\r\n]+\});/u.exec(html);
if (!match || !Array.isArray(manifest.chapters)) throw new Error('Main provisional reader or manifest missing');
const chapters = JSON.parse(match[1]);
const targets = [
  { code: 'PSA', book: 'Psalms', chapter: 50 },
  { code: 'PSA', book: 'Psalms', chapter: 51 },
  { code: '1CH', book: '1 Chronicles', chapter: 3 },
  { code: '1CH', book: '1 Chronicles', chapter: 4 },
];

for (const { code, book, chapter } of targets) {
  const root = `${book}/Chapter ${chapter}`;
  const source = readFileSync(`${root}.txt`, 'utf8');
  const sourceNumbers = [...source.matchAll(new RegExp(`^${book} ${chapter}:(\\d+) -->`, 'gmu'))]
    .map((item) => Number(item[1]));
  const lines = readFileSync(`${root} - AdigunBible local draft.txt`, 'utf8')
    .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
  const glosses = JSON.parse(readFileSync(`${root} - Hover Glosses.json`, 'utf8'));
  if (!sourceNumbers.length || lines.length !== sourceNumbers.length ||
      sourceNumbers.some((number, index) => number !== index + 1)) {
    throw new Error(`${root}: source/draft verse count or order mismatch`);
  }
  const verses = lines.map((line, index) => {
    const item = /^(\d+)\s+(.+)$/u.exec(line);
    if (!item || Number(item[1]) !== index + 1 || !Array.isArray(glosses[index + 1])) {
      throw new Error(`${root}:${index + 1}: verse or glosses missing`);
    }
    return { number: index + 1, text: item[2], glosses: glosses[index + 1] };
  });
  const previous = chapters[code]?.[chapter];
  chapters[code] ??= {};
  const entry = chapters[code][chapter] = {
    ...(previous ?? { book, chapter, title: `${book} ${chapter}` }),
    inReview: true,
    publicationNotice: 'Provisional draft; editorial and visual review pending.',
    verses,
  };
  const item = {
    book: code, chapter, verses: verses.length,
    glosses: verses.reduce((sum, verse) => sum + verse.glosses.length, 0),
    sha256: createHash('sha256').update(JSON.stringify(entry)).digest('hex'),
  };
  const at = manifest.chapters.findIndex((existing) => existing.book === code && existing.chapter === chapter);
  if (at < 0) manifest.chapters.push(item);
  else manifest.chapters[at] = item;
  console.log(`${book} ${chapter}: ${item.verses} verses, ${item.glosses} glosses`);
}

manifest.authorization += ' Owner directed immediate single-batch deployment of local revisions on 2026-11-29.';
const candidate = html.replace(match[0], `const provisionalBatchChapters=${JSON.stringify(chapters)};`);
for (const [, code] of candidate.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gu)) {
  if (code.trim()) new Script(code);
}
writeFileSync('Psalms/.owner-refresh-candidate.html', candidate);
writeFileSync('Psalms/.owner-refresh-manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Single-batch candidate: ${manifest.chapters.length} provisional chapters`);
