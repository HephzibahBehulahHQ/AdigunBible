import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { Script } from 'node:vm';

const ranges = [
  ['Deuteronomy', 'DEU', 16, 34],
  ['1 Kings', '1KI', 8, 22],
  ['2 Kings', '2KI', 1, 25],
  ['1 Chronicles', '1CH', 1, 2],
  ['Psalms', 'PSA', 1, 49],
  ['Proverbs', 'PRO', 18, 31],
  ['Ecclesiastes', 'ECC', 1, 12],
  ['Song of Solomon', 'SNG', 1, 8],
  ['Isaiah', 'ISA', 62, 66],
  ['John', 'JHN', 6, 13],
];
const newMetadata = {
  '2KI': { name: '2 Kings', count: 25, position: '12' },
  '1CH': { name: '1 Chronicles', count: 29, position: '13' },
  PSA: { name: 'Psalms', count: 150, position: '19' },
  PRO: { name: 'Proverbs', count: 31, position: '20' },
  ECC: { name: 'Ecclesiastes', count: 12, position: '21' },
  SNG: { name: 'Song of Solomon', count: 8, position: '22' },
};
const chapters = {};
const manifestChapters = [];
let verseTotal = 0;
let glossTotal = 0;

for (const [folder, code, first, last] of ranges) {
  chapters[code] = {};
  for (let number = first; number <= last; number += 1) {
    let chapter;
    if (code === 'JHN' || code === 'ISA') {
      const source = readFileSync(`${folder}/chapter-${number}.js`, 'utf8');
      const declaration = /^const\s+([A-Za-z_$][\w$]*)\s*=/u.exec(source);
      if (!declaration) throw new Error(`${folder} ${number}: chapter declaration missing`);
      chapter = new Function(`${source}\nreturn ${declaration[1]};`)();
    } else {
      const root = `${folder}/Chapter ${number}`;
      const source = readFileSync(`${root}.txt`, 'utf8');
      const sourceNumbers = [...source.matchAll(/^\s*[^\r\n]*?\b\d+:(\d+)\s+-->/gmu)]
        .map((match) => Number(match[1]));
      const draft = readFileSync(`${root} - AdigunBible local draft.txt`, 'utf8')
        .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
      const glosses = JSON.parse(readFileSync(`${root} - Hover Glosses.json`, 'utf8'));
      if (!sourceNumbers.length || draft.length !== sourceNumbers.length ||
          sourceNumbers.some((value, index) => value !== index + 1)) {
        throw new Error(`${folder} ${number}: source/draft verse count or order mismatch`);
      }
      chapter = {
        book: folder,
        chapter: number,
        title: `Chapter ${number}`,
        verses: draft.map((line, index) => {
          const match = /^(\d+)\s+([\s\S]+)$/u.exec(line);
          if (!match || Number(match[1]) !== index + 1 || !Array.isArray(glosses[index + 1])) {
            throw new Error(`${folder} ${number}:${index + 1}: draft or glosses missing`);
          }
          return { number: index + 1, text: match[2], glosses: glosses[index + 1] };
        }),
      };
    }
    if (chapter.chapter !== number || !Array.isArray(chapter.verses) || !chapter.verses.length ||
        chapter.verses.some((verse, index) => verse.number !== index + 1 ||
          typeof verse.text !== 'string' || !Array.isArray(verse.glosses))) {
      throw new Error(`${folder} ${number}: invalid verse/module structure`);
    }
    chapter.inReview = true;
    chapter.publicationNotice = 'Owner-authorized provisional draft; editorial and visual review continues.';
    chapters[code][number] = chapter;
    const payload = JSON.stringify(chapter);
    manifestChapters.push({
      book: code,
      chapter: number,
      verses: chapter.verses.length,
      glosses: chapter.verses.reduce((sum, verse) => sum + verse.glosses.length, 0),
      sha256: createHash('sha256').update(payload).digest('hex'),
    });
    verseTotal += chapter.verses.length;
    glossTotal += chapter.verses.reduce((sum, verse) => sum + verse.glosses.length, 0);
  }
}

let reader = execFileSync('git', ['show', 'origin/main:index.html'], {
  encoding: 'utf8', maxBuffer: 32 * 1024 * 1024,
});
const declaration = 'const johnChapters=';
if (!reader.includes(declaration)) throw new Error('John chapter map anchor missing');
reader = reader.replace(declaration,
  `const provisionalBatchChapters=${JSON.stringify(chapters)};\n${declaration}`);
const registration = 'Object.assign(annotatedChapters,migratedChapters);';
if (!reader.includes(registration)) throw new Error('Migrated chapter map anchor missing');
reader = reader.replace(registration,
  `Object.assign(migratedMetadata,${JSON.stringify(newMetadata)});\n` +
  `for(const [code,chapterMap] of Object.entries(provisionalBatchChapters)){` +
  `if(code==="JHN")Object.assign(johnChapters,chapterMap);` +
  `else Object.assign(migratedChapters[code]??=(Object.create(null)),chapterMap);}\n` +
  registration);
const subtitle = 'document.getElementById("chapter-subtitle").textContent=data?.title||"";';
if (!reader.includes(subtitle)) throw new Error('Chapter subtitle anchor missing');
reader = reader.replace(subtitle,
  'document.getElementById("chapter-subtitle").textContent=(data?.title||"")+(data?.inReview?" · Provisional draft":"");');
for (const [, attributes, source] of reader.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gu)) {
  if (!/\bsrc=/u.test(attributes) && source.trim() && !/application\/ld\+json/u.test(attributes)) {
    new Script(source);
  }
}
writeFileSync('scripts/.aggregate-reader-candidate.html', reader);
writeFileSync('release-evidence/owner-provisional-batch.json', JSON.stringify({
  schemaVersion: 1,
  status: 'provisional_owner_authorized',
  authorization: 'Owner directed one aggregate live release in the 2026-11-29 Codex chat, explicitly allowing pending editorial and visual reviews.',
  pending: ['independent verse voice', 'Scripture meaning', 'native language and contextual gloss accuracy', 'visual rendering'],
  chapters: manifestChapters,
}, null, 2) + '\n');
console.log(`Aggregate candidate: ${Object.values(chapters).reduce((n, item) => n + Object.keys(item).length, 0)} chapters, ${verseTotal} verses, ${glossTotal} glosses, ${reader.length} characters`);
