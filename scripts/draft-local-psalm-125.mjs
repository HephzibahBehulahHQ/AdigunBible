import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} stands {{yo}}; {{de}} cannot move it. For real, trust in the LORD is Zion-like staying power. {{fr}}; {{ig}}; {{es}}.`,
    ['people trust the Lord', 'people trust the LORD'], ['Òkè Síónì tó dúró ṣinṣin', 'Mount Zion that stands firm'], ['für immer unbeweglich bleiben', 'remain immovable forever'], ['habotchim baAdonai kehar Tziyon lo yimot leolam', 'those trusting the LORD are like Mount Zion, unmoved forever'], [['fr', 'la montagne de Sion demeure', 'Mount Zion remains'], ['ig', 'ugwu Zaịọn agaghị ama jijiji', 'Mount Zion will not shake'], ['es', 'confían en el Señor', 'they trust in the LORD']]),
  row(`{{he}}—{{pcm}} circle {{yo}}; {{de}} surrounds his people for all time. No cap, the LORD's care is mountain-close. {{fr}}; {{ig}}; {{ha}}; {{jam}}; {{sw}}.`,
    ['mountains surround Jerusalem tight', 'mountains tightly surround Jerusalem'], ['ìlú Jerúsálẹ́mù ní gbogbo ẹgbẹ́', 'Jerusalem city on every side'], ['der HERR umgibt sein Volk', 'the LORD surrounds his people'], ['Yerushalayim harim saviv lah vaAdonai saviv leamo', 'mountains surround Jerusalem and the LORD surrounds his people'], [['fr', 'les montagnes entourent Jérusalem', 'mountains surround Jerusalem'], ['ig', 'ugwu gbara Jeruselem gburugburu', 'mountains encircle Jerusalem'], ['ha', 'duwatsu sun kewaye Urushalima', 'mountains surround Jerusalem'], ['jam', 'God surround him people', 'God surrounds his people'], ['sw', 'Bwana huwazunguka watu wake', 'the LORD surrounds his people']]),
  row(`{{he}}—{{pcm}} cannot stay {{yo}}, or {{de}} may reach toward evil. Seriously, the wicked scepter must not settle over the righteous inheritance. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['bad ruler no stay forever', 'a wicked ruler cannot stay forever'], ['ogún àwọn olódodo náà', 'the righteous people’s inheritance'], ['Gerechte greifen sonst zum Unrecht', 'otherwise the righteous reach for wrongdoing'], ['ki lo yanuach shevet haresha al goral hatzadikim', 'the wicked scepter will not rest on the righteous inheritance'], [['fr', 'le sceptre du mal ne durera pas', 'the wicked scepter will not last'], ['ig', 'ajọ onye ọjọọ agaghị adị', 'the wicked rule will not remain'], ['ha', 'sandarsa ba za ta dawwama ba', 'its rod will not endure'], ['jam', 'righteous cyaan turn evil', 'the righteous must not turn to evil']]),
  row(`{{he}}—LORD, {{pcm}} to {{yo}}, to everyone {{de}}. For real, let goodness reach upright hearts. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['do good for good people', 'do good to good people'], ['àwọn ẹni rere ní ọkàn', 'the people good at heart'], ['mit aufrichtigem Herzen leben', 'live with an upright heart'], ['heitivah Adonai latovim velisharim belibotam', 'do good, LORD, to the good and upright in heart'], [['fr', 'fais du bien aux justes', 'do good to the upright'], ['ig', 'mee ndị ezi omume ọma', 'do good to the upright'], ['ha', 'ka kyautata wa masu kirki', 'do good to the good'], ['jam', 'good heart people get good', 'good-hearted people receive good']]),
  row(`{{he}}—{{pcm}} into {{yo}} will go {{de}}; peace be on Israel. Seriously, the crooked and the workers of evil face the same road. {{ha}}; {{jam}}.`,
    ['people turn crooked road', 'people turn onto crooked roads'], ['ọ̀nà yíyí tí kò tọ́', 'a twisting path that is not right'], ['mit den Übeltätern hinausziehen', 'go out with the evildoers'], ['vehamattim akalkalotam yolicheim Adonai et poalei haaven', 'those turning to crooked ways the LORD leads with evildoers'], [['ha', 'salama ta tabbata ga Isra ila', 'peace be on Israel'], ['jam', 'peace stay pon Israel', 'peace remains on Israel']]),
];

writePsalmsDraft(125, rows, 'saved local Chapter 125.txt');
