import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`They said, “{{yo}},” and {{pcm}}. {{he}}—the LORD's house was the call, {{de}}. {{fr}}; {{ig}}; {{es}}—we are going together.`,
    ['I happy well well', 'I was very glad'], ['ẹ jẹ́ ká lọ sílé Olúwa', 'let us go to the LORD’s house'], ['zum Haus des HERRN gehen', 'go to the LORD’s house'], ['samachti beomrim li beit Adonai nelekh', 'I rejoiced when they said to me, let us go to the LORD’s house'], [['fr', 'allons à la maison du Seigneur', 'let us go to the LORD’s house'], ['ig', 'ka anyị gaa n ụlọ Onyenwe anyị', 'let us go to the LORD’s house'], ['es', 'vamos a la casa del Señor', 'let us go to the LORD’s house']]),
  row(`Jerusalem, our feet stand in your gates, {{pcm}}, {{yo}}. {{he}}; {{de}}. {{fr}}; {{ig}}; {{sw}}—we have arrived.`,
    ['our feet don reach', 'our feet have arrived'], ['nínú ẹnu-ọ̀nà ìlú Jerúsálẹ́mù', 'inside Jerusalem city’s gates'], ['in deinen Toren stehen', 'stand inside your gates'], ['omedot hayu ragleinu bishaarayikh Yerushalayim', 'our feet stood within your gates, Jerusalem'], [['fr', 'nos pieds sont dans tes portes', 'our feet are inside your gates'], ['ig', 'ụkwụ anyị nọ n ọnụ ụzọ', 'our feet are at the gate'], ['sw', 'miguu yetu iko malangoni', 'our feet are at the gates']]),
  row(`Jerusalem, {{pcm}}; {{yo}}. {{he}}—your buildings fit close together, {{de}}. {{fr}}; {{ig}}.`,
    ['Jerusalem join together tight', 'Jerusalem is joined tightly together'], ['ìlú tí a kọ́ pọ̀', 'a city built together'], ['fest miteinander verbunden gebaut', 'built firmly joined together'], ['Yerushalayim habenuyah keir shechubrah lah yachdav', 'Jerusalem is built as a city joined closely together'], [['fr', 'ville bien liée ensemble', 'a city well joined together'], ['ig', 'obodo e jikọtara ọnụ', 'a city joined together']]),
  row(`The tribes climb up, {{pcm}}, the LORD's own, {{yo}}. {{he}}—according to Israel's testimony, {{de}}, they give thanks to his name, {{fr}}, {{ig}}.`,
    ['tribes go up together', 'the tribes go up together'], ['àwọn ẹ̀yà Olúwa náà', 'the LORD’s tribes'], ['nach Israels festem Zeugnis', 'according to Israel’s established testimony'], ['shesham alu shevatim shivtei Yah edut leYisrael', 'there the LORD’s tribes go up, a testimony to Israel'], [['fr', 'rendre grâce au nom du Seigneur', 'give thanks to the LORD’s name'], ['ig', 'kele aha Onyenwe anyị', 'thank the LORD’s name']]),
  row(`There, {{pcm}}—{{yo}}. {{he}}; {{de}}—those seats belong to David's house. {{ha}}; {{jam}}.`,
    ['judgment thrones dey there', 'judgment thrones are there'], ['ìtẹ́ ìdájọ́ dúró níbẹ̀', 'a judgment throne stands there'], ['dem Haus Davids zugehörig', 'belonging to David’s house'], ['ki shamah yashvu chisot lemishpat kisot leveit David', 'there thrones for judgment are set, the thrones of David’s house'], [['ha', 'kursiyoyin shari a suna can', 'judgment seats are there'], ['jam', 'David house have judgment seat', 'David’s house has a judgment seat']]),
  row(`Pray for Jerusalem, {{pcm}}—{{yo}}. {{he}}; {{de}}—may those who love her prosper. {{ha}}; {{jam}}.`,
    ['pray for Jerusalem peace', 'pray for Jerusalem’s peace'], ['àlàáfíà fún ìlú Jerúsálẹ́mù', 'peace for Jerusalem city'], ['wer dich liebt soll gedeihen', 'whoever loves you shall prosper'], ['shaalu shelom Yerushalayim yishlayu ohavayikh', 'pray for Jerusalem’s peace; those loving you shall prosper'], [['ha', 'ku roƙi salamar Urushalima', 'pray for Jerusalem’s peace'], ['jam', 'pray peace fi Jerusalem', 'pray for Jerusalem’s peace']]),
  row(`{{pcm}}—may peace fill {{yo}}. {{de}}—may prosperity fill your palaces. {{he}}—peace and plenty inside Jerusalem. {{ha}}; {{jam}}.`,
    ['peace stay inside walls', 'peace stays inside the walls'], ['àwọn odi tí ó yí ká', 'the walls that surround'], ['Wohlstand in deinen Palästen', 'prosperity within your palaces'], ['yehi shalom becheilekh shalvah bearmenotayikh', 'may peace be within your walls and prosperity in your palaces'], [['ha', 'salama ta kasance cikin ganuwarki', 'peace be within your walls'], ['jam', 'prosperity stay inna palace', 'prosperity remains in the palace']]),
  row(`For {{pcm}} and {{yo}}, I speak “{{de}}.” {{he}}—peace within you, Jerusalem. {{ha}}; {{jam}}.`,
    ['my brothers my companions', 'my brothers and my companions'], ['àwọn ọ̀rẹ́ mi pẹ̀lú', 'my friends as well'], ['Friede sei in dir', 'peace be within you'], ['lemaan achai vereai adaberah na shalom bakh', 'for my brothers and companions I will say, peace be in you'], [['ha', 'saboda yan uwana da abokaina', 'for my brothers and friends'], ['jam', 'peace fi yuh my people', 'peace to you, my people']]),
  row(`Because of {{yo}}, {{he}}. {{pcm}}—Jerusalem, I seek your good, {{de}}. The LORD's house moves this prayer.`,
    ['I seek good for city', 'I seek good for the city'], ['ilé Olúwa Ọlọ́run wa', 'the house of the LORD our God'], ['dein Wohl aktiv suchen', 'actively seek your good'], ['lemaan beit Adonai Eloheinu avakshah tov lakh', 'because of the LORD our God’s house, I will seek your good']),
];

writePsalmsDraft(122, rows, 'saved local Chapter 122.txt');
