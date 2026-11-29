import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `Why are the nations in a rage spiral—{{he}}—while whole peoples plot an empty play? {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; all that noise has no solid plan.`,
    sw: [
      ['pcm', 'Why nations dey vex for nothing', 'why do nations rage for nothing'],
      ['yo', 'Kí ló dé tí àwọn orílẹ̀ èdè ń ru', 'why are the nations raging'],
      ['de', 'Warum toben die Völker ohne Sinn', 'why do the nations rage without purpose'],
      ['he', 'Lamah rageshu goyim uleumim yehgu rik', 'why do nations rage and peoples plot emptiness'],
      ['fr', 'les peuples complotent en vain', 'the peoples plot in vain'],
    ],
  },
  {
    text: `The earth's kings line up; rulers huddle in one plan against the LORD and his anointed. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, they have chosen their target together—{{ig}}.`,
    sw: [
      ['pcm', 'Di kings join hand against God anointed', 'the kings join forces against God’s anointed'],
      ['yo', 'Àwọn ọba ilẹ̀ dìde sí Olúwa', 'the kings of earth rise against the LORD'],
      ['de', 'Die Könige verbünden sich gegen den HERRN', 'the kings unite against the LORD'],
      ['he', 'Yityatzevu malchei eretz veroznim nosdu yachad', 'the kings of earth take position and rulers conspire together'],
      ['ig', 'Ndị eze jikọtara ọnụ imegide Onyenweanyị', 'the kings unite against the LORD'],
    ],
  },
  {
    text: `Their words are open rebellion: “Let us snap their bonds and toss their cords away.” {{he}}; {{pcm}}. {{yo}}; {{de}}. They want those restraints gone, for real; {{ha}}.`,
    sw: [
      ['pcm', 'Make we break their rope throway', 'let us break their cords and throw them away'],
      ['yo', 'Ẹ jẹ́ kí a já ìdè wọn', 'let us break their bonds'],
      ['de', 'Wir zerreißen ihre Fesseln und Stricke', 'we tear apart their restraints and cords'],
      ['he', 'Nenatkah et mosroteimo venashlikha mimenu avoteimo', 'let us break their restraints and cast away their cords'],
      ['ha', 'mu yanke igiyoyin su', 'let us cut their cords'],
    ],
  },
  {
    text: `But the one seated in heaven laughs; the LORD holds their challenge in contempt. {{he}}—{{pcm}}. {{yo}}; {{de}}. Their big show does not shake his throne, no cap. {{jam}}.`,
    sw: [
      ['pcm', 'God wey dey heaven go laugh', 'God enthroned in heaven will laugh'],
      ['yo', 'Ẹni tí ó jókòó ní ọ̀run rẹ́rìn', 'the one seated in heaven laughs'],
      ['de', 'Der im Himmel sitzt lacht', 'the one seated in heaven laughs'],
      ['he', 'Yoshev bashamayim yischak Adonai yilag lamo', 'the one seated in heaven laughs; the Lord mocks them'],
      ['jam', 'Di Lord laugh at dem', 'the Lord laughs at them'],
    ],
  },
  {
    text: `Then the LORD speaks in wrath, and his fierce displeasure leaves them shaken—{{he}}. {{pcm}}; {{yo}}; {{de}}. This warning is serious, for real: {{fr}}; {{es}}.`,
    sw: [
      ['pcm', 'E go talk to dem with vex', 'he will speak to them in anger'],
      ['yo', 'Olúwa bá wọn sọ̀rọ̀ nínú ìbínú', 'the LORD speaks to them in anger'],
      ['de', 'Dann spricht er im Zorn zu ihnen', 'then he speaks to them in anger'],
      ['he', 'Az yedaber eleimo veapo uvacharono yevahalemo', 'then he speaks in anger and terrifies them in fury'],
      ['fr', 'il leur parle avec colère', 'he speaks to them with anger'],
      ['es', 'los llena de espanto', 'he fills them with terror'],
    ],
  },
  {
    text: `Yet the LORD's answer stands: “I have set my king on Zion, my holy hill.” {{he}}. {{pcm}}; {{yo}}; {{de}}. His appointment is settled, no cap; {{ig}}.`,
    sw: [
      ['pcm', 'Na my king I put for Zion', 'it is my king I set on Zion'],
      ['yo', 'Mo ti fi ọba mi sí Síónì', 'I have set my king on Zion'],
      ['de', 'Ich habe meinen König auf Zion eingesetzt', 'I have installed my king on Zion'],
      ['he', "Va'ani nasakhti malki al Tziyon har kodshi", 'I have installed my king on Zion, my holy hill'],
      ['ig', 'Etinyela m eze m na Zaịọn', 'I have set my king on Zion'],
    ],
  },
  {
    text: `The king declares the decree: the LORD said to him, “You are my Son; today I have begotten you.” {{he}}. {{pcm}}; {{yo}}; {{de}}. Hear that authority, for real; {{ha}}; {{jam}}.`,
    sw: [
      ['pcm', 'Na my Son you be today', 'you are my Son today'],
      ['yo', 'Ìwọ ni ọmọ mi lónìí mo bí ọ', 'you are my son; today I begot you'],
      ['de', 'Du bist mein Sohn heute habe ich dich gezeugt', 'you are my son; today I have begotten you'],
      ['he', 'Asappera el chok Adonai amar elai beni ata ani hayom yelidtikha', 'I recount the decree: the LORD said to me, you are my son; today I begot you'],
      ['ha', 'kai ɗana ne yau na haife ka', 'you are my son; today I have begotten you'],
      ['jam', 'Yuh a mi Son today', 'you are my Son today'],
    ],
  },
  {
    text: `The LORD continues: “Ask me, and I will give you the nations as your inheritance, the farthest reaches of earth as your possession.” {{he}}. {{pcm}}; {{yo}}; {{de}}. The promise reaches every horizon, for real—{{fr}}.`,
    sw: [
      ['pcm', 'Ask me I go give you nations', 'ask me and I will give you nations'],
      ['yo', 'Béèrè lọ́wọ́ mi kí n fún ọ ní orílẹ̀ èdè', 'ask me and I will give you nations'],
      ['de', 'Bitte mich um die Völker als Erbe', 'ask me for the nations as inheritance'],
      ['he', 'Sheal mimeni veetena goyim nachalatekha', 'ask of me and I will give nations as your inheritance'],
      ['fr', 'demande-moi les nations en héritage', 'ask me for the nations as inheritance'],
    ],
  },
  {
    text: `“With an iron rod you will break them; like a potter's vessel you will shatter them.” {{he}}. {{pcm}}; {{yo}}; {{de}}. No way does that judgment leave the clay whole—{{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'Iron rod go break dem like pot', 'an iron rod will break them like pottery'],
      ['yo', 'Ó fi ọ̀pá irin fọ́ wọn', 'he breaks them with an iron rod'],
      ['de', 'Du zerbrichst sie mit eisernem Stab', 'you break them with an iron rod'],
      ['he', 'Teroem beshevet barzel kikhli yotzer tenapetzem', 'you break them with an iron rod and shatter them like a potter’s vessel'],
      ['ig', 'Ị ga-eji mkpara ígwè tipịa ha', 'you will smash them with an iron rod'],
      ['jam', 'Mash dem like clay pot', 'smash them like a clay pot'],
    ],
  },
  {
    text: `So kings, wise up now; judges of the earth, take the warning and learn. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ha}}; {{sw}}—let the instruction reach every ruler.`,
    sw: [
      ['pcm', 'Kings make una wise up now', 'kings, be wise now'],
      ['yo', 'Ẹ̀yin ọba ẹ jẹ́ ọlọ́gbọ́n nísinsìnyí', 'you kings, be wise now'],
      ['de', 'Ihr Könige handelt jetzt weise', 'you kings, act wisely now'],
      ['he', 'Veata melakhim haskilu hivasru shoftei aretz', 'now kings be wise; be warned, judges of the earth'],
      ['ha', 'ya ku sarakuna ku yi hikima', 'you kings, act wisely'],
      ['sw', 'enyi wafalme kuweni na hekima', 'you kings, be wise'],
    ],
  },
  {
    text: `Serve the LORD with reverent fear, and rejoice while trembling before him. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the joy and the awe belong together—{{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'Serve God with fear rejoice with shaking', 'serve God with fear and rejoice with trembling'],
      ['yo', 'Ẹ sin Olúwa pẹ̀lú ìbẹ̀rù', 'serve the LORD with fear'],
      ['de', 'Dient dem HERRN mit Furcht und Freude', 'serve the LORD with fear and joy'],
      ['he', 'Ivdu et Adonai beyirah vegilu bireadah', 'serve the LORD with fear and rejoice with trembling'],
      ['ig', 'Jirinụ egwu jeere Onyenwe anyị ozi', 'serve the LORD with fear'],
      ['jam', 'Serve di LORD wid fear', 'serve the LORD with fear'],
    ],
  },
  {
    text: `Honor the Son with a kiss; do not wait for his anger to flare and your path to end. {{he}}. {{pcm}}; {{yo}}; {{de}}. Yet blessed—truly blessed—are all who take refuge in him. {{fr}}; {{ha}}. For real, trust him.`,
    sw: [
      ['pcm', 'Make una kiss di Son trust am', 'kiss the Son and trust him'],
      ['yo', 'Ẹ fi ẹnu kò Ọmọ náà', 'kiss the Son'],
      ['de', 'Küsst den Sohn und vertraut ihm', 'kiss the Son and trust him'],
      ['he', 'Nashku var pen yeenaf vetovedu derekh', 'kiss the son lest he be angry and you perish from the way'],
      ['fr', 'heureux ceux qui se réfugient en lui', 'blessed are those who take refuge in him'],
      ['ha', 'masu dogara gare shi masu albarka ne', 'those who trust in him are blessed'],
    ],
  },
];

writePsalmsDraft(2, rows, 'saved bible.zip Psalm 2 (twelve verses)');
