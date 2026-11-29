import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

// Original local draft from bible.zip. The short recurring switches state the
// blessing or curse; each English line carries the verse's distinct details.
const lines = [
  `If you really listen to the LORD your God and live out every command Moses gives today, God will lift you above every nation on earth. That's the promise, for real.`,
  `Stay tuned to the LORD's voice and the blessings will catch up with you, even when you aren't chasing them. No cap.`,
  `City streets or open fields, blessing finds you in both places. That's the vibe.`,
  `Your children, your soil, your cattle's calves, and your sheep's young all come under blessing. For real, life grows on every side.`,
  `Your harvest basket and your dough bowl stay blessed. Even the everyday supply is covered.`,
  `Heading in? Blessed. Heading out? Blessed. Your whole journey carries the LORD's favor.`,
  `Enemies may charge you in one line, but the LORD will strike them down before you; they'll scatter in seven directions. No cap, their attack breaks apart.`,
  `The LORD will call blessing into your barns and into whatever work your hands take up, right there in the land he gives you. For real.`,
  `Keep the LORD's commands and walk his way; just as he swore, he will set you apart as his own holy people. That's your calling.`,
  `Every people on earth will see that you carry the LORD's name, and they will be afraid. For real, that name is visible.`,
  `In the land sworn to your ancestors, the LORD will give plenty: children, livestock, and crops. Nothing about this promise is small.`,
  `The LORD will unlock his good treasury in the sky: rain arrives in season, your work is blessed, and you lend to many nations without borrowing. No cap.`,
  `The LORD will place you at the front, not the back, above and never below, if you hear and do today's commands. Keep that condition in view.`,
  `Don't drift right or left from a single command Moses gives today, and don't chase other gods into their service. Stay on course, for real.`,
  `But if you refuse the LORD's voice and leave his commands and statutes undone, curses will chase you down. Hear this warning clearly.`,
  `In the city and out in the field, the curse reaches both. There is no safe corner in this warning.`,
  `The basket that should hold food and the bowl that should hold dough both come under curse. That's a hard loss.`,
  `Children, crops, calves, and lambs all come under the curse. For real, even the next generation of life suffers.`,
  `Going in or going out, the curse follows either direction. There is no easy exit.`,
  `Because you abandoned the LORD through wicked acts, he will send curse, confusion, and rebuke into your work until ruin comes fast. This warning is serious.`,
  `The LORD will make disease cling to you until it eats away your life in the land you're entering. For real, the land itself offers no shield.`,
  `Wasting illness, fever, swelling, fierce heat, the sword, crop blight, and mildew will pursue you until you perish. Hear the whole list.`,
  `Over your head the sky becomes like bronze; under your feet the ground like iron. Even the air and earth feel closed.`,
  `Instead of rain, the LORD sends dust and powder falling from the sky over your land until destruction. That's how deep the drought goes.`,
  `The LORD will let your enemies defeat you: you march out one way and flee seven, then become scattered among earth's kingdoms. For real.`,
  `Your dead bodies become food for birds and wild animals, with no one there to drive them off. This is a grave warning.`,
  `The LORD will strike you with Egypt's boils, painful swellings, scabs, and itching that cannot be healed. Hear how the suffering keeps spreading.`,
  `The LORD will strike with madness, blindness, and a heart stunned beyond sense. For real, mind and sight both reel.`,
  `Even at noon you'll grope like someone blind in the dark; your work won't prosper, and oppression and robbery keep coming with no rescuer.`,
  `You pledge to marry a woman, but another man sleeps with her; you build a home but can't live there; you plant a vineyard but never taste its grapes. That's loss after loss.`,
  `Your ox is slaughtered before your eyes with no meal for you; your donkey is stolen and never returned; your sheep go to enemies, and no one rescues them.`,
  `Your sons and daughters are handed to another people; your eyes strain all day for them, but your hands have no power to bring them home.`,
  `A nation you never knew eats your harvest and the fruit of your labor. Oppression keeps crushing you, day after day.`,
  `What your own eyes keep witnessing will drive you out of your mind. For real, the grief is unbearable.`,
  `The LORD will strike your knees and legs with sores that won't heal, spreading from the soles of your feet to the top of your head.`,
  `The LORD will carry you and the king you appoint into a nation unknown to you or your ancestors; there you'll serve gods of wood and stone.`,
  `Wherever the LORD leads you among the nations, people will stare in shock and turn your story into a proverb and a taunt.`,
  `You sow plenty of seed across the field, but gather only a little; locusts eat the rest. That's a harvest cut short.`,
  `You plant and tend vineyards, yet drink no wine and gather no grapes; worms get there first. For real, the work is stolen.`,
  `Olive trees fill your territory, but no oil reaches your skin: the fruit drops before you can use it. That's the loss.`,
  `You have sons and daughters, but they are taken captive and you cannot keep them with you. Hear the grief in that.`,
  `Locusts take over every tree and every fruit your land produces. Even the orchard falls.`,
  `The foreigner living among you climbs higher and higher while you sink lower and lower. The power balance flips.`,
  `That foreigner lends to you; you cannot lend back. He becomes the head and you the tail. For real, the order turns over.`,
  `All these curses pursue and overtake you until you're destroyed, because you would not hear the LORD or keep his commands. The reason is named.`,
  `These curses remain a sign and a wonder on you and your descendants. For real, the warning reaches beyond one lifetime.`,
  `You had abundance, yet you would not serve the LORD your God with joy and a glad heart. That lost gratitude matters.`,
  `So enemies sent by the LORD will make you serve them hungry, thirsty, unclothed, and lacking everything; an iron yoke stays on your neck until ruin.`,
  `From earth's far edge the LORD brings a nation swooping like an eagle, speaking a language you cannot understand. The threat comes fast.`,
  `Its face is fierce: it respects no elderly person and shows no mercy to the young. Hear how cold that cruelty is.`,
  `It consumes your herds and crops until you're ruined, leaving no grain, wine, oil, cattle, or sheep. Nothing in the food supply is spared.`,
  `It surrounds every city gate across the land the LORD gave you; even the high fortified walls you trusted come crashing down.`,
  `In the siege's unbearable hunger, you will eat the flesh of your own sons and daughters, the children the LORD gave you. This is horror, not a joke.`,
  `Even the gentle man turns a hostile eye toward his brother, his beloved wife, and his surviving children. Siege tears the household apart.`,
  `He won't share the flesh of the child he eats, because the siege has left him nothing at all within the gates. The scarcity becomes monstrous.`,
  `Even the woman so sheltered she never set her foot on the ground turns against her beloved husband, son, and daughter.`,
  `She secretly eats her newborn and her other children for lack of anything else as enemies squeeze the city gates. This is the siege's darkest grief.`,
  `If you won't live by every word of this written law and stand in awe of the glorious, fearsome name of the LORD your God, hear what follows.`,
  `The LORD will send devastating, lasting plagues on you and your children, along with severe illnesses that do not let up.`,
  `The diseases of Egypt that once terrified you will return and cling to you. For real, the old fear comes close.`,
  `Even sicknesses and plagues not written in this law book will come upon you from the LORD until destruction. The warning reaches further.`,
  `Once you were as numerous as heaven's stars; now only a few remain, because you refused the LORD your God's voice.`,
  `As the LORD had delighted to prosper and multiply you, so he will delight to bring ruin; you'll be torn from the land you're entering. Hear the reversal.`,
  `The LORD will scatter you from one end of the earth to the other, and there you'll serve unfamiliar gods of wood and stone.`,
  `Among those nations your feet find no resting place; the LORD gives you a trembling heart, failing eyes, and an aching mind.`,
  `Your life hangs in uncertainty; you dread both day and night and cannot feel sure you'll survive. That's the fear described.`,
  `Morning makes you wish it were evening; evening makes you wish it were morning, because your heart fears what your eyes keep seeing.`,
  `The LORD will send you back toward Egypt by ships, along the route he said you would never see again; there you'll be offered as enslaved men and women, yet no buyer comes.`,
];

const blessings = [
  ['pcm','God go bless una well well','God will bless you greatly'],
  ['yo','Ọlọ́run yóò bù kún yín','God will bless you'],
  ['de','Gott wird euch reich segnen','God will bless you richly'],
  ['he','Adonai yevarekh et am Yisrael','The LORD will bless Israel'],
];
const curses = [
  ['pcm','Dis curse go meet una','This curse will reach you'],
  ['yo','Ẹ̀yin yóò dojú kọ èpè','You will face the curse'],
  ['de','Dieser Fluch wird euch treffen','This curse will reach you'],
  ['he','Hakelalah hazo tavo aleikhem','This curse will come upon you'],
];
const conditions = {
  1:[['pcm','If una hear God word','If you hear God’s word'],['yo','Bí ẹ bá gbọ́ Ọlọ́run','If you listen to God'],['de','Wenn ihr Gottes Wort hört','If you hear God’s word'],['he','Im tishmeu bekol Adonai hayom','If you hear the LORD today']],
  2:[['pcm','If una hear God word','If you hear God’s word'],['yo','Bí ẹ bá gbọ́ Ọlọ́run','If you listen to God'],['de','Wenn ihr Gottes Wort hört','If you hear God’s word'],['he','Im tishmeu bekol Adonai hayom','If you hear the LORD today']],
  15:[['pcm','If una no hear God word','If you do not hear God’s word'],['yo','Bí ẹ kò bá gbọ́ Ọlọ́run','If you do not listen to God'],['de','Wenn ihr Gottes Wort missachtet','If you disregard God’s word'],['he','Im lo tishmeu bekol Adonai','If you do not hear the LORD']],
};
const extra = {
  fr:new Set([3,7,11,16]), ig:new Set([4,8,12,17]),
  ha:new Set([5,9,13,18]), jam:new Set([6,10,14,19]),
  es:new Set([20]), sw:new Set([21]),
};
const extraPhrases = {
  fr:['Dieu bénit votre vie','God blesses your life'],
  ig:['Chineke ga agọzi unu','God will bless you'],
  ha:['Allah zai albarkace ku','God will bless you'],
  jam:['God a bless unu today','God blesses you today'],
  es:['la maldición vendrá sobre ustedes','the curse will come upon you'],
  sw:['laana itawafikia ninyi wote','the curse will reach you all'],
};
const warningPhrases = {
  fr:['la malédiction vous atteindra','the curse will reach you'],
  ig:['ọbụ ọnụ ga-eru unu','the curse will reach you'],
  ha:["la'ana za ta same ku",'the curse will reach you'],
  jam:['di curse ago reach unnu','the curse will reach you'],
};
const rows=lines.map((line,i)=>{
  const verse=i+1;
  const group=conditions[verse] ?? (verse<15?blessings:curses);
  const language=Object.keys(extra).find(key=>extra[key].has(verse));
  const phrase=language?(verse>=15&&warningPhrases[language]||extraPhrases[language]):null;
  const text=`${line} {{he}}; {{pcm}}; {{yo}}; {{de}}.${language?` {{${language}}}.`:''}`;
  return {text,sw:[...group,...(phrase?[[language,...phrase]]:[])]};
});
saveDeuteronomyDraft(28,rows);
