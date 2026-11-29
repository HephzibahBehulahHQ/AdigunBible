import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`O God, {{he}}—my {{yo}} stays steady. {{pcm}} with every bit of my glory; {{de}}. For real, praise is where my voice is going. {{fr}}, {{es}}.`,
    ['I go sing your praise', 'I will sing your praise'], ['ọkàn mi dúró ṣinṣin', 'my heart stands firm'], ['mein Innerstes singt mit', 'my innermost self sings along'], ['nakhon libi Elohim ashirah vaazamerah', 'my heart is steadfast, God; I will sing and praise'], [['fr', 'mon cœur est affermi', 'my heart is steady'], ['es', 'cantaré con toda mi alma', 'I will sing with all my soul']]),
  row(`{{he}}—{{pcm}}, {{yo}}; {{de}} before dawn. No cap, psaltery and harp, wake up; I am getting up early with you. {{fr}}, {{sw}}.`,
    ['make music wake up', 'let the music wake up'], ['dùùrù àti háàpù jí', 'psaltery and harp wake'], ['ich wecke den Morgen', 'I awaken the morning'], ['urah hanevel vechinor airah shachar', 'awake, psaltery and harp; I will awaken the dawn'], [['fr', 'réveillez vous harpe et lyre', 'wake, harp and lyre'], ['sw', 'nitaamka alfajiri na kuimba', 'I will wake at dawn and sing']]),
  row(`{{he}}—{{pcm}} right among {{yo}} and carry a song {{de}}. For real, LORD, the nations will hear my thanks to you. {{fr}}.`,
    ['I go thank you Lord', 'I will thank you, LORD'], ['àárín àwọn ènìyàn rẹ', 'among your people'], ['unter den Völkern singen', 'sing among the nations'], ['odekha vaamim Adonai vaazamerkha baleumim', 'I will thank you among peoples, LORD, and sing among nations'], [['fr', 'je te louerai parmi les peuples', 'I will praise you among the peoples']]),
  row(`{{he}}—your {{yo}} reaches over heaven, and {{de}} climbs into the clouds. No cap, LORD, your mercy and truth have no small ceiling. {{pcm}}, {{fr}}.`,
    ['your mercy no get limit', 'your mercy has no limit'], ['àánú rẹ ga ju ọ̀run', 'your mercy is higher than heaven'], ['deine Wahrheit reicht zu Wolken', 'your truth reaches the clouds'], ['ki gadol meal shamayim chasdekha vead shechakim amitekha', 'your mercy is great above heaven and truth reaches the clouds'], [['fr', 'ta fidélité atteint les nuages', 'your faithfulness reaches the clouds']]),
  row(`God, {{he}}—{{pcm}} above {{yo}}; let {{de}} stretch over the whole earth. For real, your glory belongs high everywhere. {{ig}}.`,
    ['God rise high above heaven', 'God, be exalted above heaven'], ['ọ̀run gbogbo tí ó ga', 'all the high heavens'], ['deine Herrlichkeit über die Erde', 'your glory over the earth'], ['rumah al shamayim Elohim veal kol haaretz kevodekha', 'be exalted above heaven, God, and let your glory cover earth'], [['ig', 'ebube gị kpuchie ụwa niile', 'your glory covers all the earth']]),
  row(`{{he}}—{{pcm}} whom you {{yo}}; {{de}}, and answer me. Lord, your right hand can bring them through. {{ig}}.`,
    ['save people wey you love', 'save the people you love'], ['àwọn olólùfẹ́ rẹ gan', 'your beloved ones'], ['mit deiner Rechten retten', 'save with your right hand'], ['lemaan yechaltzun yedidekha hoshiah yeminekha vaaneni', 'that your beloved may be rescued, save with your right hand and answer me'], [['ig', 'zọpụta ndị ị hụrụ nanya', 'save those whom you love']]),
  row(`{{he}}—God spoke {{yo}}: “{{pcm}}; {{de}}.” For real, Shechem will be divided and Succoth's valley measured under his word. {{ig}}.`,
    ['I go divide Shechem', 'I will divide Shechem'], ['ní ibi mímọ́ tirẹ̀', 'from his holy place'], ['das Tal Sukkots vermessen', 'measure Succoth’s valley'], ['Elohim diber bekodsho eelozah achalkah Shekhem', 'God spoke from his holiness: I rejoice and will divide Shechem'], [['ig', 'aga m atụ ndagwurugwu Sukot', 'I will measure the valley of Succoth']]),
  row(`His holy claim continues: “{{he}}—{{pcm}}; {{yo}}; {{de}}.” No cap, Gilead and Manasseh are his, Ephraim his head-strength, Judah his lawgiver. {{ig}}.`,
    ['Gilead and Manasseh be mine', 'Gilead and Manasseh are mine'], ['Efraimu ni agbára orí mi', 'Ephraim is the strength of my head'], ['Juda ist mein Gesetzgeber', 'Judah is my lawgiver'], ['li Gilad li Menasheh veEfrayim maoz roshi', 'Gilead and Manasseh are mine; Ephraim is the strength of my head'], [['ig', 'Juda bụ onye na enye iwu', 'Judah is the one who gives law']]),
  row(`The oracle stays bold: “{{he}}—{{pcm}}; over {{yo}} I throw {{de}}, and over Philistia I shout in triumph.” Seriously, the nations are not beyond God's rule. {{ha}}.`,
    ['Moab be my washbasin', 'Moab is my washbasin'], ['ilẹ̀ Edomu tí mo tẹ̀', 'the land of Edom that I tread'], ['meinen Schuh werfe ich', 'I throw my shoe'], ['Moav sir rachtzi al Edom ashlich naali', 'Moab is my washbasin; over Edom I cast my shoe'], [['ha', 'zan yi murna bisa Filistiya', 'I will rejoice over Philistia']]),
  row(`{{he}}—{{pcm}} into {{yo}}? Who will {{de}}? For real, the psalmist asks for a guide to Edom and its fortified city. {{ha}}, {{jam}}.`,
    ['who go lead me there', 'who will lead me there'], ['ìlú olódi tó lágbára', 'the strong fortified city'], ['mich nach Edom führen', 'lead me to Edom'], ['mi yovileini ir mivtzar mi nachani ad Edom', 'who will bring me to the strong city; who leads me to Edom'], [['ha', 'wa zai kai ni can', 'who will take me there'], ['jam', 'who a go lead me', 'who will lead me']]),
  row(`{{he}}—{{pcm}}? God, have you {{yo}}, and will you not {{de}} with our armies? Seriously, we cannot go without you. {{ha}}, {{jam}}.`,
    ['God you no come with us', 'God, will you not come with us'], ['kọ̀ wá sílẹ̀ lọ́wọ́', 'cast us off from your hand'], ['mit unseren Heeren ausziehen', 'go out with our armies'], ['halo Elohim zanachtanu velo tetze Elohim betzivoteinu', 'God, have you cast us off and will you not go out with our armies'], [['ha', 'Allah ka bar mu ne', 'God, have you abandoned us'], ['jam', 'God walk wid wi army', 'God, walk with our army']]),
  row(`{{he}}—{{pcm}} out of {{yo}}; {{de}} cannot hold. No cap, human help runs out, so we ask you to rescue us. {{ha}}, {{jam}}.`,
    ['God help us for trouble', 'God, help us in trouble'], ['ìpọ́njú tó ń dé bá wa', 'the trouble coming upon us'], ['Menschenhilfe ist völlig vergeblich', 'human help is utterly vain'], ['havah lanu ezrat mitzar veshav teshuat adam', 'give us help from trouble, for human salvation is vain'], [['ha', 'taimakon mutane banza ne', 'human help is vain'], ['jam', 'human help cyaan save wi', 'human help cannot save us']]),
  row(`{{he}}—{{pcm}} with God, because {{yo}} and {{de}}. For real, he himself will trample our enemies; courage comes through him. {{jam}}.`,
    ['we go act with courage', 'we will act with courage'], ['Ọlọ́run ni agbára wa', 'God is our strength'], ['er zertritt unsere Feinde', 'he tramples our enemies'], ['beElohim naaseh chayil vehu yavus tzareinu', 'through God we act valiantly, and he tramples our foes'], [['jam', 'God mek wi brave', 'God makes us brave']]),
];

const voice = [
  `God, my heart is steady—{{yo}}. I will sing and bring praise with all my glory, {{pcm}}; {{de}}; {{fr}}; {{es}}. {{he}}.`,
  `Psaltery and harp, wake up! {{pcm}}; {{yo}}. I will wake before the morning light, {{de}}; {{fr}}; {{sw}}. {{he}}.`,
  `Lord, I will thank you among the peoples, {{pcm}}, and sing to you among the nations, {{yo}}, {{de}}, {{fr}}. {{he}}.`,
  `Your mercy rises higher than the heavens, {{yo}}, and your truth reaches the clouds, {{de}}. {{pcm}}; {{fr}}. {{he}}.`,
  `God, be exalted above the heavens—{{pcm}}, {{yo}}—and let your glory spread above all the earth, {{de}}, {{ig}}. {{he}}.`,
  `Save the ones you love, {{pcm}}, {{yo}}; rescue them with your right hand and answer me, {{de}}, {{ig}}. {{he}}.`,
  `God spoke in his holiness; I rejoice to hear him: “I will divide Shechem and measure Succoth's valley—{{pcm}}, {{yo}}, {{de}}, {{ig}}.” {{he}}.`,
  `“Gilead is mine; Manasseh is mine. Ephraim is the strength of my head, {{pcm}}, {{yo}}; Judah is my lawgiver, {{de}}, {{ig}}.” {{he}}.`,
  `“Moab is my washbasin, {{pcm}}; over Edom I cast my shoe, {{yo}}, {{de}}; over Philistia I shout in triumph, {{ha}}.” {{he}}.`,
  `Who will bring me to the fortified city, {{pcm}}, {{yo}}? Who will lead me into Edom, {{de}}, {{ha}}, {{jam}}? {{he}}.`,
  `God, have you cast us off, {{yo}}? Will you not go out with our armies, {{pcm}}, {{de}}, {{ha}}, {{jam}}? {{he}}.`,
  `Give us help in this trouble, {{pcm}}, {{yo}}; human help is empty, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `With God we will act bravely, {{pcm}}, {{yo}}; he himself will trample our enemies, {{de}}, {{jam}}. {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

writePsalmsDraft(108, rows, 'saved local Chapter 108.txt');
