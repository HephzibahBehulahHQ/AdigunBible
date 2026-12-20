import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Lord, {{pcm}} through every generation; {{yo}}. {{de}}—{{he}}. {{fr}}.`,
    ['you be our home','you have been our home'], ['ibùgbé wa ní gbogbo ìran','our dwelling in every generation'], ['unsere Zuflucht durch alle Zeiten','our refuge through all times'], ['Adonai maon atah hayita lanu bedor vador','Lord you have been our dwelling in every generation'], [['fr','notre demeure de génération en génération','our dwelling from generation to generation']]),
  row(`Before mountains {{pcm}} or earth existed, {{yo}}. {{de}}—{{he}}. {{fr}}; {{es}}.`,
    ['even show for world','even appeared in the world'], ['ìwọ ni Ọlọ́run láéláé','you are God forever'], ['von Ewigkeit zu Ewigkeit','from everlasting to everlasting'], ['beterem harim yulladu vatecholel eretz vetevel umeolam ad olam atah El','before mountains were born or earth formed, from eternity to eternity you are God'], [['fr','tu es Dieu pour toujours','you are God forever'], ['es','antes de nacer los montes','before the mountains were born']]),
  row(`You {{pcm}} humans back to dust and say, “{{yo}}.” {{de}}—{{he}}. {{fr}}.`,
    ['turn people back to dust','turn people back to dust'], ['ẹ padà ẹ̀yin ọmọ ènìyàn','return, children of humanity'], ['kehrt zurück ihr Menschenkinder','return, you human children'], ['tashev enosh ad dakka vatomer shuvu benei adam','you turn mortals to dust and say return children of humanity'], [['fr','retournez fils des hommes','return, children of humanity']]),
  row(`A thousand years {{pcm}} to you—yesterday gone, or {{yo}}. {{de}}; {{he}}. {{fr}}.`,
    ['na like yesterday gone','are like yesterday gone'], ['bí ìṣọ́ kan nínú òru','like one watch in the night'], ['tausend Jahre wie gestern','a thousand years like yesterday'], ['ki elef shanim beeinekha keyom etmol ki yaavor veashmurah valailah','a thousand years in your sight are like yesterday past or a night watch'], [['fr','comme une veille de nuit','like a watch in the night']]),
  row(`You {{pcm}} like a flood; they pass like sleep, then morning grass {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['sweep dem away quick','sweep them away quickly'], ['ń hù jáde ní òwúrọ̀','springs up in the morning'], ['wie Gras am Morgen','like grass in the morning'], ['zeramtam shenah yihyu baboker kechatzir yachalof','you sweep them away like sleep; in morning they are like growing grass'], [['ig','dị ka ahịhịa ụtụtụ','like morning grass']]),
  row(`At dawn it {{pcm}}; by evening {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['dey blossom and rise','blossoms and grows'], ['a gé e lulẹ̀ ó sì rọ','it is cut down and withers'], ['am Abend wird es dürr','by evening it withers'], ['baboker yatzitz vechalaf laerev yemolel veyavesh','in morning it blossoms and grows; in evening it is cut and withers'], [['ig','n’anyasị ọ na-akpọ nkụ','in evening it withers']]),
  row(`Your anger {{pcm}} us; your wrath {{yo}}. {{de}}—{{he}}. {{ig}}.`,
    ['your anger dey finish us','your anger consumes us'], ['ń mú wa bẹ̀rù','troubles us with fear'], ['dein Zorn erschreckt uns','your wrath alarms us'], ['ki chalinu veapekha uvachamatkha nivhalnu','for we are consumed by your anger and troubled by your wrath'], [['ig','iwe gị na-atụ anyị egwu','your wrath terrifies us']]),
  row(`You {{pcm}} our wrongs before you; {{yo}} in your face's light. {{de}}—{{he}}. {{ig}}.`,
    ['bring dem sins to light','bring those sins into view'], ['ẹ̀ṣẹ̀ ìkọ̀kọ̀ wa hàn','our secret sins appear'], ['geheime Sünden vor dein Gesicht','secret sins before your face'], ['shatah avonoteinu lenegdecha alumenu limeor paneikha','you set our wrongs before you and secret sins in your countenance’s light'], [['ig','mmehie nzuzo anyị pụtara ìhè','our secret sins came to light']]),
  row(`All our days {{pcm}} under your wrath; our years {{yo}} like a finished tale. {{de}}—{{he}}. {{ha}}.`,
    ['dey pass away fast','pass away quickly'], ['parí bí ìtàn kúkúrú','end like a brief story'], ['unsere Jahre vergehen schnell','our years pass quickly'], ['ki chol yameinu panu veevratekha kilinu shaneinu kemo hegeh','all our days pass in your wrath; our years end like a passing sound'], [['ha','shekarunmu kamar labarin da aka gama','our years are like a finished story']]),
  row(`Seventy years {{pcm}}; eighty if strong—but {{yo}}. {{de}}—soon we fly away, {{he}}. {{ha}}.`,
    ['fit reach seventy years','can reach seventy years'], ['iṣẹ́ àti ìbànújẹ́ ló pọ̀','labor and sorrow abound'], ['auch achtzig vergehen schnell','even eighty years pass quickly'], ['yemei shenoteinu vahem shivim shanah veim bigvurot shemonim shanah','our years are seventy, or eighty with strength'], [['ha','wahala da baƙin ciki','labor and sorrow']]),
  row(`Who {{pcm}} your anger's power? {{yo}} matches the fear owed you. {{de}}—{{he}}. {{ha}}.`,
    ['fit measure yuh anger','can measure your anger'], ['ìbínú rẹ bá ìbẹ̀rù rẹ mu','your wrath accords with reverence for you'], ['wer kennt deine Zornesmacht','who knows your anger’s power'], ['mi yodea oz apekha ucheyiratekha evratekha','who knows your anger’s power, and your wrath according to your fear'], [['ha','waye ya san ƙarfin fushinka','who knows the power of your anger']]),
  row(`Teach us {{pcm}} our days, so our hearts {{yo}}. {{de}}—{{he}}. {{ha}}.`,
    ['count days we get','count the days we have'], ['gba ọgbọ́n wọlé gan','truly gain wisdom'], ['weise Herzen daraus gewinnen','gain wise hearts from it'], ['limnot yameinu ken hoda venavo levav chokhmah','teach us to number our days so we may bring in a heart of wisdom'], [['ha','ka koya mana ƙidaya kwanakinmu','teach us to count our days']]),
  row(`Lord, {{pcm}}—how long? {{yo}} toward your servants. {{de}}—{{he}}. {{jam}}.`,
    ['abeg come back now','please return now'], ['ṣàánú fún ìránṣẹ́ rẹ','have compassion on your servants'], ['hab Erbarmen mit deinen Dienern','have compassion on your servants'], ['shuvah Adonai ad matai vehinachem al avadeikha','return LORD, how long, and have compassion on your servants'], [['jam','Lord come back to wi','Lord return to us']]),
  row(`At morning, {{pcm}} with mercy; {{yo}} all our days. {{de}}—{{he}}. {{jam}}.`,
    ['abeg fill us early','please satisfy us early'], ['ká yọ̀ kí a sì láyọ̀','let us rejoice and be glad'], ['mit deiner Güte sättigen','satisfy with your mercy'], ['sabbenu vaboker chasdekha uneranenah venismechah bechol yameinu','satisfy us in morning with mercy, so we rejoice all our days'], [['jam','Make wi glad every day','make us glad every day']]),
  row(`Make us {{pcm}} for as many days as you afflicted us, as many years {{yo}}. {{de}}—{{he}}. {{jam}}.`,
    ['make we glad again after pain','make us glad again after pain'], ['a rí ọjọ́ ìpọnjú','we saw days of suffering'], ['so lange wir Leid sahen','for as long as we saw suffering'], ['samchenu kimot inita-nu shenot rainu raah','make us glad for the days you afflicted us and years we saw evil'], [['jam','Joy match di years of pain','joy match the years of pain']]),
  row(`Let your work {{pcm}} to your servants; {{yo}} to their children. {{de}}—{{he}}. {{jam}}.`,
    ['make your work show clear now','let your work appear clearly now'], ['ògo rẹ hàn sí àwọn ọmọ wọn','your glory appears to their children'], ['deine Werke vor Dienern erscheinen','your works appear to servants'], ['yeraeh el avadeikha poolekha vahadarekha al beneihem','let your work appear to your servants and your glory to their children'], [['jam','Show di children yuh glory','show the children your glory']]),
  row(`Lord our God, let your beauty {{pcm}} on us; {{yo}} the work of our hands—yes, establish it. {{de}}—{{he}}. {{sw}}.`,
    ['dey rest upon us','rest upon us'], ['mú iṣẹ́ ọwọ́ wa dúró','establish the work of our hands'], ['bestätige unsere Hände Werk','establish the work of our hands'], ['vihi noam Adonai Eloheinu aleinu umaaseh yadeinu konenah aleinu','let the Lord our God’s beauty be upon us; establish the work of our hands'], [['sw','thibitisha kazi ya mikono yetu','establish the work of our hands']]),
];

const voice = [
  `LORD, generation after generation, when we needed somewhere to belong, you were home, {{pcm}}, {{yo}}, {{de}}, {{fr}}; {{he}}.`,
  `Before a single mountain rose, before earth had a shape, you were already God, {{pcm}}, {{es}}. From forever to forever, {{yo}}, {{de}}, {{fr}}; {{he}}.`,
  `You turn us back to dust, {{pcm}}, then call to us, “Return, children of humanity,” {{yo}}, {{de}}, {{fr}}; {{he}}.`,
  `A thousand years to you? Like yesterday after it has slipped away, {{pcm}}, {{de}}. Like one short watch in the night, {{yo}}, {{fr}}; {{he}}.`,
  `You sweep people off like floodwater, {{pcm}}. Their lives pass like sleep; morning comes and they sprout like grass, {{yo}}, {{de}}, {{ig}}; {{he}}.`,
  `Morning grass rises green, {{pcm}}. By evening it has been cut and dries out, {{yo}}, {{de}}, {{ig}}; {{he}}—our span moves that fast.`,
  `Your anger has consumed us, {{pcm}}, and your wrath leaves us shaken, {{yo}}, {{de}}, {{ig}}; {{he}}.`,
  `Nothing stays hidden from you: our wrongs are set before your face, {{pcm}}, {{he}}. Even what we did in secret stands in your light, {{yo}}, {{de}}, {{ig}}.`,
  `Our days drain away under your wrath, {{pcm}}, {{de}}. Our years go by like a story already told, {{yo}}, {{ha}}; {{he}}.`,
  `Seventy years is our usual stretch, {{pcm}}; eighty if we're strong. Yet even that strength carries toil and grief, {{yo}}, {{ha}}. Then our days are cut short and we fly away, {{de}}; {{he}}.`,
  `Who really understands the force of your anger, {{pcm}}, {{de}}, {{ha}}? Its weight matches the awe we owe you, {{yo}}; {{he}}.`,
  `So teach us to count these days honestly, {{pcm}}, {{ha}}. Let that counting turn our hearts toward wisdom, {{yo}}, {{de}}; {{he}}.`,
  `LORD, please turn back to us—how much longer, {{pcm}}, {{jam}}? Look on your servants with compassion, {{yo}}, {{de}}; {{he}}.`,
  `At morning light, fill us with your steadfast love, {{pcm}}, {{de}}. Then joy can stay with us through every day, {{yo}}, {{jam}}; {{he}}.`,
  `We have known years of trouble under your hand, {{yo}}, {{de}}. Give us gladness to match those hard days, {{pcm}}, {{jam}}; {{he}}.`,
  `Show your servants what you are doing, {{pcm}}, {{de}}. Let their children see your glory too, {{yo}}, {{jam}}; {{he}}.`,
  `LORD our God, let your beauty settle over us, {{pcm}}. Make the work of our hands stand firm—yes, establish it, {{yo}}, {{de}}, {{sw}}; {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 17) throw new Error(`Psalm 90 draft incomplete: ${rows.length}/17 verses`);
writePsalmsDraft(90, rows, 'saved local Psalm 90 (17 verses)');
