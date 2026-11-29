import { writeFileSync } from 'node:fs';

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/(?:LORD|God|Olúwa|HERR|Adonai|Bwana)/iu.test(token)) return '🙏';
  if (/(?:mercy|kind|àánú|chesed|bonté|ebere|jinƙan|love)/iu.test(token)) return '❤️';
  if (/(?:truth|faith|treue|emet|vérité|eziokwu|gaskiya)/iu.test(token)) return '💯';
  if (/(?:nation|people|goyim|peuple|mba|jama|Völker|earth)/iu.test(token)) return '🌍';
  return '✨';
};
const decorate = (text) => text.replace(word, (token) => `${token}${emojiFor(token)}`);
const sw = (language, phrase, meaning) => `[[${language}|${decorate(phrase)}|${meaning}]]`;
const render = (pieces) => pieces.map((piece) => typeof piece === 'string' ? decorate(piece) : sw(...piece)).join('');

const verses = [
  render([
    `Y'all, praise the LORD! Across `,
    ['fr', 'toutes les nations', 'all nations'], `, `,
    ['pcm', 'make una praise di Lord', 'let everyone praise the LORD'], `. In `,
    ['ig', 'mba niile', 'all nations'], ` too, `,
    ['yo', 'ẹ yin Olúwa gbogbo yín', 'all of you praise the LORD'], `. `,
    ['ha', 'Dukan al ummai', 'all nations'], ` hear the call; `,
    ['jam', 'all di nations', 'all the nations'], ` take it up. `,
    ['de', 'Alle Völker lobt den HERRN', 'all nations praise the LORD'], `—the call reaches `,
    ['fr', 'tous les peuples', 'all peoples'], `. `,
    ['ig', 'Ndị mmadụ niile', 'all people'], ` answer; `,
    ['ha', 'dukan jama a', 'all people'], ` join them. `,
    ['he', 'Halelu et Adonai kol goyim', 'praise the LORD, all nations'], `. `,
    ['jam', 'All di people', 'all the people'], `, sing! `,
    ['es', 'Todos los pueblos', 'all peoples'], `—praise him!`,
  ]),
  render([
    ['he', 'Ki gavar aleinu chasdo veemet Adonai leolam', 'his mercy is strong toward us and the LORD’s truth is forever'], `—his mercy and truth do not quit. `,
    ['fr', 'Bonté', 'kindness'], ` reaches us with force, `,
    ['pcm', 'im mercy strong for us', 'his mercy is mighty toward us'], `. `,
    ['ig', 'Ebere', 'mercy'], ` is no small thing, `,
    ['yo', 'àánú rẹ̀ pọ̀ sí wa', 'his mercy is great toward us'], `. `,
    ['ha', 'Jinƙai', 'mercy'], ` holds us; `,
    ['jam', 'him mercy', 'his mercy'], ` stays strong. And truth? `,
    ['fr', 'Vérité', 'truth'], ` endures, `,
    ['de', 'seine Treue bleibt für immer', 'his faithfulness lasts forever'], `. `,
    ['ig', 'Eziokwu', 'truth'], ` does not expire; `,
    ['ha', 'gaskiya', 'truth'], ` stands `,
    ['sw', 'milele', 'forever'], `. `,
    ['jam', 'Him truth', 'his truth'], ` stays. Praise the LORD!`,
  ]),
];

writeFileSync('Psalms/Chapter 117 - Working Draft.md',
  `# Psalm 117 — local editorial draft\n\nSource: saved local Chapter 117.txt. Editorial and visual review pending.\n\n${verses.map((text, index) => `${index + 1}|${text}`).join('\n')}\n`);
console.log(`Drafted Psalm 117: ${verses.length} verses`);
