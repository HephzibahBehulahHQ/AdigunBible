import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`A man whose genitals have been crushed or cut off may not enter the LORD's assembly—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, that is the exclusion this law states. {{fr}}.`, 'Man with injured genitals no enter assembly','Ọkùnrin tí ara ìbímọ rẹ bàjẹ́ kò wọ ìpéjọ','Ein Mann mit verletzten Genitalien tritt nicht ein','Lo yavo petzua daka ukhrut shofkhah bikhal Adonai','cet homme ne peut entrer dans assemblée'],
  [`A child born from a forbidden union may not enter the LORD's assembly, even down to the tenth generation. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the rule reaches far beyond one person. {{ig}}.`, 'Child from forbidden union no enter assembly','Ọmọ tí ìbáṣepọ̀ èèwọ̀ bí kò wọ ìpéjọ','Ein Kind aus verbotener Verbindung tritt nicht ein','Lo yavo mamzer bikhal Adonai','Ọ naghị abanye n’ọgbakọ ruo ọgbọ iri'],
  [`An Ammonite or Moabite may not enter the LORD's assembly, even to the tenth generation and beyond—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the ban names both peoples. {{ha}}.`, 'Ammonite Moabite no enter God assembly','Àwọn ọmọ Ammoni àti Moabu kò wọ ìpéjọ','Ammoniter und Moabiter treten nicht zur Versammlung','Lo yavo ammoni umoavi bikhal Adonai','Ammonawa da Mowabawa ba su shiga ba'],
  [`Why? They did not meet you with bread and water on the road from Egypt; they even hired Balaam son of Beor from Pethor in Mesopotamia to curse you. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, remember the acts named. {{jam}}.`, 'Dem no bring bread water hire Balaam','Wọ́n kò mú búrẹ́dì omi wọ́n bẹ Balaamu','Sie brachten kein Brot Wasser und mieteten Bileam','Al devar asher lo kidmu etkhem balechem uvamayim','Dem hire Balaam fi curse unu'],
  [`But the LORD your God would not listen to Balaam. He flipped the curse into blessing because he loved you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, his love changed the outcome. {{fr}}.`, 'God turn curse into blessing for una','Olúwa yí èpè padà sí ìbùkún','Der HERR verwandelte Fluch in Segen','Vayahafoh Adonai Elohekha lekha et hakelalah livrakhah','Dieu a changé malédiction en bénédiction'],
  [`Do not seek their peace or prosperity throughout your days. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the command stays in force here. {{ig}}.`, 'No seek their peace or success','Má wá àlàáfíà tàbí àṣeyọrí wọn','Suche weder ihren Frieden noch ihr Wohlergehen','Lo tidrosh shelomam vetovatam kol yamekha','Unu achọla udo ma ọ bụ ọganihu ha'],
  [`Do not despise an Edomite; that people are your kin. Do not despise an Egyptian either; you lived as a foreigner in their land—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, remember both ties. {{ha}}.`, 'No hate Edomite brother nor Egyptian','Má kórìíra ọmọ Edomu tàbí ọmọ Ejibiti','Verachte Edomiter und Ägypter nicht','Lo tetaev edomi ki achikha hu','Kada ku ƙi Edomawa ko Masarawa'],
  [`Children born to Edomites or Egyptians may enter the LORD's assembly in the third generation. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the generation matters. {{jam}}.`, 'Third generation children fit enter assembly','Ọmọ ìran kẹta lè wọ ìpéjọ Olúwa','Kinder der dritten Generation dürfen eintreten','Banim asher yivaldu lahem dor shlishi yavo','Third generation pickney can join assembly'],
  [`When your camp goes out against enemies, keep away from every evil thing. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the camp's conduct matters even in war. {{fr}}.`, 'War camp stay clear from evil','Àgọ́ ogun yà kúrò nínú ibi','Das Kriegslager hält sich vom Bösen fern','Ki tetzeh machaneh al oyvekha venishmarta mikol davar ra','éloigne tout mal du camp'],
  [`If a man becomes unclean because of something happening at night, he must leave the camp and stay outside. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the boundary is temporary. {{ig}}.`, 'Night uncleanness make man leave camp','Àìmọ́ alẹ́ mú ọkùnrin jáde kúrò ní àgọ́','Nächtliche Unreinheit schickt ihn aus dem Lager','Ki yihyeh vekha ish asher lo yihyeh tahor','Ọ pụọ n’ogige n’ihi adịghị ọcha'],
  [`As evening comes, he washes with water; after sunset he may reenter the camp. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, washing and sunset both belong to the return. {{ha}}.`, 'Wash for evening return after sunset','Wẹ̀ ní alẹ́ padà lẹ́yìn ìwọ̀ oòrùn','Abends waschen nach Sonnenuntergang zurückkehren','Vehayah lifnot erev yirchatz bamayim','Ya yi wanka da yamma ya dawo'],
  [`Set aside a place outside the camp for relieving yourself. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, keep that place beyond the tents. {{jam}}.`, 'Make toilet place outside camp','Ṣe ibi ìgbẹ̀yà sí òde àgọ́','Richte einen Ort außerhalb des Lagers ein','Veyad tihyeh lekha michutz lamachaneh','Keep di place outside di camp'],
  [`Carry a digging tool with your gear. When you go outside to relieve yourself, dig, then cover what you leave. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, keep the camp clean. {{fr}}.`, 'Dig hole cover waste after toilet','Walẹ̀ kí o sì bo ìgbẹ̀ rẹ','Grabe ein Loch und decke Unrat zu','Veyated tihyeh lekha al azenecha','creuse et recouvre ce que tu laisses'],
  [`The LORD your God walks through your camp to rescue you and hand over your enemies. Keep the camp holy, so he sees no unclean thing and does not turn away—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, his presence matters here. {{ig}}.`, 'God walk camp keep am holy','Olúwa rìn ní àgọ́ ẹ jẹ́ kí ó mọ́','Der HERR geht im Lager haltet es heilig','Ki Adonai Elohekha mithalekh bekerev machanekha','Chineke na-eje n’etiti ogige unu'],
  [`Do not hand an escaped servant back to the master from whom he fled. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, do not return the person to that master. {{ha}}.`, 'No carry escaped servant back master','Má dá ìránṣẹ́ tó sá padà fún olúwa','Liefere den geflohenen Diener nicht zurück','Lo tasgir eved el adonav','Kada a mayar da bawan da ya gudu'],
  [`Let that person live among you in whichever of your towns and places they choose. Do not oppress them—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, their choice of place is named. {{jam}}.`, 'Let escaped person choose town no oppress','Jẹ́ kí ó yan ìlú má ṣe ni í lára','Lass ihn seinen Wohnort wählen bedrücke ihn nicht','Imkha yeshev bekirbekha bamakom asher yivchar','Let dem choose place nuh oppress'],
  [`No Israelite woman or man is to become a cult prostitute. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the rule names both women and men. {{es}}.`, 'No woman man become shrine prostitute','Obìnrin tàbí ọkùnrin má ṣe iṣẹ́ àgbèrè ilé òrìṣà','Frau und Mann sollen keine Kultprostitution ausüben','Lo tihyeh kedeshah mibnot Yisrael velo yihyeh kadesh','ninguna mujer ni hombre debe prostituirse en culto'],
  [`Do not bring a prostitute's fee or the price of a dog into the LORD's house to pay a vow. Both are detestable to him—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the source of vow money matters. {{sw}}.`, 'No bring prostitution pay for vow','Má mú owó iṣẹ́ àgbèrè wá fún ẹ̀jẹ̀','Bring keinen Prostitutionslohn für ein Gelübde','Lo tavi etnan zonah umechir kelev beit Adonai','usilete ujira wa ukahaba kwa nadhiri'],
  [`Do not charge a fellow Israelite interest, whether on money, food, or anything else lent. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the ban covers every kind of loan.`, 'No charge brother interest for loan','Má gba èlé lọ́wọ́ arákùnrin rẹ','Verlange keine Zinsen von deinem Bruder','Lo tashikh leachikha neshekh kesef neshekh okhel'],
  [`You may charge interest to a foreigner, but not to a fellow Israelite. The LORD your God will bless the work of your hands in the land you take—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the two cases differ.`, 'Foreigner interest fit brother interest no','Àlejò lè san èlé arákùnrin má san','Von Fremden Zinsen vom Bruder keine','Lanokhri tashikh uleachikha lo tashikh'],
  [`Make a vow to the LORD your God? Pay it without delay. He will require it of you, and leaving it unpaid becomes sin—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, keep your promise.`, 'Vow to God pay am quick','Ṣe ẹ̀jẹ̀ fún Olúwa san án kánkán','Erfülle dein Gelübde vor Gott ohne Verzug','Ki tidor neder laAdonai Elohekha lo teakher leshalmo'],
  [`If you choose not to make a vow, you have not sinned. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, no vow means no unpaid vow.`, 'No vow no sin for you','Bí o kò ṣe ẹ̀jẹ̀ ẹ̀ṣẹ̀ kò sí','Ohne Gelübde liegt keine Sünde vor','Vekhi techdal lindor lo yihyeh vekha chet'],
  [`What comes out of your mouth as a freewill vow to the LORD your God, do it. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, spoken promises count.`, 'Do wetin you promise God mouth','Ṣe ohun tí ẹnu rẹ ṣèlérí fún Olúwa','Halte und erfülle dein ausgesprochenes Gelübde','Motza sefatekha tishmor veasita'],
  [`Enter your neighbor's vineyard? Eat grapes until satisfied, but do not load any into your container. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, eat there without packing a harvest.`, 'Chop grapes there no fill basket','Jẹ èso àjàrà má kó sínú àpò','Iss Trauben fülle keinen Behälter','Ki tavo bekerem reekha veakhalta anavim'],
  [`Walk through your neighbor's standing grain? Pluck ears by hand, but do not swing a sickle over that crop. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the hand is allowed; the sickle is not.`, 'Pluck grain hand no use sickle','Fi ọwọ́ já ọkà má lo dòjé','Pflücke Ähren mit Hand nicht Sichel','Ki tavo bekamat reekha vekatafta melilot'],
];

// Make the switches participate in each sentence, leaving this chapter a
// draft until each hover meaning receives phrase-level language review.
const woven = [
  `This assembly boundary is severe: {{he}}. {{pcm}}; {{yo}} and {{de}}. That is the exclusion stated here, seriously. {{fr}}.`,
  `For a child from the named forbidden union, {{he}}; {{pcm}}, {{yo}}, {{de}}. Even the tenth generation is covered, for real. {{ig}}.`,
  `For Ammonites and Moabites, {{he}}: {{pcm}}, {{yo}}, {{de}}. The ban extends past the tenth generation, seriously. {{ha}}.`,
  `Why? {{he}}—{{pcm}} and {{yo}}; {{de}}. They withheld food and water on the Egypt road and hired Balaam son of Beor from Pethor in Mesopotamia to curse you, no cap. {{jam}}.`,
  `But the LORD would not listen to Balaam: {{he}}, {{pcm}}; {{yo}} and {{de}}. He loved you and turned that curse into blessing, for real. {{fr}}.`,
  `So {{he}}—{{pcm}}, {{yo}}, {{de}}. Do not seek their peace or prosperity through your days, seriously. {{ig}}.`,
  `Yet {{he}}: {{pcm}}; {{yo}} and {{de}}. Edom is your kin, and Egypt housed you as a foreigner; remember both, for real. {{ha}}.`,
  `Their children, {{he}}, {{pcm}}: {{yo}}, {{de}}. The third generation may enter the LORD's assembly, no cap. {{jam}}.`,
  `When {{he}}, {{pcm}}—{{yo}}, {{de}}. A war camp must stay clear of evil, for real. {{fr}}.`,
  `If someone becomes unclean at night, {{he}}. {{pcm}}; {{yo}} and {{de}}. He stays outside the camp until the appointed return, seriously. {{ig}}.`,
  `At evening, {{he}}; {{pcm}}, {{yo}}, {{de}}. Water first, sunset next, then reentry, for real. {{ha}}.`,
  `Make a place {{he}}; {{pcm}}, {{yo}}, {{de}}. Relieve yourself outside the tents, no cap. {{jam}}.`,
  `Carry a tool: {{he}}; {{pcm}}, {{yo}}, {{de}}. Dig outside the camp and cover what you leave, for real. {{fr}}.`,
  `The LORD {{he}} to rescue you and give enemies over. {{pcm}}; {{yo}}, {{de}}. Keep the camp holy so he does not turn away, seriously. {{ig}}.`,
  `If a servant escapes to you, {{he}}. {{pcm}}; {{yo}} and {{de}}. Do not send that person back to the master they fled, for real. {{ha}}.`,
  `Instead, {{he}}: {{pcm}}, {{yo}}, {{de}}. Let the person choose a town among you, and do not oppress them, no cap. {{jam}}.`,
  `For Israelite women and men, {{he}}: {{pcm}}, {{yo}}, {{de}}. Neither may serve as a cult prostitute, seriously. {{es}}.`,
  `Do not fund a vow at the LORD's house with {{he}}; {{pcm}}, {{yo}}, {{de}}. A prostitute's fee or a dog's price is detestable to him, for real. {{sw}}.`,
  `With a fellow Israelite, {{he}}: {{pcm}}, {{yo}}, {{de}}. No interest on money, food, or anything else lent, no cap.`,
  `The distinction is {{he}}: {{pcm}}, {{yo}}, {{de}}. Interest may come from a foreigner, not your own kin; the LORD blesses your work in the land, for real.`,
  `If you vow to the LORD, {{he}}; {{pcm}}, {{yo}}, {{de}}. Pay promptly—he will require it, and delay becomes sin, seriously.`,
  `But {{he}}: {{pcm}}, {{yo}}, {{de}}. Choosing no vow brings no sin, no cap.`,
  `Once your mouth makes a freewill vow, {{he}}. {{pcm}}; {{yo}}, {{de}}. Do what you promised the LORD, for real.`,
  `In your neighbor's vineyard, {{he}}: {{pcm}}, {{yo}}, {{de}}. Eat grapes until satisfied, but pack none to take away, no cap.`,
  `In your neighbor's standing grain, {{he}}: {{pcm}}, {{yo}}, {{de}}. Pluck by hand; do not swing a sickle over their crop, for real.`,
];
if (woven.length !== data.length) throw new Error('One woven template is required per verse');
data.forEach((row, index) => { row[0] = woven[index]; });

const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'a man with the named genital injury may not enter the assembly',
  'a child from a forbidden union may not enter the assembly',
  'Ammonites and Moabites may not enter the assembly',
  'they withheld food and water and hired Balaam to curse Israel',
  'the LORD changed the curse into a blessing',
  'do not seek their peace or prosperity',
  'do not despise Edomites or Egyptians',
  'their children may enter in the third generation',
  'keep evil away from the war camp',
  'a man made unclean at night stays outside the camp',
  'wash in the evening and return after sunset',
  'set a place outside the camp for relieving yourself',
  'dig and cover your waste outside the camp',
  'the LORD walks in the camp, so keep it holy',
  'do not return the escaped servant to his master',
  'let the escaped person live where they choose without oppression',
  'women and men of Israel must not become cult prostitutes',
  'do not bring prostitution earnings as payment for a vow',
  'do not charge a fellow Israelite interest on loans',
  'interest may be charged to a foreigner, not a fellow Israelite',
  'pay a vow made to the LORD without delay',
  'not making a vow is not a sin',
  'fulfill a freewill vow spoken to the LORD',
  'eat grapes in the vineyard but do not carry any away',
  'pluck grain by hand but do not use a sickle',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  const meaning = meanings[index];
  return {text,sw:[['pcm',pcm,meaning],['yo',yo,meaning],['de',de,meaning],['he',he,meaning],...(language?[[language,extra,meaning]]:[])]};
});
saveDeuteronomyDraft(23, rows);
