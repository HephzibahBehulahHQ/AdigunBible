import { writeFileSync } from 'node:fs';

// Original Psalm 1 prose, checked against the saved local six-verse source.
const rows = [
  {
    text: `Blessed, fam, is the person who will not let wicked advice set the route: {{pcm}}. They do not plant their feet with sinners—{{de}}—or pull up a chair with mockers. {{yo}} means that counsel gets no grip; {{he}}. For real, {{fr}} while {{ig}} and {{ha}}.`,
    sw: [
      ['pcm', 'E no dey follow wicked advice', 'this person does not follow wicked advice'],
      ['yo', 'Kò gba ìmọ̀ràn àwọn ènìyàn búburú', 'does not accept the counsel of wicked people'],
      ['de', 'Er steht nicht auf dem Weg der Sünder', 'he does not stand on the path of sinners'],
      ['he', 'Lo halakh baatzat reshaim', 'does not walk in the counsel of the wicked'],
      ['fr', 'il reste loin des moqueurs', 'he stays away from scoffers'],
      ['ig', 'Ọ naghị eso ndị mmehie', 'he does not follow sinners'],
      ['ha', 'ba ya zauna tare da masu ba\'a', 'he does not sit with scoffers'],
    ],
  },
  {
    text: `But here is the real vibe: the LORD's teaching is what makes his heart light up—{{he}}. {{yo}}; {{pcm}}. Day and night he keeps turning those words over, not letting them fade out: {{de}} and {{fr}}. {{ig}}—{{jam}}.`,
    sw: [
      ['pcm', 'E dey enjoy di LORD law', 'he delights in the LORD’s law'],
      ['yo', 'Ó ní inú dídùn sí òfin Olúwa', 'he delights in the LORD’s law'],
      ['de', 'Tag und Nacht denkt er darüber nach', 'day and night he meditates on it'],
      ['he', 'Ki im betorat Adonai cheftzo', 'rather, his delight is in the LORD’s teaching'],
      ['fr', 'jour et nuit il y pense', 'day and night he thinks about it'],
      ['ig', 'Ọ na-atụgharị uche ehihie na abalị', 'he meditates day and night'],
      ['jam', 'Him love di LORD law', 'he loves the LORD’s law'],
    ],
  },
  {
    text: `Picture that person like a tree with roots by flowing streams—{{he}}. {{yo}}; {{de}}. {{ha}} at the water's edge; when its season pulls up, {{fr}} and {{jam}}. {{pcm}}. Whatever this person does prospers, for real.`,
    sw: [
      ['pcm', 'E be like tree wey water dey feed', 'he is like a tree nourished by water'],
      ['yo', 'Bí igi tí a gbìn lẹ́bàá odò', 'like a tree planted beside a stream'],
      ['de', 'Wie ein Baum an Wasserbächen gepflanzt', 'like a tree planted by streams of water'],
      ['he', "K'etz shatul al palgei mayim", 'like a tree planted by channels of water'],
      ['ha', 'kamar itacen da aka dasa', 'like a tree that was planted'],
      ['fr', 'son fruit vient en sa saison', 'its fruit comes in its season'],
      ['jam', 'Di leaf nuh dry up', 'the leaf does not dry up'],
    ],
  },
  {
    text: `The wicked? No way, that is not their story. They are loose chaff—{{he}}—and the wind sweeps them off. {{pcm}}; {{de}}. {{yo}}; {{ig}}; {{ha}}; {{jam}}. No roots hold them there, for real.`,
    sw: [
      ['pcm', 'Wicked people no stand like dat', 'the wicked are not like the rooted tree'],
      ['yo', 'Afẹ́fẹ́ ń gbá wọn lọ', 'the wind blows them away'],
      ['de', 'Der Wind verweht die Spreu', 'the wind scatters the chaff'],
      ['he', 'Kamotz asher tidfenu ruach', 'like chaff that the wind drives away'],
      ['ig', 'Ifufe na-eburu ha pụọ', 'the wind carries them away'],
      ['ha', 'iska tana kwashe su', 'the wind carries them away'],
      ['jam', 'Di breeze blow dem weh', 'the wind blows them away'],
    ],
  },
  {
    text: `So when judgment comes, the wicked cannot stand their ground—{{he}}. {{pcm}}; {{de}}. Sinners do not get a place in the gathering of the righteous. {{yo}}. For real, {{fr}}, {{ig}}, {{ha}}, and {{es}}—no place in that righteous gathering.`,
    sw: [
      ['pcm', 'Wicked no fit stand for judgment', 'the wicked cannot stand in judgment'],
      ['yo', 'Àwọn ẹlẹ́ṣẹ̀ kò ní dúró ní ìdájọ́', 'sinners will not stand in judgment'],
      ['de', 'Sünder bestehen nicht im Gericht', 'sinners do not stand in judgment'],
      ['he', 'Lo yakumu reshaim bamishpat', 'the wicked will not stand in judgment'],
      ['fr', 'les pécheurs ne tiendront pas', 'sinners will not stand'],
      ['ig', 'Ndị mmehie agaghị eguzo n’ikpe', 'sinners will not stand in judgment'],
      ['ha', 'masu zunubi ba za su tsaya a shari\'a', 'sinners will not stand in judgment'],
      ['es', 'no estarán entre los justos', 'they will not be among the righteous'],
    ],
  },
  {
    text: `The LORD knows the path the righteous walk—{{he}}. {{pcm}}; {{yo}}; {{de}}. But the wicked path? It ends in ruin, no cap. {{jam}}; {{sw}}.`,
    sw: [
      ['pcm', 'God sabi road wey righteous dey take', 'God knows the path the righteous take'],
      ['yo', 'Olúwa mọ ọ̀nà àwọn olódodo', 'the LORD knows the way of the righteous'],
      ['de', 'Der HERR kennt den Weg der Gerechten', 'the LORD knows the way of the righteous'],
      ['he', 'Ki yodea Adonai derekh tzadikim', 'for the LORD knows the way of the righteous'],
      ['jam', 'Wicked road ago mash up', 'the wicked path will perish'],
      ['sw', 'njia ya waovu itaangamia', 'the path of the wicked will perish'],
    ],
  },
];

const paletteWord = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:LORD|God|Olúwa|HERR|Adonai)$/iu.test(token)) return '🙏';
  if (/(?:wicked|sin|bad|ungodly|búburú|reshaim|Sünder|mmehie|mugaye)/iu.test(token)) return '🔥';
  if (/(?:bless|happy|delight|joy|love|heart|cheftzo|dídùn)/iu.test(token)) return '❤️';
  if (/(?:way|path|road|route|walk|stand|feet|chair|Weg|derekh|ọ̀nà)/iu.test(token)) return '🌍';
  if (/(?:tree|root|stream|water|fruit|leaf|wind|chaff|Baum|Wasser|Spreu|igi|odò|mayim|ruach)/iu.test(token)) return '🕊️';
  if (/(?:law|teach|word|meditat|think|night|day|listen|known|know|kennt|mọ)/iu.test(token)) return '👀';
  if (/(?:judge|judgment|Gericht|ìdájọ́|bamishpat|shari)/iu.test(token)) return '💯';
  if (/(?:perish|ruin|dry|blow|sweep|pụọ|itaangamia)/iu.test(token)) return '😭';
  return '✨';
};
const decorate = (text) => text.replace(paletteWord, (token) => `${token}${emojiFor(token)}`);
const marker = ([language, phrase, meaning]) => `[[${language}|${decorate(phrase)}|${meaning}]]`;
const lines = rows.map(({ text, sw }, index) => {
  const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
    const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!language) return decorate(part);
    if (!switches[language]) throw new Error(`Verse ${index + 1}: missing ${language}`);
    return marker(switches[language]);
  }).join('')}`;
});
writeFileSync('Psalms/Chapter 1 - Working Draft.md',
  `# Psalm 1 — local editorial draft\n\nSource: saved bible.zip Psalm 1 (six verses). Editorial review in progress; visual review pending. Bracketed switches compile into hover glosses.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${lines.length} verses`);
