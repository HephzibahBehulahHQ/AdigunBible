import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const manifest = "release-evidence/migrated-chapters.json";
const entries = JSON.parse(readFileSync(manifest, "utf8"));
export const migrationPaths = [manifest, ...entries.map(entry => entry.file)];
const core = ["pcm", "yo", "de", "he"];
const chapterLanguages = ["fr", "ig", "ha", "jam"];
const palette = /^(?:❤️|🙏|✨|🔥|🫶|🌍|😭|👀|💯|🕊️)/u;
const words = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;

export function auditMigration(reader, getFile = readFileSync) {
  if (entries.length !== 356 || new Set(entries.map(e => e.file)).size !== 356) throw Error("Migration requires 356 unique chapter files");
  const render = vm.runInNewContext(reader.slice(reader.indexOf("function escapeHtml("), reader.indexOf("function openChapter(")) + "\nrenderVerseText");
  let verseCount = 0;
  for (const { code, book, number, file, name, verses, sha256 } of entries) {
    if (!reader.includes('<script src="' + file + '"></script>') || !reader.includes(number + ":" + name) || !reader.includes('"' + code + '":{')) throw Error("Missing reader registration: " + file);
    const bytes = getFile(file);
    if (createHash("sha256").update(bytes).digest("hex") !== sha256) throw Error("Chapter differs from audited source: " + file);
    const chapter = vm.runInNewContext(bytes.toString("utf8") + "\n" + name);
    if (chapter.book !== book || chapter.chapter !== number || chapter.verses.length !== verses) throw Error("Chapter metadata differs: " + file);
    const totals = new Map();
    for (const [index, verse] of chapter.verses.entries()) {
      verseCount++;
      const location = file + ":" + (index + 1);
      if (verse.number !== index + 1 || [...verse.text.matchAll(words)].some(word => !palette.test(verse.text.slice(word.index + word[0].length)))) throw Error("Verse order or emoji coverage: " + location);
      const switches = new Map();
      for (const [phrase, meaning, language] of verse.glosses) {
        if (!phrase?.trim() || !meaning?.trim() || !language?.trim()) throw Error("Incomplete gloss: " + location);
        if (!switches.has(language)) switches.set(language,new Set());
        switches.get(language).add(phrase.toLowerCase());
        if (!totals.has(language)) totals.set(language,new Set());
        totals.get(language).add(phrase.toLowerCase());
      }
      if (core.some(language => (switches.get(language)?.size ?? 0) < 4)) throw Error("Per-verse language coverage: " + location);
      const rendered = render(verse.text, verse.glosses).match(/class="verse-gloss"/g) ?? [];
      if (rendered.length !== verse.glosses.length) throw Error("Hover gloss coverage: " + location);
    }
    if (chapterLanguages.some(language => (totals.get(language)?.size ?? 0) < 4) || [...totals.keys()].filter(language => !core.includes(language) && !chapterLanguages.includes(language)).length < 2) throw Error("Chapter language coverage: " + file);
  }
  console.log("PASS migration: " + entries.length + " chapters and " + verseCount + " verses");
}
