(function (root) {
  'use strict';

  const languageCodes = ['en', 'pcm', 'yo', 'de', 'he', 'fr', 'ig', 'ha', 'jam', 'es', 'ar', 'pt', 'sw', 'hi', 'zh', 'tl', 'ko', 'ja', 'it', 'nl'];
  const palette = /^(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/u;
  const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
  const emoji = /(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/gu;
  const chapters = Object.create(null);
  const individualVerses = Object.create(null);
  const escapeHtml = (value) => value.replace(/[&<>"']/gu, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);

  function hasWordEmojis(text) {
    return [...text.matchAll(word)].every((match) => palette.test(text.slice(match.index + match[0].length)));
  }

  function validateSegments(segments, verse) {
      if (!Array.isArray(segments) || !segments.length) throw new Error(`Missing language segments in verse ${verse}`);
      return Object.freeze(segments.map((segment) => {
        if (!segment || typeof segment.en !== 'string') throw new Error(`Missing Gen Z segment in verse ${verse}`);
        for (const [language, text] of Object.entries(segment)) {
          if (!languageCodes.includes(language) || typeof text !== 'string' || !text.trim() || !hasWordEmojis(text)) {
            throw new Error(`Invalid ${language} segment in verse ${verse}`);
          }
        }
        return Object.freeze({ ...segment });
      }));
  }

  function validReference(book, chapter) {
    return /^[A-Z0-9]{3}$/u.test(book) && Number.isInteger(chapter) && chapter > 0;
  }

  function registerChapter(book, chapter, verses) {
    if (!validReference(book, chapter) || !Array.isArray(verses) || !verses.length) {
      throw new Error('Language view needs a book, chapter, and ordered verses');
    }
    const stored = verses.map((segments, index) => validateSegments(segments, index + 1));
    (chapters[book] ??= Object.create(null))[chapter] = Object.freeze(stored);
  }

  function registerVerse(book, chapter, verse, segments) {
    if (!validReference(book, chapter) || !Number.isInteger(verse) || verse < 1) {
      throw new Error('Language view needs a book, chapter, and verse');
    }
    ((individualVerses[book] ??= Object.create(null))[chapter] ??= Object.create(null))[verse] = validateSegments(segments, verse);
  }

  function availableLanguages(book, chapter, expectedVerseCount) {
    const verses = chapters[book]?.[chapter];
    if (!verses || verses.length !== expectedVerseCount) return [];
    return languageCodes.filter((language) => verses.every((segments) =>
      segments.every((segment) => typeof segment[language] === 'string')));
  }


  function availableLanguagesForVerse(book, chapter, verse, expectedVerseCount) {
    const segments = individualVerses[book]?.[chapter]?.[verse] ??
      (chapters[book]?.[chapter]?.length === expectedVerseCount ? chapters[book][chapter][verse - 1] : null);
    if (!segments) return [];
    return languageCodes.filter((language) => segments.every((segment) => typeof segment[language] === 'string'));
  }

  function composeVerse(book, chapter, verse, selected, expectedVerseCount) {
    const available = availableLanguagesForVerse(book, chapter, verse, expectedVerseCount);
    if (!Array.isArray(selected) || !selected.length || selected.some((language) => !available.includes(language))) {
      throw new Error('The selected full-language chapter is unavailable');
    }
    const segments = individualVerses[book]?.[chapter]?.[verse] ?? chapters[book]?.[chapter]?.[verse - 1];
    if (!segments) throw new Error(`Verse ${verse} is unavailable`);
    const offset = individualVerses[book]?.[chapter]?.[verse] ? 0 :
      chapters[book][chapter].slice(0, verse - 1).reduce((total, previous) => total + previous.length, 0);
    const parts = segments.map((segment, index) => {
      const language = selected[(offset + index) % selected.length];
      const text = escapeHtml(segment[language]);
      if (language === 'en') return `<span lang="en">${text}</span>`;
      const meaning = escapeHtml(segment.en.replace(emoji, ''));
      return `<span class="verse-gloss" lang="${language}" dir="auto" title="${meaning}">${text}</span>`;
    });
    return { html: parts.join(' '), plain: segments.map((segment, index) =>
      segment[selected[(offset + index) % selected.length]]).join(' ').replace(emoji, '') };
  }

  root.AdigunLanguageViews = Object.freeze({ registerChapter, registerVerse, availableLanguages, availableLanguagesForVerse, composeVerse, languageCodes: Object.freeze(languageCodes) });
})(globalThis);
