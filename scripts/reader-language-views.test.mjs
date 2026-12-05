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

test('the Psalm 117 pilot offers complete single-language verses and selected-only mixing', () => {
  const pilot = {};
  runInNewContext(readFileSync('reader-language-views.js', 'utf8'), pilot);
  runInNewContext(readFileSync('reader-language-psalm-117.js', 'utf8'), pilot);
  const views = pilot.AdigunLanguageViews;
  const languages = ['en', 'pcm', 'yo', 'de', 'he'];
  assert.deepEqual([...views.availableLanguages('PSA', 117, 2)], languages);
  for (const language of languages) {
    for (const verse of [1, 2]) {
      const result = views.composeVerse('PSA', 117, verse, [language], 2);
      assert.deepEqual([...new Set([...result.html.matchAll(/lang="([a-z]+)"/gu)].map((match) => match[1]))], [language]);
      assert.ok(result.plain.length > 30);
    }
  }
  const mixed = [1, 2].map((verse) => views.composeVerse('PSA', 117, verse, languages, 2).html).join(' ');
  assert.deepEqual([...new Set([...mixed.matchAll(/lang="([a-z]+)"/gu)].map((match) => match[1]))].sort(), [...languages].sort());
  assert.throws(() => views.composeVerse('PSA', 117, 1, ['fr'], 2), /unavailable/u);
});
