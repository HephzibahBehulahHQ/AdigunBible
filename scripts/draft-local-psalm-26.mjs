import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, {{pcm}}; {{yo}}. {{de}}—and {{he}}. No cap, my feet won't slide; {{fr}}; {{jam}}.`, sw: [
    ['pcm','God judge my case now','God, judge my case now'],
    ['yo','mo rìn ní òtítọ́','I walk in integrity'],
    ['de','ich vertraue dir fest','I trust you firmly'],
    ['he','uvAdonai batachti lo emad','I trusted in the LORD; I will not slip'],
    ['fr','je marche droit et me confie en toi','I walk uprightly and trust you'],
    ['jam','Mi trust di LORD an stand firm','I trust the LORD and stand firm'],
  ] },
  { text: `{{pcm}}, LORD; {{yo}}. {{de}}; {{he}}—try my heart and inner thoughts, for real. {{ig}}.`, sw: [
    ['pcm','God test me deep inside','God, test me deeply inside'],
    ['yo','dán ọkàn mi wò','test my heart'],
    ['de','prüfe auch meine Nieren','test my inward parts too'],
    ['he','bechaneni Adonai venasseni velibi','examine me, LORD, and test me and my heart'],
    ['ig','Onyenweanyị nyochaa obi m nke ọma','LORD, examine my heart carefully'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}—I'm walking in your truth, no cap. {{he}}; {{ha}}.`, sw: [
    ['pcm','your mercy dey front my eye','your mercy is before my eyes'],
    ['yo','mo rìn nínú òtítọ́ rẹ','I walk in your truth'],
    ['de','deine Güte vor meinen Augen','your goodness before my eyes'],
    ['he','vehithalakhti baamitekha Adonai chasdekha','and I walk in your truth, LORD, your mercy'],
    ['ha','jinƙanka yana gaban idanuna kullum','your mercy is before my eyes always'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}; {{de}}—no cap, I won't roll with the masked crowd. {{fr}}; {{es}}.`, sw: [
    ['pcm','I no sit with fake people','I do not sit with false people'],
    ['yo','mi ò darapọ̀ mọ́ alágàbàgebè','I will not join hypocrites'],
    ['de','mit Verstellten gehe ich nicht','I do not go with dissemblers'],
    ['he','lo yashavti im metei shav','I did not sit with vain people'],
    ['fr','je ne siège pas avec les menteurs','I do not sit with liars'],
    ['es','no me junto con los falsos','I do not join the false'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}—I won't sit with the wicked, for real. {{he}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','evil people meeting I hate am','I hate the gathering of evildoers'],
    ['yo','mi ò ní jókòó pẹ̀lú àwọn búburú','I will not sit with the wicked'],
    ['de','die Versammlung der Übeltäter hasse ich','I hate the assembly of evildoers'],
    ['he','saneti kehal mereim Adonai','I hate the assembly of evildoers, LORD'],
    ['ig','agaghị m anọnyere ndị ajọ omume','I will not stay with evildoers'],
    ['jam','Mi nah sit wid wicked people','I will not sit with wicked people'],
  ] },
  { text: `{{pcm}}—{{yo}}. Then I circle {{de}}, {{he}}—your altar, LORD, for real. {{ha}}.`, sw: [
    ['pcm','I go wash my hand clean','I will wash my hands clean'],
    ['yo','ní àìlẹ́bi ni mo wẹ̀','in innocence I wash'],
    ['de','um deinen Altar herum','around your altar'],
    ['he','vaasovevah et mizbachakha Adonai','and I will circle your altar, LORD'],
    ['ha','ina wanke hannuna kusa da bagade','I wash my hands near the altar'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}—{{he}}. For real, I'll tell everyone your wonders; {{fr}}.`, sw: [
    ['pcm','I go shout thanks aloud','I will shout thanks aloud'],
    ['yo','sọ gbogbo iṣẹ́ ìyanu rẹ','tell all your wonders'],
    ['de','mit lauter Stimme danken','give thanks with a loud voice'],
    ['he','ulesaper kol nifleotekha Adonai','and tell all your wonders, LORD'],
    ['fr','je raconte toutes tes merveilles','I tell all your wonders'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}—the place your glory dwells. {{he}}; for real, I love being near your house. {{ig}}; {{sw}}.`, sw: [
    ['pcm','I love your house well','I love your house dearly'],
    ['yo','ibi tí ògo rẹ ń gbé','the place where your glory dwells'],
    ['de','dein Haus ist mir lieb','your house is dear to me'],
    ['he','meon beitekha mishkan kevodekha Adonai','dwelling of your house, place of your glory, LORD'],
    ['ig','ahụrụ m ụlọ gị ebe ebube bi','I love your house where glory dwells'],
    ['sw','napenda nyumba yako yenye utukufu','I love your glorious house'],
  ] },
  { text: `{{pcm}}, LORD; {{he}}. Keep {{yo}}, {{de}}—seriously, let my life be spared that fate. {{ha}}; {{jam}}.`, sw: [
    ['pcm','no gather me with sinners','do not gather me with sinners'],
    ['yo','ẹ̀mí mi kúrò lọ́dọ̀ wọn','my soul apart from them'],
    ['de','nicht mit blutdürstigen Männern','not with bloodthirsty men'],
    ['he','al teesof im chataim nafshi','do not gather my soul with sinners'],
    ['ha','kada ka tara raina da masu kisa','do not gather my life with killers'],
    ['jam','Nuh gather mi life wid blood man','do not gather my life with bloodthirsty men'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—their right hand is full of bribes, no cap. {{fr}}.`, sw: [
    ['pcm','dem hands dey plan evil','their hands plot evil'],
    ['yo','ọwọ́ ọ̀tún wọn kún fún àbẹ̀tẹ́lẹ̀','their right hand is full of bribes'],
    ['de','mit Bestechung in der Rechten','with bribes in the right hand'],
    ['he','asher bideihem zimah shochad','whose hands hold mischief and bribery'],
    ['fr','leurs mains sont pleines de pots de vin','their hands are full of bribes'],
  ] },
  { text: `As for me, {{pcm}}. {{he}}; {{yo}}, {{de}}—redeem me and show mercy, for real. {{ig}}.`, sw: [
    ['pcm','I go walk straight still','I will keep walking uprightly'],
    ['yo','rà mí padà Olúwa','redeem me, LORD'],
    ['de','sei mir gnädig jetzt','be gracious to me now'],
    ['he','vaani betumi elekh vechoneni','but I walk in integrity; be gracious to me'],
    ['ig','aga m eje ije n’eziokwu','I will walk in integrity'],
  ] },
  { text: `{{de}}—{{pcm}}. {{yo}}; {{he}}. No cap, I will bless the LORD in the gathered assembly; {{ha}}; {{jam}}.`, sw: [
    ['pcm','my foot stand gidigba here','my foot stands firmly here'],
    ['yo','ní ìjọ ni mo yin Olúwa','in the assembly I praise the LORD'],
    ['de','auf ebenem Boden stehe ich','I stand on level ground'],
    ['he','raglai amdah vemishor Adonai','my foot stands on level ground, LORD'],
    ['ha','ƙafata ta tsaya daram zan yabi Ubangiji','my foot stands firm; I will praise the LORD'],
    ['jam','Mi foot stand firm mi praise di LORD','my foot stands firm; I praise the LORD'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 26 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(26, rows, 'saved bible.zip Psalm 26 (12 verses)');
