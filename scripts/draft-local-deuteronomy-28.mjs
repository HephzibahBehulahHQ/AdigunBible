import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

// Original local draft from bible.zip. The short recurring switches state the
// blessing or curse; each English line carries the verse's distinct details.
const lines = [
  `If you really listen to the LORD your God and live out every command Moses gives today, God will lift you above every nation on earth. That's the promise, for real.`,
  `Stay tuned to the LORD's voice and the blessings will catch up with you, even when you aren't chasing them. No cap.`,
  `City streets or open fields, blessing finds you in both places. That's the vibe.`,
  `Your children, your soil, your cattle's calves, and your sheep's young all come under blessing. For real, life grows on every side.`,
  `Basket full, dough bowl blessed—yes, even the everyday meal gets the LORD's favor. For real, provision reaches the kitchen.`,
  `Heading in? Blessed. Heading out? Blessed. No cap, the LORD's favor travels both ways with you.`,
  `Enemies may charge you in one line, but the LORD will strike them down before you; they'll scatter in seven directions. No cap, their attack breaks apart.`,
  `The LORD will call blessing into your barns and into whatever work your hands take up, right there in the land he gives you. For real.`,
  `Stay locked in to the LORD's commands and walk his way; as he swore, he will claim you as his own holy people. That's your calling.`,
  `Every people on earth will see that you carry the LORD's name, and they will be afraid. For real, that name is visible.`,
  `Children growing, herds thriving, fields yielding—the LORD brings real abundance in the land he swore to your ancestors. No cap, the promise is full.`,
  `The LORD will unlock his good treasury in the sky: rain arrives in season, your work is blessed, and you lend to many nations without borrowing. No cap.`,
  `The LORD puts you up front, never trailing behind, if you hear and do today's commands. For real, don't miss the condition.`,
  `Don't drift right or left from a single command Moses gives today, and don't chase other gods into their service. Stay on course, for real.`,
  `But if you shut out the LORD's voice and leave his commands undone, the curses catch up with you. Let's be real: this warning has weight.`,
  `City streets or open fields, the curse finds you in both. For real, the warning reaches everywhere.`,
  `Basket empty, dough bowl bare—the curse hits the daily food supply. Seriously, that loss is close to home.`,
  `Children, crops, calves, and lambs all come under the curse. For real, even the next generation of life suffers.`,
  `Step inside, step outside—the curse follows either direction. No cap, there is no easy exit.`,
  `You abandoned the LORD through wicked acts; now curse, confusion, and rebuke strike your work until ruin comes fast. Seriously, the cause is named.`,
  `The LORD will make disease cling to you until it eats away your life in the land you're entering. For real, the land itself offers no shield.`,
  `Wasting illness, fever, swelling, burning heat, the sword, crop blight, mildew—one after another they chase you toward death. For real, hear the whole list.`,
  `Look up: bronze sky. Look down: iron earth. Seriously, even the ground and heavens feel shut against you.`,
  `Rain is gone; dust and powder fall from the sky instead until the land is destroyed. For real, the drought reaches everywhere.`,
  `The LORD will let your enemies defeat you: you march out one way and flee seven, then become scattered among earth's kingdoms. For real.`,
  `Birds and wild animals feed on your dead, and nobody is left to drive them away. Seriously, hear the grief in this warning.`,
  `Egypt's boils, painful swellings, scabs, relentless itching—the LORD lets none of it heal. For real, the suffering stays.`,
  `The LORD will strike with madness, blindness, and a heart stunned beyond sense. For real, mind and sight both reel.`,
  `Noon looks like midnight as you grope forward; nothing you do prospers, robbers keep taking, oppressors keep pressing, and no rescuer shows up. For real.`,
  `Engaged, yet another man takes your wife; house built, yet you cannot move in; vineyard planted, yet its grapes never reach you. Seriously, loss stacks on loss.`,
  `Your ox is killed before you can eat, your donkey is snatched without return, and enemies get your sheep. For real, nobody comes to rescue them.`,
  `Your children are handed to another people. You scan for them all day until your eyes fail, but you cannot bring them home. Seriously, that grief stays.`,
  `A stranger nation eats the harvest you worked for; you keep getting crushed and squeezed. For real, it is your labor they take.`,
  `What your own eyes keep witnessing will drive you out of your mind. For real, the grief is unbearable.`,
  `Sores strike knees and legs, won't heal, then spread from your feet right up to your head. Seriously, nowhere is untouched.`,
  `You and the king you chose get carried into a nation neither you nor your ancestors knew; there you serve wood and stone gods. For real, exile flips your world.`,
  `Other nations see you and stare; your story turns into a proverb, then a taunt, wherever the LORD leads you. Seriously, shame follows exile.`,
  `You sow fields full of seed, then locusts eat the harvest before you gather more than a little. No cap, the field gives almost nothing back.`,
  `You plant and tend vineyards, yet drink no wine and gather no grapes; worms get there first. For real, the work is stolen.`,
  `Olive trees stand everywhere, but their fruit falls before you get any oil to anoint yourself. For real, even abundance turns into loss.`,
  `You welcome sons and daughters, then captivity takes them from you. Seriously, hold the grief of that loss.`,
  `Every fruit tree gets swarmed; locusts eat the crop before it reaches you. For real, even the orchard falls.`,
  `The foreigner among you rises higher while you sink lower. No cap, the whole power balance flips.`,
  `That foreigner lends to you; you cannot lend back. He becomes the head and you the tail. For real, the order turns over.`,
  `The curses keep pace, catch you, and stay until ruin comes, because you shut out the LORD's voice and commands. For real, the reason is named.`,
  `These curses remain a sign and a wonder on you and your descendants. For real, the warning reaches beyond one lifetime.`,
  `The LORD gave plenty, yet you could not bring a joyful heart to serving him. For real, abundance without glad worship still goes wrong.`,
  `So the enemies the LORD sends make you work for them hungry, thirsty, stripped, and empty-handed; an iron yoke grips your neck until ruin. Seriously, that bondage is brutal.`,
  `An eagle-fast nation sweeps in from earth's far edge, sent by the LORD, speaking words you cannot understand. For real, danger comes from far away.`,
  `That nation's face shows no softness: old age earns no respect, and youth gets no mercy. Seriously, hear how cold the invader is.`,
  `Herds, fields, grain, wine, oil, cattle, sheep—the invader eats through them all until you're ruined. No cap, nothing is left to feed you.`,
  `At every gate in the land God gave, the enemy closes in; the high walls you trusted tumble. For real, every city comes under siege.`,
  `The siege starves you until you eat the flesh of your own sons and daughters, children the LORD gave you. Seriously, this is the horror being warned of.`,
  `Even the most tender man looks at his brother, beloved wife, and surviving children like rivals. For real, the siege fractures love at home.`,
  `He eats his child and shares none with his family, because the besieged city has left him nothing. Seriously, scarcity becomes monstrous.`,
  `Even a woman once too sheltered to set her foot on bare ground turns against her beloved husband, son, and daughter. For real, the siege changes her gaze.`,
  `She secretly eats her newborn and other children because the enemy has squeezed every supply from the gates. Seriously, this is the siege's darkest grief.`,
  `Ignore this written law and lose your awe of the glorious, fearsome name of the LORD your God, and the warning deepens. For real, hear what follows.`,
  `Great plagues hit you and your children and stay; severe illness does not let up. Seriously, the LORD's warning stretches across generations.`,
  `The diseases of Egypt that once terrified you will return and cling to you. For real, the old fear comes close.`,
  `Even plagues this law book never names will come from the LORD until destruction. For real, the written list is not the limit.`,
  `You once filled the sky's star-count; now only a few of you are left, because you refused the LORD's voice. Seriously, hear that reversal.`,
  `The LORD once delighted to grow and prosper you; now he will delight to uproot and ruin you from this land. For real, the reversal is severe.`,
  `Scattered from one edge of earth to the other, you end up serving wood and stone gods your ancestors never knew. Seriously, exile stretches that far.`,
  `Your feet cannot settle among the nations; your heart trembles, your eyes fade, and your mind aches under the LORD's judgment. For real, rest is gone.`,
  `Day and night your life feels suspended, and you cannot be sure you'll survive. Seriously, fear takes over both hours.`,
  `Morning has you pleading for night; night has you pleading for morning. For real, your heart fears everything your eyes keep seeing.`,
  `Ships take you back toward Egypt by the route the LORD said you'd never see again; you are offered there as enslaved men and women, but nobody buys. Seriously, hear the final loss.`,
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
