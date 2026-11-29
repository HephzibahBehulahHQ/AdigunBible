import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const lines = [
  `When the blessings and curses Moses set before you have all played out, remember them even from the nations where the LORD has driven you. For real, exile is not the end of memory.`,
  `Come back to the LORD your God, you and your children, and listen to everything commanded today with your whole heart and soul. No cap, the return is wholehearted.`,
  `Then the LORD your God will turn your captivity around, show you compassion, and gather you back from every nation where he scattered you. For real, mercy reaches exile.`,
  `Even if your people were pushed to heaven's farthest edge, the LORD would gather them from there and bring them home. No cap, distance cannot hide them.`,
  `The LORD will bring you into the land your ancestors held; you will possess it, and he will do you good and multiply you beyond them. For real, restoration has a place.`,
  `The LORD will circumcise your heart and your children's hearts—cutting away what blocks love—so you love him with your whole heart and soul and live. For real, that's the heart change.`,
  `The curses will move onto the enemies who hated and pursued you. For real, the LORD will answer the harm they caused.`,
  `You will return, hear the LORD's voice, and live out every command Moses gives today. No cap, returning includes obedience.`,
  `Your work, your children, your herds, your fields—good things will flourish again, because the LORD will delight in doing you good as he did your ancestors. For real, joy returns.`,
  `That promise calls for you to hear the LORD, keep the commands written in this law book, and turn to him with all your heart and soul. No cap, do not skip the condition.`,
  `This command Moses gives today is not some hidden riddle or distant signal. For real, it is within reach.`,
  `You do not have to ask, “Who will climb into heaven and bring the command down so we can hear and do it?” No cap, nobody needs that trip.`,
  `Nor must you ask, “Who will cross the sea and bring it back so we can hear and do it?” For real, no voyage is required.`,
  `The word is right there—close to your mouth and close to your heart—so you can live it out. No cap, it is near enough to obey.`,
  `Look: life and good stand on one side today; death and evil stand on the other. For real, Moses puts the choice in front of you.`,
  `Love the LORD, walk his path, keep his commands, statutes, and judgments: then you live, grow, and receive his blessing in the land you are about to possess. No cap, life has a way to walk.`,
  `But if your heart turns away, you stop listening, and other gods pull you into their worship and service, the road changes. Seriously, hear this turn.`,
  `Moses warns you today: you will perish and will not live long in the land across the Jordan that you are entering to possess. For real, the warning is direct.`,
  `Heaven and earth are called as witnesses: life or death, blessing or curse are before you, so choose life for you and your children. No cap, make the life-giving choice.`,
  `Love the LORD, hear his voice, and stay close to him; he is your life and your length of days in the land sworn to Abraham, Isaac, and Jacob. For real, hold on to him.`,
];
const returnSwitches = [
  ['pcm','Make una come back to God','Come back to God'],
  ['yo','Ẹ padà sọ́dọ̀ Ọlọ́run pẹ̀lú ọkàn','Return to God with your heart'],
  ['de','Kehrt mit ganzem Herzen zu Gott zurück','Return to God with all your heart'],
  ['he','Shuvu el Adonai bekhol levavkhem','Return to the LORD with all your heart'],
];
const nearSwitches = [
  ['pcm','God word dey near una','God’s word is near you'],
  ['yo','Ọ̀rọ̀ Ọlọ́run wà nítòsí yín','God’s word is near you'],
  ['de','Gottes Wort ist euch ganz nah','God’s word is very near you'],
  ['he','Karov elekha hadavar meod hayom','The word is very near you today'],
];
const lifeSwitches = [
  ['pcm','Make una choose life with God','Choose life with God'],
  ['yo','Ẹ yan ìyè pẹ̀lú Ọlọ́run','Choose life with God'],
  ['de','Wählt das Leben mit Gott','Choose life with God'],
  ['he',"Uvacharta bachayim lema'an tichyeh",'Choose life so you may live'],
];
const extra = {
  fr:new Set([1,5,9,13]), ig:new Set([2,6,10,14]),
  ha:new Set([3,7,11,15]), jam:new Set([4,8,12,16]),
  es:new Set([17]), sw:new Set([18]),
};
const extraPhrases = {
  fr:[['revenez au Seigneur de tout coeur','Return to the LORD wholeheartedly'],['la parole est près de vous','The word is near you']],
  ig:[['Laghachikwute Chineke n’obi unu dum','Return to God with all your heart'],['Okwu Chineke dị unu nso','God’s word is near you']],
  ha:[['Ku koma ga Allah da zuciya','Return to God with your heart'],['Maganar Allah tana kusa da ku','God’s word is near you'],['Ku zaɓi rai tare da Allah','Choose life with God']],
  jam:[['Come back to God wid all a unnu heart','Return to God with all your heart'],['God word deh close to unnu','God’s word is near you'],['Choose life an walk wid God','Choose life and walk with God']],
  es:[['elijan la vida con Dios','Choose life with God']],
  sw:[['chagueni uzima pamoja na Mungu','Choose life with God']],
};
const refined = new Map([
  [1, {text: `Even in exile, don't let the story slip, fam: {{he}}. {{pcm}}; {{yo}}; {{de}}. When the blessing and curse both land, remember them among the nations where the LORD drove you.`,
    sw: [['he','הַבְּרָכָה וְהַקְּלָלָה אֲשֶׁר נָתַתִּי לְפָנֶיךָ','the blessing and curse I set before you'],['pcm','remember am for foreign land','remember it in a foreign land'],['yo','ní gbogbo orílẹ̀ èdè tí ẹ wà','among all the nations where you are'],['de','nehmt es euch zu Herzen','take it to heart']] }],
  [2, {text: `Then turn all the way back, y'all: {{he}}. {{pcm}}; {{yo}}; {{de}}. You and your children listen to the LORD's voice and today's commands with your whole heart and soul.`,
    sw: [['he','וְשַׁבְתָּ עַד יְהוָה אֱלֹהֶיךָ וְשָׁמַעְתָּ בְקֹלוֹ','return to the LORD your God and hear his voice'],['pcm','una and pikin come back','you and your children return'],['yo','pẹ̀lú gbogbo ọkàn àti ẹ̀mí','with all heart and soul'],['de','hört auf seine Stimme','listen to his voice']] }],
  [3, {text: `The LORD meets that return with compassion, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. He turns captivity around and gathers you from every people where he scattered you.`,
    sw: [['he','וְשָׁב יְהוָה אֱלֹהֶיךָ אֶת שְׁבוּתְךָ וְרִחֲמֶךָ','the LORD turns your captivity and has compassion'],['pcm','God go gather una again','God will gather you again'],['yo','láti gbogbo ibi tí ẹ tàn','from every place you were scattered'],['de','aus allen Völkern zurückholen','bring back from all peoples']] }],
  [4, {text: `Even heaven's far edge can't put you beyond his reach, no cap: {{he}}. {{pcm}}; {{yo}}; {{de}}. From there the LORD your God gathers and fetches the scattered.`,
    sw: [['he','אִם יִהְיֶה נִדַּחֲךָ בִּקְצֵה הַשָּׁמָיִם','even if the dispersed are at heaven’s far edge'],['pcm','God go fetch una there','God will fetch you there'],['yo','láti ìpẹ̀kun ọ̀run náà','from heaven’s farthest edge'],['de','selbst von dort sammelt er','even from there he gathers']] }],
  [5, {text: `Home again, with a real place to stand, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. The LORD brings you into the land your ancestors held, lets you possess it, does you good, and multiplies you beyond them.`,
    sw: [['he','אֶל הָאָרֶץ אֲשֶׁר יָרְשׁוּ אֲבֹתֶיךָ','into the land your ancestors possessed'],['pcm','una go own land again','you will own the land again'],['yo','yóò bù kún yín ju wọn lọ','he will bless you beyond them'],['de','er vermehrt euch über sie hinaus','he multiplies you beyond them']] }],
  [6, {text: `The change goes heart-deep, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. The LORD circumcises your heart and your children's, so you love him with all your heart and soul and live.`,
    sw: [['he','וּמָל יְהוָה אֱלֹהֶיךָ אֶת לְבָבְךָ','the LORD your God circumcises your heart'],['pcm','God go change una heart','God will change your heart'],['yo','àti ọkàn àwọn ọmọ yín','and the hearts of your children'],['de','damit ihr ihn ganz liebt','so that you love him wholly']] }],
  [7, {text: `The curses turn toward the ones who chased you, seriously: {{he}}. {{pcm}}; {{yo}}; {{de}}. The LORD places them on the enemies who hated and persecuted you.`,
    sw: [['he','עַל אֹיְבֶיךָ וְעַל שֹׂנְאֶיךָ אֲשֶׁר רְדָפוּךָ','upon your enemies and haters who pursued you'],['pcm','curse go reach your enemies','the curses reach your enemies'],['yo','àwọn tó ń lé yín','those who persecuted you'],['de','die euch gehasst haben','those who hated you']] }],
  [8, {text: `Your comeback has a direction, y'all: {{he}}. {{pcm}}; {{yo}}; {{de}}. Return, hear the LORD's voice, and put every command Moses gives today into practice.`,
    sw: [['he','וְאַתָּה תָשׁוּב וְשָׁמַעְתָּ בְּקוֹל יְהוָה','you will return and hear the LORD’s voice'],['pcm','come back do all commands','return and do all commands'],['yo','ẹ pa gbogbo àṣẹ mọ́','you keep every command'],['de','heute sollt ihr handeln','today you are to act']] }],
  [9, {text: `Then the work of your hands starts thriving, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. Children, herds, and fields flourish; the LORD again delights to do you good as he did your ancestors.`,
    sw: [['he','וְהוֹתִירְךָ יְהוָה אֱלֹהֶיךָ בְּכֹל מַעֲשֵׂה יָדֶךָ','the LORD gives abundance in all your work'],['pcm','children cattle crops go flourish','children, cattle, and crops flourish'],['yo','Olúwa tún ń yọ̀ sí yín','the LORD again delights in you'],['de','wie einst bei euren Vätern','as formerly with your ancestors']] }],
  [10, {text: `But don't skip the condition, fam: {{he}}. {{pcm}}; {{yo}}; {{de}}. Hear the LORD, keep the commands and statutes written in this law book, and return with all your heart and soul.`,
    sw: [['he','כִּי תִשְׁמַע בְּקוֹל יְהוָה אֱלֹהֶיךָ','if you heed the voice of the LORD your God'],['pcm','keep wetin law book write','keep what the law book says'],['yo','ẹ padà pẹ̀lú gbogbo ọkàn','return with your whole heart'],['de','mit ganzem Herzen zurückkehren','return with all your heart']] }],
  [11, {text: `Today's command is not a mystery quest, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. It is not too hard for you and not out of reach.`,
    sw: [['he','הַמִּצְוָה הַזֹּאת אֲשֶׁר אָנֹכִי מְצַוְּךָ הַיּוֹם','this command that I give you today'],['pcm','e no hard pass una','it is not too hard for you'],['yo','kò jìnnà sí ọwọ́ yín','it is not far from your reach'],['de','nicht zu schwer für euch','not too hard for you']] }],
  [12, {text: `Nobody needs a heaven mission, y'all: {{he}}. {{pcm}}; {{yo}}; {{de}}. You don't have to ask who will climb up, bring the command down, and let us hear it so we can do it.`,
    sw: [['he','לֹא בַשָּׁמַיִם הִוא לֵאמֹר מִי יַעֲלֶה','it is not in heaven for you to ask who will ascend'],['pcm','who go climb heaven fetch am','who will climb heaven to fetch it'],['yo','kí a gbọ́ kí a ṣe','so we hear and do it'],['de','herabbringen damit wir gehorchen','bring it down so we obey']] }],
  [13, {text: `Nor is there some sea crossing to unlock it, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. No one has to cross, fetch the command back, and make it heard so we can act.`,
    sw: [['he','וְלֹא מֵעֵבֶר לַיָּם הִוא','it is not beyond the sea'],['pcm','who go cross sea fetch am','who will cross the sea to fetch it'],['yo','kí a gbọ́ kí a ṣe é','so we may hear and do it'],['de','über das Meer hinübergehen','go across the sea']] }],
  [14, {text: `The word is right here, no cap: {{he}}. {{pcm}}; {{yo}}; {{de}}. Near your mouth and in your heart, close enough for you to do it.`,
    sw: [['he','כִּי קָרוֹב אֵלֶיךָ הַדָּבָר מְאֹד','the word is very near you'],['pcm','e dey your mouth heart','it is in your mouth and heart'],['yo','ní ẹnu àti nínú ọkàn','in the mouth and heart'],['de','damit ihr es tun könnt','so that you can do it']] }],
  [15, {text: `Look at the choice in front of you today, fam: {{he}}. {{pcm}}; {{yo}}; {{de}}. Life and good on one side; death and evil on the other. Moses lays both out.`,
    sw: [['he','אֶת הַחַיִּים וְאֶת הַטּוֹב וְאֶת הַמָּוֶת','life and good, and death'],['pcm','life good or death evil','life and good or death and evil'],['yo','ìyè àti rere wà níwájú','life and good are before you'],['de','heute liegt die Wahl vor euch','today the choice lies before you']] }],
  [16, {text: `Choose the road of love and obedience, for real: {{he}}. {{pcm}}; {{yo}}; {{de}}. Love the LORD, walk his ways, keep his commands, statutes, and judgments; then you live, multiply, and receive his blessing in the land you're entering.`,
    sw: [['he','לְאַהֲבָה אֶת יְהוָה אֱלֹהֶיךָ לָלֶכֶת בִּדְרָכָיו','love the LORD your God and walk in his ways'],['pcm','keep all God command dem','keep all God’s commands'],['yo','ẹ yóò yè kí ẹ sì pọ̀','you will live and multiply'],['de','im Land das ihr betretet','in the land you enter']] }],
  [17, {text: `But if your heart turns off that path—hold up: {{he}}. {{pcm}}; {{yo}}; {{de}}. Stop listening, get pulled away, bow to other gods, and serve them; that's the other road.`,
    sw: [['he','וְאִם יִפְנֶה לְבָבְךָ וְלֹא תִשְׁמָע','if your heart turns away and you do not listen'],['pcm','other gods go pull una','other gods will pull you away'],['yo','ẹ tẹrí ba fún òrìṣà mìíràn','you bow to other gods'],['de','ihnen dienen statt Gott','serve them instead of God']] }],
  [18, {text: `Moses warns them straight up: {{he}}. {{pcm}}; {{yo}}; {{de}}. Cross the Jordan into that land, and this path means destruction; you will not live long there.`,
    sw: [['he','הִגַּדְתִּי לָכֶם הַיּוֹם כִּי אָבֹד תֹּאבֵדוּן','I declare today that you will surely perish'],['pcm','una no go stay long there','you will not remain there long'],['yo','lẹ́yìn tí ẹ bá kọjá Jọ́dánì','after you cross the Jordan'],['de','im Land bleiben eure Tage kurz','in the land your days will be short']] }],
  [19, {text: `Heaven and earth are witnesses today, no cap: {{he}}. {{pcm}}; {{yo}}; {{de}}. Life or death, blessing or curse—the choice is before you. Choose life so you and your children may live.`,
    sw: [['he','הַעִדֹתִי בָכֶם הַיּוֹם אֶת הַשָּׁמַיִם וְאֶת הָאָרֶץ','today I call heaven and earth as witnesses'],['pcm','make una choose life now','choose life now'],['yo','kí ẹ̀yin àti ọmọ yín lè yè','so you and your children may live'],['de','Segen oder Fluch stehen bereit','blessing or curse stand before you']] }],
  [20, {text: `Love the LORD, hear his voice, stay close to him—hold on, fam: {{he}}. {{pcm}}; {{yo}}; {{de}}. He is your life and the length of your days in the land sworn to Abraham, Isaac, and Jacob.`,
    sw: [['he','לְאַהֲבָה אֶת יְהוָה אֱלֹהֶיךָ לִשְׁמֹעַ בְּקֹלוֹ','love the LORD your God and heed his voice'],['pcm','hold God tight for life','cling to God for life'],['yo','òun ni ìyè àti ọjọ́ pípẹ́','he is life and length of days'],['de','im Land der Väter bleiben','remain in the ancestors’ land']] }],
]);
const rows=lines.map((line,i)=>{
  const verse=i+1;
  const group=verse<=10?returnSwitches:verse<=14?nearSwitches:lifeSwitches;
  const language=Object.keys(extra).find(key=>extra[key].has(verse));
  const phrase=language?extraPhrases[language][verse<=10?0:verse<=14?1:2]??extraPhrases[language][0]:null;
  const custom=refined.get(verse);
  if (custom) return {text:`${custom.text}${language?` {{${language}}}.`:''}`,sw:[...custom.sw,...(phrase?[[language,...phrase]]:[])]};
  return {text:`${line} {{he}}; {{pcm}}; {{yo}}; {{de}}.${language?` {{${language}}}.`:''}`,
    sw:[...group,...(language?[[language,...phrase]]:[])]};
});
saveDeuteronomyDraft(30,rows);
