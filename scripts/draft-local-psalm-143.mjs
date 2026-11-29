import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`LORD, {{he}}—{{pcm}}. {{yo}}, {{de}}; answer my pleading voice because you are faithful and righteous. {{fr}}; {{ig}}; {{es}}.`,
    ['hear my prayer God please', 'hear my prayer, God, please'], ['òtítọ́ rẹ àti òdodo', 'your faithfulness and righteousness'], ['antworte in deiner Treue', 'answer in your faithfulness'], ['Adonai shema tefilati haazinah el tachanunai beemunatkha aneni', 'LORD, hear my prayer and pleas; answer in your faithfulness'], [['fr', 'réponds selon ta justice', 'answer according to your righteousness'], ['ig', 'zaa m n eziokwu gị', 'answer me in your faithfulness'], ['es', 'oye mis súplicas Señor', 'hear my pleas, LORD']]),
  row(`{{he}}—{{pcm}} with {{yo}}. {{de}} before you; I'm your servant, and no one alive can stand righteous in your judgment. {{fr}}; {{ig}}; {{sw}}.`,
    ['no judge your servant now', 'do not judge your servant now'], ['ìdájọ́ rẹ lórí mi', 'your judgment upon me'], ['kein Lebender ist gerecht', 'no living person is righteous'], ['veal tavo vemishpat et avdekha ki lo yitzdak lefaneikha kol chai', 'do not enter judgment with your servant, for no living one is justified before you'], [['fr', 'personne vivant ne sera juste devant toi', 'no living one will be justified before you'], ['ig', 'ekpela ohu gị ikpe', 'do not judge your servant'], ['sw', 'hakuna aliye hai mwenye haki mbele zako', 'no living one is righteous before you']]),
  row(`{{he}}—{{pcm}} into {{yo}}; {{de}} is where he forced me to live. My enemy drove me to the ground and left me in darkness like the long dead. {{fr}}; {{ig}}.`,
    ['enemy chase my soul down', 'the enemy pursued my soul down'], ['ìyè mi dé ilẹ̀', 'my life reached the ground'], ['im Dunkel wie längst Tote', 'in darkness like the long dead'], ['ki radaf oyev nafshi dika laaretz chayati', 'the enemy pursued my soul and crushed my life to the ground'], [['fr', 'il me fait habiter les ténèbres', 'he makes me dwell in darkness'], ['ig', 'o wedara ndụ m n ala', 'he brought my life to the ground']]),
  row(`{{he}}—{{pcm}}; {{yo}} is {{de}}. My spirit folds under it, my heart goes desolate inside me. {{fr}}; {{ig}}.`,
    ['my spirit don weak inside', 'my spirit is overwhelmed within'], ['ọkàn mi di ahoro', 'my heart became desolate'], ['mein Herz ist ganz verlassen', 'my heart is completely desolate'], ['vatitatef alai ruchi betokhi yishtomem libi', 'my spirit faints within me and my heart is desolate'], [['fr', 'mon esprit est accablé', 'my spirit is overwhelmed'], ['ig', 'obi m gbara ọchịchịrị', 'my heart became dark']]),
  row(`{{he}}—{{pcm}} and {{yo}}; {{de}}. I keep replaying the old days and every work of your hands, for real. {{ha}}; {{jam}}.`,
    ['I remember old days well', 'I remember the old days well'], ['iṣẹ́ ọwọ́ rẹ gbogbo', 'all the work of your hands'], ['über all deine Werke nachdenken', 'ponder all your works'], ['zakharti yamim mikedem hagiti vekhol poalekha', 'I remember ancient days and meditate on all your works'], [['ha', 'ina tunanin ayyukan hannunka', 'I think on the works of your hands'], ['jam', 'mi mind dwell pon yuh works', 'my mind dwells on your works']]),
  row(`{{he}}—{{pcm}}; {{yo}} like {{de}}. My hands reach up, and my soul is dry for you like thirsty earth. Selah. {{ha}}; {{jam}}.`,
    ['I stretch hands to you', 'I stretch my hands to you'], ['ẹ̀mí mi ń gbẹ fún ọ', 'my soul thirsts for you'], ['wie ein dürres Land', 'like a dry land'], ['perasti yadai eleikha nafshi keeretz ayefah lakh', 'I spread my hands to you; my soul thirsts like weary land'], [['ha', 'raina tana ƙishirwa gare ka', 'my soul thirsts for you'], ['jam', 'mi soul dry like land', 'my soul is dry like land']]),
  row(`{{he}}—{{pcm}}; {{yo}} is fading. {{de}} from me, LORD, or I'll be like those going down to the pit. {{ha}}; {{jam}}.`,
    ['answer me quick God please', 'answer me quickly, God, please'], ['ẹ̀mí mi ń rẹ̀ lọ', 'my spirit is failing'], ['verbirg dein Gesicht nicht', 'do not hide your face'], ['maher aneni Adonai kaltah ruchi al taster paneikha', 'answer quickly, LORD; my spirit fails; do not hide your face'], [['ha', 'kada ka ɓoye fuskarka gare ni', 'do not hide your face from me'], ['jam', 'mi spirit fail God answer', 'my spirit fails, God; answer']]),
  row(`{{he}} in {{yo}}—{{pcm}}. {{de}} to walk; I lift my soul to you, trusting you to show me the morning path. {{ha}}; {{jam}}.`,
    ['let me hear love morning', 'let me hear your love in the morning'], ['ìfẹ́ rẹ ní òwúrọ̀', 'your lovingkindness in the morning'], ['zeige mir meinen Weg', 'show me my path'], ['hashmieni vaboker chasdekha ki vekha vatachti hodiieni derekh zu elekh', 'let me hear your kindness in morning, for I trust you; show me the way to walk'], [['ha', 'ka nuna mini hanyar tafiya', 'show me the way to walk'], ['jam', 'mi lift soul to yuh', 'I lift my soul to you']]),
  row(`{{he}}—{{pcm}} from {{yo}}. {{de}}; you are the hiding place I run toward, LORD.`,
    ['save me from my enemies', 'save me from my enemies'], ['ọwọ́ àwọn ọ̀tá mi', 'the hand of my enemies'], ['bei dir suche ich Schutz', 'in you I seek protection'], ['hatzileni meoyevai Adonai eleikha chisiti', 'deliver me from my enemies, LORD; to you I flee for shelter']),
  row(`{{he}}—{{pcm}}; {{yo}} is the path I need. {{de}} into upright land; you are my God, so train my steps to do your will.`,
    ['teach me your own will', 'teach me your own will'], ['ìfẹ́ rẹ kí n ṣe', 'your will for me to do'], ['dein guter Geist leite mich', 'your good Spirit lead me'], ['lamdeni laasot retzonekha ki atah Elohai ruchakha tovah', 'teach me to do your will, for you are my God; your Spirit is good']),
  row(`{{he}}—{{pcm}} {{yo}}; {{de}}. Revive me for your name's sake; your righteousness is why I ask to be pulled from trouble.`,
    ['bring my soul back alive', 'revive my soul'], ['nítorí orúkọ rẹ gan', 'for your name’s sake indeed'], ['rette mich aus der Not', 'rescue me from distress'], ['lemaan shimkha Adonai techayeni betzidkatekha totzi mitzarah nafshi', 'for your name, LORD, revive me; in your righteousness bring my soul out of trouble']),
  row(`{{he}}—{{pcm}} through {{yo}}; {{de}} who afflict my soul. I am your servant, LORD; cut them off in your mercy.`,
    ['cut off all my enemies', 'cut off all my enemies'], ['ní àánú rẹ gé wọn', 'in your mercy cut them off'], ['vernichte alle meine Bedränger', 'destroy all my afflicters'], ['uvechasdekha tatzmit oyevai vehaavadta kol tzorerei nafshi', 'in your mercy cut off my enemies and destroy all who afflict my soul']),
];

writePsalmsDraft(143, rows, 'saved local Chapter 143.txt');
