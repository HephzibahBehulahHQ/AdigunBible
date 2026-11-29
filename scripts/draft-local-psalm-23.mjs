import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `The LORD is my shepherd—{{yo}}—for real. {{de}}; {{pcm}}. {{he}}; no cap, his care leaves me with no need unmet. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','I no dey lack anything','I lack nothing'],
    ['yo','Olúwa ni olùṣọ́ àgùntàn mi','the LORD is my shepherd'],
    ['de','mein Hirte ist der HERR','my shepherd is the LORD'],
    ['he','Adonai roi lo echsar','the LORD is my shepherd; I shall not lack'],
    ['fr','mon berger me garde','my shepherd cares for me'],
    ['ig','ọ dịghị ihe kọrọ m','I lack nothing'],
    ['ha','ba ni rasa kome ba','I lack nothing'],
  ] },
  { text: `He settles me down—{{pcm}}—in {{yo}}, grass that's green and full of life. Then {{he}}—he leads me {{de}}. Still water, for real, deep breath. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','make I rest for grass','so I may rest in the grass'],
    ['yo','ní pápá ewé tútù','in fresh green pasture'],
    ['de','an ruhige Wasser heran','toward calm waters'],
    ['he','al mei menuchot yenahaleni','beside restful waters he leads me'],
    ['fr','il me fait reposer','he makes me rest'],
    ['ig','mmiri dị jụụ','quiet water'],
    ['jam','mi get fi rest deh','I get to rest there'],
  ] },
  { text: `When my soul feels spent, he brings it back—{{pcm}}, for real. He guides my feet {{yo}}, {{de}}; {{he}}—his own name is why he does it. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','e dey restore my soul','he restores my soul'],
    ['yo','sí ọ̀nà òdodo rẹ̀','onto his righteous path'],
    ['de','auf den rechten Wegen','on the right paths'],
    ['he','lemaan shemo yancheni vemaglei tzedek','for his name he guides me in righteous paths'],
    ['fr','mon âme reprend vie','my soul comes back to life'],
    ['ha','domin sunansa','for his name'],
    ['es','por amor de su nombre','for the sake of his name'],
  ] },
  { text: `Even walking through the valley under death's shadow—{{he}}—I won't fear evil. {{pcm}}—that's why I don't walk this alone; {{yo}}. Your rod stays near, and {{de}}—your staff comforts me too, for real. {{fr}}; {{jam}}.`, sw: [
    ['pcm','You dey here with me','you are here with me'],
    ['yo','ìwọ wà pẹ̀lú mi','you are with me'],
    ['de','dein Stab schenkt mir Trost','your staff gives me comfort'],
    ['he','begei tzalmavet lo ira ra','in death-shadow valley I will fear no evil'],
    ['fr','tu es tout près','you are very near'],
    ['jam','mi nah fear no evil','I will fear no evil'],
  ] },
  { text: `With my enemies watching—{{yo}}—you set a table for me, no cap. {{pcm}}. You anoint my head {{de}}, and {{he}}—my cup spills over. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','table for me right dey','a table for me right there'],
    ['yo','níwájú àwọn ọ̀tá mi','before my enemies'],
    ['de','mit Öl so reichlich','with oil so generously'],
    ['he','kosi revayah neged tzorerai','my cup overflows before my enemies'],
    ['ig','iko m juputara','my cup is full'],
    ['ha','a gaban maƙiyana','before my enemies'],
    ['jam','mi cup a run ova','my cup is overflowing'],
  ] },
  { text: `Surely your goodness and mercy {{pcm}}—right on my heels {{yo}}, every day I live. {{de}}; {{he}}. I'll stay in the LORD's house forever, for real: {{ig}}; {{ha}}; {{jam}}; {{sw}}.`, sw: [
    ['pcm','go follow me all along','will follow me all along'],
    ['yo','ní gbogbo ọjọ́ ayé mi','all the days of my life'],
    ['de','Güte und Gnade bleiben bei mir','goodness and grace stay with me'],
    ['he','veshavti beveit Adonai leorekh yamim','and I will dwell in the LORD’s house for length of days'],
    ['ig','ebere gị ga eso m','your mercy will follow me'],
    ['ha','alheri zai bi ni','goodness will follow me'],
    ['jam','mi deh inna di LORD house','I am in the LORD’s house'],
    ['sw','nitakaa nyumbani mwa Bwana milele','I will dwell in the LORD’s house forever'],
  ] },
];

if (rows.length !== 6) throw new Error(`Psalm 23 draft incomplete: ${rows.length}/6 verses`);
writePsalmsDraft(23, rows, 'saved bible.zip Psalm 23 (6 verses)');
