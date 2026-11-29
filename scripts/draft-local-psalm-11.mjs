import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, {{he}}—{{pcm}}? {{de}}, {{yo}}? For real, {{fr}}; {{ig}}; {{jam}}. My refuge is with you.`, sw: [
    ['pcm', 'why una tell me run', 'why do you tell me to flee'],
    ['yo', 'bí ẹyẹ sí òkè', 'like a bird to the mountain'],
    ['de', 'meine Seele soll fliehen', 'my soul should flee'],
    ['he', 'baAdonai chasiti eikh tomru', 'I take refuge in the LORD; why do you say'],
    ['fr', 'je me réfugie auprès du Seigneur', 'I take refuge with the LORD'],
    ['ig', 'Agbabara m ọsọ n’ebe Onyenweanyị nọ', 'I take refuge with the LORD'],
    ['jam', 'Why tell mi fi fly like bird', 'why tell me to flee like a bird'],
  ] },
  { text: `Look, {{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{fr}}; {{ha}}; {{jam}}. Their arrows target honest hearts.`, sw: [
    ['pcm', 'wicked don load arrow sharp', 'the wicked have loaded arrows quickly'],
    ['yo', 'ní òkùnkùn ni wọ́n dúró', 'they stand in darkness'],
    ['de', 'sie zielen auf aufrichtige Herzen', 'they aim at upright hearts'],
    ['he', 'hareshaim yidrekhun keshet konenu chitzam', 'the wicked bend their bow and set their arrow'],
    ['fr', 'ils visent les cœurs droits dans l’ombre', 'they aim at upright hearts in the dark'],
    ['ha', 'mugaye sun tanƙwara baka a ɓoye', 'the wicked bend the bow in secret'],
    ['jam', 'Dem hide an aim pon good heart', 'they hide and aim at upright hearts'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}? {{de}}? For real, {{fr}}; {{ig}}—that question is heavy.`, sw: [
    ['pcm', 'foundation don break finish', 'the foundation is utterly broken'],
    ['yo', 'kí ni olódodo yóò ṣe', 'what will the righteous do'],
    ['de', 'was bleibt dem Gerechten jetzt', 'what remains for the righteous now'],
    ['he', 'ki hashatot yeharesun tzadik', 'if the foundations are destroyed, the righteous'],
    ['fr', 'que fera le juste alors', 'what will the righteous do then'],
    ['ig', 'Gịnị ka onye ezi omume ga-eme', 'what can the righteous person do'],
  ] },
  { text: `{{yo}}—{{he}}. {{pcm}}; {{de}}. No cap, {{fr}}; {{ha}}—his eyes miss nobody.`, sw: [
    ['pcm', 'God dey see everybody well', 'God sees everybody clearly'],
    ['yo', 'Olúwa wà ní tẹ́ńpìlì mímọ́ rẹ', 'the LORD is in his holy temple'],
    ['de', 'seine Augen prüfen alle Menschen', 'his eyes test every person'],
    ['he', 'Adonai bashamayim kiso einav yechezu', 'the LORD’s throne is in heaven; his eyes see'],
    ['fr', 'ses yeux examinent les humains', 'his eyes examine humans'],
    ['ha', 'idanunsa suna ganin duk mutane', 'his eyes see all people'],
  ] },
  { text: `{{pcm}}—{{he}}. But {{yo}}; {{de}}. For real, {{ig}}; {{jam}}—his soul rejects violence.`, sw: [
    ['pcm', 'God test righteous heart well', 'God tests the righteous heart closely'],
    ['yo', 'ó kórìíra àwọn olùfẹ́ ìwà ipá', 'he hates those who love violence'],
    ['de', 'seine Seele verabscheut Gewalttätige', 'his soul detests violent people'],
    ['he', 'Adonai tzadik yivchan verasha', 'the LORD tests the righteous; as for the wicked'],
    ['ig', 'Onyenweanyị kpọrọ ndị hụrụ ime ihe ike asị', 'the LORD hates those who love violence'],
    ['jam', 'God test di righteous an hate violence', 'God tests the righteous and hates violence'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. This warning burns, for real—{{ha}}; {{jam}}; {{es}}.`, sw: [
    ['pcm', 'fire an sulfur dey fall', 'fire and sulfur are falling'],
    ['yo', 'ìjì líle yóò bá ẹlẹ́ṣẹ̀', 'a fierce storm will strike the wicked'],
    ['de', 'das ist der Teil ihres Bechers', 'that is the portion of their cup'],
    ['he', 'yamtir al reshaim pachim', 'he rains snares upon the wicked'],
    ['ha', 'wuta da guguwa za su same su', 'fire and storm will strike them'],
    ['jam', 'Fire an storm fall pon wicked', 'fire and storm fall on the wicked'],
    ['es', 'fuego y tormenta serán su porción', 'fire and storm will be their portion'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. For real, {{ig}}; {{ha}}; {{sw}}—his face rests on the upright.`, sw: [
    ['pcm', 'God love right way plenty', 'God loves righteousness greatly'],
    ['yo', 'ojú rẹ ń wo olóòótọ́', 'his face looks upon the upright'],
    ['de', 'sein Gesicht sieht die Aufrichtigen', 'his face sees the upright'],
    ['he', 'Ki tzadik Adonai tzedakot ahev', 'for the LORD is righteous and loves righteous deeds'],
    ['ig', 'Onyenweanyị hụrụ ezi omume n’anya', 'the LORD loves righteousness'],
    ['ha', 'Ubangiji mai adalci yana son adalci', 'the righteous LORD loves righteousness'],
    ['sw', 'Bwana anawapenda watu wa haki', 'the LORD loves righteous people'],
  ] },
];

writePsalmsDraft(11, rows, 'saved bible.zip Psalm 11 (seven verses)');
