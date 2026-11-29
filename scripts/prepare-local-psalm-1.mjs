import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const base = spawnSync('git', ['show', 'origin/main:index.html'], {
  encoding: 'utf8', maxBuffer: 24 * 1024 * 1024,
});
if (base.error || base.status !== 0) throw new Error(String(base.error || base.stderr));
const lines = readFileSync('Psalms/Chapter 1 - AdigunBible local draft.txt', 'utf8')
  .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
if (lines.length !== 6) throw new Error(`Expected 6 verses; got ${lines.length}`);
const verses = lines.map((line, index) => {
  const match = /^(\d+) (.*)$/u.exec(line);
  if (!match || Number(match[1]) !== index + 1) throw new Error(`Verse order fails at ${index + 1}`);
  return match[2];
});
const glosses = JSON.parse(readFileSync('Psalms/Chapter 1 - Hover Glosses.json', 'utf8'));
const block = `const psalmFirst=${JSON.stringify(verses, null, 2)};\n`+
  `const psalmFirstGlosses=${JSON.stringify(glosses, null, 2)};\n`;
let html = base.stdout;
if (!html.includes('const books={')) throw new Error('Book registry not found');
if (html.includes('const psalmFirst=')) throw new Error('Psalm 1 already exists on main');
html = html.replace('const books={', `${block}const books={`);
const registryEnd = /\r?\n\};\r?\n  const matthewChapters=/u;
if (!registryEnd.test(html)) throw new Error('Expected book registry ending not found');
html = html.replace(registryEnd,
  '\n PSA:{name:"Psalms",count:150,position:"19",chapters:{1:{title:"The Two Ways",verses:psalmFirst,inReview:true}},glosses:{1:psalmFirstGlosses}},\n};\n  const matthewChapters=');
writeFileSync('Psalms/.psa1-candidate.html', html);
console.log(`Prepared Psalm 1 reader candidate: ${verses.length} verses, ${Object.values(glosses).flat().length} glosses`);
