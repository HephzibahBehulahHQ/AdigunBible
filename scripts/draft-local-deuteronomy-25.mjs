import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`When two people bring a dispute to court, the judges must hear it and clear the one in the right while condemning the one in the wrong—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, judgment must distinguish them. {{fr}}.`, 'Judge clear right person condemn wrong','Onídàájọ́ dá olódodo sílẹ̀ dá ẹni búburú lẹ́bi','Richter sprechen Gerechte frei verurteilen Schuldige','Vehitzdiku et hatzadik vehirshiu et harasha','acquitte le juste condamne le coupable'],
  [`If the guilty person deserves a beating, the judge has him lie down and orders a measured number of blows in his presence, matched to the offense. {{he}}; {{pcm}}; {{yo}}; {{de}}. This penalty has a count, for real. {{ig}}.`, 'Judge count blows fit the offense','Onídàájọ́ ka ìlù gẹ́gẹ́ bí ẹ̀ṣẹ̀','Der Richter bestimmt Schläge nach dem Vergehen','Vehayah im bin hakot harasha','A na-akụ ya dịka mmejọ ya si dị'],
  [`Forty blows are the ceiling; do not go past it. More would degrade your fellow Israelite before your eyes—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the limit stays firm. {{ha}}.`, 'Forty lashes max no pass am','Ìlù ogójì ni òpin má kọjá','Vierzig Schläge höchstens niemals mehr','Arbaim yakenu lo yosif','Kada a wuce bulala arba’in'],
  [`Do not muzzle an ox while it treads out grain. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, let the working animal eat. {{jam}}.`, 'No cover ox mouth while threshing','Má di ẹnu akọmalu nígbà ìpakà','Binde dem dreschenden Ochsen das Maul nicht','Lo tachsom shor bedisho','Nuh muzzle ox while it tread grain'],
  [`When brothers live together and one dies without a child, his widow is not to marry an outsider; the surviving brother takes her as wife and carries out a brother's duty. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the family line is at stake. {{fr}}.`, 'Brother marry widow if no child','Arákùnrin fẹ́ opó arákùnrin tí kò ní ọmọ','Der Bruder heiratet die kinderlose Witwe','Ki yeshvu achim yachdav umet echad mehem','le frère épouse la veuve sans enfant'],
  [`The first son she bears is counted under the dead brother's name, so that his name does not vanish from Israel. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the law preserves that name. {{ig}}.`, 'First son carry dead brother name','Akọ́bí gba orúkọ arákùnrin tó kú','Der Erstgeborene trägt den Namen des Toten','Vehayah habekhor asher teled yakum al shem achiv hamet','Nwa mbụ ga-eburu aha nwanne nwụrụ'],
  [`If the surviving brother refuses to marry the widow, she goes to the town gate and tells the elders he will not carry on his brother's name. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, she may state his refusal publicly. {{ha}}.`, 'Widow tell elders brother refuse duty','Opó sọ fún àgbà pé arákùnrin kọ̀','Die Witwe meldet seine Weigerung den Ältesten','Veim lo yachpotz haish lakachat et yevimto','Matar ta shaida kin yarda ga dattawa'],
  [`The elders call the man and speak with him. If he still says, “I do not want to marry her,” the refusal stands—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, they hear it from him. {{jam}}.`, 'Elders call man he still refuse','Àwọn àgbà pe ọkùnrin ó tún kọ̀','Die Ältesten rufen ihn er weigert sich','Vekareu lo ziknei iro vedibru elav','Elders call him hear him refusal'],
  [`Before the elders, the widow pulls off his sandal, spits in his face, and says, “That is what happens to the man who will not build his brother's house.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the public sign names the refusal. {{fr}}.`, 'Widow remove sandal spit before elders','Opó yọ bàtà rẹ̀ tú itọ́ sí ojú','Die Witwe zieht Sandale aus und spuckt','Vehaletzah naalo meal raglo veyarkah befanav','elle retire sa sandale et crache'],
  [`From then on, Israel calls his family “the house of the man whose sandal was removed.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the name remembers that moment. {{ig}}.`, 'House of sandal removed na name','Ilé ẹni tí a yọ bàtà rẹ̀','Haus des Mannes mit ausgezogenem Schuh','Vnikra shemo beYisrael beit chalutz hanaal','A kpọrọ ụlọ ya ụlọ akpụkpọ ụkwụ'],
  [`If two men are fighting and one man's wife reaches in to rescue her husband by grabbing the other man's genitals, the law names that act—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the case is specific. {{ha}}.`, 'Wife grab other man genitals fight','Aya di ẹ̀yà ara ọkùnrin mìíràn mú','Die Frau greift beim Kampf seine Genitalien','Ki yinatzu anashim yachdav ish veachiv','Matar ta kama al’aurar ɗayan mutum'],
  [`The sentence is to cut off her hand; do not let pity change it. {{he}}; {{pcm}}; {{yo}}; {{de}}. This is a severe penalty, for real. {{jam}}.`, 'Cut her hand no pity sentence','Gé ọwọ́ rẹ̀ má ṣe ṣàánú','Schneide ihre Hand ab ohne Nachsicht','Vekatzotah et kapah lo tachos einekha','Di sentence cut off her hand'],
  [`Do not carry two different weights in your bag, one large and one small, to cheat in trade. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, use an honest weight. {{fr}}.`, 'No carry big small cheating weights','Má ní òṣùwọ̀n ńlá àti kékeré','Trage keine großen und kleinen Betrugsgewichte','Lo yihyeh lekha bekisekha even vaaven gedolah uktanah','ne garde pas deux poids trompeurs'],
  [`Do not keep two different measuring containers in your house, one large and one small. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the same honesty belongs at home. {{ig}}.`, 'No keep two different cheating measures','Má ní ìwọ̀n ńlá àti kékeré','Bewahre keine großen und kleinen Falschmaße','Lo yihyeh lekha beveitekha eifah veeifah gedolah uktanah','Ejila ihe atụ abụọ ghọgbuo mmadụ'],
  [`Use a full, fair weight and a full, fair measure. Then your days may be long in the land the LORD your God gives you—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, deal straight. {{ha}}.`, 'Use correct weight and honest measure','Lo òṣùwọ̀n òdodo àti ìwọ̀n pípé','Benutze volle gerechte Gewichte und Maße','Even shlemah vatzedek yihyeh lakh','Yi amfani da ma’auni na gaskiya'],
  [`Everyone who cheats like that, everyone who acts unjustly, is detestable to the LORD your God. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, fraud is not small to him. {{jam}}.`, 'God hate people wey cheat others','Olúwa kórìíra ẹni tó ń ṣe èrú','Der HERR verabscheut betrügerisches Handeln','Ki toavat Adonai Elohekha kol oseh eleh','God nuh like cheating people'],
  [`Remember what Amalek did to you on the road after you came out of Egypt. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, do not wipe that attack from memory. {{es}}.`, 'Remember Amalek attack after Egypt','Rántí ohun tí Amaleki ṣe lẹ́yìn Ejibiti','Denke an Amaleks Angriff nach Ägypten','Zakhor et asher asah lekha Amalek','recuerda lo que Amalec te hizo'],
  [`They hit the stragglers at your rear, the weak ones, while you were tired and worn down. Amalek showed no fear of God—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the attack targeted the vulnerable. {{sw}}.`, 'Amalek attack weak tired people behind','Amaleki kọlu àwọn aláìlera tó ń tẹ̀lé','Amalek griff erschöpfte Schwache hinten an','Asher karkha baderekh vayezanev bekha kol hanecheshalim','walishambulia waliochoka nyuma ya kundi'],
  [`When the LORD your God gives you rest from enemies all around in the land he gives as an inheritance, blot Amalek's memory from under heaven. Do not forget—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the command links rest with remembrance.`, 'When God give rest erase Amalek memory','Nígbà ìsinmi pa ìrántí Amaleki rẹ́','Nach der Ruhe tilge Amaleks Andenken','Timcheh et zekher Amalek mitachat hashamayim lo tishkach'],
];

// Integrate the switches into the narrated action. Translation glosses remain
// draft summaries until independently checked phrase by phrase.
const woven = [
  `When a dispute comes before judges, {{he}}: {{pcm}}, {{yo}}, {{de}}. Clear the one in the right and condemn the one in the wrong, for real. {{fr}}.`,
  `If the guilty person deserves blows, {{he}}; {{pcm}}, {{yo}}, {{de}}. The judge has him lie down and counts a penalty matching the offense, seriously. {{ig}}.`,
  `But {{he}}: {{pcm}}, {{yo}}, {{de}}. Forty blows is the ceiling; more would degrade your fellow Israelite, no cap. {{ha}}.`,
  `For the ox threshing grain, {{he}}: {{pcm}}, {{yo}}, {{de}}. Let the working animal eat, for real. {{jam}}.`,
  `If brothers share a home and one dies childless, {{he}}; {{pcm}}, {{yo}}, {{de}}. His widow does not marry an outsider; the surviving brother carries that family duty, seriously. {{fr}}.`,
  `Her first son {{he}}: {{pcm}}, {{yo}}, {{de}}. Count him under the dead brother's name so that name stays in Israel, no cap. {{ig}}.`,
  `If the surviving brother refuses, {{he}}; {{pcm}}, {{yo}}, {{de}}. The widow tells the elders at the town gate that he will not carry on his brother's name, for real. {{ha}}.`,
  `The elders {{he}}; {{pcm}}, {{yo}}, {{de}}. They speak with him, and if he still refuses to marry her, they hear that refusal directly, no cap. {{jam}}.`,
  `Then before those elders, {{he}}: {{pcm}}, {{yo}}, {{de}}. The widow removes his sandal, spits in his face, and names his refusal to build his brother's house, seriously. {{fr}}.`,
  `After that, {{he}}: {{pcm}}, {{yo}}, {{de}}. Israel remembers him as the house of the man whose sandal was removed, for real. {{ig}}.`,
  `When two men fight, {{he}}; {{pcm}}, {{yo}}, {{de}}. One man's wife reaches to save him by seizing the other's genitals; the law names this precise act, seriously. {{ha}}.`,
  `The penalty is {{he}}: {{pcm}}, {{yo}}, {{de}}. Her hand is cut off; pity does not change that severe sentence, seriously. {{jam}}.`,
  `For trade, {{he}}: {{pcm}}, {{yo}}, {{de}}. Do not carry large and small weights to cheat, no cap. {{fr}}.`,
  `And at home, {{he}}: {{pcm}}, {{yo}}, {{de}}. No two unequal measuring containers to rig the exchange, for real. {{ig}}.`,
  `Instead, {{he}}: {{pcm}}, {{yo}}, {{de}}. Use a full fair weight and measure so your days may be long in the LORD's land, no cap. {{ha}}.`,
  `For the LORD, {{he}}: {{pcm}}, {{yo}}, {{de}}. Cheating and every unjust act are detestable to him, seriously. {{jam}}.`,
  `Remember {{he}}—{{pcm}}, {{yo}}, {{de}}. Amalek's attack after Egypt must stay in Israel's memory, for real. {{es}}.`,
  `They struck {{he}}: {{pcm}}, {{yo}}, {{de}}. Israel was exhausted, and Amalek targeted the weak at the rear without fearing God, seriously. {{sw}}.`,
  `When the LORD grants rest from surrounding enemies in the promised land, {{he}}: {{pcm}}, {{yo}}, {{de}}. Blot out Amalek's memory from under heaven; do not forget, seriously.`,
];
if (woven.length !== data.length) throw new Error('One woven template is required per verse');
data.forEach((row, index) => { row[0] = woven[index]; });

const refined = new Map([
  [1, {text: `When {{pcm}}, judges {{he}}: {{yo}} {{de}}. The court must tell right from wrong, for real. {{fr}}.`,
    sw: [['pcm','two people carry matter go court','two people bring a dispute to court'],['he','Vehitzdiku et hatzadik vehirshiu et harasha','clear the righteous and condemn the wicked'],['yo','dá olódodo náà sílẹ̀','acquit the one in the right'],['de','und verurteilt den Schuldigen','and condemn the guilty']] }],
  [2, {text: `If {{he}}, {{pcm}}; {{yo}} {{de}}. The blows must fit the offense and be counted, seriously. {{ig}}.`,
    sw: [['he','Vehayah im bin hakot harasha','if the guilty person deserves blows'],['pcm','judge make am lie down','the judge makes him lie down'],['yo','ka ìlù gẹ́gẹ́ bí ẹ̀ṣẹ̀','count blows according to the offense'],['de','in seiner Gegenwart vollziehen','administer them in his presence']] }],
  [3, {text: `For the penalty, {{he}}: {{pcm}}. {{yo}}, {{de}}. Do not degrade your fellow Israelite, seriously. {{ha}}.`,
    sw: [['he','Arbaim yakenu lo yosif','forty blows, and no more'],['pcm','forty na final limit','forty is the final limit'],['yo','má fi ìlù pọ̀ sí i','do not add more blows'],['de','sonst wird dein Bruder entehrt','otherwise your brother is dishonored']] }],
  [4, {text: `For the working ox, {{he}}: {{pcm}}, {{yo}}—{{de}}. Let it eat while threshing, for real. {{jam}}.`,
    sw: [['he','Lo tachsom shor bedisho','do not muzzle an ox while it threshes'],['pcm','ox dey tread grain','the ox is treading grain'],['yo','jẹ́ kí ó jẹun','let it eat'],['de','binde das Maul nicht zu','do not bind its mouth shut']] }],
  [5, {text: `If {{he}} and {{pcm}}, {{yo}}; {{de}}. The surviving brother has a family duty, seriously. {{fr}}.`,
    sw: [['he','Ki yeshvu achim yachdav umet echad mehem','if brothers live together and one dies'],['pcm','dead brother no get pikin','the dead brother has no child'],['yo','opó náà má fẹ́ àlejò','the widow must not marry an outsider'],['de','sein Bruder übernimmt die Ehepflicht','his brother takes up the marriage duty']] }],
  [6, {text: `When {{he}}, {{pcm}} so {{yo}} {{de}}. His first son preserves the dead brother's name in Israel, no cap. {{ig}}.`,
    sw: [['he','Vehayah habekhor asher teled','the firstborn son whom she bears'],['pcm','first son carry dead brother name','the first son carries the dead brother’s name'],['yo','kí orúkọ rẹ má bàjẹ́','so his name does not disappear'],['de','in Israel weiter lebendig bleibt','remains alive in Israel']] }],
  [7, {text: `If {{he}}, the {{pcm}} and {{yo}}: {{de}}. She can bring that refusal before the town elders, for real. {{ha}}.`,
    sw: [['he','Veim lo yachpotz haish lakachat et yevimto','if the man does not wish to take his brother’s widow'],['pcm','widow go town gate','the widow goes to the town gate'],['yo','ó sọ fún àwọn àgbà','she tells the elders'],['de','er weigert sich den Namen fortzuführen','he refuses to preserve the brother’s name']] }],
  [8, {text: `Then {{he}}: {{pcm}}. He still says, “{{de}}”; {{yo}}. The elders hear the refusal directly, no cap. {{jam}}.`,
    sw: [['he','Vekareu lo ziknei iro vedibru elav','his town elders summon and speak to him'],['pcm','dem call am come','they call him to come'],['de','ich will sie nicht nehmen','I do not want to marry her'],['yo','ó tún kọ̀ láti fẹ́ ẹ','he still refuses to marry her']] }],
  [9, {text: `Before the elders, {{he}}: {{pcm}}, {{yo}}. Then she declares, “{{de}}.” This is public, seriously. {{fr}}.`,
    sw: [['he','Vehaletzah naalo meal raglo veyarkah befanav','she removes his sandal and spits in his face'],['pcm','widow pull sandal comot','the widow pulls off his sandal'],['yo','ó tú itọ́ sí ojú rẹ̀','she spits in his face'],['de','der das Haus des Bruders nicht baut','the one who does not build his brother’s house']] }],
  [10, {text: `After that, {{he}}—{{pcm}}: {{yo}}. {{de}}. Israel remembers his refusal in the family name, for real. {{ig}}.`,
    sw: [['he','Vnikra shemo beYisrael beit chalutz hanaal','he is named in Israel the house of the removed sandal'],['pcm','people remember dat house','people remember that household'],['yo','ilé ẹni tí a yọ bàtà','the house of the man whose sandal was removed'],['de','sein Name bleibt in Israel','his name remains in Israel']] }],
  [11, {text: `If {{he}}, a {{pcm}} and {{de}}; {{yo}}. She reaches to save her husband by grabbing the other man's genitals, seriously. {{ha}}.`,
    sw: [['he','Ki yinatzu anashim yachdav ish veachiv','if two men fight with one another'],['pcm','wife wan save her husband','a wife wants to save her husband'],['de','während des Kampfes eingreifen','intervene during the fight'],['yo','ó di ẹ̀yà ara ẹni kejì mú','she grabs the other man’s genitals']] }],
  [12, {text: `The sentence says {{he}}: {{pcm}}; {{yo}}, {{de}}. This is a severe penalty, seriously. {{jam}}.`,
    sw: [['he','Vekatzotah et kapah lo tachos einekha','cut off her hand; do not let your eye pity her'],['pcm','cut off her hand','cut off her hand'],['yo','má ṣe ṣàánú rẹ̀','do not pity her'],['de','dieses Urteil bleibt bestehen','this judgment stands']] }],
  [13, {text: `In your trade bag, {{he}}—{{pcm}} {{yo}} {{de}}. Use one honest standard, no cap. {{fr}}.`,
    sw: [['he','Lo yihyeh lekha bekisekha even vaaven gedolah uktanah','do not carry both large and small weights in your bag'],['pcm','big one small one','one large and one small weight'],['yo','ní inú àpò rẹ̀','inside your bag'],['de','zum Betrug beim Handel','to cheat in trade']] }],
  [14, {text: `And at home, {{he}}: {{pcm}}, {{yo}} {{de}}. Do not rig the measuring containers, for real. {{ig}}.`,
    sw: [['he','Lo yihyeh lekha beveitekha eifah veeifah gedolah uktanah','do not keep large and small measures in your house'],['pcm','different measure for house','different measures in the house'],['yo','ìwọ̀n ńlá àti kékeré','a large and small measure'],['de','für denselben Handel benutzen','used for the same trade']] }],
  [15, {text: `Instead, {{he}} and {{pcm}}, {{yo}} {{de}}. Fair measures belong in the LORD's land, no cap. {{ha}}.`,
    sw: [['he','Even shlemah vatzedek yihyeh lakh','you shall have a complete and just weight'],['pcm','measure am honest honest','measure it honestly'],['yo','kí ọjọ́ rẹ lè gùn','so your days may be long'],['de','in dem Land des HERRN','in the LORD’s land']] }],
  [16, {text: `Because {{he}}: {{pcm}} and {{yo}}—{{de}}. Fraud and injustice are detestable to the LORD, seriously. {{jam}}.`,
    sw: [['he','Ki toavat Adonai Elohekha kol oseh eleh','everyone doing these things is detestable to the LORD'],['pcm','cheat people no dey okay','cheating people is not right'],['yo','ẹni tí ń ṣe àìṣòdodo','a person acting unjustly'],['de','der HERR verabscheut Betrug','the LORD detests fraud']] }],
  [17, {text: `Remember {{he}} {{yo}} {{pcm}}; {{de}}. Do not erase that attack from memory, for real. {{es}}.`,
    sw: [['he','Zakhor et asher asah lekha Amalek','remember what Amalek did to you'],['yo','ní ọ̀nà tí ẹ ń lọ','on the road you traveled'],['pcm','after una comot from Egypt','after you came out of Egypt'],['de','vergesst diesen Angriff nicht','do not forget this attack']] }],
  [18, {text: `They {{he}}—{{pcm}} {{yo}}, {{de}}. Amalek struck the exhausted rear without fearing God, seriously. {{sw}}.`,
    sw: [['he','Asher karkha baderekh vayezanev bekha kol hanecheshalim','they attacked your stragglers on the road'],['pcm','dem strike weak ones behind','they struck weak people at the rear'],['yo','nígbà tí ẹ rẹ̀','when you were tired'],['de','ohne Furcht vor Gott','without fear of God']] }],
  [19, {text: `When {{pcm}} {{yo}}, {{he}}—{{de}}. The LORD grants rest from enemies in the promised land; do not forget, seriously.`,
    sw: [['pcm','when God give una rest','when God gives you rest'],['yo','ní ilẹ̀ tí ó fi fún yín','in the land he gives you'],['he','Timcheh et zekher Amalek mitachat hashamayim lo tishkach','erase Amalek’s memory from under heaven; do not forget'],['de','tilgt Amaleks Andenken vollständig','wipe out Amalek’s memory completely']] }],
]);
const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'judges clear the innocent and condemn the guilty',
  'the judge orders a measured beating for the guilty person',
  'forty blows are the upper limit',
  'do not muzzle an ox while it threshes grain',
  'the surviving brother marries his childless brother’s widow',
  'her firstborn carries the dead brother’s name',
  'the widow tells elders when the surviving brother refuses',
  'the elders hear the brother’s continued refusal',
  'the widow removes his sandal and spits before the elders',
  'his family is named for the removed sandal',
  'a wife grabs the other man’s genitals during a fight',
  'the law imposes the severe hand-cutting penalty',
  'do not use unequal weights to cheat',
  'do not keep unequal measures for trade',
  'use full and fair weights and measures',
  'the LORD detests dishonest and unjust acts',
  'remember what Amalek did after the exodus',
  'Amalek attacked the weak stragglers behind Israel',
  'erase Amalek’s memory once the LORD grants rest',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  const meaning = meanings[index];
  const custom = refined.get(verse);
  if (custom) return {text: custom.text, sw: [...custom.sw, ...(language ? [[language, extra, meaning]] : [])]};
  return {text,sw:[['pcm',pcm,meaning],['yo',yo,meaning],['de',de,meaning],['he',he,meaning],...(language?[[language,extra,meaning]]:[])]};
});
saveDeuteronomyDraft(25, rows);
