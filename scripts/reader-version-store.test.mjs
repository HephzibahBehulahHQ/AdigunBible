import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const files = await readdir('data/books');
const context = { fetch: async (path) => ({
  ok: true,
  json: async () => JSON.parse(await readFile(`data/books/${path.split('/').pop()}`, 'utf8')),
}) };
runInNewContext(await readFile('reader-version-store.js', 'utf8'), context);
const store = context.AdigunVersionStore;

test('all books ship as independent version files, with exact corpus coverage', async () => {
  assert.equal(files.length, 66);
  const rows = JSON.parse(await readFile('data/adigunbible_master.json', 'utf8'));
  const report = JSON.parse(await readFile('data/version-coverage.json', 'utf8'));
  assert.equal(rows.length, 31102);
  assert.equal(report.base_chapters, 1189);
  assert.deepEqual(report.coverage, { mix: 31102, yoruba: 30514, german: 31102, hebrew: 28014, pidgin: 0, genz: 0 });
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
