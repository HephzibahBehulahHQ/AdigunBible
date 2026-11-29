import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Lord, {{pcm}}; {{yo}}. {{de}}—{{he}}. Please hear this needy voice, {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['abeg bend ear hear me','please incline your ear and hear me'], ['èmi jẹ́ aláìní gan','I am very needy'], ['ich bin arm und bedürftig','I am poor and needy'], ['hateh Adonai oznekha aneni ki ani ve-evyon ani','incline your ear LORD and answer me, for I am poor and needy'], [['fr','écoute-moi dans ma pauvreté','hear me in my poverty'], ['ig','abụ m ogbenye na mkpa','I am poor and needy'], ['ha','ni matalauci ne mai bukata','I am poor and needy'], ['jam','Lord hear mi needy cry','Lord hear my needy cry']]),
  row(`{{pcm}}; I am devoted to you. My God, {{yo}}—I trust you. {{de}}; {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['Keep my soul safe','preserve my soul'], ['gbà ìránṣẹ́ rẹ là','save your servant'], ['dein Diener vertraut dir','your servant trusts you'], ['shomrah nafshi ki chasid ani hosha avdekha boteach eleikha','preserve my soul for I am devoted; save your servant who trusts you'], [['fr','sauve ton serviteur fidèle','save your faithful servant'], ['ig','chekwaa mkpụrụ obi m','preserve my soul'], ['ha','ka ceci bawanka','save your servant'], ['jam','Mi trust yuh God','I trust you, God']]),
  row(`Lord, {{pcm}}; {{yo}}. {{de}}—{{he}}. My cry keeps reaching for you, {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['abeg show me mercy','please show me mercy'], ['ń ké pè ọ lójoojúmọ́','cry to you every day'], ['ich rufe täglich zu dir','I call to you daily'], ['choneni Adonai ki eleikha ekra kol hayom','be merciful to me Lord, for I call to you all day'], [['fr','je t’invoque chaque jour','I call to you each day'], ['ig','ana m akpọku gị kwa ụbọchị','I call on you daily'], ['ha','ina kiranka kowace rana','I call on you daily'], ['jam','Mi call yuh every day','I call you every day']]),
  row(`Lord, {{pcm}}; {{yo}}. {{de}}—{{he}}. Lift this life into joy, {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['make my soul glad','make my soul glad'], ['mo gbé ẹ̀mí mi sókè sí ọ','I lift my soul to you'], ['erfreue die Seele deines Dieners','gladden your servant’s soul'], ['sameach nefesh avdekha ki eleikha Adonai nafshi essa','gladden your servant’s soul, for to you Lord I lift my soul'], [['fr','réjouis l’âme de ton serviteur','gladden your servant’s soul'], ['ig','mee mkpụrụ obi m ṅụrịa','make my soul rejoice'], ['ha','ka faranta ran bawanka','gladden your servant’s soul'], ['jam','Mi lift mi soul to yuh','I lift my soul to you']]),
  row(`Lord, you {{pcm}} and ready to forgive; {{yo}}. {{de}}—{{he}}. Your mercy isn't scarce, {{es}}.`,
    ['dey good for real','are truly good'], ['kún fún àánú sí gbogbo ẹni','are full of mercy to everyone'], ['bereit zu vergeben allen Rufenden','ready to forgive all who call'], ['ki atah Adonai tov vesalach verav chesed lekhol korekha','for you Lord are good, forgiving, and abundant in mercy to all who call you'], [['es','abundante en misericordia','abundant in mercy']]),
  row(`Lord, {{pcm}}; {{yo}}. {{de}}—{{he}}. Hear this plea, {{sw}}.`,
    ['hear my prayer well','hear my prayer fully'], ['fetí sí ohùn ìrawọ́ ẹ̀bẹ̀ mi','attend to the voice of my pleas'], ['achte auf mein Flehen','attend to my supplication'], ['haazina Adonai tefilati vehakshiva bekol tachanunotai','give ear to my prayer LORD and attend to my pleading voice'], [['sw','sikiliza sauti ya maombi yangu','listen to the voice of my prayers']]),
  row(`On my trouble day, {{pcm}}; {{yo}}. {{de}}; {{he}}—I know you answer.`,
    ['I go call you','I will call you'], ['ìwọ yóò dá mi lóhùn','you will answer me'], ['du antwortest mir sicher','you surely answer me'], ['beyom tzarati ekraeka ki taaneni','on my day of trouble I call you because you answer me']),
  row(`Lord, among the gods {{pcm}}; no works {{yo}}. {{de}}; {{he}}—none compares.`,
    ['nobody be like you','no one is like you'], ['dà bí iṣẹ́ rẹ','resemble your works'], ['keine Werke gleichen deinen','no works equal yours'], ['ein kamokha vaElohim Adonai ve-ein kemaaseikha','none among the gods is like you Lord and no works compare with yours']),
  row(`All nations you made {{pcm}}; {{yo}}. {{de}}—{{he}}. Your name gets glory from them.`,
    ['go come worship you','will come worship you'], ['yóò yin orúkọ rẹ','will glorify your name'], ['alle Völker beten dich an','all nations worship you'], ['kol goyim asher asita yavo-u veyishtachavu lefaneikha Adonai','all nations you made will come worship before you Lord']),
  row(`You {{pcm}} and do wonders; {{yo}}. {{de}}; {{he}}—God alone.`,
    ['dey great for real','are truly great'], ['ìwọ nìkan ni Ọlọ́run','you alone are God'], ['du tust wunderbare Dinge','you do wondrous things'], ['ki gadol atah veoseh niflaot atah Elohim levadekha','for you are great, do wonders, and are God alone']),
  row(`Lord, {{pcm}}; I'll {{yo}}. {{de}}—unite my heart to fear your name, {{he}}.`,
    ['teach me your way','teach me your way'], ['èmi yóò rìn nínú òtítọ́ rẹ','I will walk in your truth'], ['einige mein Herz zur Ehrfurcht','unite my heart for reverence'], ['horeni Adonai darkekha ahalech baamitekha yached levavi leyirah shmekha','teach me your way Lord; I will walk in your truth; unite my heart to fear your name']),
  row(`Lord my God, {{pcm}} with my whole heart; {{yo}}. {{de}}—{{he}}. This praise keeps going.`,
    ['I go praise you','I will praise you'], ['èmi yóò yìn orúkọ rẹ títí láé','I will glorify your name forever'], ['mit ganzem Herzen danken','give thanks with my whole heart'], ['odekha Adonai Elohai bekhol levavi vaakhabedah shimkha leolam','I will praise you Lord my God with all my heart and glorify your name forever']),
  row(`Your mercy {{pcm}}; you {{yo}} from the lowest Sheol. {{de}}—{{he}}. You rescued my soul.`,
    ['dey big over me','is great toward me'], ['gbà ẹ̀mí mi là','saved my soul'], ['aus der tiefsten Unterwelt gerettet','rescued from deepest Sheol'], ['ki chasdekha gadol alai vehitzalta nafshi misheol tachtiyah','for your mercy is great toward me and you saved my soul from lowest Sheol']),
  row(`God, the proud {{pcm}}; violent groups {{yo}}. {{de}}—{{he}}. They won't set you before them.`,
    ['don rise against me','have risen against me'], ['ń wá ẹ̀mí mi','seek my life'], ['stellen dich nicht vor sich','do not set you before themselves'], ['Elohim zedim kamu alai vaadat aritzim bikshu nafshi','God, the proud rose against me and violent company sought my soul']),
  row(`But Lord, you {{pcm}} and gracious; {{yo}}. {{de}}—{{he}}. Mercy and truth are full in you.`,
    ['full of deep compassion','are full of deep compassion'], ['ìwọ lọ́ra láti bínú','you are slow to anger'], ['reich an Gnade und Wahrheit','abundant in mercy and truth'], ['veattah Adonai El rachum vechanun erekh apayim verav chesed veemet','but you Lord are compassionate and gracious, slow to anger, abundant in mercy and truth']),
  row(`Turn to me, {{pcm}}; {{yo}}. {{de}}—{{he}}. Save your handmaid's son.`,
    ['abeg show me mercy','please show me mercy'], ['fi agbára rẹ fún ìránṣẹ́ rẹ','give your strength to your servant'], ['rette den Sohn deiner Magd','save the son of your handmaid'], ['peneh elai vechoneni tenah uzzekha leavdekha vehoshiah leven amatekha','turn toward me, have mercy, give strength to your servant and save your handmaid’s son']),
  row(`Show me {{pcm}}, so my haters {{yo}}. {{de}}—{{he}}. Lord, you helped and comforted me.`,
    ['one clear good sign','one clear sign for good'], ['rí i kí wọ́n sì tìjú','see it and be ashamed'], ['du hast mir geholfen und mich getröstet','you helped and comforted me'], ['aseh immi ot letov veyiru sonai veyevoshu ki atah Adonai azartani venichamtani','show me a sign for good; let haters see and be ashamed, for you helped and comforted me']),
];

const voice = [
  `LORD, hear the need in this prayer—{{pcm}}. I'm {{yo}}, {{de}}; {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
  `Keep this devoted servant safe—{{pcm}}. My God, {{yo}}; my trust stays with you, {{de}}. {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
  `LORD, mercy is what I'm asking—{{pcm}}. My cry keeps reaching you, {{yo}}; {{de}}, {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
  `LORD, lift this soul into joy—{{pcm}}. I raise it to you, {{yo}}; {{de}}, {{he}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}.`,
  `LORD, you {{pcm}}, ready to forgive and {{yo}} who call on you. {{de}}—{{he}}, {{es}}.`,
  `LORD, {{pcm}}; {{yo}}. {{de}}—{{he}}, {{sw}}.`,
  `When trouble hits, {{pcm}}; {{yo}}, {{de}}—{{he}}.`,
  `Lord, among the gods {{pcm}}; no works {{yo}}. {{de}}—{{he}}.`,
  `Every nation you made {{pcm}} and {{yo}}; {{de}}—{{he}}.`,
  `You {{pcm}} and work wonders; {{yo}}. {{de}}—{{he}}.`,
  `LORD, {{pcm}}; {{yo}}. Draw my heart together to fear your name—{{de}}, {{he}}.`,
  `LORD my God, {{pcm}} with my whole heart; {{yo}}. {{de}}—{{he}}.`,
  `Your mercy {{pcm}}; you {{yo}} from the lowest Sheol. {{de}}—{{he}}.`,
  `God, the proud {{pcm}}; violent people {{yo}}. They never set you before them—{{de}}, {{he}}.`,
  `But you, LORD, {{pcm}} and gracious; {{yo}}, {{de}}—{{he}}.`,
  `Turn toward me and {{pcm}}; {{yo}}. Save your handmaid's son—{{de}}, {{he}}.`,
  `Show me {{pcm}}; let those who hate me {{yo}}. You have helped and comforted me—{{de}}, {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 17) throw new Error(`Psalm 86 draft incomplete: ${rows.length}/17 verses`);
writePsalmsDraft(86, rows, 'saved local Psalm 86 (17 verses)');
