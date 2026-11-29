import { spawnSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const baseRef = 'origin/codex/deuteronomy-15-draft';
const base = spawnSync('git', ['show', `${baseRef}:index.html`], {
  encoding: 'utf8', maxBuffer: 24 * 1024 * 1024,
});
if (base.error || base.status !== 0) throw new Error(String(base.error || base.stderr));
const lines = readFileSync('Deuteronomy/Chapter 16 - AdigunBible local draft.txt', 'utf8')
  .split(/\n\s*\n/u).map((line) => line.trim()).filter(Boolean);
if (lines.length !== 22) throw new Error(`Expected 22 verses; got ${lines.length}`);
const verses = lines.map((line, index) => {
  const match = /^(\d+) (.*)$/u.exec(line);
  if (!match || Number(match[1]) !== index + 1) throw new Error(`Verse order fails at ${index + 1}`);
  return match[2];
});
const glosses = JSON.parse(readFileSync('Deuteronomy/Chapter 16 - Hover Glosses.json', 'utf8'));
const block = `const deuteronomySixteenth=${JSON.stringify(verses, null, 2)};\n`+
  `const deuteronomySixteenthGlosses=${JSON.stringify(glosses, null, 2)};\n`;
let html = base.stdout;
if (!html.includes('const books={')) throw new Error('Book registry not found');
if (html.includes('const deuteronomySixteenth=')) throw new Error('Chapter already exists in base');
html = html.replace('const books={', `${block}const books={`);
const original = html.split('\n').find((line) => line.startsWith(' DEU:{'));
if (!original || !original.includes('15:deuteronomyFifteenthGlosses}}')) {
  throw new Error('Expected Deuteronomy 15 registry shape not found');
}
const updated = original
  .replace('15:{title:"Release, Generosity, and Firstborn Animals",verses:deuteronomyFifteenth,inReview:true}}',
    '15:{title:"Release, Generosity, and Firstborn Animals",verses:deuteronomyFifteenth,inReview:true},16:{title:"Passover, Feasts, and Justice",verses:deuteronomySixteenth,inReview:true}}')
  .replace('15:deuteronomyFifteenthGlosses}}',
    '15:deuteronomyFifteenthGlosses,16:deuteronomySixteenthGlosses}}');
if (updated === original || !updated.includes('16:deuteronomySixteenthGlosses')) {
  throw new Error('Deuteronomy registry update failed');
}
html = html.replace(original, updated);
writeFileSync('Deuteronomy/.deu16-candidate.html', html);
console.log(`Prepared reader candidate: ${verses.length} verses, ${Object.values(glosses).flat().length} glosses`);
