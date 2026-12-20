import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const files = await readdir('data/books');
let fetchCount = 0;
const context = { fetch: async (path) => { fetchCount++; return ({
  ok: true,
  json: async () => JSON.parse(await readFile(`data/${path.startsWith('versions/') ? `books/${path.split('/').pop()}` : path}`, 'utf8')),
}); } };
runInNewContext(await readFile('reader-version-store.js', 'utf8'), context);
const store = context.AdigunVersionStore;

test('one toggle exposes 15 distinct edition choices including the original mix', () => {
  assert.equal(store.choices.length + 1, 15);
  assert.equal(new Set(store.choices.map(([code]) => code)).size, store.choices.length);
  assert.equal(new Set(store.choices.map(([code]) => store.versions[code])).size, store.choices.length);
  assert.equal(store.versions.ai, 'adigun-ai');
  assert.equal(store.versions.en, 'genz');
});

test('all books ship as independent version files, with exact corpus coverage', async () => {
  assert.equal(files.length, 66);
  const rows = JSON.parse(await readFile('data/adigunbible_master.json', 'utf8'));
  const report = JSON.parse(await readFile('data/version-coverage.json', 'utf8'));
  assert.equal(rows.length, 31102);
  assert.equal(report.base_chapters, 1189);
  assert.deepEqual(report.coverage, { mix: 31102, yoruba: 30514, german: 31102, hebrew: 28014, pidgin: 3403, genz: 3403 });
  assert.deepEqual(report.provisional_standalone.pidgin, { chapters: 108, verses: 3282 });
  assert.deepEqual(report.provisional_standalone.genz, { chapters: 108, verses: 3282 });
  assert.equal(report.mismatched_chapters.yoruba.length, 16);
  assert.equal(report.mismatched_chapters.hebrew.length, 140);
});

test('one shared selector loads Genesis, Psalms, and John and safely falls back', async () => {
  for (const book of ['GEN', 'PSA', 'JHN']) await store.loadBook(book);
  const genesis = store.getVerse('GEN', 1, 1, 'original mixed verse');
  assert.match(genesis.versions.german, /^Am Anfang/u);
  assert.match(genesis.versions.yoruba, /^Ní ìbẹ̀rẹ̀/u);
  assert.match(genesis.versions.hebrew, /^בְּרֵאשִׁ֖ית/u);
  assert.equal(store.select(genesis, 'yoruba'), genesis.versions.yoruba);
  assert.equal(store.select(genesis, 'german'), genesis.versions.german);
  assert.match(store.getVerse('PSA', 117, 1, 'mix').versions.german, /Lobet/u);
  assert.ok(store.getVerse('JHN', 3, 16, 'mix').versions.hebrew);
  const bilingual = store.render('JHN', 3, 16, 'mix', ['de', 'he']);
  assert.match(bilingual.html, /lang="de"[\s\S]*lang="he"/u);
  assert.ok(store.render('JHN', 3, 16, 'mix', ['de', 'yo']));
  assert.equal(store.render('JHN', 5, 1, 'mix', ['de', 'yo']), null);
  assert.equal(store.availableCount('GEN', 1, 31, 'de'), 31);
  assert.equal(store.availableCount('GEN', 1, 31, 'yo'), 31);
});

test('provisional original modes load by book and retain the mixed fallback', async () => {
  for (const book of ['GEN', 'EXO', 'LEV', 'NUM']) await store.loadBook(book);
  for (const [book, chapter, count] of [['GEN', 1, 31], ['EXO', 40, 38], ['LEV', 18, 30]]) {
    assert.equal(store.availableCount(book, chapter, count, 'pcm'), count);
    assert.equal(store.availableCount(book, chapter, count, 'en'), count);
    const verse = store.getVerse(book, chapter, 1, 'mixed fallback');
    assert.ok(verse.versions.pidgin);
    assert.ok(verse.versions.genz);
    assert.notEqual(verse.versions.pidgin, verse.versions.genz);
    assert.ok(store.render(book, chapter, 1, 'mixed fallback', ['pcm', 'en']));
  }
  const missing = store.getVerse('NUM', 1, 1, 'mixed fallback');
  assert.equal(store.select(missing, 'pidgin'), 'mixed fallback');
  assert.equal(store.select(missing, 'genz'), 'mixed fallback');
});

test('owner-reviewed Leviticus 19–22 matches the standalone records in both views', async () => {
  await store.loadBook('LEV');
  const report = JSON.parse(await readFile('data/version-coverage.json', 'utf8'));
  for (const [mode, code] of [['genz', 'en'], ['pidgin', 'pcm']]) {
    assert.deepEqual(report.reviewed_standalone[mode], { chapters: 4, verses: 121 });
    for (const [chapter, count] of [[19, 37], [20, 27], [21, 24], [22, 33]]) {
      const draft = JSON.parse(await readFile(`data/standalone-drafts/${mode}/LEV/${chapter}.json`, 'utf8'));
      assert.equal(draft.reviewStatus, 'approved');
      assert.deepEqual(draft.reviewIssues, []);
      assert.deepEqual(draft.reviewChecks, { meaning: true, voice: true, emoji: true, completeness: true, rendering: true });
      assert.equal(draft.verses.length, count);
      assert.equal(store.availableCount('LEV', chapter, count, code), count);
      for (const [index, verse] of draft.verses.entries()) {
        assert.equal(verse.number, index + 1);
        assert.equal(store.render('LEV', chapter, verse.number, 'fallback', [code]).plain, verse.text);
        assert.ok(store.render('LEV', chapter, verse.number, 'fallback', ['pcm', 'en']).plain.includes(verse.text));
      }
    }
  }
});

test('the AI Bible Gen Z edition is distinct and aligns by verse numbers', async () => {
  const aiFiles = (await readdir('data/ai-edition')).filter((name) => name.endsWith('.json'));
  assert.equal(aiFiles.length, 66);
  for (const book of ['GEN', 'PSA', 'JHN', 'ROM']) await store.loadAiBook(book);
  const genesis = store.getVerse('GEN', 1, 1, 'original mixed verse');
  assert.match(genesis.versions['adigun-ai'], /^Before anything was even on the map/u);
  assert.notEqual(genesis.versions['adigun-ai'], genesis.versions.mix);
  assert.equal(store.select(genesis, 'adigun-ai'), genesis.versions['adigun-ai']);
  assert.equal(store.availableCount('GEN', 1, 31, 'ai'), 31);
  assert.match(store.getVerse('PSA', 117, 1, 'mix').versions['adigun-ai'], /praise/u);
  assert.ok(store.getVerse('JHN', 3, 16, 'mix').versions['adigun-ai']);
  const roman = store.getVerse('ROM', 14, 1, 'mixed Romans verse');
  assert.equal(store.select(roman, 'adigun-ai'), 'mixed Romans verse');
  assert.equal(store.availableCount('ROM', 14, 23, 'ai'), 0);
  assert.equal(store.availableCount('ROM', 16, 27, 'ai'), 0);
  assert.match(store.render('GEN', 1, 1, 'mix', ['ai', 'de']).html, /lang="en"[\s\S]*lang="de"/u);
});

test('named editions do not collide when they share a language', async () => {
  for (const id of ['deu-elberfelder1905', 'deu-textbibel1906']) await store.loadExtraBook('GEN', id);
  const verse = store.getVerse('GEN', 1, 1, 'mix');
  assert.notEqual(verse.versions['edition:deu-elberfelder1905'], verse.versions.german);
  assert.notEqual(verse.versions['edition:deu-elberfelder1905'], verse.versions['edition:deu-textbibel1906']);
  assert.equal(store.languageFor('de-elb'), 'de');
  assert.match(store.render('GEN', 1, 1, 'mix', ['de', 'de-elb']).html, /lang="de"[\s\S]*lang="de"/u);
});

test('all named editions load through the shared selector', async () => {
  await store.loadAllBooks('GEN');
  assert.equal(store.hasBook('GEN'), true);
  const requests = fetchCount;
  await store.loadAllBooks('GEN');
  assert.equal(fetchCount, requests, 'switching a loaded book requires no network request');
  for (const [code] of store.choices.filter(([code]) => !['en', 'pcm'].includes(code))) {
    assert.equal(store.availableCount('GEN', 1, 31, code), 31, `Genesis 1 ${code}`);
    assert.ok(store.render('GEN', 1, 1, 'mix', [code]), `Genesis 1:1 ${code}`);
  }
});
