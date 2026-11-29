import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} from {{yo}}, leaving {{de}} behind. For real, Jacob's house walked out from a people whose speech was foreign to them. {{fr}}; {{ig}}; {{es}}.`,
    ['Israel comot from Egypt', 'Israel came out of Egypt'], ['ilé Jákọ́bù tó jáde', 'Jacob’s house that went out'], ['ein Volk fremder Sprache', 'a people of foreign speech'], ['betzet Yisrael miMitzrayim beit Yaakov meam loez', 'when Israel left Egypt, Jacob’s house left a people of foreign speech'], [['fr', 'Israël sortit de l Égypte', 'Israel left Egypt'], ['ig', 'ụlọ Jekọb hapụrụ Ijipt', 'Jacob’s house left Egypt'], ['es', 'salieron de un pueblo extranjero', 'they left a foreign people']]),
  row(`{{he}}—{{pcm}} became {{yo}}, and {{de}} belonged to him. No cap, Judah and Israel stood under God's presence and rule. {{fr}}; {{ig}}; {{sw}}.`,
    ['Judah become God holy place', 'Judah became God’s holy place'], ['ibùjọ́sìn rẹ̀ ní Júdà', 'his sanctuary in Judah'], ['Israel war sein Herrschaftsgebiet', 'Israel was his dominion'], ['hayetah Yehudah lekodsho Yisrael mamshelotav', 'Judah became his sanctuary and Israel his dominion'], [['fr', 'Juda devint son sanctuaire', 'Judah became his sanctuary'], ['ig', 'Juda ghọrọ ebe nsọ ya', 'Judah became his holy place'], ['sw', 'Israeli ikawa utawala wake', 'Israel became his dominion']]),
  row(`{{he}}—{{pcm}} saw God's coming and {{yo}}; {{de}} backed away. Hold up, even the sea and Jordan move in this song. {{fr}}; {{ig}}.`,
    ['sea see am run', 'the sea saw it and fled'], ['omi òkun sá lọ', 'the sea fled away'], ['der Jordan wich zurück', 'the Jordan drew back'], ['hayam raah vayanos hayarden yisov leachor', 'the sea saw and fled; the Jordan turned back'], [['fr', 'la mer vit et s enfuit', 'the sea saw and fled'], ['ig', 'osimiri Jọdan laghachiri azụ', 'the Jordan turned back']]),
  row(`{{he}}—{{pcm}} leapt {{yo}}; {{de}} bounced like lambs. No way, the poem makes the mountains move with the rescue. {{fr}}; {{ig}}.`,
    ['mountains jump like rams', 'mountains jumped like rams'], ['àwọn òkè ńlá ń fo', 'the great mountains leapt'], ['Hügel sprangen wie junge Lämmer', 'hills leapt like young lambs'], ['heharim rakdu cheeilim gevaot kivnei tzon', 'the mountains skipped like rams and hills like lambs'], [['fr', 'les montagnes sautèrent comme des béliers', 'mountains leapt like rams'], ['ig', 'ugwu wụliri dịka ebule', 'mountains leapt like rams']]),
  row(`{{he}}—{{pcm}}, why did {{yo}} flee? Jordan, why {{de}}? Seriously, the singer asks the waters what shook them. {{ha}}; {{jam}}.`,
    ['sea why you run', 'sea, why did you flee'], ['omi òkun tí o sá', 'sea that fled'], ['bist du zurückgewichen Jordan', 'did you retreat, Jordan'], ['mah lekha hayam ki tanus hayarden tisov leachor', 'sea, why flee; Jordan, why turn back'], [['ha', 'teku me ya sa ka gudu', 'sea, why did you flee'], ['jam', 'Jordan why yuh turn back', 'Jordan, why did you turn back']]),
  row(`{{he}}—mountains, {{pcm}} like {{yo}}; little hills, {{de}}? Hold up, the question keeps the ram and lamb images alive. {{ha}}; {{jam}}.`,
    ['why una jump like rams', 'why did you jump like rams'], ['àgùntàn akọ tó ń fo', 'rams that leap'], ['wie junge Lämmer springen', 'skip like young lambs'], ['heharim tirkedu cheeilim gevaot kivnei tzon', 'mountains, why skip like rams, and hills like lambs'], [['ha', 'duwatsu me ya sa kuka tsalle', 'mountains, why did you leap'], ['jam', 'hills skip like likkle lamb', 'hills skip like little lambs']]),
  row(`{{he}}—{{pcm}} before {{yo}}, before {{de}}. Seriously, earth, shake in the presence of Jacob's God. {{ha}}; {{jam}}.`,
    ['earth tremble for Lord', 'earth, tremble before the LORD'], ['iwájú Olúwa Ọlọ́run Jákọ́bù', 'before the Lord God of Jacob'], ['vor dem Gott Jakobs', 'before the God of Jacob'], ['mipnei Adonai chuli aretz mipnei Eloah Yaakov', 'tremble, earth, before the Lord, before the God of Jacob'], [['ha', 'ƙasa ta yi rawar jiki', 'earth, tremble'], ['jam', 'earth shake before di Lord', 'earth shakes before the LORD']]),
  row(`{{he}}—{{pcm}} became {{yo}}; {{de}} burst from hard flint. No cap, God turned rock into a pool and stone into springs. {{ha}}; {{jam}}.`,
    ['rock turn pool water', 'rock turned into a pool of water'], ['àpáta tó di adágún omi', 'rock that became a pool of water'], ['aus Feuerstein sprudelt Wasser', 'water springs from flint'], ['hahofkhi hatzur agam mayim chalamish lemayeno mayim', 'he turns rock to a pool and flint to a water spring'], [['ha', 'dutse ya koma tafkin ruwa', 'stone became a pool of water'], ['jam', 'stone turn to water spring', 'stone turned into a spring of water']]),
];

writePsalmsDraft(114, rows, 'saved local Chapter 114.txt');
