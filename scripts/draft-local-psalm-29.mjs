import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `Mighty ones, {{pcm}}—{{yo}}, {{de}}. {{he}}; for real, the power belongs to him. {{fr}}; {{jam}}.`, sw: [
    ['pcm','strong people make una give','mighty ones, you should give'],
    ['yo','ògo fún Olúwa náà','glory to the LORD too'],
    ['de','und seine mächtige Kraft','and his mighty strength'],
    ['he','havu lAdonai kavod vaoz','give the LORD glory and strength'],
    ['fr','rendez au Seigneur gloire et puissance','give the LORD glory and power'],
    ['jam','Strong ones gi di LORD glory','mighty ones, give the LORD glory'],
  ] },
  { text: `{{pcm}}. {{he}}; {{yo}}; {{de}}—worship in holy splendor, no cap. {{ig}}.`, sw: [
    ['pcm','give God name di honour','give God’s name the honor'],
    ['yo','ẹ foríbalẹ̀ fún Olúwa','bow before the LORD'],
    ['de','in heiliger Pracht anbeten','worship in holy splendor'],
    ['he','havu lAdonai kevod shemo','give the LORD the glory of his name'],
    ['ig','nye aha Onyenweanyị otuto dị nsọ','give the LORD’s name holy glory'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}} {{de}}—the God of glory thunders over vast waters, hold up. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God voice dey over water','God’s voice is over the water'],
    ['yo','Ọlọ́run ògo ń sán','the God of glory thunders'],
    ['de','über den großen Wassermassen','over the vast waters'],
    ['he','kol Adonai al hamayim','the LORD’s voice is over waters'],
    ['fr','sa voix gronde au dessus des eaux','his voice thunders above the waters'],
    ['ha','muryar Ubangiji tana aradu bisa ruwaye','the LORD’s voice thunders above waters'],
  ] },
  { text: `{{pcm}}; {{yo}}. {{he}}—a voice {{de}}, for real; hear the weight in that sound. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God voice strong no be small','God’s voice is mighty indeed'],
    ['yo','ohùn Olúwa kún fún agbára','the LORD’s voice is full of power'],
    ['de','voller erhabener göttlicher Majestät','full of exalted divine majesty'],
    ['he','kol Adonai bakoach behadar','the LORD’s voice bears power and majesty'],
    ['ig','olu Onyenweanyị jupụtara n’ike na ebube','the LORD’s voice is full of power and glory'],
    ['jam','Di LORD voice full a power','the LORD’s voice is full of power'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}—{{de}}, no cap; even Lebanon's cedars break. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God voice dey break cedars','God’s voice breaks cedars'],
    ['yo','igi kédárì Lẹ́bánọ́nì fọ́','Lebanon’s cedars break'],
    ['de','die hohen Bäume zerbrechen','the tall trees break'],
    ['he','vayeshaber et arzei halevanon','and he breaks Lebanon’s cedars'],
    ['fr','sa voix brise les cèdres du Liban','his voice breaks Lebanon’s cedars'],
    ['ha','muryarsa ta karya itatuwan Lebanon','his voice broke Lebanon’s trees'],
  ] },
  { text: `{{pcm}}; {{yo}}. {{de}}; {{he}}. For real, Lebanon and Sirion leap like a calf and a young wild ox. {{ig}}.`, sw: [
    ['pcm','dem leap like small calf','they leap like young calves'],
    ['yo','Lẹ́bánọ́nì ń fò bí ọmọ màlúù','Lebanon leaps like a calf'],
    ['de','Sirion wie ein junger Wildochse','Sirion like a young wild ox'],
    ['he','vayarkidem kemo egel Levanon','he makes Lebanon leap like a calf'],
    ['ig','Lebanọn na Sirion na awụlikwa elu','Lebanon and Sirion leap up'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}; {{de}}. That's wild: the flames split at his voice. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God voice split fire flame','God’s voice splits the flame of fire'],
    ['yo','iná ń yapa sí méjì','fire is split in two'],
    ['de','Flammen brechen unter der Stimme','flames break under the voice'],
    ['he','kol Adonai chotzev lahavot esh','the LORD’s voice hews out flames of fire'],
    ['fr','sa voix fend les flammes du feu','his voice splits the flames of fire'],
    ['jam','Di LORD voice split fire flame','the LORD’s voice splits fire flames'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}; {{de}}—Kadesh trembles, no cap. {{ig}}; {{es}}.`, sw: [
    ['pcm','God voice shake wilderness','God’s voice shakes the wilderness'],
    ['yo','aginjù Kádéṣì ń mì','the wilderness of Kadesh shakes'],
    ['de','die Wüste bebt heftig','the wilderness trembles intensely'],
    ['he','kol Adonai yachil midbar','the LORD’s voice shakes the wilderness'],
    ['ig','olu Onyenweanyị na eme ọzara maa jijiji','the LORD’s voice makes the desert tremble'],
    ['es','su voz sacude el desierto','his voice shakes the desert'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}. {{de}}—“Glory!” is the cry in his temple, for real. {{ha}}.`, sw: [
    ['pcm','God voice make deer birth','God’s voice makes deer give birth'],
    ['yo','igbó di gbangba patapata','the forest is stripped completely bare'],
    ['de','im Tempel rufen alle Herrlichkeit','in the temple all call Glory'],
    ['he','kol Adonai yecholel ayalot','the LORD’s voice makes deer give birth'],
    ['ha','muryarsa tana sa barewa ta haihu','his voice makes the deer give birth'],
  ] },
  { text: `{{pcm}}; {{de}}. {{he}}—{{yo}}, no cap, his throne stays forever. {{jam}}.`, sw: [
    ['pcm','God sit King over flood','God sits as King over the flood'],
    ['yo','ọba títí láé ni Olúwa','the LORD is King forever'],
    ['de','die Flut ist sein Thron','the flood is his throne'],
    ['he','vayeshev Adonai melekh leolam','and the LORD sits King forever'],
    ['jam','Di LORD sit King over flood','the LORD sits King over the flood'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}; {{he}}. For real, the storm-speaking King blesses his people with peace. {{ha}}; {{sw}}.`, sw: [
    ['pcm','God go give people strength','God will give his people strength'],
    ['yo','bùkún wọn pẹ̀lú àlàáfíà','bless them with peace'],
    ['de','seinem Volk schenkt er Kraft','he gives strength to his people'],
    ['he','Adonai yevarekh et amo vashalom','the LORD will bless his people with peace'],
    ['ha','Ubangiji zai ba mutanensa ƙarfi da salama','the LORD gives his people strength and peace'],
    ['sw','Bwana awape watu wake nguvu na amani','may the LORD give his people strength and peace'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 29 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(29, rows, 'saved bible.zip Psalm 29 (11 verses)');
