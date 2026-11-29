import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `{{pcm}}. I have spoken, but even the quiet thought matters: {{he}}. {{yo}}. I ask for mercy—{{de}}—and {{fr}}. For real, LORD, hear all of this prayer.`,
    sw: [
      ['pcm', 'God hear my words an thoughts', 'God, hear my words and thoughts'],
      ['yo', 'Olúwa gbọ́ ọ̀rọ̀ mi àti èrò mi', 'LORD, hear my words and thoughts'],
      ['de', 'HERR höre meine Worte und Gedanken', 'LORD, hear my words and thoughts'],
      ['he', 'Amarai haazinah Adonai binah hagigi', 'give ear to my words, LORD; consider my meditation'],
      ['fr', 'écoute mes paroles et mes pensées', 'hear my words and thoughts'],
    ],
  },
  {
    text: `{{yo}}, hear me—{{de}}. {{pcm}}; {{he}}. {{ig}}. No cap, this cry and this prayer are aimed at you alone.`,
    sw: [
      ['pcm', 'Na you I dey pray to', 'it is to you I pray'],
      ['yo', 'Ọba mi Ọlọ́run mi', 'my King, my God'],
      ['de', 'hör die Stimme meines Schreis', 'hear the voice of my cry'],
      ['he', 'Hakshivah lekol shavi malki veElohai', 'listen to the voice of my cry, my King and my God'],
      ['ig', 'Eze m Chineke m nụrụ mkpu m', 'my King, my God, hear my cry'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. I lay out the prayer, {{yo}}, and {{de}}. {{ha}}. For real, morning finds me watching for you.`,
    sw: [
      ['pcm', 'Morning time I pray', 'I pray in the morning'],
      ['yo', 'mo sì ń retí', 'and I wait expectantly'],
      ['de', 'Am Morgen schaue ich auf', 'in the morning I look up'],
      ['he', "Adonai boker tishma koli boker e'erokh lekha vaatzapeh", 'LORD, in the morning you hear my voice; I set my prayer before you and watch'],
      ['ha', 'da safe zan yi addu’a ina jira', 'in the morning I pray and wait'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. Evil cannot move in beside you: {{de}}, {{jam}}. {{yo}}. For real, God, darkness has no room in your house.`,
    sw: [
      ['pcm', 'God no dey like wicked thing', 'God takes no pleasure in wickedness'],
      ['yo', 'Ọlọ́run kò ní inú dídùn sí ìwà búburú', 'God does not delight in wickedness'],
      ['de', 'Böses wohnt nicht bei dir', 'evil does not dwell with you'],
      ['he', 'Ki lo El chafetz resha atah', 'for you are not a God who delights in wickedness'],
      ['jam', 'Evil cyan live wid yuh', 'evil cannot live with you'],
    ],
  },
  {
    text: `The arrogant pull up before you, but {{he}}—{{pcm}}. {{yo}}; {{es}}. And people doing evil? {{de}}, {{fr}}. No cap, their swagger cannot stand before your eyes.`,
    sw: [
      ['pcm', 'Proud wicked people no fit stand before God', 'arrogant evildoers cannot stand before God'],
      ['yo', 'Àwọn agbéraga kò lè dúró níwájú rẹ', 'the arrogant cannot stand before you'],
      ['de', 'Du hasst alle Übeltäter', 'you hate all evildoers'],
      ['he', 'Lo yityatzevu holelim leneged einekha', 'the boastful do not stand before your eyes'],
      ['fr', 'tu hais ceux qui font le mal', 'you hate those who do evil'],
      ['es', 'los arrogantes no estarán ante ti', 'the arrogant will not stand before you'],
    ],
  },
  {
    text: `{{pcm}}—{{he}}. Bloodshed and deceit get no welcome: {{yo}}, {{de}}. {{ig}}. For real, neither violence nor fraud gets a pass.`,
    sw: [
      ['pcm', 'God go destroy people wey dey lie', 'God will destroy people who lie'],
      ['yo', 'Olúwa kórìíra ẹlẹ́jẹ̀ àti ẹlẹ́tàn', 'the LORD detests the violent and deceitful person'],
      ['de', 'Du vernichtest Lügner und verabscheust Betrug', 'you destroy liars and detest deceit'],
      ['he', 'Teabed dovrei khazav ish damim umirmah', 'you destroy speakers of falsehood; a person of bloodshed and deceit'],
      ['ig', 'Chineke kpọrọ ndị ụgha na ndị aghụghọ asị', 'God detests liars and deceivers'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. In reverence I bow toward your holy temple: {{de}}. {{he}}; {{ha}}. No cap, your deep mercy opened the door.`,
    sw: [
      ['pcm', 'Your mercy carry me enter your house', 'your mercy lets me enter your house'],
      ['yo', 'Nítorí àánú rẹ mo wọ ilé rẹ', 'because of your mercy I enter your house'],
      ['de', 'In Ehrfurcht verneige ich mich vor deinem Tempel', 'in reverence I bow before your temple'],
      ['he', 'Vaani berov chasdekha avo veitekha', 'but I enter your house in the abundance of your mercy'],
      ['ha', 'cikin jinƙanka zan shiga gidanka', 'by your mercy I will enter your house'],
    ],
  },
  {
    text: `{{pcm}}—{{yo}}. Set your path right in front of me, LORD: {{de}}, {{jam}}. {{he}}. For real, enemies are watching, so keep my steps on your straight road.`,
    sw: [
      ['pcm', 'God lead me for your right way', 'God, lead me in your righteous way'],
      ['yo', 'nítorí àwọn ọ̀tá mi', 'because of my enemies'],
      ['de', 'HERR führe mich auf deinem geraden Weg', 'LORD, lead me on your straight path'],
      ['he', "Adonai nekheni vetzidkatekha lema'an shorerai", 'LORD, lead me in your righteousness because of my foes'],
      ['jam', 'Lead mi pon yuh straight road', 'lead me on your straight road'],
    ],
  },
  {
    text: `{{pcm}}. Inside, {{yo}}; {{de}} where speech should bring life, while {{fr}}. {{he}}. No cap, nothing honest comes out.`,
    sw: [
      ['pcm', 'Their mouth no get true word', 'their mouths have no truthful word'],
      ['yo', 'Ìnú wọn kún fún ìparun', 'their inward parts are full of ruin'],
      ['de', 'Ihre Kehle ist ein offenes Grab', 'their throat is an open grave'],
      ['he', 'Ki ein befihu nekhonah kirbam havot', 'there is no truth in their mouth; their inward part is ruin'],
      ['fr', 'leur langue répand la flatterie', 'their tongue spreads flattery'],
    ],
  },
  {
    text: `God, {{he}}. {{pcm}}—{{ig}}. {{yo}}; {{de}}. For real, let their own schemes bring them down for the wrongs they chose.`,
    sw: [
      ['pcm', 'Make their own plans bring dem down', 'let their own plans bring them down'],
      ['yo', 'wọ́n ṣọ̀tẹ̀ sí ọ', 'they rebelled against you'],
      ['de', 'Verstoße sie wegen ihrer vielen Vergehen', 'cast them out for their many transgressions'],
      ['he', 'Haashimem Elohim yiplu mimoatzoteihem', 'hold them guilty, God; let them fall by their own counsels'],
      ['ig', 'Ka atụmatụ ha mee ka ha daa', 'let their plans cause them to fall'],
    ],
  },
  {
    text: `{{pcm}}. {{he}}; let their song stay on—{{de}}—because you defend them. {{yo}} rejoice in you; {{ha}}, {{jam}}, {{sw}}. For real, keep the joy loud.`,
    sw: [
      ['pcm', 'People wey trust God go rejoice', 'people who trust God will rejoice'],
      ['yo', 'àwọn tó nífẹ̀ẹ́ orúkọ rẹ', 'those who love your name'],
      ['de', 'Sie singen ewig vor Freude', 'they sing forever with joy'],
      ['he', 'Veyismekhu khol chosei vakh leolam yeranenu', 'let all who take refuge in you rejoice and sing forever'],
      ['ha', 'masu dogara gare ka su yi farin ciki', 'those who trust you rejoice'],
      ['jam', 'Dem weh trust yuh shout fi joy', 'those who trust you shout for joy'],
      ['sw', 'wanaokutumaini watafurahi daima', 'those who trust you rejoice always'],
    ],
  },
  {
    text: `LORD, {{pcm}}. {{yo}}. Your favor surrounds them {{de}}—{{fr}}, {{ig}}, {{ha}}, {{jam}}. {{he}}. No cap, your blessing wraps all around them.`,
    sw: [
      ['pcm', 'God go bless righteous people', 'God will bless righteous people'],
      ['yo', 'O fi ojúrere yí olódodo ká bí apata', 'you surround the righteous with favor like a shield'],
      ['de', 'wie ein Schild ringsum', 'all around like a shield'],
      ['he', 'Ki atah tevarekh tzadik Adonai katzinah ratzon teatrenu', 'for you, LORD, bless the righteous and surround them with favor like a shield'],
      ['fr', 'comme un bouclier', 'like a shield'],
      ['ig', 'dịka ọta', 'like a shield'],
      ['ha', 'kamar garkuwa', 'like a shield'],
      ['jam', 'like shield round dem', 'like a shield around them'],
    ],
  },
];

writePsalmsDraft(5, rows, 'saved bible.zip Psalm 5 (twelve verses)');
