import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, give my words your ear; even the quiet thoughts under them, please hear. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'God hear my words an thoughts', 'God, hear my words and thoughts'],
      ['yo', 'Olúwa gbọ́ ọ̀rọ̀ mi àti èrò mi', 'LORD, hear my words and thoughts'],
      ['de', 'HERR höre meine Worte und Gedanken', 'LORD, hear my words and thoughts'],
      ['he', 'Amarai haazinah Adonai binah hagigi', 'give ear to my words, LORD; consider my meditation'],
      ['fr', 'écoute mes paroles et mes pensées', 'hear my words and thoughts'],
    ],
  },
  {
    text: `My King and my God, hear the sound of my cry. You are the one I pray to—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, this plea is aimed at you: {{ig}}.`,
    sw: [
      ['pcm', 'My King my God hear my cry', 'my King and my God, hear my cry'],
      ['yo', 'Ọba mi Ọlọ́run mi gbọ́ igbe mi', 'my King, my God, hear my cry'],
      ['de', 'Mein König und mein Gott hör mein Rufen', 'my King and my God, hear my call'],
      ['he', 'Hakshivah lekol shavi malki veElohai', 'listen to the voice of my cry, my King and my God'],
      ['ig', 'Eze m Chineke m nụrụ mkpu m', 'my King, my God, hear my cry'],
    ],
  },
  {
    text: `Morning comes and my voice is already heading to you, LORD. I lay out my prayer and look up for your answer—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ha}}.`,
    sw: [
      ['pcm', 'Morning time I pray an watch God', 'in the morning I pray and watch for God'],
      ['yo', 'Ní òwúrọ̀ mo gbàdúrà mo sì retí', 'in the morning I pray and wait expectantly'],
      ['de', 'Am Morgen bete ich und schaue auf', 'in the morning I pray and look up'],
      ['he', "Adonai boker tishma koli boker e'erokh lekha vaatzapeh", 'LORD, in the morning you hear my voice; I set my prayer before you and watch'],
      ['ha', 'da safe zan yi addu’a ina jira', 'in the morning I pray and wait'],
    ],
  },
  {
    text: `You take no pleasure in wickedness, God; evil cannot make a home with you. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{jam}}—that darkness has no place beside you.`,
    sw: [
      ['pcm', 'God no dey like wicked thing', 'God takes no pleasure in wickedness'],
      ['yo', 'Ọlọ́run kò ní inú dídùn sí ìwà búburú', 'God does not delight in wickedness'],
      ['de', 'Du hast keine Freude am Bösen', 'you take no pleasure in evil'],
      ['he', 'Ki lo El chafetz resha atah', 'for you are not a God who delights in wickedness'],
      ['jam', 'Evil cyan live wid yuh', 'evil cannot live with you'],
    ],
  },
  {
    text: `The arrogant cannot stand before your eyes; you hate everyone who does evil. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, your sight sees straight through that swagger—{{fr}}; {{es}}.`,
    sw: [
      ['pcm', 'Proud wicked people no fit stand before God', 'arrogant evildoers cannot stand before God'],
      ['yo', 'Àwọn agbéraga kò lè dúró níwájú rẹ', 'the arrogant cannot stand before you'],
      ['de', 'Die Hochmütigen bestehen nicht vor dir', 'the arrogant do not stand before you'],
      ['he', 'Lo yityatzevu holelim leneged einekha', 'the boastful do not stand before your eyes'],
      ['fr', 'tu hais ceux qui font le mal', 'you hate those who do evil'],
      ['es', 'los arrogantes no estarán ante ti', 'the arrogant will not stand before you'],
    ],
  },
  {
    text: `You destroy those who speak lies; the LORD detests the person stained by bloodshed and deceit. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, neither violence nor fraud gets a pass—{{ig}}.`,
    sw: [
      ['pcm', 'God go destroy people wey dey lie', 'God will destroy people who lie'],
      ['yo', 'Olúwa kórìíra ẹlẹ́jẹ̀ àti ẹlẹ́tàn', 'the LORD detests the violent and deceitful person'],
      ['de', 'Du vernichtest Lügner und verabscheust Betrug', 'you destroy liars and detest deceit'],
      ['he', 'Teabed dovrei khazav ish damim umirmah', 'you destroy speakers of falsehood; a person of bloodshed and deceit'],
      ['ig', 'Chineke kpọrọ ndị ụgha na ndị aghụghọ asị', 'God detests liars and deceivers'],
    ],
  },
  {
    text: `But I come into your house because your mercy runs deep. In reverent fear I bow toward your holy temple—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ha}}.`,
    sw: [
      ['pcm', 'Your mercy carry me enter your house', 'your mercy lets me enter your house'],
      ['yo', 'Nítorí àánú rẹ mo wọ ilé rẹ', 'because of your mercy I enter your house'],
      ['de', 'Durch deine Gnade komme ich in dein Haus', 'through your mercy I enter your house'],
      ['he', 'Vaani berov chasdekha avo veitekha', 'but I enter your house in the abundance of your mercy'],
      ['ha', 'cikin jinƙanka zan shiga gidanka', 'by your mercy I will enter your house'],
    ],
  },
  {
    text: `LORD, lead me in your righteousness because enemies are watching; make your way straight in front of me. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, keep my steps on your path—{{jam}}.`,
    sw: [
      ['pcm', 'God lead me for your right way', 'God, lead me in your righteous way'],
      ['yo', 'Olúwa darí mi ní ọ̀nà òdodo rẹ', 'LORD, lead me in your righteous way'],
      ['de', 'HERR führe mich auf deinem geraden Weg', 'LORD, lead me on your straight path'],
      ['he', "Adonai nekheni vetzidkatekha lema'an shorerai", 'LORD, lead me in your righteousness because of my foes'],
      ['jam', 'Lead mi pon yuh straight road', 'lead me on your straight road'],
    ],
  },
  {
    text: `Nothing honest comes from their mouths. Inside is ruin, their throat gapes like an open grave, and their tongues pour out flattery—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}.`,
    sw: [
      ['pcm', 'Their mouth no get true word', 'their mouths have no truthful word'],
      ['yo', 'Kò sí òtítọ́ nínú ẹnu wọn', 'there is no truth in their mouths'],
      ['de', 'Ihre Kehle ist ein offenes Grab', 'their throat is an open grave'],
      ['he', 'Ki ein befihu nekhonah kirbam havot', 'there is no truth in their mouth; their inward part is ruin'],
      ['fr', 'leur langue répand la flatterie', 'their tongue spreads flattery'],
    ],
  },
  {
    text: `God, bring them down to ruin. Let their own plans trip them, and cast them out for their many wrongs, because they rebelled against you. {{he}}. {{pcm}}; {{yo}}; {{de}}. This plea is urgent, for real—{{ig}}.`,
    sw: [
      ['pcm', 'Make their own plans bring dem down', 'let their own plans bring them down'],
      ['yo', 'Jẹ́ kí ìmọ̀ràn wọn mú wọn ṣubú', 'let their own plans make them fall'],
      ['de', 'Lass sie durch ihre eigenen Pläne fallen', 'let them fall by their own plans'],
      ['he', 'Haashimem Elohim yiplu mimoatzoteihem', 'hold them guilty, God; let them fall by their own counsels'],
      ['ig', 'Ka atụmatụ ha mee ka ha daa', 'let their plans cause them to fall'],
    ],
  },
  {
    text: `But let everyone who trusts you rejoice and keep singing for joy, because you defend them. Let those who love your name be glad in you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ha}}; {{jam}}; {{sw}}.`,
    sw: [
      ['pcm', 'People wey trust God go rejoice', 'people who trust God will rejoice'],
      ['yo', 'Àwọn tó gbẹ́kẹ̀lé ọ yóò yọ̀', 'those who trust you will rejoice'],
      ['de', 'Alle die dir vertrauen sollen jubeln', 'all who trust you should rejoice'],
      ['he', 'Veyismekhu khol chosei vakh leolam yeranenu', 'let all who take refuge in you rejoice and sing forever'],
      ['ha', 'masu dogara gare ka su yi farin ciki', 'those who trust you rejoice'],
      ['jam', 'Dem weh trust yuh shout fi joy', 'those who trust you shout for joy'],
      ['sw', 'wanaokutumaini watafurahi daima', 'those who trust you rejoice always'],
    ],
  },
  {
    text: `For you, LORD, bless the righteous; your favor wraps around that person like a shield. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    sw: [
      ['pcm', 'God bless righteous person cover am', 'God blesses and covers the righteous person'],
      ['yo', 'O fi ojúrere yí olódodo ká bí apata', 'you surround the righteous with favor like a shield'],
      ['de', 'Du segnest Gerechte und schützt sie wie ein Schild', 'you bless the righteous and shield them'],
      ['he', 'Ki atah tevarekh tzadik Adonai katzinah ratzon teatrenu', 'for you, LORD, bless the righteous and surround them with favor like a shield'],
      ['fr', 'ta faveur l’entoure comme un bouclier', 'your favor surrounds him like a shield'],
      ['ig', 'Amara gị gbara onye ezi omume gburugburu', 'your favor surrounds the righteous person'],
      ['ha', 'albarkarka tana kewaye masu adalci', 'your blessing surrounds the righteous'],
      ['jam', 'Yuh favor wrap dem like shield', 'your favor wraps them like a shield'],
    ],
  },
];

writePsalmsDraft(5, rows, 'saved bible.zip Psalm 5 (twelve verses)');
