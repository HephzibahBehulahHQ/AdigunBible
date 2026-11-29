import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}; {{yo}}. {{pcm}}—if you stay silent, {{de}}; I'll be like those going down into the pit. Seriously, answer me. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God my rock hear me','God, my rock, hear me'],
    ['yo','má ṣe dákẹ́ sí mi','do not be silent to me'],
    ['de','sonst sinke ich zur Grube','otherwise I sink to the pit'],
    ['he','elekha Adonai ekra tzuri','to you, LORD, my rock, I cry'],
    ['fr','mon rocher ne reste pas silencieux','my rock, do not remain silent'],
    ['ha','dutsena kada ka yi shiru','my rock, do not be silent'],
  ] },
  { text: `{{pcm}}, LORD. {{he}}—{{yo}} {{de}}. For real, every part of me pleads toward your holy sanctuary. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God hear my begging voice','God, hear my pleading voice'],
    ['yo','mo gbé ọwọ́ mi sókè','I lift my hands up'],
    ['de','zu deinem heiligen Heiligtum','toward your holy sanctuary'],
    ['he','beshavi elekha benasi yadai','when I cry to you, lifting my hands'],
    ['ig','nụrụ arịrịọ m mgbe m weliri aka','hear my plea as I raise my hands'],
    ['jam','Hear mi cry hands lift to yuh','hear my cry with hands raised to you'],
  ] },
  { text: `{{pcm}}. {{yo}}, {{de}}; {{he}}. No cap, their peaceful greeting masks harm. {{fr}}; {{es}}.`, sw: [
    ['pcm','no drag me with bad people','do not drag me away with evildoers'],
    ['yo','wọ́n sọ àlàáfíà sí aládùúgbò','they speak peace to neighbors'],
    ['de','doch Böses steckt im Herzen','yet evil sits in the heart'],
    ['he','dovrei shalom veraah bilvavam','speaking peace while evil is in their hearts'],
    ['fr','ils parlent de paix mais préparent le mal','they speak peace but prepare evil'],
    ['es','hablan de paz pero planean maldad','they speak peace but plan evil'],
  ] },
  { text: `{{pcm}}—{{yo}}, {{de}}. {{he}}; for real, let the return match their deeds. {{ig}}; {{ha}}.`, sw: [
    ['pcm','pay dem wetin dem do','repay them for what they have done'],
    ['yo','gẹ́gẹ́ bí ìwà ibi wọn','according to their evil conduct'],
    ['de','was ihre Hände bewirkt haben','what their hands have done'],
    ['he','ten lahem kefaolam Adonai','give them according to their deeds, LORD'],
    ['ig','kwụọ ha ụgwọ dịka ọrụ ọjọọ ha','repay them according to their evil work'],
    ['ha','ka sāka musu bisa mugun ayyukansu','repay them according to their evil deeds'],
  ] },
  { text: `{{pcm}}; {{yo}}. So {{de}} and {{he}}—he will not build them up. No cap, they ignored God's work. {{fr}}; {{jam}}.`, sw: [
    ['pcm','dem no notice God works','they do not heed God’s works'],
    ['yo','iṣẹ́ ọwọ́ Olúwa ni wọ́n kọ̀','they reject the work of the LORD’s hands'],
    ['de','er wird sie niederreißen','he will tear them down'],
    ['he','yehres em velo yivnem','he will destroy them and not rebuild them'],
    ['fr','ils ignorent les œuvres du Seigneur','they ignore the LORD’s works'],
    ['jam','Dem ignore di work a God hand','they ignore the work of God’s hand'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}; {{de}}. For real, he heard my pleading voice, and this cry turns to praise. {{ig}}; {{sw}}.`, sw: [
    ['pcm','bless God e hear me','bless God; he heard me'],
    ['yo','ó gbọ́ àdúrà mi','he heard my plea'],
    ['de','mein Flehen hat er gehört','my pleading he has heard'],
    ['he','barukh Adonai ki shama','blessed be the LORD, for he heard'],
    ['ig','ngọzi dịrị Onyenweanyị ọ nụrụ m','blessed be the LORD; he heard me'],
    ['sw','Bwana asifiwe alisikia kilio changu','praise the LORD; he heard my cry'],
  ] },
  { text: `{{pcm}}; {{yo}}, {{de}}. {{he}}—my heart is turning joy into a song of praise, highkey. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God na my strength shield','God is my strength and shield'],
    ['yo','ọkàn mi gbẹ́kẹ̀lé e','my heart trusted him'],
    ['de','und mir wurde geholfen','and I was helped'],
    ['he','vayaaloz libi umishiri ahodenu','my heart rejoiced, and with song I thank him'],
    ['fr','mon cœur jubile je le chante','my heart rejoices; I sing of him'],
    ['ha','zuciyata ta yi murna na raira waƙa','my heart rejoiced; I sang'],
  ] },
  { text: `{{pcm}}—{{yo}}. {{he}}, {{de}}—his anointed gets saving strength, for real. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God dey strengthen him people','God strengthens his people'],
    ['yo','Olúwa ni agbára wọn','the LORD is their strength'],
    ['de','Rettung für seinen Gesalbten','salvation for his anointed'],
    ['he','umaoz yeshuot meshicho hu','he is the saving stronghold for his anointed'],
    ['ig','Onyenweanyị bụ ike nye ndị ya','the LORD is strength to his people'],
    ['jam','God a strength fi Him chosen one','God is strength for his anointed one'],
  ] },
  { text: `{{pcm}}; {{yo}}. {{de}}, {{he}}—carry them forever, no cap. {{ha}}; {{jam}}.`, sw: [
    ['pcm','God save your people now','God, save your people now'],
    ['yo','bùkún ogún rẹ Olúwa','bless your inheritance, LORD'],
    ['de','weide sie wie ein Hirte','shepherd them like a shepherd'],
    ['he','venassem ad haolam Adonai','lift them up forever, LORD'],
    ['ha','ka ceci mutanenka ka sa musu albarka','save your people and bless them'],
    ['jam','Save yuh people bless dem forever','save your people and bless them forever'],
  ] },
];

if (rows.length !== 9) throw new Error(`Psalm 28 draft incomplete: ${rows.length}/9 verses`);
writePsalmsDraft(28, rows, 'saved bible.zip Psalm 28 (9 verses)');
