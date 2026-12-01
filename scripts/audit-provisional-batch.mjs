import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const reader = readFileSync(process.argv[2] ?? 'index.html', 'utf8');
const manifest = JSON.parse(readFileSync(process.argv[3] ?? 'release-evidence/owner-provisional-batch.json', 'utf8'));
const mainBaseline = process.argv.includes('--main-baseline')
  ? JSON.parse(execFileSync('git', ['show', 'origin/main:release-evidence/owner-provisional-batch.json'],
    { encoding: 'utf8', maxBuffer: 2 * 1024 * 1024 })) : null;
if (manifest.status !== 'provisional_owner_authorized' ||
    !manifest.authorization?.includes('2026-11-29') ||
    !Array.isArray(manifest.pending) || manifest.pending.length < 4) {
  throw new Error('Owner-authorized provisional status and pending checks are required');
}
const start = reader.indexOf('const ownerBatchChapters=');
const end = [
  reader.indexOf(';\nconst johnChapters=', start),
  reader.indexOf(';\r\nconst johnChapters=', start),
].find(index => index >= 0) ?? -1;
if (start < 0 || end < 0) throw new Error('Owner batch chapter data is missing from reader');
const chapters = JSON.parse(reader.slice(start + 'const ownerBatchChapters='.length, end));
const folders = {
  DEU: 'Deuteronomy', '1KI': '1 Kings', '2KI': '2 Kings', '1CH': '1 Chronicles',
  '2CH': '2 Chronicles', EZR: 'Ezra', NEH: 'Nehemiah', EST: 'Esther', JOB: 'Job',
  PSA: 'Psalms', PRO: 'Proverbs', ECC: 'Ecclesiastes', SNG: 'Song of Solomon',
  ISA: 'Isaiah', JHN: 'John',
};
if (!reader.includes('Object.assign(migratedChapters[code]??=(Object.create(null)),chapterMap)') ||
    !reader.includes('Object.assign(johnChapters,chapterMap)') ||
    !reader.includes('data?.inReview?" · Provisional draft"')) {
  throw new Error('Provisional navigation or reader label is missing');
}
const scriptTags = /<script\b([^>]*)>/giu;
const readerLower = reader.toLowerCase();
let scriptTag;
while ((scriptTag = scriptTags.exec(reader))) {
  const close = readerLower.indexOf('</script>', scriptTags.lastIndex);
  if (close < 0) throw new Error('Unclosed reader script tag');
  const source = reader.slice(scriptTags.lastIndex, close);
  if (!/\bsrc\s*=/iu.test(scriptTag[1]) && source.trim() && !/application\/ld\+json/iu.test(scriptTag[1])) {
    new Script(source);
  }
  scriptTags.lastIndex = close + '</script>'.length;
}
const escapeHtml = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const renderStart = reader.indexOf('function renderVerseText(');
const renderEnd = reader.indexOf('\nfunction openChapter', renderStart);
if (renderStart < 0 || renderEnd < 0) throw new Error('Reader gloss renderer missing');
const renderVerseText = new Function('escapeHtml',
  `${reader.slice(renderStart, renderEnd)};return renderVerseText;`)(escapeHtml);
const renderAnnotatedVerse = new Function('escapeHtml',
  `${readFileSync('Matthew/render-verse.js', 'utf8')};return renderMatthewVerse;`)(escapeHtml);
const palette = /^(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/u;
const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const normalized = (value) => value.replace(/&#39;/g, "'").replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&').replace(/(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/gu, '')
  .match(/[\p{L}\p{M}]+(?:['’\-][\p{L}\p{M}]+)*/gu)?.join(' ') ?? '';
const expected = new Set(manifest.chapters.map(({ book, chapter }) => `${book}-${chapter}`));
if (expected.size !== manifest.chapters.length) throw new Error('Duplicate chapter in batch manifest');
let verseTotal = 0;
let glossTotal = 0;
for (const item of manifest.chapters) {
  const id = `${item.book}-${item.chapter}`;
  const folder = folders[item.book];
  if (!folder || !Number.isInteger(item.chapter) || item.chapter < 1) throw new Error(`${id}: unknown source chapter`);
  const inputPaths = item.book === 'ISA' || item.book === 'JHN'
    ? [`${folder}/chapter-${item.chapter}.js`]
    : [`${folder}/Chapter ${item.chapter}.txt`, `${folder}/Chapter ${item.chapter} - AdigunBible local draft.txt`, `${folder}/Chapter ${item.chapter} - Hover Glosses.json`];
  if (JSON.stringify(item.inputPaths) !== JSON.stringify(inputPaths)) throw new Error(`${id}: input path mismatch`);
  const baselineItem = mainBaseline?.chapters.find((entry) =>
    entry.book === item.book && entry.chapter === item.chapter);
  const readBaseline = baselineItem?.sha256 === item.sha256 &&
    baselineItem?.inputSha256 === item.inputSha256;
  if (!readBaseline) {
    const inputHash = createHash('sha256');
    for (const file of inputPaths) {
      inputHash.update(file).update('\0')
        .update(readFileSync(file, 'utf8').replace(/\r\n/gu, '\n')).update('\0');
    }
    if (inputHash.digest('hex') !== item.inputSha256) {
      throw new Error(`${id}: local draft changed after candidate build`);
    }
  }
  const chapter = chapters[item.book]?.[item.chapter];
  if (!chapter || chapter.inReview !== true || chapter.localReview === true || !chapter.publicationNotice ||
      chapter.verses.length !== item.verses ||
      createHash('sha256').update(JSON.stringify(chapter)).digest('hex') !== item.sha256) {
    throw new Error(`${id}: chapter content, provisional label, or digest mismatch`);
  }
  const languageTotals = Object.create(null);
  let chapterGlosses = 0;
  for (const [index, verse] of chapter.verses.entries()) {
    if (verse.number !== index + 1 || typeof verse.text !== 'string' || !Array.isArray(verse.glosses)) {
      throw new Error(`${id}:${index + 1}: verse numbering or glossary missing`);
    }
    for (const token of verse.text.matchAll(word)) {
      if (!palette.test(verse.text.slice(token.index + token[0].length))) {
        throw new Error(`${id}:${index + 1}: emoji missing after ${token[0]}`);
      }
    }
    const html = renderVerseText(verse.text, verse.glosses);
    const spans = [...html.matchAll(/<span class="verse-gloss" title="([^"]*)" lang="([^"]*)" dir="auto">([^<]*)<\/span>/gu)];
    const glossedWords = new Set(spans.flatMap((span) =>
      [...normalized(span[3]).matchAll(word)].map(([token]) => token.toLocaleLowerCase())));
    for (const token of verse.text.matchAll(word)) {
      if (/[^\u0000-\u007f]/u.test(token[0].replace(/[’‘]/gu, '')) && !glossedWords.has(token[0].toLocaleLowerCase())) {
        throw new Error(`${id}:${index + 1}: switched word has no rendered hover gloss: ${token[0]}`);
      }
    }
    const used = new Set();
    for (const [phrase, meaning, language] of verse.glosses) {
      if (!phrase || !meaning || !language) throw new Error(`${id}:${index + 1}: empty gloss row`);
      const at = spans.findIndex((span, i) => !used.has(i) &&
        normalized(span[3]) === normalized(phrase) && span[1] === escapeHtml(meaning) && span[2] === language);
      if (at < 0) throw new Error(`${id}:${index + 1}: hover gloss did not render for ${phrase}`);
      used.add(at);
      languageTotals[language] = (languageTotals[language] ?? 0) + phrase.split(' ').length;
      chapterGlosses += 1;
    }
    for (const language of ['pcm', 'yo', 'de', 'he']) {
      const count = verse.glosses.filter((row) => row[2] === language)
        .reduce((sum, row) => sum + row[0].split(' ').length, 0);
      if (count < 4) throw new Error(`${id}:${index + 1}: only ${count} ${language} words`);
    }
    if (item.book === 'JHN') {
      for (const [from, to] of verse.wordsOfJesus ?? []) {
        if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to <= from || to > verse.text.length) {
          throw new Error(`${id}:${index + 1}: Jesus speech span invalid`);
        }
      }
      const annotatedHtml = renderAnnotatedVerse(verse, escapeHtml);
      if (verse.wordsOfJesus?.length && !annotatedHtml.includes('class="words-of-jesus"')) {
        throw new Error(`${id}:${index + 1}: Jesus speech did not render`);
      }
    }
  }
  for (const language of ['fr', 'ig', 'ha', 'jam']) {
    if ((languageTotals[language] ?? 0) < 4) throw new Error(`${id}: chapter ${language} quota failed`);
  }
  if (['es', 'ar', 'pt', 'sw', 'hi', 'zh', 'tl', 'ko', 'ja', 'it', 'nl']
    .filter((language) => languageTotals[language]).length < 2) {
    throw new Error(`${id}: two rotating languages missing`);
  }
  if (chapterGlosses !== item.glosses) throw new Error(`${id}: gloss count mismatch`);
  verseTotal += chapter.verses.length;
  glossTotal += chapterGlosses;
}
const actual = new Set(Object.entries(chapters).flatMap(([code, map]) =>
  Object.keys(map).map((number) => `${code}-${number}`)));
if (actual.size !== expected.size || [...actual].some((id) => !expected.has(id))) {
  throw new Error('Manifest and reader chapter sets differ');
}
console.log(`PASS owner provisional batch: ${expected.size} chapters, ${verseTotal} verses, ${glossTotal} rendered glosses`);
