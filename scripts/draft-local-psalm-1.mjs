import { writeFileSync } from 'node:fs';

// Original Psalm 1 prose, checked against the saved local six-verse source.
const rows = [
  {
    text: `{{he}}: the blessed one will not hand wicked advice the steering wheel—{{pcm}}. When sinners call them to stand, {{yo}}; {{ig}} keeps their feet moving. When mockers offer a chair, {{de}}; they stay {{fr}}, because {{ha}}. Fam, no wrong stop on that route gets their yes.`,
    sw: [
      ['pcm', 'E no dey follow wicked advice', 'this person does not follow wicked advice'],
      ['yo', 'kò dúró ní ọ̀nà ẹlẹ́ṣẹ̀', 'does not stand in the way of sinners'],
      ['de', 'nicht bei Spöttern sitzen bleibt', 'does not remain seated with scoffers'],
      ['he', 'Ashrei haish asher lo halakh', 'blessed is the person who did not walk'],
      ['fr', 'loin des moqueurs', 'away from scoffers'],
      ['ig', 'anaghị eso ndị mmehie', 'does not follow sinners'],
      ['ha', 'ba ya zauna tare da masu ba\'a', 'he does not sit with scoffers'],
    ],
  },
  {
    text: `The LORD's teaching is this person's real vibe—{{he}}, {{yo}}. The word stays on repeat {{fr}}: {{pcm}}, {{de}}, {{ig}}. {{jam}}, for real; delight keeps pulling their thoughts back to it.`,
    sw: [
      ['pcm', 'E dey think God word day night', 'he meditates on God’s word day and night'],
      ['yo', 'Ó ní inú dídùn sí òfin Olúwa', 'he delights in the LORD’s law'],
      ['de', 'Tag und Nacht denkt er darüber nach', 'day and night he meditates on it'],
      ['he', 'Ki im betorat Adonai cheftzo', 'rather, his delight is in the LORD’s teaching'],
      ['fr', 'jour et nuit', 'day and night'],
      ['ig', 'Ọ na-atụgharị uche ehihie na abalị', 'he meditates day and night'],
      ['jam', 'Him love di LORD law', 'he loves the LORD’s law'],
    ],
  },
  {
    text: `Picture a person {{yo}}, roots close to flowing water—{{ha}}. When their season pulls up, {{he}} and {{fr}}; their leaf stays fresh, {{de}}, {{jam}}. Their work? {{pcm}}. For real, what they do prospers because they are planted deep.`,
    sw: [
      ['pcm', 'E work dey prosper well well', 'everything he does prospers'],
      ['yo', 'Bí igi tí a gbìn lẹ́bàá odò', 'like a tree planted beside a stream'],
      ['de', 'seine Blätter werden nicht welk', 'its leaves do not wither'],
      ['he', 'asher piryo yiten beito', 'which gives its fruit in its season'],
      ['ha', 'kamar itacen da aka dasa', 'like a tree that was planted'],
      ['fr', 'son fruit vient en sa saison', 'its fruit comes in its season'],
      ['jam', 'Di leaf nuh dry up', 'the leaf does not dry up'],
    ],
  },
  {
    text: `The wicked? {{pcm}}. {{yo}}—{{he}}—and {{de}} when the {{ig}} rises. The {{ha}} carries them off; {{jam}} leaves no place to land. No cap, their way cannot hold.`,
    sw: [
      ['pcm', 'Wicked people no be rooted tree', 'wicked people are not like the rooted tree'],
      ['yo', 'wọ́n dà bí ìyàngbò afẹ́fẹ́ ń gbá', 'they are like chaff the wind blows'],
      ['de', 'ohne Wurzeln vom Wind verweht', 'without roots, blown away by wind'],
      ['he', 'Kamotz asher tidfenu ruach', 'like chaff that the wind drives away'],
      ['ig', 'ifufe', 'wind'],
      ['ha', 'iska', 'wind'],
      ['jam', 'di breeze', 'the breeze'],
    ],
  },
  {
    text: `At {{fr}}—{{ha}}—{{he}}, so {{pcm}}. Among the righteous, {{ig}} has no seat for them: {{de}}, {{yo}}, {{es}}. For real, the wicked have no place to stand.`,
    sw: [
      ['pcm', 'Wicked no fit stand for judgment', 'the wicked cannot stand in judgment'],
      ['yo', 'ẹlẹ́ṣẹ̀ kò sí nínú ìjọ olódodo', 'sinners are not in the righteous assembly'],
      ['de', 'keinen Platz in der Gemeinde der Gerechten', 'no place in the assembly of the righteous'],
      ['he', 'Lo yakumu reshaim bamishpat', 'the wicked will not stand in judgment'],
      ['fr', 'le jour du jugement', 'the day of judgment'],
      ['ig', 'ọgbakọ ndị ezi omume', 'assembly of the righteous'],
      ['ha', 'ranar shari\'a', 'day of judgment'],
      ['es', 'entre los justos', 'among the righteous'],
    ],
  },
  {
    text: `{{yo}}—{{he}}—so {{pcm}} is not a guess. But the wicked road? {{de}}; {{jam}} when it breaks apart, {{sw}} when it disappears. No cap, one path is known and the other is gone.`,
    sw: [
      ['pcm', 'God sabi road wey righteous dey take', 'God knows the path the righteous take'],
      ['yo', 'Olúwa mọ ọ̀nà àwọn olódodo', 'the LORD knows the way of the righteous'],
      ['de', 'Der Weg der Bösen vergeht', 'the way of the wicked perishes'],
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
