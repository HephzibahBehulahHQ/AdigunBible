import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const context = {};
runInNewContext(readFileSync('reader-language-views.js', 'utf8'), context);
const { registerChapter, availableLanguages, composeVerse } = context.AdigunLanguageViews;

test('a complete language view shows the whole verse in one selected language', () => {
  registerChapter('PSA', 117, [
    [{ en: 'Praise🙏 God🙏!', yo: 'Ẹ✨ yin🙏 Ọlọ́run🙏!' }, { en: 'All✨ people🌍!', yo: 'Gbogbo✨ ènìyàn🌍!' }],
    [{ en: 'His✨ mercy❤️ lasts✨.', yo: 'Àánú❤️ rẹ̀✨ dúró✨.' }],
  ]);
  assert.deepEqual([...availableLanguages('PSA', 117, 2)], ['en', 'yo']);
  assert.deepEqual([...availableLanguages('PSA', 117, 3)], []);
  const yoruba = composeVerse('PSA', 117, 1, ['yo'], 2);
  assert.match(yoruba.plain, /^Ẹ yin Ọlọ́run! Gbogbo ènìyàn!$/u);
  assert.doesNotMatch(yoruba.plain, /Praise|people/u);
  assert.match(yoruba.html, /lang="yo"[^>]+title="Praise God!"/u);
  const mixed = composeVerse('PSA', 117, 1, ['en', 'yo'], 2);
  assert.match(mixed.plain, /^Praise God! Gbogbo ènìyàn!$/u);
  assert.throws(() => composeVerse('PSA', 117, 1, ['de'], 2), /unavailable/u);
});

test('incomplete word emoji coverage is rejected', () => {
  assert.throws(() => registerChapter('PSA', 118, [[{ en: 'Plain text' }]]), /Invalid en segment/u);
});

test('Genesis 1:1 offers complete single-language text and selected-only mixing', () => {
  const pilot = {};
  runInNewContext(readFileSync('reader-language-views.js', 'utf8'), pilot);
  runInNewContext(readFileSync('reader-language-genesis-1.js', 'utf8'), pilot);
  const views = pilot.AdigunLanguageViews;
  const languages = ['en', 'pcm', 'yo', 'de', 'he'];
  assert.deepEqual([...views.availableLanguagesForVerse('GEN', 1, 1, 31)], languages);
  assert.deepEqual([...views.availableLanguagesForVerse('GEN', 1, 2, 31)], []);
  for (const language of languages) {
    const result = views.composeVerse('GEN', 1, 1, [language], 31);
    assert.deepEqual([...new Set([...result.html.matchAll(/lang="([a-z]+)"/gu)].map((match) => match[1]))], [language]);
    assert.ok(result.plain.length > 30);
  }
  const mixed = views.composeVerse('GEN', 1, 1, languages, 31).html;
  assert.deepEqual([...new Set([...mixed.matchAll(/lang="([a-z]+)"/gu)].map((match) => match[1]))].sort(), [...languages].sort());
  assert.throws(() => views.composeVerse('GEN', 1, 1, ['fr'], 31), /unavailable/u);
  assert.throws(() => views.composeVerse('GEN', 1, 2, ['yo'], 31), /unavailable/u);
});
