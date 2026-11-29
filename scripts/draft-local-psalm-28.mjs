import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, my rock, I am calling to you—do not go quiet on me. If you stay silent, I will feel like someone already dropping into the pit—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, answer me. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God my rock no stay silent','God, my rock, do not remain silent'],
    ['yo','Olúwa àpáta mi má ṣe dákẹ́','LORD, my rock, do not be silent'],
    ['de','HERR mein Fels schweige nicht zu mir','LORD, my rock, do not be silent to me'],
    ['he','Elekha Adonai ekra tzuri al techerash mimeni','to you I call, LORD, my rock; do not be silent to me'],
    ['fr','mon rocher ne reste pas silencieux','my rock, do not remain silent'],
    ['ha','dutsena kada ka yi shiru','my rock, do not be silent'],
  ] },
  { text: `Hear this pleading voice as I cry to you and lift both hands toward your holy sanctuary—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, every part of me is asking. {{ig}}; {{jam}}.`, sw: [
    ['pcm','Hear my cry hands raised to you','hear my cry with hands lifted to you'],
    ['yo','Gbọ́ ìpè mi bí mo ṣe gbé ọwọ́ sókè','hear my cry as I raise my hands'],
    ['de','Höre mein Flehen ich hebe meine Hände','hear my plea; I lift my hands'],
    ['he','Shema kol tachanunai beshavi elekha benasi yadai','hear my pleading voice as I cry to you and lift my hands'],
    ['ig','nụrụ arịrịọ m mgbe m weliri aka','hear my plea as I raise my hands'],
    ['jam','Hear mi cry hands lift to yuh','hear my cry with hands raised to you'],
  ] },
  { text: `Do not sweep me away with people who do evil. They tell neighbors “peace,” but their hearts are plotting harm—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the friendly face is a fake front. {{fr}}; {{es}}.`, sw: [
    ['pcm','Dem talk peace but heart plan evil','they speak peace but their hearts plan evil'],
    ['yo','Wọ́n sọ àlàáfíà ṣùgbọ́n ọkàn wọn pète ibi','they speak peace but their hearts plot evil'],
    ['de','Sie reden Frieden doch ihr Herz plant Böses','they speak peace, yet their hearts plot evil'],
    ['he','Dovrei shalom im reehem veraah bilvavam','they speak peace to neighbors, yet evil is in their hearts'],
    ['fr','ils parlent de paix mais préparent le mal','they speak peace but prepare evil'],
    ['es','hablan de paz pero planean maldad','they speak peace but plan evil'],
  ] },
  { text: `Give them the return their own deeds have earned—their evil work, the harm their hands have made. Let the outcome fit the action—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, judge their conduct as it is. {{ig}}; {{ha}}.`, sw: [
    ['pcm','Pay dem according to dem bad work','repay them according to their evil work'],
    ['yo','San wọ́n gẹ́gẹ́ bí iṣẹ́ ibi wọn','repay them according to their evil deeds'],
    ['de','Vergilt ihnen nach ihren bösen Taten','repay them according to their evil deeds'],
    ['he','Ten lahem kefaolam ukroa maalaleihem','give them according to their deeds and evil actions'],
    ['ig','kwụọ ha ụgwọ dịka ọrụ ọjọọ ha','repay them according to their evil work'],
    ['ha','ka sāka musu bisa mugun ayyukansu','repay them according to their evil deeds'],
  ] },
  { text: `They ignore what the LORD is doing and what his hands have made, so he will tear their work down and refuse to rebuild it—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, they missed his fingerprints. {{fr}}; {{jam}}.`, sw: [
    ['pcm','Dem no notice God hand work','they do not notice God’s handiwork'],
    ['yo','Wọ́n kọ̀ láti rí iṣẹ́ ọwọ́ Olúwa','they refused to see the LORD’s handiwork'],
    ['de','Sie beachten Gottes Werke und Hände nicht','they do not heed God’s works and hands'],
    ['he','Ki lo yavinu el peulot Adonai veel maaseh yadav','they do not heed the LORD’s deeds or the work of his hands'],
    ['fr','ils ignorent les œuvres du Seigneur','they ignore the LORD’s works'],
    ['jam','Dem ignore di work a God hand','they ignore the work of God’s hand'],
  ] },
  { text: `Bless the LORD—he actually heard the sound of my plea—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the silence broke and he listened. {{ig}}; {{sw}}.`, sw: [
    ['pcm','Bless God him hear my cry','bless God; he heard my cry'],
    ['yo','Yin Olúwa ó gbọ́ ìpè mi','praise the LORD; he heard my cry'],
    ['de','Gelobt sei der HERR er hörte mich','praised be the LORD; he heard me'],
    ['he','Barukh Adonai ki shama kol tachanunai','blessed is the LORD, for he heard my pleading voice'],
    ['ig','ngọzi dịrị Onyenweanyị ọ nụrụ m','blessed be the LORD; he heard me'],
    ['sw','Bwana asifiwe alisikia kilio changu','praise the LORD; he heard my cry'],
  ] },
  { text: `The LORD is the strength under me and the shield in front of me. My heart trusted him, he helped me, and now joy is spilling into a song of thanks—{{he}}. {{pcm}}; {{yo}}; {{de}}. Highkey, I cannot keep that praise quiet. {{fr}}; {{ha}}.`, sw: [
    ['pcm','God my strength shield heart trust am','God is my strength and shield; my heart trusts him'],
    ['yo','Olúwa ni agbára àti ààbò mi','the LORD is my strength and shield'],
    ['de','Der HERR ist meine Kraft und mein Schild','the LORD is my strength and shield'],
    ['he','Adonai uzi umagini bo vatach libi veneezarti','the LORD is my strength and shield; my heart trusted him and I was helped'],
    ['fr','mon cœur jubile je le chante','my heart rejoices; I sing of him'],
    ['ha','zuciyata ta yi murna na raira waƙa','my heart rejoiced; I sang'],
  ] },
  { text: `The LORD is strength for his people and a strong place of rescue for his anointed one—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, his king is held by that power. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God give him people strength and rescue','God gives his people strength and rescue'],
    ['yo','Olúwa ni agbára àwọn ènìyàn rẹ','the LORD is the strength of his people'],
    ['de','Der HERR stärkt sein Volk und seinen Gesalbten','the LORD strengthens his people and his anointed'],
    ['he','Adonai oz lamo umaoz yeshuot meshicho hu','the LORD is their strength and a saving stronghold for his anointed'],
    ['ig','Onyenweanyị bụ ike nye ndị ya','the LORD is strength to his people'],
    ['jam','God a strength fi Him chosen one','God is strength for his anointed one'],
  ] },
  { text: `Save your people, bless the ones you call your inheritance, shepherd them, and carry them up for all time—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, keep holding them. {{ha}}; {{jam}}.`, sw: [
    ['pcm','God save your people bless dem','God, save and bless your people'],
    ['yo','Olúwa gbà àwọn ènìyàn rẹ là bùkún wọn','LORD, save and bless your people'],
    ['de','HERR rette dein Volk segne sie','LORD, save and bless your people'],
    ['he','Hoshiah et amekha uvarekh et nachalatekha urem venassem','save your people, bless your inheritance, shepherd and lift them'],
    ['ha','ka ceci mutanenka ka sa musu albarka','save your people and bless them'],
    ['jam','Save yuh people bless dem forever','save your people and bless them forever'],
  ] },
];

if (rows.length !== 9) throw new Error(`Psalm 28 draft incomplete: ${rows.length}/9 verses`);
writePsalmsDraft(28, rows, 'saved bible.zip Psalm 28 (9 verses)');
