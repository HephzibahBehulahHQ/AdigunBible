(function (root) {
  'use strict';

  const books = new Map();
  const inFlight = new Map();
  const aiBooks = new Map();
  const aiInFlight = new Map();
  const extraEditions = Object.freeze([
    { code: 'de-elb', id: 'deu-elberfelder1905', lang: 'de', label: 'German · Elberfelder 1905' },
    { code: 'de-text', id: 'deu-textbibel1906', lang: 'de', label: 'German · Textbibel 1906' },
    { code: 'fr-lsg', id: 'fra-lsg1910', lang: 'fr', label: 'French · Louis Segond 1910' },
    { code: 'es-rv', id: 'spa-rv1909', lang: 'es', label: 'Spanish · Reina Valera 1909' },
    { code: 'ha', id: 'hausa2020', lang: 'ha', label: 'Hausa · Open Contemporary Bible' },
    { code: 'ig', id: 'igbo2020', lang: 'ig', label: 'Igbo · Open Contemporary Bible' },
    { code: 'ar', id: 'arb-vandyck', lang: 'ar', label: 'Arabic · Van Dyck' },
    { code: 'en-asv', id: 'eng-asv', lang: 'en', label: 'English · ASV 1901' },
  ]);
  const choices = Object.freeze([
    ['ai', 'Adigun Edition · Gen Z (AI Bible)'],
    ['en', 'AdigunBible Gen Z · provisional'],
    ['pcm', 'Nigerian Pidgin · provisional'],
    ['yo', 'Yoruba'],
    ['de', 'German · Luther 1912'],
    ['he', 'Hebrew'],
    ...extraEditions.map(({ code, label }) => [code, label]),
  ]);
  const versions = Object.freeze({ mix: 'mix', yo: 'yoruba', de: 'german', he: 'hebrew', pcm: 'pidgin', en: 'genz', ai: 'adigun-ai',
    ...Object.fromEntries(extraEditions.map(({ code, id }) => [code, `edition:${id}`])) });
  const languageFor = (code) => code === 'ai' ? 'en' : extraEditions.find((entry) => entry.code === code)?.lang || code;
  const extraBooks = new Map();
  const extraInFlight = new Map();
  const html = (text) => text.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  function loadBook(book) {
    if (books.has(book)) return Promise.resolve(books.get(book));
    if (!/^[A-Z0-9]{3}$/.test(book)) return Promise.reject(new Error('Invalid book code'));
    if (!inFlight.has(book)) {
      inFlight.set(book, fetch(`versions/${book}.json`).then((response) => {
        if (!response.ok) throw new Error(`Version data unavailable: ${response.status}`);
        return response.json();
      }).then((data) => {
        books.set(book, data);
        inFlight.delete(book);
        return data;
      }).catch((error) => {
        inFlight.delete(book);
        throw error;
      }));
    }
    return inFlight.get(book);
  }

  function loadAiBook(book) {
    if (aiBooks.has(book)) return Promise.resolve(aiBooks.get(book));
    if (!/^[A-Z0-9]{3}$/.test(book)) return Promise.reject(new Error('Invalid book code'));
    if (!aiInFlight.has(book)) {
      aiInFlight.set(book, loadBook(book).then(() => fetch(`ai-edition/${book}.json`))
        .then((response) => {
          if (!response.ok) throw new Error(`Adigun Edition unavailable: ${response.status}`);
          return response.json();
        }).then((source) => {
          const aligned = {};
          for (const [chapter, verses] of Object.entries(source)) {
            const base = books.get(book)?.[chapter];
            if (base && Object.keys(base).length === Object.keys(verses).length &&
                Object.keys(base).every((number) => Object.hasOwn(verses, number))) {
              aligned[chapter] = verses;
            }
          }
          aiBooks.set(book, aligned);
          aiInFlight.delete(book);
          return aligned;
        }).catch((error) => {
          aiBooks.set(book, {});
          aiInFlight.delete(book);
          return aiBooks.get(book);
        }));
    }
    return aiInFlight.get(book);
  }

  function loadExtraBook(book, edition) {
    if (!extraEditions.some(({ id }) => id === edition)) return Promise.reject(new Error('Invalid edition'));
    const key = `${edition}/${book}`;
    if (extraBooks.has(key)) return Promise.resolve(extraBooks.get(key));
    if (!/^[A-Z0-9]{3}$/.test(book)) return Promise.reject(new Error('Invalid book code'));
    if (!extraInFlight.has(key)) {
      extraInFlight.set(key, loadBook(book).then(() => fetch(`extra-editions/${key}.json`))
        .then((response) => {
          if (!response.ok) throw new Error(`Edition unavailable: ${response.status}`);
          return response.json();
        }).then((source) => {
          const aligned = {};
          for (const [chapter, verses] of Object.entries(source)) {
            const base = books.get(book)?.[chapter];
            if (base && Object.keys(base).length === Object.keys(verses).length &&
                Object.keys(base).every((number) => Object.hasOwn(verses, number))) {
              aligned[chapter] = verses;
            }
          }
          extraBooks.set(key, aligned);
          extraInFlight.delete(key);
          return aligned;
        }).catch(() => {
          extraBooks.set(key, {});
          extraInFlight.delete(key);
          return extraBooks.get(key);
        }));
    }
    return extraInFlight.get(key);
  }

  function loadAllBooks(book) {
    return Promise.all([loadAiBook(book), ...extraEditions.map(({ id }) => loadExtraBook(book, id))]);
  }

  function getVerse(book, chapter, verse, mix) {
    return { versions: { mix, ...books.get(book)?.[chapter]?.[verse],
      [versions.ai]: aiBooks.get(book)?.[chapter]?.[verse],
      ...Object.fromEntries(extraEditions.map(({ code, id }) =>
        [versions[code], extraBooks.get(`${id}/${book}`)?.[chapter]?.[verse]])) } };
  }

  function availableCount(book, chapter, verseCount, code) {
    if (code === 'mix') return verseCount;
    const key = versions[code];
    if (!key) return 0;
    let count = 0;
    for (let verse = 1; verse <= verseCount; verse++) {
      if (getVerse(book, chapter, verse, null).versions[key]) count++;
    }
    return count;
  }

  function select(verse, selectedVersion) {
    return verse.versions[selectedVersion] || verse.versions.mix;
  }

  function render(book, chapter, verseNumber, mix, selected) {
    const verse = getVerse(book, chapter, verseNumber, mix);
    if (!selected.length) return null;
    const available = selected.map((code) => ({ code, text: verse.versions[versions[code]] }))
      .filter(({ text }) => Boolean(text));
    if (available.length !== selected.length) return null;
    return {
      html: available.map(({ code, text }) => {
        const lang = languageFor(code);
        return `<span lang="${lang}" dir="${lang === 'he' || lang === 'ar' ? 'rtl' : 'auto'}">${html(text)}</span>`;
      }).join('<br>'),
      plain: available.map(({ text }) => text).join(' '),
    };
  }

  root.AdigunVersionStore = Object.freeze({ loadBook, loadAiBook, loadExtraBook, loadAllBooks,
    hasBook: (book) => books.has(book) && aiBooks.has(book) && extraEditions.every(({ id }) => extraBooks.has(`${id}/${book}`)),
    getVerse, availableCount, select, render, versions, choices, languageFor });
})(globalThis);
