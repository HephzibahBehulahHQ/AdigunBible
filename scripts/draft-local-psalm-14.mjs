import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `The fool says inside, “There is no God.” Their ways rot, their deeds turn vile, and nobody there does good. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm', 'Fool talk for heart God no dey', 'the fool says in the heart that God does not exist'],
    ['yo', 'Aṣiwèrè wí nínú ọkàn pé Ọlọ́run kò sí', 'the fool says in the heart there is no God'],
    ['de', 'Der Narr sagt im Herzen Gott existiert nicht', 'the fool says in the heart God does not exist'],
    ['he', 'Amar naval belibo ein Elohim hishchitu hitaivu alilah', 'the fool says in his heart no God; they are corrupt and do vile deeds'],
    ['fr', 'personne parmi eux ne fait le bien', 'none among them does good'],
    ['ig', 'Ọ dịghị onye na-eme ezi ihe', 'no one does good'],
    ['jam', 'Nobody deh do good ting', 'nobody does good'],
  ] },
  { text: `The LORD looks down from heaven at humankind, searching for anyone with understanding who seeks God. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm', 'God look down find who seek am', 'God looks down to find who seeks him'],
    ['yo', 'Olúwa wo láti ọ̀run kí ó rí ẹni tó ń wá a', 'the LORD looks from heaven for someone seeking him'],
    ['de', 'Der HERR blickt vom Himmel auf Menschen', 'the LORD looks from heaven upon people'],
    ['he', 'Adonai mishamayim hishkif al bnei adam lirot hayesh maskil', 'the LORD looks from heaven on humanity to see whether any understand'],
    ['fr', 'qui cherche Dieu avec intelligence', 'who seeks God with understanding'],
    ['ha', 'Ubangiji ya duba daga sama', 'the LORD looked down from heaven'],
    ['jam', 'God look fi who seek him', 'God looks for who seeks him'],
  ] },
  { text: `All have turned aside; together they have become corrupt. Anyone doing good? Not even one—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ig}}.`, sw: [
    ['pcm', 'Everybody turn aside nobody do good', 'everyone turns aside; no one does good'],
    ['yo', 'Gbogbo wọn yà kúrò kò sí ẹni rere kan', 'all turned aside; not one good person remains'],
    ['de', 'Alle sind abgewichen niemand tut Gutes', 'all strayed and no one does good'],
    ['he', 'Hakol sar yachdav neelachu ein oseh tov', 'all turned aside, together corrupted, and none does good'],
    ['fr', 'pas même un seul fait le bien', 'not even one does good'],
    ['ig', 'Ọ dịghị otu onye na-eme ezi ihe', 'not a single one does good'],
  ] },
  { text: `Do these evildoers understand anything? They consume my people as casually as bread and never call on the LORD. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ha}}.`, sw: [
    ['pcm', 'Dem chop my people like bread', 'they devour my people like bread'],
    ['yo', 'Wọ́n ń jẹ àwọn ènìyàn mi bí oúnjẹ', 'they consume my people like food'],
    ['de', 'Sie verschlingen mein Volk wie Brot', 'they devour my people like bread'],
    ['he', 'Halo yadeu kol poalei aven okhlei ami akhlu lechem', 'do all evildoers not know, those who consume my people as bread'],
    ['fr', 'ils ne prient jamais le Seigneur', 'they never call on the LORD'],
    ['ha', 'ba sa kiran Ubangiji', 'they do not call on the LORD'],
  ] },
  { text: `Then fear hits them hard, because God is right there with the righteous generation—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{jam}}.`, sw: [
    ['pcm', 'Dem fear well God dey with righteous', 'they fear greatly because God is with the righteous'],
    ['yo', 'Wọ́n bẹ̀rù nítorí Ọlọ́run wà pẹ̀lú olódodo', 'they fear because God is with the righteous'],
    ['de', 'Sie erschrecken denn Gott ist bei Gerechten', 'they fear because God is with the righteous'],
    ['he', 'Sham pachadu pachad ki Elohim bedor tzadik', 'there they feared greatly because God is with the righteous generation'],
    ['ig', 'Egwu jidere ha n’ihi Chineke', 'fear seized them because of God'],
    ['jam', 'Dem frighten God deh wid righteous', 'they fear because God is with the righteous'],
  ] },
  { text: `You try to shame the poor person's plans, but the LORD is that person's refuge. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ha}}; {{jam}}; {{es}}.`, sw: [
    ['pcm', 'Una shame poor but God na shelter', 'you shame the poor, but God is their shelter'],
    ['yo', 'Ẹ ń dójú ti aláìní ṣùgbọ́n Olúwa ni ààbò rẹ', 'you shame the poor but the LORD is their refuge'],
    ['de', 'Ihr beschämt Arme doch der HERR schützt sie', 'you shame the poor but the LORD protects them'],
    ['he', 'Atzat ani tavishu ki Adonai machsehu', 'you shame the poor person’s counsel, but the LORD is their refuge'],
    ['ha', 'kun kunyata matalauci amma Ubangiji mafakarsa ne', 'you shame the poor but the LORD is their refuge'],
    ['jam', 'Yuh shame di poor but God shelter dem', 'you shame the poor but God shelters them'],
    ['es', 'el Señor es su refugio', 'the LORD is their refuge'],
  ] },
  { text: `Oh, let Israel's salvation come out of Zion! When the LORD restores his captive people, Jacob will rejoice and Israel will be glad—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm', 'God bring people back Jacob rejoice', 'God restores his people and Jacob rejoices'],
    ['yo', 'Olúwa mú àwọn ènìyàn rẹ padà Jékọ́bù yọ̀', 'the LORD restores his people and Jacob rejoices'],
    ['de', 'Der HERR bringt sein Volk zurück Jakob jubelt', 'the LORD brings his people back and Jacob rejoices'],
    ['he', 'Mi yiten mitziyon yeshuat Yisrael beshuv Adonai shevut amo', 'may Israel’s salvation come from Zion when the LORD restores his people’s captivity'],
    ['ig', 'Jekọb ga-aṅụrị ọṅụ Izrel ga-enwe obi ụtọ', 'Jacob will rejoice and Israel will be glad'],
    ['ha', 'Yakubu zai yi murna Isra’ila za ta yi farin ciki', 'Jacob will rejoice and Israel will be glad'],
    ['sw', 'Yakobo atafurahi Israeli itashangilia', 'Jacob will rejoice and Israel will celebrate'],
  ] },
];

writePsalmsDraft(14, rows, 'saved bible.zip Psalm 14 (seven verses)');
