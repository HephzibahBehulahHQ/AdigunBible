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
    `Y'all, praise the LORD! `,
    ['pcm', 'make una praise the Lord', 'let everyone praise the LORD'], `; `,
    ['yo', 'ẹ yin Olúwa gbogbo yín', 'all of you praise the LORD'], `; `,
    ['de', 'alle Völker lobt den HERRN', 'all nations praise the LORD'], `; `,
    ['he', 'halelu et Adonai kol goyim', 'praise the LORD, all nations'], `. For real, the call goes to `,
    ['fr', 'toutes les nations', 'all nations'], `, `,
    ['ig', 'mba niile', 'all nations'], `, `,
    ['ha', 'dukan al ummai', 'all nations'], `, and `,
    ['jam', 'all di nations', 'all the nations'], `; it reaches `,
    ['fr', 'tous les peuples', 'all peoples'], `, `,
    ['ig', 'ndị mmadụ niile', 'all people'], `, `,
    ['ha', 'dukan jama a', 'all people'], `, and `,
    ['jam', 'every people everywhere', 'every people everywhere'], `. `,
    ['es', 'todos los pueblos', 'all peoples'], `—praise him!`,
  ]),
  render([
    `No cap, `,
    ['pcm', 'im mercy strong for us', 'his mercy is mighty toward us'], `; `,
    ['yo', 'àánú rẹ̀ pọ̀ sí wa', 'his mercy is great toward us'], `. `,
    ['he', 'ki gavar aleinu chasdo veemet Adonai leolam', 'his mercy is strong toward us and the LORD’s truth is forever'], `; `,
    ['de', 'seine Treue bleibt für immer', 'his faithfulness lasts forever'], `. `,
    ['fr', 'sa bonté', 'his kindness'], `, `,
    ['ig', 'ebere ya', 'his mercy'], `, `,
    ['ha', 'jinƙansa gare mu', 'his mercy toward us'], `, `,
    ['jam', 'him mercy strong', 'his mercy is strong'], `: that is why we sing. `,
    ['fr', 'sa vérité', 'his truth'], `, `,
    ['ig', 'eziokwu ya', 'his truth'], `, `,
    ['ha', 'gaskiyarsa har abada', 'his truth forever'], `, `,
    ['jam', 'him truth stay', 'his truth remains'], `—` ,
    ['sw', 'kweli yake ni ya milele', 'his truth is forever'], `. Praise the LORD!`,
  ]),
];

writeFileSync('Psalms/Chapter 117 - Working Draft.md',
  `# Psalm 117 — local editorial draft\n\nSource: saved local Chapter 117.txt. Editorial and visual review pending.\n\n${verses.map((text, index) => `${index + 1}|${text}`).join('\n')}\n`);
console.log(`Drafted Psalm 117: ${verses.length} verses`);
