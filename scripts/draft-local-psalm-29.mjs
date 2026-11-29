import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `You mighty ones, give the LORD his due. Bring him glory; name his strength out loud—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the power belongs to him. {{fr}}; {{jam}}.`, sw: [
    ['pcm','Strong ones give God glory and power','strong ones, give God glory and power'],
    ['yo','Ẹ̀yin alágbára fi ògo àti agbára fún Olúwa','mighty ones, give glory and strength to the LORD'],
    ['de','Ihr Mächtigen gebt dem HERRN Ehre und Kraft','you mighty ones, give the LORD honor and strength'],
    ['he','Havu lAdonai benei elim havu lAdonai kavod vaoz','give the LORD, mighty ones, glory and strength'],
    ['fr','rendez au Seigneur gloire et puissance','give the LORD glory and power'],
    ['jam','Strong ones gi di LORD glory','mighty ones, give the LORD glory'],
  ] },
  { text: `Give his name the glory it deserves, and bow before the LORD in holy beauty—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, worship matches who he is. {{ig}}.`, sw: [
    ['pcm','Give God name glory worship am holy','give God’s name glory; worship him in holiness'],
    ['yo','Fi ògo fún orúkọ Olúwa foríbalẹ̀ ní mímọ́','give glory to the LORD’s name; bow in holiness'],
    ['de','Gebt seinem Namen Ehre betet ihn heilig an','give his name glory; worship him in holiness'],
    ['he','Havu lAdonai kevod shemo hishtachavu lAdonai behadrat kodesh','give glory to the LORD’s name; worship him in holy splendor'],
    ['ig','nye aha Onyenweanyị otuto dị nsọ','give the LORD’s name holy glory'],
  ] },
  { text: `The LORD's voice rolls over the waters; the God of glory thunders, and his sound rides above the wide seas—{{pcm}}; {{yo}}; {{de}}; {{he}}. Hold up, even the water hears him. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God voice thunder over plenty water','God’s voice thunders above many waters'],
    ['yo','Ohùn Olúwa sán lórí omi púpọ̀','the LORD’s voice thunders over many waters'],
    ['de','Gottes Stimme donnert über vielen Wassern','God’s voice thunders over many waters'],
    ['he','Kol Adonai al hamayim el hakavod hirim','the LORD’s voice is over waters; the God of glory thunders'],
    ['fr','sa voix gronde au dessus des eaux','his voice thunders above the waters'],
    ['ha','muryar Ubangiji tana aradu bisa ruwaye','the LORD’s voice thunders above waters'],
  ] },
  { text: `Hear that voice? The LORD speaks with raw power and unmistakable majesty—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, there is weight in the sound. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God voice carry power and glory','God’s voice carries power and glory'],
    ['yo','Ohùn Olúwa kún fún agbára àti ògo','the LORD’s voice is full of strength and glory'],
    ['de','Die Stimme des HERRN klingt mächtig und herrlich','the LORD’s voice sounds mighty and majestic'],
    ['he','Kol Adonai bakoach kol Adonai behadar','the LORD’s voice is powerful; his voice is majestic'],
    ['ig','olu Onyenweanyị jupụtara n’ike na ebube','the LORD’s voice is full of power and glory'],
    ['jam','Di LORD voice full a power','the LORD’s voice is full of power'],
  ] },
  { text: `His voice snaps the cedars; even Lebanon's great cedars break apart when the LORD speaks—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, their height does not protect them. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God voice break strong Lebanon trees','God’s voice breaks Lebanon’s strong trees'],
    ['yo','Ohùn Olúwa fọ igi kédárì Lẹ́bánọ́nì','the LORD’s voice breaks Lebanon’s cedars'],
    ['de','Seine Stimme zerbricht die Zedern des Libanon','his voice breaks Lebanon’s cedars'],
    ['he','Kol Adonai shover arazim vayeshaber et arzei halevanon','the LORD’s voice breaks cedars, the cedars of Lebanon'],
    ['fr','sa voix brise les cèdres du Liban','his voice breaks Lebanon’s cedars'],
    ['ha','muryarsa ta karya itatuwan Lebanon','his voice broke Lebanon’s trees'],
  ] },
  { text: `He makes them leap like young calves; Lebanon and Sirion skip like a young wild ox—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, even mountains move to that voice. {{ig}}.`, sw: [
    ['pcm','Lebanon and Sirion jump like calves','Lebanon and Sirion leap like calves'],
    ['yo','Lẹ́bánọ́nì àti Síríọ́nì fò bí ọmọ màlúù','Lebanon and Sirion leap like a calf'],
    ['de','Libanon und Sirion springen wie junge Kälber','Lebanon and Sirion leap like young calves'],
    ['he','Vayarkidem kemo egel Levanon veSiryon kemo ven reemim','he makes them leap like calves, Lebanon and Sirion like a young wild ox'],
    ['ig','Lebanọn na Sirion na awụlikwa elu','Lebanon and Sirion leap up'],
  ] },
  { text: `The LORD's voice cuts straight through the flames of fire—{{pcm}}; {{yo}}; {{de}}; {{he}}. That's wild: even the blaze splits at his word. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God voice split fire flames apart','God’s voice splits fire’s flames'],
    ['yo','Ohùn Olúwa ya iná sí méjì','the LORD’s voice splits fire apart'],
    ['de','Die Stimme des HERRN spaltet Feuerflammen','the LORD’s voice splits fire flames'],
    ['he','Kol Adonai chotzev lahavot esh','the LORD’s voice hews out flames of fire'],
    ['fr','sa voix fend les flammes du feu','his voice splits the flames of fire'],
    ['jam','Di LORD voice split fire flame','the LORD’s voice splits fire flames'],
  ] },
  { text: `That same voice shakes the wilderness; Kadesh's desert trembles when the LORD sounds—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, even empty places feel it. {{ig}}; {{es}}.`, sw: [
    ['pcm','God voice shake Kadesh desert ground','God’s voice shakes the Kadesh desert'],
    ['yo','Ohùn Olúwa mì aginjù Kádéṣì','the LORD’s voice shakes Kadesh’s desert'],
    ['de','Seine Stimme erschüttert die Wüste Kadesch','his voice shakes the Kadesh wilderness'],
    ['he','Kol Adonai yachil midbar yachil Adonai midbar Kadesh','the LORD’s voice shakes the wilderness, the wilderness of Kadesh'],
    ['ig','olu Onyenweanyị na eme ọzara maa jijiji','the LORD’s voice makes the desert tremble'],
    ['es','su voz sacude el desierto','his voice shakes the desert'],
  ] },
  { text: `His voice makes deer give birth and strips forests bare; in his temple, everyone has one word: “Glory!” {{pcm}}; {{yo}}; {{de}}; {{he}}. For real, creation answers. {{ha}}.`, sw: [
    ['pcm','God voice make deer birth forest bare','God’s voice makes deer give birth and strips forests bare'],
    ['yo','Ohùn Olúwa mú àgbọ̀nrín bímọ ó ṣí igbó','the LORD’s voice makes deer birth and exposes forests'],
    ['de','Seine Stimme lässt Hirsche gebären und Wälder kahl','his voice makes deer birth and forests bare'],
    ['he','Kol Adonai yecholel ayalot vayechessof yearot','the LORD’s voice makes deer give birth and strips forests'],
    ['ha','muryarsa tana sa barewa ta haihu','his voice makes the deer give birth'],
  ] },
  { text: `The LORD sat enthroned over the flood, and he is still seated as King forever—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the throne never washed away. {{jam}}.`, sw: [
    ['pcm','God sit King over flood forever','God sits King over the flood forever'],
    ['yo','Olúwa jókòó gẹ́gẹ́ bí Ọba lórí ìkún omi','the LORD sits as King over the flood'],
    ['de','Der HERR thront als König über der Flut','the LORD sits as King above the flood'],
    ['he','Adonai lamabul yashav vayeshev Adonai melekh leolam','the LORD sat over the flood and sits King forever'],
    ['jam','Di LORD sit King over flood','the LORD sits King over the flood'],
  ] },
  { text: `The LORD will put strength into his people and bless them with peace—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the storm-speaking King gives his people peace. {{ha}}; {{sw}}.`, sw: [
    ['pcm','God give him people strength and peace','God gives his people strength and peace'],
    ['yo','Olúwa fún àwọn ènìyàn rẹ ní agbára àti àlàáfíà','the LORD gives his people strength and peace'],
    ['de','Der HERR gibt seinem Volk Kraft und Frieden','the LORD gives his people strength and peace'],
    ['he','Adonai oz leamo yiten Adonai yevarekh et amo vashalom','the LORD gives strength to his people and blesses them with peace'],
    ['ha','Ubangiji zai ba mutanensa ƙarfi da salama','the LORD gives his people strength and peace'],
    ['sw','Bwana awape watu wake nguvu na amani','may the LORD give his people strength and peace'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 29 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(29, rows, 'saved bible.zip Psalm 29 (11 verses)');
