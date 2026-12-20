import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `Lowkey, this is what the fool's heart keeps saying: “{{pcm}}.” {{he}}—and the rot spreads: {{yo}}, {{de}}, until {{fr}}. {{ig}}; {{ha}}.`, sw: [
    ['pcm','God no dey at all','there is no God'], ['he','amar naval belibo ein Elohim','the fool said in his heart there is no God'], ['yo','wọ́n ti bàjẹ́ gidigidi','they have become deeply corrupt'], ['de','sie begehen abscheuliches Unrecht','they commit abominable wrongdoing'], ['fr','personne ne fait le bien','no one does good'], ['ig','ha emewo ihe arụ','they have done abominable things'], ['ha','babu mai aikata alheri','there is no one doing good'],
  ] },
  { text: `From heaven, God looked over the whole human scene—{{pcm}}, {{yo}}—checking for anyone who truly got it and sought him. {{de}}? {{he}}. {{fr}}; {{ig}}, {{jam}}.`, sw: [
    ['pcm','God don look down from heaven','God looked down from heaven'], ['yo','ń wo àwọn ọmọ ènìyàn','looks at the children of humanity'], ['de','sucht jemand wirklich nach Gott','does anyone truly seek God'], ['he','Elohim mishamayim hishkif al benei adam','God looked from heaven upon the children of humanity'], ['fr','cherche-t-on encore Dieu','does anyone still seek God'], ['ig','ọ na-ele ụmụ mmadụ','he looks at humanity'], ['jam','God look down pon people','God looks down on people'],
  ] },
  { text: `Every last one veered off—{{pcm}}; together, {{yo}}. And the verdict? {{de}}—{{he}}. Not even one, for real. {{fr}}; {{ha}}, {{es}}.`, sw: [
    ['pcm','turn back from good road','turn back from the good way'], ['yo','gbogbo wọn di aláìmọ́ pọ̀','they all became impure together'], ['de','kein einziger tut Gutes','not a single one does good'], ['he','kullo sag yachdav neelachu ein oseh tov','all turned aside and became corrupt; none does good'], ['fr','pas même un seul','not even one'], ['ha','ba ko mutum ɗaya','not even one person'], ['es','ni uno solo hace el bien','not a single one does good'],
  ] },
  { text: `Do these wrongdoers seriously not get it? They {{pcm}}, {{yo}}—yet they never call on God: {{de}}, {{he}}. {{fr}}; {{jam}}, {{sw}}.`, sw: [
    ['pcm','dey swallow my people whole','devour my people wholesale'], ['yo','bí ẹni ń jẹ búrẹ́dì','as one eats bread'], ['de','sie rufen Gott nicht an','they do not call on God'], ['he','halo yadeu poalei aven okhlei ammi','do workers of wrong not know, devouring my people'], ['fr','ils dévorent mon peuple','they devour my people'], ['jam','Dem eat mi people like bread','they eat my people like bread'], ['sw','hawamwiti Mungu hata kidogo','they do not call on God at all'],
  ] },
  { text: `Right there, they panicked where there was nothing to fear—{{pcm}}, {{he}}. God scattered the besiegers' bones: {{yo}}, {{ig}}. You put them to shame because God despised them: {{de}}, {{ha}}, {{jam}}.`, sw: [
    ['pcm','dem fear where fear no dey','they fear where there is no fear'], ['yo','tú egungun àwọn tó dó tì ọ́ ká','scattered the bones of those who encamped against you'], ['de','Gott hat sie verachtet','God despised them'], ['he','sham pachadu pachad lo hayah pachad','there they feared a fear where no fear existed'], ['ig','Chineke gbasasịrị ọkpụkpụ onye iro','God scattered the enemy’s bones'], ['ha','Kun kunyata su','you put them to shame'], ['jam','Dem shame because God reject dem','they are shamed because God rejected them'],
  ] },
  { text: `Oh, let Israel's rescue burst out of Zion—{{pcm}}! When God {{yo}}, {{de}}. {{he}}. Jacob will burst into joy; Israel will celebrate: {{ig}}, {{ha}}; {{jam}}.`, sw: [
    ['pcm','make rescue for Israel come from Zion','may rescue for Israel come from Zion'], ['yo','mú àwọn ènìyàn rẹ̀ padà láti ìgbèkùn','brings his people back from captivity'], ['de','Jakob jubelt, Israel freut sich','Jacob rejoices and Israel is glad'], ['he','mi yiten mitziyon yeshuot Yisrael','oh that salvation of Israel would come from Zion'], ['ig','Jekọb ga-aṅụrị ọṅụ','Jacob will rejoice'], ['ha','Isra’ila za ta yi farin ciki','Israel will be glad'], ['jam','God bring him people back from captivity','God brings his people back from captivity'],
  ] },
];

if (rows.length !== 6) throw new Error(`Psalm 53 draft incomplete: ${rows.length}/6 verses`);
writePsalmsDraft(53, rows, 'saved local Psalm 53 (6 verses)');
