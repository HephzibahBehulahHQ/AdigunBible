import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';

const showMain = (path) => execFileSync('git', ['show', `origin/main:${path}`], {
  encoding: 'utf8', maxBuffer: 80 * 1024 * 1024,
});
const html = showMain('index.html');
const manifest = JSON.parse(showMain('release-evidence/owner-provisional-batch.json'));
const match = /const ownerBatchChapters=(\{[^\r\n]+\});/u.exec(html);
if (!match || !Array.isArray(manifest.chapters)) throw new Error('Main provisional reader or manifest missing');
const chapters = JSON.parse(match[1]);
const lastChapter = Number(process.argv[2] ?? 150);
if (!Number.isInteger(lastChapter) || lastChapter < 50 || lastChapter > 150) {
  throw new Error('Usage: node scripts/build-local-owner-refresh.mjs [last Psalm, 50–150]');
}
const targets = Array.from({ length: lastChapter - 49 }, (_, index) =>
  ({ code: 'PSA', book: 'Psalms', chapter: index + 50 }));

for (const { code, book, chapter } of targets) {
  const root = `${book}/Chapter ${chapter}`;
  const inputPaths = [`${root}.txt`, `${root} - AdigunBible local draft.txt`,
    `${root} - Hover Glosses.json`];
  const inputBytes = inputPaths.map((file) => readFileSync(file));
  const source = inputBytes[0].toString('utf8');
  const sourceNumbers = [...source.matchAll(new RegExp(`^${book} ${chapter}:(\\d+) -->`, 'gmu'))]
    .map((item) => Number(item[1]));
  const lines = inputBytes[1].toString('utf8')
    .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
  const glosses = JSON.parse(inputBytes[2].toString('utf8'));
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
  if (!previous) throw new Error(`${root}: chapter missing from merged main`);
  chapters[code] ??= {};
  const entry = chapters[code][chapter] = {
    ...(previous ?? { book, chapter, title: `${book} ${chapter}` }),
    inReview: true,
    publicationNotice: 'Provisional draft; editorial and visual review pending.',
    verses,
  };
  const inputHash = createHash('sha256');
  for (const [index, file] of inputPaths.entries()) {
    inputHash.update(file).update('\0')
      .update(inputBytes[index].toString('utf8').replace(/\r\n/gu, '\n')).update('\0');
  }
  const item = {
    book: code, chapter, verses: verses.length,
    glosses: verses.reduce((sum, verse) => sum + verse.glosses.length, 0),
    sha256: createHash('sha256').update(JSON.stringify(entry)).digest('hex'),
    inputPaths, inputSha256: inputHash.digest('hex'),
  };
  const at = manifest.chapters.findIndex((existing) => existing.book === code && existing.chapter === chapter);
  if (at < 0) manifest.chapters.push(item);
  else manifest.chapters[at] = item;
}

const refreshAuthorization = 'Owner directed an aggregate refresh of local Psalm revisions on 2026-11-29.';
manifest.authorization = `${manifest.authorization.replaceAll(refreshAuthorization, '').replace(/\s+/gu, ' ').trim()} ${refreshAuthorization}`;
const candidate = html.replace(match[0], `const ownerBatchChapters=${JSON.stringify(chapters)};`);
const scriptTags = /<script\b([^>]*)>/giu;
const lower = candidate.toLowerCase();
let tag;
while ((tag = scriptTags.exec(candidate))) {
  const close = lower.indexOf('</script>', scriptTags.lastIndex);
  if (close < 0) throw new Error('Unclosed reader script tag');
  const code = candidate.slice(scriptTags.lastIndex, close);
  if (!/\bsrc\s*=/iu.test(tag[1]) && code.trim() && !/application\/ld\+json/iu.test(tag[1])) {
    new Script(code);
  }
  scriptTags.lastIndex = close + '</script>'.length;
}
writeFileSync('Psalms/.owner-refresh-candidate.html', candidate);
writeFileSync('Psalms/.owner-refresh-manifest.json', `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`Psalm 50–${lastChapter} refresh candidate: ${targets.length} updated, ${manifest.chapters.length} provisional chapters`);
