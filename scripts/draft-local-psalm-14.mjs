import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}—“{{pcm}}.” {{yo}}; {{de}}. No cap, {{fr}}; {{ig}}; {{jam}}—their deeds have turned vile.`, sw: [
    ['pcm', 'God no dey at all', 'there is no God at all, he claims'],
    ['yo', 'ìwà wọn ti bàjẹ́', 'their conduct has become corrupt'],
    ['de', 'keiner von ihnen handelt gut', 'none among them does good'],
    ['he', 'Amar naval belibo ein Elohim', 'the fool says in his heart there is no God'],
    ['fr', 'personne parmi eux ne fait le bien', 'none among them does good'],
    ['ig', 'Ọ dịghị onye na-eme ezi ihe', 'no one does good'],
    ['jam', 'Nobody deh do good ting', 'nobody does good'],
  ] },
  { text: `{{he}}—{{de}}. {{pcm}}; {{yo}}. For real, {{fr}}; {{ha}}; {{jam}}—does anyone seek him?`, sw: [
    ['pcm', 'God dey search for who understand', 'God searches for anyone who understands'],
    ['yo', 'ẹni tó ń wá Ọlọ́run', 'someone who seeks God'],
    ['de', 'vom Himmel schaut er herab', 'from heaven he looks down'],
    ['he', 'Adonai mishamayim hishkif al bnei adam', 'the LORD looks from heaven upon humankind'],
    ['fr', 'qui cherche Dieu avec intelligence', 'who seeks God with understanding'],
    ['ha', 'Ubangiji ya duba daga sama', 'the LORD looked down from heaven'],
    ['jam', 'God look fi who seek him', 'God looks for who seeks him'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}; {{de}}. For real, {{fr}}; {{ig}}—not even one does good.`, sw: [
    ['pcm', 'Everybody don sidestep right path', 'everyone has turned aside from the right path'],
    ['yo', 'kò sí ẹni rere kan', 'there is not one good person'],
    ['de', 'niemand tut noch Gutes', 'no one does good anymore'],
    ['he', 'hakol sar yachdav neelachu', 'all have turned aside and together become corrupt'],
    ['fr', 'pas même un seul fait le bien', 'not even one does good'],
    ['ig', 'Ọ dịghị otu onye na-eme ezi ihe', 'not a single one does good'],
  ] },
  { text: `Hold up, {{he}}? {{pcm}}—{{yo}}. {{de}}. No cap, {{fr}}; {{ha}}—they do not call on the LORD.`, sw: [
    ['pcm', 'Dem chop my people like bread', 'they devour my people like bread'],
    ['yo', 'wọ́n ń jẹ àwọn ènìyàn mi', 'they consume my people'],
    ['de', 'sie rufen den HERRN nicht an', 'they do not call on the LORD'],
    ['he', 'halo yadeu kol poalei aven', 'do all workers of evil not know'],
    ['fr', 'ils ne prient jamais le Seigneur', 'they never call on the LORD'],
    ['ha', 'ba sa kiran Ubangiji', 'they do not call on the LORD'],
  ] },
  { text: `{{pcm}}—{{he}} {{yo}}, {{de}}. For real, {{ig}}; {{jam}}—God is there with the righteous.`, sw: [
    ['pcm', 'Dem dey fear well well', 'they are deeply afraid'],
    ['yo', 'Ọlọ́run wà pẹ̀lú olódodo', 'God is with the righteous'],
    ['de', 'in der gerechten Generation', 'in the righteous generation'],
    ['he', 'sham pachadu pachad ki', 'there they feared a great fear because'],
    ['ig', 'Egwu jidere ha n’ihi Chineke', 'fear seized them because of God'],
    ['jam', 'Dem frighten God deh wid righteous', 'they fear because God is with the righteous'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}; {{de}}. No cap, {{ha}}; {{jam}}; {{es}}—the LORD is refuge.`, sw: [
    ['pcm', 'Una dey shame poor plan', 'you shame the poor person’s plan'],
    ['yo', 'Olúwa ni ààbò rẹ', 'the LORD is their refuge'],
    ['de', 'doch Gott schützt ihn', 'yet God protects him'],
    ['he', 'atzat ani tavishu ki Adonai machsehu', 'you shame the poor person’s counsel, but the LORD is his refuge'],
    ['ha', 'kun kunyata matalauci amma Ubangiji mafakarsa ne', 'you shame the poor but the LORD is their refuge'],
    ['jam', 'Yuh shame di poor but God shelter dem', 'you shame the poor but God shelters them'],
    ['es', 'el Señor es su refugio', 'the LORD is their refuge'],
  ] },
  { text: `{{he}}! When {{pcm}}, {{yo}}; {{de}}. For real, {{ig}}; {{ha}}; {{sw}}—Israel's gladness rises with Jacob's.`, sw: [
    ['pcm', 'God bring captive people back', 'God restores his captive people'],
    ['yo', 'Jékọ́bù yóò yọ̀ gan', 'Jacob will rejoice greatly'],
    ['de', 'Israel freut sich darüber', 'Israel rejoices over it'],
    ['he', 'Mi yiten mitziyon yeshuat Yisrael', 'may Israel’s salvation come from Zion'],
    ['ig', 'Jekọb ga-aṅụrị ọṅụ Izrel ga-enwe obi ụtọ', 'Jacob will rejoice and Israel will be glad'],
    ['ha', 'Yakubu zai yi murna Isra’ila za ta yi farin ciki', 'Jacob will rejoice and Israel will be glad'],
    ['sw', 'Yakobo atafurahi Israeli itashangilia', 'Jacob will rejoice and Israel will celebrate'],
  ] },
];

writePsalmsDraft(14, rows, 'saved bible.zip Psalm 14 (seven verses)');
