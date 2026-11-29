import { writeFileSync } from 'node:fs';

// Original Psalm 1 prose, checked against the saved local six-verse source.
const rows = [
  {
    text: `Fam, blessed is the one who hears wicked advice and answers, “{{pcm}}.” {{yo}}—that choice keeps bad counsel from steering. When sinners line the road, {{de}} and {{ig}}; when scoffers invite them to sit, {{he}} and {{ha}}. They stay {{fr}}. No cap, the wrong crowd does not set their route.`,
    sw: [
      ['pcm', 'E no dey follow wicked advice', 'this person does not follow wicked advice'],
      ['yo', 'Kò gba ìmọ̀ràn àwọn ènìyàn búburú', 'does not accept the counsel of wicked people'],
      ['de', 'steht nicht auf dem Weg der Sünder', 'does not stand on the path of sinners'],
      ['he', 'lo yashav bemoshav letzim', 'does not sit in the seat of scoffers'],
      ['fr', 'loin des moqueurs', 'away from scoffers'],
      ['ig', 'anaghị eso ndị mmehie', 'does not follow sinners'],
      ['ha', 'ba ya zauna tare da masu ba\'a', 'he does not sit with scoffers'],
    ],
  },
  {
    text: `The LORD's teaching is this person's real vibe: {{yo}}—{{pcm}}. The delight stays switched on, so {{he}}; {{de}} is the day-and-night rhythm, {{fr}}, and {{ig}} keeps the thought moving. {{jam}}, for real: the word does not fade out.`,
    sw: [
      ['pcm', 'E dey enjoy di LORD law', 'he delights in the LORD’s law'],
      ['yo', 'Ó ní inú dídùn sí òfin Olúwa', 'he delights in the LORD’s law'],
      ['de', 'Tag und Nacht denkt er darüber nach', 'day and night he meditates on it'],
      ['he', 'Uvtorato yehgeh yomam valaylah', 'and on his teaching he meditates day and night'],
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
    text: `The wicked? No way—{{pcm}}. Their lives are loose chaff, {{he}}; when the wind hits, {{de}}. {{yo}} across the ground, {{ig}} through the air; {{ha}} and {{jam}} until the chaff is gone. For real, no root holds it.`,
    sw: [
      ['pcm', 'Wicked people no stand like dat', 'the wicked are not like the rooted tree'],
      ['yo', 'Afẹ́fẹ́ ń gbá wọn lọ', 'the wind blows them away'],
      ['de', 'Der Wind verweht die Spreu', 'the wind scatters the chaff'],
      ['he', 'Kamotz asher tidfenu ruach', 'like chaff that the wind drives away'],
      ['ig', 'ifufe na-eburu ha pụọ', 'the wind carries them away'],
      ['ha', 'iska tana kwashe su', 'the wind carries them away'],
      ['jam', 'di breeze blow dem weh', 'the wind blows them away'],
    ],
  },
  {
    text: `When judgment comes, {{he}}—{{pcm}}. The sinners' place in the righteous gathering? {{de}} and {{yo}}. {{fr}} under that verdict, {{ig}} before that court, {{ha}} when the case is called, and {{es}} among the upright. For real, they cannot stand there.`,
    sw: [
      ['pcm', 'Wicked no fit stand for judgment', 'the wicked cannot stand in judgment'],
      ['yo', 'Àwọn ẹlẹ́ṣẹ̀ kò ní dúró ní ìdájọ́', 'sinners will not stand in judgment'],
      ['de', 'keinen Platz in der Gemeinde der Gerechten', 'no place in the assembly of the righteous'],
      ['he', 'Lo yakumu reshaim bamishpat', 'the wicked will not stand in judgment'],
      ['fr', 'les pécheurs ne tiendront pas', 'sinners will not stand'],
      ['ig', 'Ndị mmehie agaghị eguzo n’ikpe', 'sinners will not stand in judgment'],
      ['ha', 'masu zunubi ba za su tsaya a shari\'a', 'sinners will not stand in judgment'],
      ['es', 'no estarán entre los justos', 'they will not be among the righteous'],
    ],
  },
  {
    text: `The LORD knows the righteous road—{{he}} and {{yo}}. For real, {{pcm}}; every step is seen. But the wicked road? {{de}}; {{jam}} and {{sw}} show where that path ends. No cap, it disappears.`,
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
