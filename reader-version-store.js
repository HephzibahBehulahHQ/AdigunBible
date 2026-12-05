(function (root) {
  'use strict';

  const books = new Map();
  const inFlight = new Map();
  const versions = Object.freeze({ mix: 'mix', yo: 'yoruba', de: 'german', he: 'hebrew', pcm: 'pidgin', en: 'genz' });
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

  function getVerse(book, chapter, verse, mix) {
    return { versions: { mix, ...books.get(book)?.[chapter]?.[verse] } };
  }

  function availableCount(book, chapter, verseCount, code) {
    if (code === 'mix') return verseCount;
    const key = versions[code];
    if (!key) return 0;
    let count = 0;
    for (let verse = 1; verse <= verseCount; verse++) {
      if (books.get(book)?.[chapter]?.[verse]?.[key]) count++;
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
      html: available.map(({ code, text }) => `<span lang="${code}" dir="${code === 'he' ? 'rtl' : 'auto'}">${html(text)}</span>`).join('<br>'),
      plain: available.map(({ text }) => text).join(' '),
    };
  }

  root.AdigunVersionStore = Object.freeze({ loadBook, hasBook: (book) => books.has(book), getVerse, availableCount, select, render, versions });
})(globalThis);
