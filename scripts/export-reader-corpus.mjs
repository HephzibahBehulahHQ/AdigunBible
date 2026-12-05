import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { createContext, runInContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const html = readFileSync(join(root, 'index.html'), 'utf8');
const context = createContext(Object.create(null));

for (const [, source] of html.matchAll(/<script\s+src="([^"?]+)"\s*><\/script>/gu)) {
  if (source === 'reader-version-store.js' || source === 'reader-copilot.js') continue;
  if (!/^(?:[\w -]+\/(?:chapter-\d+|render-verse)\.js|reader-language-[\w-]+\.js)$/u.test(source)) {
    throw new Error(`Unexpected reader script: ${source}`);
  }
  runInContext(readFileSync(join(root, source), 'utf8'), context, { filename: source, timeout: 5000 });
}

const declaration = html.indexOf('const genesisOne=');
const inlineStart = html.lastIndexOf('<script>', declaration);
const inlineEnd = html.indexOf('</script>', declaration);
const inline = inlineStart >= 0 && inlineEnd > declaration ? html.slice(inlineStart + '<script>'.length, inlineEnd) : null;
const cutoff = inline?.indexOf('let book="GEN"');
if (!inline || cutoff < 0 || !inline.includes('const books=')) throw new Error('Reader corpus declarations are missing');
runInContext(`${inline.slice(0, cutoff)}\nglobalThis.exportedBooks=books;`, context,
  { filename: 'index.html corpus', timeout: 60000 });

const books = context.exportedBooks;
const rows = [];
const glosses = {};
let chapters = 0;
for (const [bookCode, book] of Object.entries(books)) {
  for (const [chapterNumber, chapter] of Object.entries(book.chapters ?? {})) {
    chapters++;
    if (!Array.isArray(chapter.verses) || !chapter.verses.length) {
      throw new Error(`${bookCode} ${chapterNumber} has no verses`);
    }
    for (const [index, mix] of chapter.verses.entries()) {
      if (typeof mix !== 'string' || !mix.trim()) throw new Error(`${bookCode} ${chapterNumber}:${index + 1} is blank`);
      const verseGlosses = book.glosses?.[chapterNumber]?.[index + 1] ?? [];
      if (!Array.isArray(verseGlosses) || verseGlosses.some(entry =>
        !Array.isArray(entry) || entry.length !== 3 || entry.some(value => typeof value !== 'string'))) {
        throw new Error(`Invalid glosses at ${bookCode} ${chapterNumber}:${index + 1}`);
      }
      if (verseGlosses.length) glosses[`${bookCode}:${chapterNumber}:${index + 1}`] = verseGlosses;
      rows.push({
        book: book.name,
        bookCode,
        chapter: Number(chapterNumber),
        verse: index + 1,
        versions: { mix, yoruba: null, german: null, hebrew: null, pidgin: null, genz: null },
      });
    }
  }
}
if (Object.keys(books).length !== 66 || chapters !== 1189) {
  throw new Error(`Expected 66 books and 1,189 chapters; found ${Object.keys(books).length} and ${chapters}`);
}

const output = resolve(root, 'data/base/adigunbible_mix.json');
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, `${JSON.stringify(rows)}\n`);
writeFileSync(resolve(root, 'data/base/adigunbible_glosses.json'), `${JSON.stringify(glosses)}\n`);
console.log(`Exported ${Object.keys(books).length} books, ${chapters} chapters, ${rows.length} mixed verses and ${Object.keys(glosses).length} glossed verses`);
