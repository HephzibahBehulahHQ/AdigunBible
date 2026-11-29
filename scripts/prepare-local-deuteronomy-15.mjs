import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const base = spawnSync('git', ['show', 'origin/main:index.html'], {
  encoding: 'utf8', maxBuffer: 24 * 1024 * 1024,
});
if (base.error || base.status !== 0) throw new Error(String(base.error || base.stderr));
const lines = readFileSync('Deuteronomy/Chapter 15 - AdigunBible local draft.txt', 'utf8')
  .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
if (lines.length !== 23) throw new Error(`Expected 23 verses; got ${lines.length}`);
const verses = lines.map((line, index) => {
  const match = /^(\d+) (.*)$/u.exec(line);
  if (!match || Number(match[1]) !== index + 1) throw new Error(`Verse order fails at ${index + 1}`);
  return match[2];
});
const glosses = JSON.parse(readFileSync('Deuteronomy/Chapter 15 - Hover Glosses.json', 'utf8'));
const block = `const deuteronomyFifteenth=${JSON.stringify(verses, null, 2)};\n`+
  `const deuteronomyFifteenthGlosses=${JSON.stringify(glosses, null, 2)};\n`;
let html = base.stdout;
if (!html.includes('const books={')) throw new Error('Book registry not found');
if (html.includes('const deuteronomyFifteenth=')) throw new Error('Chapter already exists in main');
html = html.replace('const books={', `${block}const books={`);
const original = html.split('\n').find((line) => line.startsWith(' DEU:{'));
if (!original || !original.includes('14:deuteronomyFourteenthGlosses}}')) {
  throw new Error('Expected Deuteronomy 14 registry shape not found');
}
const updated = original
  .replace('14:{title:"Food and Tithes",verses:deuteronomyFourteenth,inReview:false}}',
    '14:{title:"Food and Tithes",verses:deuteronomyFourteenth,inReview:false},15:{title:"Release, Generosity, and Firstborn Animals",verses:deuteronomyFifteenth,inReview:true}}')
  .replace('14:deuteronomyFourteenthGlosses}}',
    '14:deuteronomyFourteenthGlosses,15:deuteronomyFifteenthGlosses}}');
if (updated === original || !updated.includes('15:deuteronomyFifteenthGlosses')) {
  throw new Error('Deuteronomy registry update failed');
}
html = html.replace(original, updated);
writeFileSync('Deuteronomy/.deu15-candidate.html', html);
console.log(`Prepared reader candidate: ${verses.length} verses, ${Object.values(glosses).flat().length} glosses`);
