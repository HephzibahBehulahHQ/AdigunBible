import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`The invitation came—“{{yo}}”—and joy rose in me, {{pcm}}, {{he}}. To the LORD's house we go, {{de}}, {{fr}}, {{ig}}, {{es}}; I was glad to hear it.`,
    ['my heart glad well well', 'I was very glad'], ['ẹ jẹ́ ká lọ sílé Olúwa', 'let us go to the LORD’s house'], ['zum Haus des HERRN gehen', 'go to the LORD’s house'], ['samachti beomrim li beit Adonai nelekh', 'I rejoiced when they said to me, let us go to the LORD’s house'], [['fr', 'allons à la maison du Seigneur', 'let us go to the LORD’s house'], ['ig', 'ka anyị gaa n ụlọ Onyenwe anyị', 'let us go to the LORD’s house'], ['es', 'vamos a la casa del Señor', 'let us go to the LORD’s house']]),
  row(`Jerusalem, we have reached your gates and our feet are planted inside—{{pcm}}, {{yo}}, {{he}}. {{de}}, {{fr}}, {{ig}}, {{sw}}; we are here.`,
    ['our feet don reach', 'our feet have arrived'], ['nínú ẹnu-ọ̀nà ìlú Jerúsálẹ́mù', 'inside Jerusalem city’s gates'], ['in deinen Toren stehen', 'stand inside your gates'], ['omedot hayu ragleinu bishaarayikh Yerushalayim', 'our feet stood within your gates, Jerusalem'], [['fr', 'nos pieds sont dans tes portes', 'our feet are inside your gates'], ['ig', 'ụkwụ anyị nọ n ọnụ ụzọ', 'our feet are at the gate'], ['sw', 'miguu yetu iko malangoni', 'our feet are at the gates']]),
  row(`Jerusalem, look how your whole city fits together—{{pcm}}, {{yo}}. {{he}}; {{de}}, {{fr}}, {{ig}}—every part joined close.`,
    ['Jerusalem buildings join well well', 'Jerusalem is built closely together'], ['ìlú tí a kọ́ pọ̀', 'a city built together'], ['fest miteinander verbunden gebaut', 'built firmly joined together'], ['Yerushalayim habenuyah keir shechubrah lah yachdav', 'Jerusalem is built as a city joined closely together'], [['fr', 'ville bien liée ensemble', 'a city well joined together'], ['ig', 'obodo e jikọtara ọnụ', 'a city joined together']]),
  row(`Here come the tribes climbing up—{{pcm}}, {{yo}}—the LORD's own. They go by Israel's testimony, {{he}}, {{de}}, to thank his name, {{fr}}, {{ig}}.`,
    ['tribes go up together', 'the tribes go up together'], ['àwọn ẹ̀yà Olúwa náà', 'the LORD’s tribes'], ['nach Israels festem Zeugnis', 'according to Israel’s established testimony'], ['shesham alu shevatim shivtei Yah edut leYisrael', 'there the LORD’s tribes go up, a testimony to Israel'], [['fr', 'rendre grâce au nom du Seigneur', 'give thanks to the LORD’s name'], ['ig', 'kele aha Onyenwe anyị', 'thank the LORD’s name']]),
  row(`And there sit the judgment thrones—{{pcm}}, {{yo}}, {{he}}—the seats of David's house, {{de}}, {{ha}}, {{jam}}. Justice has its place there.`,
    ['judgment thrones dey there', 'judgment thrones are there'], ['ìtẹ́ ìdájọ́ dúró níbẹ̀', 'a judgment throne stands there'], ['dem Haus Davids zugehörig', 'belonging to David’s house'], ['ki shamah yashvu chisot lemishpat kisot leveit David', 'there thrones for judgment are set, the thrones of David’s house'], [['ha', 'kursiyoyin shari a suna can', 'judgment seats are there'], ['jam', 'David house have judgment seat', 'David’s house has a judgment seat']]),
  row(`Jerusalem needs our prayer: {{pcm}}, {{yo}}, {{he}}. If you love her, may you thrive—{{de}}, {{ha}}, {{jam}}. Peace is what we are asking for.`,
    ['pray for Jerusalem peace', 'pray for Jerusalem’s peace'], ['àlàáfíà fún ìlú Jerúsálẹ́mù', 'peace for Jerusalem city'], ['wer dich liebt soll gedeihen', 'whoever loves you shall prosper'], ['shaalu shelom Yerushalayim yishlayu ohavayikh', 'pray for Jerusalem’s peace; those loving you shall prosper'], [['ha', 'ku roƙi salamar Urushalima', 'pray for Jerusalem’s peace'], ['jam', 'pray peace fi Jerusalem', 'pray for Jerusalem’s peace']]),
  row(`May peace settle inside your walls—{{pcm}}, {{yo}}, {{ha}}—and prosperity fill your palaces, {{de}}, {{jam}}. {{he}}; Jerusalem, let both live within you.`,
    ['peace stay inside walls', 'peace stays inside the walls'], ['àwọn odi tí ó yí ká', 'the walls that surround'], ['Wohlstand in deinen Palästen', 'prosperity within your palaces'], ['yehi shalom becheilekh shalvah bearmenotayikh', 'may peace be within your walls and prosperity in your palaces'], [['ha', 'salama ta kasance cikin ganuwarki', 'peace be within your walls'], ['jam', 'prosperity stay inna palace', 'prosperity remains in the palace']]),
  row(`My brothers and companions are why I say it—{{pcm}}, {{yo}}, {{ha}}: “{{de}}.” {{he}}, {{jam}}. Jerusalem, peace be inside you.`,
    ['my brothers and people wey dey with me', 'my brothers and companions'], ['àwọn ọ̀rẹ́ mi pẹ̀lú', 'my friends as well'], ['Friede sei in dir', 'peace be within you'], ['lemaan achai vereai adaberah na shalom bakh', 'for my brothers and companions I will say, peace be in you'], [['ha', 'saboda yan uwana da abokaina', 'for my brothers and friends'], ['jam', 'peace fi yuh my people', 'peace to you, my people']]),
  row(`For the sake of the LORD our God's house—{{yo}}, {{he}}—I will keep seeking your good, Jerusalem: {{pcm}}, {{de}}.`,
    ['I dey seek good for dis city', 'I seek good for this city'], ['ilé Olúwa Ọlọ́run wa', 'the house of the LORD our God'], ['dein Wohl aktiv suchen', 'actively seek your good'], ['lemaan beit Adonai Eloheinu avakshah tov lakh', 'because of the LORD our God’s house, I will seek your good']),
];

writePsalmsDraft(122, rows, 'saved local Chapter 122.txt');
