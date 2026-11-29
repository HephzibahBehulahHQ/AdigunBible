import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} when they invited me, “{{yo}}.” {{de}} was the destination. For real, my heart lit up at the call to worship. {{fr}}; {{ig}}; {{es}}.`,
    ['I happy well well', 'I was very glad'], ['ẹ jẹ́ ká lọ sílé Olúwa', 'let us go to the LORD’s house'], ['zum Haus des HERRN gehen', 'go to the LORD’s house'], ['samachti beomrim li beit Adonai nelekh', 'I rejoiced when they said to me, let us go to the LORD’s house'], [['fr', 'allons à la maison du Seigneur', 'let us go to the LORD’s house'], ['ig', 'ka anyị gaa n ụlọ Onyenwe anyị', 'let us go to the LORD’s house'], ['es', 'vamos a la casa del Señor', 'let us go to the LORD’s house']]),
  row(`{{he}}—{{pcm}} stand {{yo}}, Jerusalem; {{de}} now surround us. No cap, our feet have reached your gates. {{fr}}; {{ig}}; {{sw}}.`,
    ['our feet don reach', 'our feet have arrived'], ['nínú ẹnu-ọ̀nà ìlú Jerúsálẹ́mù', 'inside Jerusalem city’s gates'], ['in deinen Toren stehen', 'stand inside your gates'], ['omedot hayu ragleinu bishaarayikh Yerushalayim', 'our feet stood within your gates, Jerusalem'], [['fr', 'nos pieds sont dans tes portes', 'our feet are inside your gates'], ['ig', 'ụkwụ anyị nọ n ọnụ ụzọ', 'our feet are at the gate'], ['sw', 'miguu yetu iko malangoni', 'our feet are at the gates']]),
  row(`{{he}}—{{pcm}} fits {{yo}}, a city {{de}}. For real, Jerusalem is built with its parts joined closely. {{fr}}; {{ig}}.`,
    ['Jerusalem join together tight', 'Jerusalem is joined tightly together'], ['ìlú tí a kọ́ pọ̀', 'a city built together'], ['fest miteinander verbunden gebaut', 'built firmly joined together'], ['Yerushalayim habenuyah keir shechubrah lah yachdav', 'Jerusalem is built as a city joined closely together'], [['fr', 'ville bien liée ensemble', 'a city well joined together'], ['ig', 'obodo e jikọtara ọnụ', 'a city joined together']]),
  row(`{{he}}—{{pcm}} climb {{yo}}, the LORD's tribes, following {{de}} to thank his name. No cap, Israel's testimony brings them here. {{fr}}; {{ig}}.`,
    ['tribes go up together', 'the tribes go up together'], ['àwọn ẹ̀yà Olúwa náà', 'the LORD’s tribes'], ['nach Israels festem Zeugnis', 'according to Israel’s established testimony'], ['shesham alu shevatim shivtei Yah edut leYisrael', 'there the LORD’s tribes go up, a testimony to Israel'], [['fr', 'rendre grâce au nom du Seigneur', 'give thanks to the LORD’s name'], ['ig', 'kele aha Onyenwe anyị', 'thank the LORD’s name']]),
  row(`{{he}}—{{pcm}} are set {{yo}}; {{de}} belong to David's house. Seriously, judgment has a seat in this city. {{ha}}; {{jam}}.`,
    ['judgment thrones dey there', 'judgment thrones are there'], ['ìtẹ́ ìdájọ́ dúró níbẹ̀', 'a judgment throne stands there'], ['dem Haus Davids zugehörig', 'belonging to David’s house'], ['ki shamah yashvu chisot lemishpat kisot leveit David', 'there thrones for judgment are set, the thrones of David’s house'], [['ha', 'kursiyoyin shari a suna can', 'judgment seats are there'], ['jam', 'David house have judgment seat', 'David’s house has a judgment seat']]),
  row(`{{he}}—{{pcm}} for {{yo}}; {{de}} to those who love you. For real, Jerusalem's peace belongs in our prayers. {{ha}}; {{jam}}.`,
    ['pray for Jerusalem peace', 'pray for Jerusalem’s peace'], ['àlàáfíà fún ìlú Jerúsálẹ́mù', 'peace for Jerusalem city'], ['deine Liebhaber sollen gedeihen', 'those loving you shall prosper'], ['shaalu shelom Yerushalayim yishlayu ohavayikh', 'pray for Jerusalem’s peace; those loving you shall prosper'], [['ha', 'ku roƙi salamar Urushalima', 'pray for Jerusalem’s peace'], ['jam', 'pray peace fi Jerusalem', 'pray for Jerusalem’s peace']]),
  row(`{{he}}—{{pcm}} live {{yo}}; {{de}} fill the palaces. No cap, let peace and prosperity settle inside Jerusalem. {{ha}}; {{jam}}.`,
    ['peace stay inside walls', 'peace stays inside the walls'], ['àwọn odi tí ó yí ká', 'the walls that surround'], ['Wohlstand in deinen Palästen', 'prosperity within your palaces'], ['yehi shalom becheilekh shalvah bearmenotayikh', 'may peace be within your walls and prosperity in your palaces'], [['ha', 'salama ta kasance cikin ganuwarki', 'peace be within your walls'], ['jam', 'prosperity stay inna palace', 'prosperity remains in the palace']]),
  row(`{{he}}—{{pcm}} and {{yo}} make me say, “{{de}}.” For real, I speak peace over you for the sake of my own people. {{ha}}; {{jam}}.`,
    ['my brothers my companions', 'my brothers and my companions'], ['àwọn ọ̀rẹ́ mi pẹ̀lú', 'my friends as well'], ['Friede sei in dir', 'peace be within you'], ['lemaan achai vereai adaberah na shalom bakh', 'for my brothers and companions I will say, peace be in you'], [['ha', 'saboda yan uwana da abokaina', 'for my brothers and friends'], ['jam', 'peace fi yuh my people', 'peace to you, my people']]),
  row(`{{he}}—{{pcm}} for Jerusalem's good because {{yo}}; {{de}} matters here. No cap, God's house is why I seek your welfare.`,
    ['I seek good for city', 'I seek good for the city'], ['ilé Olúwa Ọlọ́run wa', 'the house of the LORD our God'], ['dein Wohl aktiv suchen', 'actively seek your good'], ['lemaan beit Adonai Eloheinu avakshah tov lakh', 'because of the LORD our God’s house, I will seek your good']),
];

writePsalmsDraft(122, rows, 'saved local Chapter 122.txt');
