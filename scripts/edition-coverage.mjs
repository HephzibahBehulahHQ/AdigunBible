import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const base = JSON.parse(await readFile(new URL('data/base/adigunbible_mix.json', root), 'utf8'));
const chapters = new Map();
const books = new Set();
for (const { bookCode, chapter, verse } of base) {
  books.add(bookCode);
  const key = `${bookCode}/${chapter}`;
  if (!chapters.has(key)) chapters.set(key, new Set());
  assert(!chapters.get(key).has(verse), `Duplicate base verse ${key}:${verse}`);
  chapters.get(key).add(verse);
}
assert.equal(books.size, 66);

const names = ['ai-edition', ...(await readdir(new URL('data/extra-editions/', root), { withFileTypes: true }))
  .filter((entry) => entry.isDirectory()).map((entry) => `extra-editions/${entry.name}`)].sort();
const sourceTotals = {
  'ai-edition': 31103,
  'extra-editions/deu-elberfelder1905': 31102,
  'extra-editions/deu-textbibel1906': 31157,
  'extra-editions/fra-lsg1910': 31170,
  'extra-editions/spa-rv1909': 31102,
  'extra-editions/hausa2020': 31087,
  'extra-editions/igbo2020': 31103,
  'extra-editions/arb-vandyck': 31104,
  'extra-editions/eng-asv': 31102,
};
assert.deepEqual(names, Object.keys(sourceTotals).sort(), 'Edition list changed without coverage metadata');
const report = { baseVerses: base.length, baseChapters: chapters.size, editions: {} };
for (const name of names) {
  const directory = new URL(`data/${name}/`, root);
  const files = (await readdir(directory)).filter((file) => file.endsWith('.json')).sort();
  assert.deepEqual(files, [...books].map((book) => `${book}.json`).sort(), `${name}: missing or extra book files`);
  assert((await readFile(new URL('NOTICE.txt', directory), 'utf8')).trim(), `${name}: missing source notice`);
  const entry = { sourceVerses: 0, alignedVerses: 0, alignedChapters: 0, mismatchedChapters: [], extraChapters: [], emptyVerses: [] };
  for (const file of files) {
    const book = file.slice(0, -5);
    const source = JSON.parse(await readFile(new URL(file, directory), 'utf8'));
    for (const [chapter, verses] of Object.entries(source)) {
      const key = `${book}/${chapter}`;
      const expected = chapters.get(key);
      const actual = Object.keys(verses).map(Number);
      for (const [number, text] of Object.entries(verses)) {
        assert(Number.isInteger(Number(number)) && Number(number) > 0, `${name}: bad verse ${key}:${number}`);
        assert.equal(typeof text, 'string', `${name}: invalid verse ${key}:${number}`);
        if (!text.trim()) entry.emptyVerses.push(`${key}:${number}`);
      }
      entry.sourceVerses += actual.length;
      if (!expected) {
        entry.extraChapters.push(key);
        continue;
      }
      if (expected.size === actual.length && actual.every((number) => expected.has(number))) {
        entry.alignedVerses += actual.filter((number) => verses[number].trim()).length;
        entry.alignedChapters++;
      } else {
        entry.mismatchedChapters.push({ book, chapter: Number(chapter), sourceVerses: actual.length, readerVerses: expected.size });
      }
    }
  }
  assert.equal(entry.sourceVerses, sourceTotals[name], `${name}: source verse total differs from its manifest`);
  report.editions[name] = entry;
}
await writeFile(new URL('data/edition-coverage.json', root), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ editions: names.length, coverage: Object.fromEntries(
  Object.entries(report.editions).map(([name, entry]) => [name, `${entry.alignedVerses}/${report.baseVerses}`])) }));
