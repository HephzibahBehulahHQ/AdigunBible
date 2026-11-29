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
const rows=lines.map((line,i)=>{
  const verse=i+1;
  const group=verse<=10?returnSwitches:verse<=14?nearSwitches:lifeSwitches;
  const language=Object.keys(extra).find(key=>extra[key].has(verse));
  const phrase=language?extraPhrases[language][verse<=10?0:verse<=14?1:2]??extraPhrases[language][0]:null;
  return {text:`${line} {{he}}; {{pcm}}; {{yo}}; {{de}}.${language?` {{${language}}}.`:''}`,
    sw:[...group,...(language?[[language,...phrase]]:[])]};
});
saveDeuteronomyDraft(30,rows);
