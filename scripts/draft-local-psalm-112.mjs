import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—praise the LORD. {{pcm}} who {{yo}} and {{de}}. For real, joy in his commands belongs with reverence. {{fr}}; {{ig}}; {{es}}.`,
    ['blessed person fear the Lord', 'the blessed person reveres the LORD'], ['ń yọ̀ sí àwọn àṣẹ rẹ̀', 'delights in his commands'], ['mit großer Freude gehorcht', 'obeys with great joy'], ['ashrei ish yare et Adonai bemitzvotav chafetz meod', 'blessed is the person revering the LORD, delighting deeply in his commands'], [['fr', 'heureux celui qui craint Dieu', 'blessed is the one who reveres God'], ['ig', 'ọ na enwe obi ụtọ n iwu', 'he delights in the commands'], ['es', 'se deleita en sus mandatos', 'delights in his commands']]),
  row(`{{he}}—{{pcm}} grows {{yo}}; {{de}} receives blessing. No cap, the upright generation does not vanish from God's care. {{fr}}; {{ig}}; {{sw}}.`,
    ['im children strong for earth', 'his children are strong on earth'], ['lágbára ní gbogbo ilẹ̀', 'strong throughout the land'], ['die Aufrichtigen werden gesegnet', 'the upright will be blessed'], ['gibor baaretz yihyeh zaro dor yesharim yevorakh', 'his offspring will be mighty on earth; the upright generation is blessed'], [['fr', 'sa descendance sera puissante', 'his descendants will be strong'], ['ig', 'ọgbọ ya ga adị ike', 'his descendants will be strong'], ['sw', 'kizazi cha wanyofu hubarikiwa', 'the upright generation is blessed']]),
  row(`{{he}}—{{pcm}} fills {{yo}}, yet {{de}} outlasts the riches. For real, his lasting righteousness matters beyond the house's wealth. {{fr}}; {{ig}}.`,
    ['wealth dey for im house', 'wealth is in his house'], ['ilé rẹ̀ kún fún ọrọ̀', 'his home is filled with riches'], ['seine Gerechtigkeit bleibt ewig', 'his righteousness remains forever'], ['hon vaosher beveito vetzidkato omedet laad', 'wealth and riches fill his house while righteousness endures forever'], [['fr', 'la justice dure toujours', 'righteousness lasts forever'], ['ig', 'ụlọ ya juputara n akụ', 'his house is full of wealth']]),
  row(`{{he}}—{{pcm}} finds {{yo}} in darkness; {{de}} marks his response. No cap, the upright see light rising with grace, compassion, and justice. {{fr}}; {{ig}}.`,
    ['light rise for upright', 'light rises for the upright'], ['ìmọ́lẹ̀ tó ń tàn láàárín òkùnkùn', 'light shining in darkness'], ['gnädig barmherzig und gerecht', 'gracious, compassionate, and righteous'], ['zarach bachoshekh or layesharim chanun verachum vetzadik', 'light rises in darkness for the upright; gracious, compassionate, and righteous'], [['fr', 'la lumière brille dans les ténèbres', 'light shines in darkness'], ['ig', 'ìhè na apụta n ọchịchịrị', 'light emerges in darkness']]),
  row(`{{he}}—{{pcm}} and {{yo}} come from a good person; {{de}} steers every deal. For real, generosity needs wise judgment too. {{ha}}.`,
    ['good person show favor lend', 'a good person shows favor and lends'], ['owó fún ẹlòmíràn ní àánú', 'money for another person in mercy'], ['seine Geschäfte klug führen', 'conduct affairs wisely'], ['tov ish chonen umalveh yechalkel devarav bemishpat', 'good is the one showing favor and lending, ordering affairs with justice'], [['ha', 'mai kirki yana bayar da rance', 'the good person lends']]),
  row(`{{he}}—{{pcm}} stays {{yo}}; {{de}} keeps the righteous in memory. No cap, they are not shaken off the record. {{ha}}.`,
    ['right person no go shake', 'the righteous person will not be shaken'], ['dúró ṣinṣin títí láé', 'stand firm forever'], ['in ewiger Erinnerung bleiben', 'remain in everlasting remembrance'], ['ki leolam lo yimot lezekher olam yihyeh tzadik', 'the righteous will not be moved and remains an everlasting remembrance'], [['ha', 'za a tuna mai adalci', 'the righteous will be remembered']]),
  row(`{{he}}—{{pcm}} cannot shake {{yo}} because {{de}}. For real, bad news meets a steady heart trusting the LORD. {{ha}}; {{jam}}.`,
    ['bad news no frighten am', 'bad news does not frighten him'], ['ọkàn rẹ̀ dúró ṣinṣin', 'his heart stands firm'], ['auf den HERRN vertraut er', 'he trusts in the LORD'], ['mishmuah raah lo yira nachon libo batuach baAdonai', 'he does not fear bad news; his heart is steady, trusting the LORD'], [['ha', 'zuciyarsa ta dogara ga Ubangiji', 'his heart trusts the LORD'], ['jam', 'bad news cyaan shake him', 'bad news cannot shake him']]),
  row(`{{he}}—{{pcm}} holds {{yo}}, so {{de}}. No cap, he stays unafraid until he sees the outcome he longs for against his enemies. {{ha}}; {{jam}}.`,
    ['im heart no fear', 'his heart does not fear'], ['ọkàn rẹ̀ tí ó lágbára', 'his heart that is strong'], ['bis er seinen Wunsch an Feinden sieht', 'until he sees the outcome he longs for against his enemies'], ['samuch libo lo yira ad asher yireh betzarav', 'his heart is established and unafraid until he sees his desired outcome against his enemies'], [['ha', 'ba zai ji tsoro ba', 'he will not fear'], ['jam', 'him heart stay firm', 'his heart stays firm']]),
  row(`{{he}}—{{pcm}} went {{yo}}; {{de}} follows the generous righteous one. For real, he gave to the poor and his honor rises. {{jam}}; {{ha}}.`,
    ['im share with poor people', 'he shares with poor people'], ['àwọn talákà tó nílò', 'the poor people in need'], ['sein Horn steigt in Ehre', 'his horn rises in honor'], ['pizar natan laevyonim tzidkato omedet laad', 'he scattered gifts to the poor and his righteousness endures forever'], [['jam', 'him give freely to poor', 'he gives freely to the poor'], ['ha', 'ya ba matalauta kyauta', 'he gave freely to the poor']]),
  row(`{{he}}—{{pcm}} sees it and {{yo}}; {{de}} melts away. Seriously, the wicked person's desire comes to nothing. {{jam}}; {{ha}}.`,
    ['bad person see vex', 'the wicked person sees and grieves'], ['eyín rẹ̀ ń gbọn ní ìbínú', 'his teeth gnash in anger'], ['sein Wunsch wird vergehen', 'his desire will perish'], ['rasha yireh vechaas shinav yacharok venamas', 'the wicked sees, grieves, gnashes teeth, and melts away'], [['jam', 'wicked wish fade away', 'the wicked wish fades away'], ['ha', 'burin mugu zai lalace', 'the wicked person’s desire will perish']]),
];

const voice = [
  `Praise the Lord! Blessed is the person who fears him and takes real delight in his commands—{{pcm}}, {{yo}}, {{de}}, {{fr}}, {{ig}}, {{es}}. {{he}}.`,
  `Their descendants will be mighty on earth, {{pcm}}, {{yo}}; the upright generation will be blessed, {{de}}, {{fr}}, {{ig}}, {{sw}}. {{he}}.`,
  `Wealth and riches will fill his house, {{pcm}}, {{yo}}, and his righteousness will endure forever, {{de}}, {{fr}}, {{ig}}. {{he}}.`,
  `Light rises in the dark for the upright, {{pcm}}, {{yo}}; he is gracious, compassionate, and righteous, {{de}}, {{fr}}, {{ig}}. {{he}}.`,
  `A good person shows favour and lends, {{pcm}}, {{yo}}; he handles his affairs with sound judgment, {{de}}, {{ha}}. {{he}}.`,
  `The righteous will not be shaken forever, {{pcm}}, {{yo}}; their memory will endure, {{de}}, {{ha}}. {{he}}.`,
  `Bad news will not frighten him, {{pcm}}; his heart stands steady because he trusts the Lord, {{yo}}, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `His heart stays firm and unafraid, {{pcm}}, {{yo}}, until he sees the outcome he seeks concerning his enemies, {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `He gives freely to the poor, {{pcm}}, {{yo}}; his righteousness lasts forever, and his horn rises in honour, {{de}}, {{jam}}, {{ha}}. {{he}}.`,
  `The wicked see it and grieve, {{pcm}}; they gnash their teeth, {{yo}}, and melt away; their desire comes to nothing, {{de}}, {{jam}}, {{ha}}. {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

writePsalmsDraft(112, rows, 'saved local Chapter 112.txt');
