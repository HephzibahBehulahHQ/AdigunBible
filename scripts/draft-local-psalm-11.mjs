import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, {{he}}—{{pcm}}? {{de}}, {{yo}}? For real, {{fr}}; {{ig}}; {{jam}}. My refuge is with you.`, sw: [
    ['pcm', 'why una talk to my soul', 'why do you speak to my soul'],
    ['yo', 'bí ẹyẹ sí òkè', 'like a bird to the mountain'],
    ['de', 'meine Seele soll fliehen', 'my soul should flee'],
    ['he', 'baAdonai chasiti eikh tomru', 'I take refuge in the LORD; why do you say'],
    ['fr', 'je me réfugie auprès du Seigneur', 'I take refuge with the LORD'],
    ['ig', 'Agbabara m ọsọ n’ebe Onyenweanyị nọ', 'I take refuge with the LORD'],
    ['jam', 'Why tell mi fi fly like bird', 'why tell me to flee like a bird'],
  ] },
  { text: `Look, {{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{fr}}; {{ha}}; {{jam}}. Their arrows target honest hearts.`, sw: [
    ['pcm', 'dem wan shoot from secret', 'they want to shoot from hiding'],
    ['yo', 'ní ìkọ̀kọ̀ ni wọ́n ń dúró', 'they wait in secret'],
    ['de', 'sie zielen auf aufrichtige Herzen', 'they aim at upright hearts'],
    ['he', 'hareshaim yidrekhun keshet konenu chitzam', 'the wicked bend their bow and set their arrow'],
    ['fr', 'ils visent les cœurs droits dans l’ombre', 'they aim at upright hearts in the dark'],
    ['ha', 'mugaye sun tanƙwara baka a ɓoye', 'the wicked bend the bow in secret'],
    ['jam', 'Dem hide an aim pon good heart', 'they hide and aim at upright hearts'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}: {{de}}? For real, {{fr}}; {{ig}}—that question is heavy.`, sw: [
    ['pcm', 'everything wey hold us don crash', 'everything holding us has collapsed'],
    ['yo', 'àwọn olódodo ní irú ìgbà bẹ́ẹ̀', 'the righteous in such a time'],
    ['de', 'was sollen sie dann tun', 'what should they do then'],
    ['he', 'ki hashatot yeharesun Adonai', 'if the foundations are destroyed, LORD'],
    ['fr', 'que fera le juste alors', 'what will the righteous do then'],
    ['ig', 'Gịnị ka onye ezi omume ga-eme', 'what can the righteous person do'],
  ] },
  { text: `{{yo}}—{{he}}. {{pcm}}; {{de}}. No cap, {{fr}}; {{ha}}—his eyes miss nobody.`, sw: [
    ['pcm', 'God dey watch everybody well', 'God watches everyone closely'],
    ['yo', 'Olúwa wà ní tẹ́ńpìlì mímọ́ rẹ', 'the LORD is in his holy temple'],
    ['de', 'seine Augen prüfen alle Menschen', 'his eyes test every person'],
    ['he', 'Adonai bashamayim kiso ram', 'the LORD’s throne is high in heaven'],
    ['fr', 'ses yeux examinent les humains', 'his eyes examine humans'],
    ['ha', 'idanunsa suna ganin duk mutane', 'his eyes see all people'],
  ] },
  { text: `{{he}}—{{pcm}}. But {{yo}}; {{de}}. For real, {{ig}}; {{jam}}—his soul rejects violence.`, sw: [
    ['pcm', 'violent people dey love harm', 'violent people love harm'],
    ['yo', 'Ọlọ́run kórìíra wọn gan-an', 'God hates them intensely'],
    ['de', 'seine Seele lehnt sie ab', 'his soul rejects them'],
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
    ['pcm', 'God love right deeds plenty', 'God loves righteous deeds greatly'],
    ['yo', 'àwọn olóòótọ́ wà níwájú rẹ', 'the upright are before him'],
    ['de', 'sein Angesicht schaut sie an', 'his face looks at them'],
    ['he', 'Ki tzadik Adonai Elohai', 'for the LORD my God is righteous'],
    ['ig', 'Onyenweanyị hụrụ ezi omume n’anya', 'the LORD loves righteousness'],
    ['ha', 'Ubangiji mai adalci yana son adalci', 'the righteous LORD loves righteousness'],
    ['sw', 'Bwana anawapenda watu wa haki', 'the LORD loves righteous people'],
  ] },
];

writePsalmsDraft(11, rows, 'saved bible.zip Psalm 11 (seven verses)');
