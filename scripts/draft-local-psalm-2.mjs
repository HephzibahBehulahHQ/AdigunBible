import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `Hold up—{{pcm}}? {{yo}} while {{fr}}; {{de}}. {{he}}—for real, all that fury has nothing to show.`,
    sw: [
      ['pcm', 'Nations dey vex for nothing', 'nations rage for nothing'],
      ['yo', 'àwọn ènìyàn ń pète asán', 'the peoples plot emptiness'],
      ['de', 'Ihre Pläne führen ins Leere', 'their plans lead nowhere'],
      ['he', 'Lamah rageshu goyim uleumim yehgu rik', 'why do nations rage and peoples plot emptiness'],
      ['fr', 'les peuples complotent en vain', 'the peoples plot in vain'],
    ],
  },
  {
    text: `Earth's kings take their places—{{he}}. {{yo}} while {{de}}; {{pcm}}, with {{ig}} in that same huddle. No cap, the rulers choose the LORD and his anointed as their targets together.`,
    sw: [
      ['pcm', 'Na God anointed dem target', 'God’s anointed is their target'],
      ['yo', 'Àwọn ọba ilẹ̀ dìde sí Olúwa', 'the kings of earth rise against the LORD'],
      ['de', 'Die Herrscher planen gemeinsam gegen ihn', 'the rulers plot together against him'],
      ['he', 'Yityatzevu malchei eretz veroznim nosdu yachad', 'the kings of earth take position and rulers conspire together'],
      ['ig', 'Ndị eze jikọtara ọnụ imegide Onyenweanyị', 'the kings unite against the LORD'],
    ],
  },
  {
    text: `The rulers voice one defiant plan: “{{pcm}}; {{yo}}, {{de}}—{{he}}.” {{ha}}; for real, they want every bond gone.`,
    sw: [
      ['pcm', 'Make we break their rope', 'let us break their cords'],
      ['yo', 'Ẹ jẹ́ kí a já ìdè wọn', 'let us break their bonds'],
      ['de', 'ihre Stricke von uns werfen', 'throw their cords off us'],
      ['he', 'Nenatkah et mosroteimo venashlikha mimenu avoteimo', 'let us break their restraints and cast away their cords'],
      ['ha', 'mu yanke igiyoyin su', 'let us cut their cords'],
    ],
  },
  {
    text: `The one seated in heaven, {{yo}}, answers with a laugh—{{pcm}}. {{he}}; {{de}} while {{jam}}. No cap, their challenge does not move his throne.`,
    sw: [
      ['pcm', 'God wey dey heaven dey laugh', 'God enthroned in heaven laughs'],
      ['yo', 'Ẹni tí ó jókòó ní ọ̀run rẹ́rìn', 'the one seated in heaven laughs'],
      ['de', 'Er verspottet ihren großen Aufstand', 'he mocks their great uprising'],
      ['he', 'Yoshev bashamayim yischak Adonai yilag lamo', 'the one seated in heaven laughs; the Lord mocks them'],
      ['jam', 'Di Lord laugh at dem', 'the Lord laughs at them'],
    ],
  },
  {
    text: `Then {{he}}: {{pcm}} and {{yo}}. {{de}}. He speaks {{fr}}, leaving them {{es}}. For real, his fierce warning shakes them.`,
    sw: [
      ['pcm', 'E go talk to dem with vex', 'he will speak to them in anger'],
      ['yo', 'Olúwa bá wọn sọ̀rọ̀ nínú ìbínú', 'the LORD speaks to them in anger'],
      ['de', 'sein Zorn erschreckt die Herrscher', 'his anger terrifies the rulers'],
      ['he', 'Az yedaber eleimo veapo uvacharono yevahalemo', 'then he speaks in anger and terrifies them in fury'],
      ['fr', 'avec colère', 'with anger'],
      ['es', 'llenos de espanto', 'filled with terror'],
    ],
  },
  {
    text: `The LORD answers the revolt himself: “{{he}}—{{pcm}}, {{yo}} {{de}}.” {{ig}}. No cap, the king is established on his holy hill.`,
    sw: [
      ['pcm', 'Na my own king', 'it is my own king'],
      ['yo', 'mo fi sí Síónì', 'I placed him on Zion'],
      ['de', 'auf meinem heiligen Berg', 'on my holy hill'],
      ['he', "Va'ani nasakhti malki al Tziyon", 'I have installed my king on Zion'],
      ['ig', 'Etinyela m eze m na Zaịọn', 'I have set my king on Zion'],
    ],
  },
  {
    text: `The king says, {{de}}: “{{he}}—{{pcm}}, {{yo}}.” {{ha}}; {{jam}}. For real, this is the LORD's decree: the Son is begotten today.`,
    sw: [
      ['pcm', 'Na my Son you be today', 'you are my Son today'],
      ['yo', 'lónìí mo bí ọ', 'today I have begotten you'],
      ['de', 'Ich verkünde den Beschluss', 'I proclaim the decree'],
      ['he', 'Asappera el chok Adonai amar elai beni ata ani hayom yelidtikha', 'I recount the decree: the LORD said to me, you are my son; today I begot you'],
      ['ha', 'kai ɗana ne yau na haife ka', 'you are my son; today I have begotten you'],
      ['jam', 'Yuh a mi Son today', 'you are my Son today'],
    ],
  },
  {
    text: `The LORD says, “{{pcm}}—{{yo}}—{{de}}.” {{he}}: even earth's farthest edges become the king's possession. {{fr}}, for real; no horizon is left out.`,
    sw: [
      ['pcm', 'Ask me I go give nations', 'ask me and I will give nations'],
      ['yo', 'orílẹ̀ èdè yóò jẹ́ ogún rẹ', 'nations will be your inheritance'],
      ['de', 'bis an die Enden der Erde', 'to the ends of the earth'],
      ['he', 'Sheal mimeni veetena goyim nachalatekha', 'ask of me and I will give nations as your inheritance'],
      ['fr', 'demande-moi les nations en héritage', 'ask me for the nations as inheritance'],
    ],
  },
  {
    text: `“{{pcm}}—{{yo}}, {{de}}.” {{he}}; {{ig}}, {{jam}}. For real, the clay does not survive that iron blow.`,
    sw: [
      ['pcm', 'Iron rod dey your hand', 'the iron rod is in your hand'],
      ['yo', 'ìwọ yóò fọ́ wọn', 'you will break them'],
      ['de', 'wie Töpferware zerschmetterst du sie', 'like pottery you shatter them'],
      ['he', 'Teroem beshevet barzel kikhli yotzer', 'you break them with an iron rod like a potter’s vessel'],
      ['ig', 'Ị ga-eji mkpara ígwè tipịa ha', 'you will smash them with an iron rod'],
      ['jam', 'Mash dem like clay pot', 'smash them like a clay pot'],
    ],
  },
  {
    text: `{{pcm}}. Judges of the earth, {{yo}}; {{de}}. {{he}}—{{ha}}, {{sw}}. For real, heed the warning now.`,
    sw: [
      ['pcm', 'Kings make una wise up now', 'kings, be wise now'],
      ['yo', 'ẹ̀yin adájọ́ ilẹ̀ gba ìkìlọ̀', 'you judges of earth, receive warning'],
      ['de', 'jetzt lasst euch unterweisen', 'now let yourselves be instructed'],
      ['he', 'Veata melakhim haskilu hivasru shoftei aretz', 'now kings be wise; be warned, judges of the earth'],
      ['ha', 'ya ku sarakuna ku yi hikima', 'you kings, act wisely'],
      ['sw', 'enyi wafalme kuweni na hekima', 'you kings, be wise'],
    ],
  },
  {
    text: `{{yo}} and {{de}}—{{pcm}}. {{he}}; {{ig}}, {{jam}}. For real, joy and reverence belong together before the LORD.`,
    sw: [
      ['pcm', 'Joy dey inside holy fear too', 'joy belongs even within holy fear'],
      ['yo', 'Ẹ sin Olúwa pẹ̀lú ìbẹ̀rù', 'serve the LORD with fear'],
      ['de', 'jubelt mit ehrfürchtigem Zittern', 'rejoice with reverent trembling'],
      ['he', 'Ivdu et Adonai beyirah vegilu bireadah', 'serve the LORD with fear and rejoice with trembling'],
      ['ig', 'Jirinụ egwu jeere Onyenwe anyị ozi', 'serve the LORD with fear'],
      ['jam', 'Serve di LORD wid fear', 'serve the LORD with fear'],
    ],
  },
  {
    text: `Honor the Son: {{pcm}}, {{yo}}—{{de}}; {{he}}. Yet {{fr}} and {{ha}}. For real, blessed is everyone who takes refuge in him.`,
    sw: [
      ['pcm', 'Kiss di Son honor am', 'kiss the Son and honor him'],
      ['yo', 'ẹ fi ẹnu kò Ọmọ', 'kiss the Son'],
      ['de', 'bevor sein Zorn entbrennt', 'before his anger flares'],
      ['he', 'Nashku var pen yeenaf vetovedu derekh', 'kiss the son lest he be angry and you perish from the way'],
      ['fr', 'heureux ceux qui se réfugient en lui', 'blessed are those who take refuge in him'],
      ['ha', 'masu dogara gare shi masu albarka ne', 'those who trust in him are blessed'],
    ],
  },
];

writePsalmsDraft(2, rows, 'saved bible.zip Psalm 2 (twelve verses)');
