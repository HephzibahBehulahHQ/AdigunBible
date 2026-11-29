import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, judge my case: I have kept my integrity and trusted you, so my feet have not slid away—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I have stayed with you. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God judge me I trust you steady','God, judge me; I trust you steadily'],
    ['yo','Olúwa dá mi lẹ́jọ́ mo rìn ní òtítọ́','LORD, judge me; I walk in integrity'],
    ['de','HERR richte mich ich vertraue dir fest','LORD, judge me; I trust you firmly'],
    ['he','Shofteni Adonai ki ani betumi halakhti uvAdonai batachti','judge me, LORD, for I walked in integrity and trusted the LORD'],
    ['fr','je marche droit et me confie en toi','I walk uprightly and trust you'],
    ['jam','Mi trust di LORD an stand firm','I trust the LORD and stand firm'],
  ] },
  { text: `Examine me, LORD; put me to the test, right down to the deepest thoughts and feelings in my heart—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, look inside. {{ig}}.`, sw: [
    ['pcm','God test my heart deep inside','God, test my heart deep inside'],
    ['yo','Olúwa dán ọkàn mi wò jinlẹ̀','LORD, test my heart deeply'],
    ['de','HERR prüfe mein Herz ganz tief','LORD, test my heart deeply'],
    ['he','Bechaneni Adonai venasseni tzerofah khilyotai velibi','examine and test me, LORD; refine my inmost self and heart'],
    ['ig','Onyenweanyị nyochaa obi m nke ọma','LORD, examine my heart carefully'],
  ] },
  { text: `Your faithful love stays right in front of my eyes, and I keep walking in your truth—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I keep your mercy in view. {{ha}}.`, sw: [
    ['pcm','Your mercy dey before my eye','your mercy stays before my eyes'],
    ['yo','Àánú rẹ wà níwájú ojú mi','your mercy is before my eyes'],
    ['de','Deine Güte steht vor meinen Augen','your goodness is before my eyes'],
    ['he','Ki chasdekha leneged einai vehithalakhti baamitekha','your mercy is before my eyes and I walked in your truth'],
    ['ha','jinƙanka yana gaban idanuna kullum','your mercy is before my eyes always'],
  ] },
  { text: `I have not pulled up a chair with frauds, and I will not roll with people hiding a false face—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, that is not my crowd. {{fr}}; {{es}}.`, sw: [
    ['pcm','I no sit with lying people','I do not sit with liars'],
    ['yo','Mi ò jókòó pẹ̀lú àwọn òpùrọ́','I do not sit with liars'],
    ['de','Ich sitze nicht bei falschen Leuten','I do not sit with false people'],
    ['he','Lo yashavti im metei shav veim naalamim lo avo','I did not sit with false people or join dissemblers'],
    ['fr','je ne siège pas avec les menteurs','I do not sit with liars'],
    ['es','no me junto con los falsos','I do not join the false'],
  ] },
  { text: `I cannot stand the gathering of people doing evil; I will not take a seat beside the wicked—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, I am stepping away. {{ig}}; {{jam}}.`, sw: [
    ['pcm','I no join bad people gathering','I do not join the gathering of evildoers'],
    ['yo','Mi ò ní jókòó pẹ̀lú àwọn búburú','I will not sit with the wicked'],
    ['de','Ich sitze nicht bei den Bösen','I do not sit with the wicked'],
    ['he','Saneti kehal mereim veim reshaim lo eshev','I hate the assembly of evildoers and will not sit with the wicked'],
    ['ig','agaghị m anọnyere ndị ajọ omume','I will not stay with evildoers'],
    ['jam','Mi nah sit wid wicked people','I will not sit with wicked people'],
  ] },
  { text: `I wash my hands clean and circle your altar, LORD—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I come with innocence in my hands. {{ha}}.`, sw: [
    ['pcm','I wash clean hands round God altar','I wash clean hands and circle God’s altar'],
    ['yo','Mo fọ ọwọ́ mi mọ́ mo yí pẹpẹ ká','I wash my hands clean and circle the altar'],
    ['de','Ich wasche reine Hände am Altar','I wash clean hands at the altar'],
    ['he','Erchatz benikayon kapai vaasovevah et mizbachakha Adonai','I wash my hands in innocence and circle your altar, LORD'],
    ['ha','ina wanke hannuna kusa da bagade','I wash my hands near the altar'],
  ] },
  { text: `There I will make my thanks heard out loud and tell the story of every wonderful thing you have done—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the praise is public. {{fr}}.`, sw: [
    ['pcm','I go shout thanks tell God wonders','I will shout thanks and tell God’s wonders'],
    ['yo','Mo máa ké ìdúpẹ́ sọ iṣẹ́ ìyanu rẹ','I will shout thanks and tell of your wonders'],
    ['de','Ich erzähle laut von deinen Wundern','I tell loudly of your wonders'],
    ['he','Lashmia bekol todah ulesaper kol nifleotekha','to sound thanksgiving aloud and tell all your wonders'],
    ['fr','je raconte toutes tes merveilles','I tell all your wonders'],
  ] },
  { text: `LORD, I love the place where your house stands, the home where your glory lives—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, I want to be near your presence. {{ig}}; {{sw}}.`, sw: [
    ['pcm','I love God house where glory stay','I love God’s house where glory dwells'],
    ['yo','Mo nífẹ̀ẹ́ ilé Olúwa ibi tí ògo ń gbé','I love the LORD’s house where glory dwells'],
    ['de','Ich liebe dein Haus wo Herrlichkeit wohnt','I love your house where glory dwells'],
    ['he','Adonai ahavti meon beitekha umekom mishkan kevodekha','LORD, I love the dwelling of your house and the place of your glory'],
    ['ig','ahụrụ m ụlọ gị ebe ebube bi','I love your house where glory dwells'],
    ['sw','napenda nyumba yako yenye utukufu','I love your glorious house'],
  ] },
  { text: `Do not count my life in with sinners or sweep me away with people whose hands spill blood—{{he}}. {{pcm}}; {{yo}}; {{de}}. Seriously, keep me apart from that fate. {{ha}}; {{jam}}.`, sw: [
    ['pcm','No gather my life with killers','do not gather my life with killers'],
    ['yo','Má kó ẹ̀mí mi pọ̀ mọ́ apànìyàn','do not gather my life with murderers'],
    ['de','Sammle mein Leben nicht mit Mördern','do not gather my life with murderers'],
    ['he','Al teesof im chataim nafshi veim anshei damim chayai','do not gather my soul with sinners or my life with bloodthirsty men'],
    ['ha','kada ka tara raina da masu kisa','do not gather my life with killers'],
    ['jam','Nuh gather mi life wid blood man','do not gather my life with bloodthirsty men'],
  ] },
  { text: `Their hands are busy with crooked schemes; their right hands are packed with bribes—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, corruption is all over them. {{fr}}.`, sw: [
    ['pcm','Dem hands full bribe and bad plan','their hands are full of bribes and evil plans'],
    ['yo','Ọwọ́ wọn kún fún ètò ibi àti àbẹ̀tẹ́lẹ̀','their hands are full of evil schemes and bribes'],
    ['de','Ihre Hände sind voller Bestechung und Betrug','their hands are full of bribes and deceit'],
    ['he','Asher bideihem zimah viminam maleah shochad','their hands hold wicked schemes and their right hands are full of bribes'],
    ['fr','leurs mains sont pleines de pots de vin','their hands are full of bribes'],
  ] },
  { text: `Me, I will keep walking with integrity. Redeem me and show me mercy—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, I need your grace to carry on. {{ig}}.`, sw: [
    ['pcm','I go walk straight God redeem me','I will walk uprightly; God, redeem me'],
    ['yo','Mo rìn ní òtítọ́ rà mí padà','I walk with integrity; redeem me'],
    ['de','Ich gehe aufrichtig erlöse mich HERR','I walk uprightly; redeem me, LORD'],
    ['he','Vaani betumi elekh pedeni vechoneni','but I walk in integrity; redeem me and be gracious'],
    ['ig','aga m eje ije n’eziokwu','I will walk in integrity'],
  ] },
  { text: `My feet are planted on level ground; in the gathered assembly I will bless the LORD—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I am standing to praise him. {{ha}}; {{jam}}.`, sw: [
    ['pcm','My foot stand level I praise God','my foot stands level and I praise God'],
    ['yo','Ẹsẹ̀ mi dúró ṣinṣin mo yin Olúwa','my foot stands firm; I praise the LORD'],
    ['de','Mein Fuß steht fest ich preise den HERRN','my foot stands firm; I praise the LORD'],
    ['he','Ragli amdah vemishor bemakhelim avarekh Adonai','my foot stands on level ground; in assemblies I bless the LORD'],
    ['ha','ƙafata ta tsaya daram zan yabi Ubangiji','my foot stands firm; I will praise the LORD'],
    ['jam','Mi foot stand firm mi praise di LORD','my foot stands firm; I praise the LORD'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 26 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(26, rows, 'saved bible.zip Psalm 26 (12 verses)');
