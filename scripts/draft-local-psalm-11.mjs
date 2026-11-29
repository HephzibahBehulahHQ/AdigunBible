import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `My refuge is the LORD. So why tell my soul to fly like a bird to the mountains? {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm', 'I trust God why tell me run', 'I trust God; why tell me to flee'],
    ['yo', 'Mo gbẹ́kẹ̀lé Olúwa kí ló dé tí mo sá', 'I trust the LORD; why should I flee'],
    ['de', 'Beim HERRN finde ich Zuflucht warum fliehen', 'I find refuge in the LORD; why flee'],
    ['he', 'BaAdonai chasiti eikh tomru lenafshi nudi harekhem tzipor', 'I take refuge in the LORD; why tell my soul to flee like a bird to the mountain'],
    ['fr', 'je me réfugie auprès du Seigneur', 'I take refuge with the LORD'],
    ['ig', 'Agbabara m ọsọ n’ebe Onyenweanyị nọ', 'I take refuge with the LORD'],
    ['jam', 'Why tell mi fi fly like bird', 'why tell me to flee like a bird'],
  ] },
  { text: `Look: the wicked bend their bows and set arrows on the string, aiming from darkness at honest hearts. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm', 'Wicked bend bow shoot upright heart', 'the wicked bend bows to shoot upright hearts'],
    ['yo', 'Àwọn ẹlẹ́ṣẹ̀ fà ọrun lé àwọn olóòótọ́', 'the wicked draw bows against the upright'],
    ['de', 'Die Bösen zielen heimlich auf aufrichtige Herzen', 'the wicked secretly aim at upright hearts'],
    ['he', 'Ki hineh hareshaim yidrekhun keshet konenu chitzam al yeter', 'the wicked bend the bow and ready their arrow on the string'],
    ['fr', 'ils visent les cœurs droits dans l’ombre', 'they aim at upright hearts in the dark'],
    ['ha', 'mugaye sun tanƙwara baka a ɓoye', 'the wicked bend the bow in secret'],
    ['jam', 'Dem hide an aim pon good heart', 'they hide and aim at upright hearts'],
  ] },
  { text: `If the foundations are torn down, what can the righteous person do? {{he}}. {{pcm}}; {{yo}}; {{de}}. That question is heavy, for real—{{fr}}; {{ig}}.`, sw: [
    ['pcm', 'If foundation break righteous go do wetin', 'if foundations break, what can the righteous do'],
    ['yo', 'Bí ìpìlẹ̀ bá wó kí ni olódodo yóò ṣe', 'if the foundation falls, what will the righteous do'],
    ['de', 'Wenn Grundfesten fallen was können Gerechte tun', 'if foundations fall, what can the righteous do'],
    ['he', 'Ki hashatot yeharesun tzadik mah paal', 'if foundations are destroyed, what can the righteous do'],
    ['fr', 'que fera le juste alors', 'what will the righteous do then'],
    ['ig', 'Gịnị ka onye ezi omume ga-eme', 'what can the righteous person do'],
  ] },
  { text: `The LORD is in his holy temple; his throne is in heaven. His eyes miss nobody as he tests humanity—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ha}}.`, sw: [
    ['pcm', 'God sit heaven see everybody well', 'God sits in heaven and sees everyone'],
    ['yo', 'Olúwa wà ní tẹ́ńpìlì mímọ́ rẹ', 'the LORD is in his holy temple'],
    ['de', 'Der HERR sieht und prüft alle Menschen', 'the LORD sees and tests all people'],
    ['he', 'Adonai beheikhal kodsho Adonai bashamayim kiso einav yechezu', 'the LORD is in his holy temple, his throne in heaven, his eyes see'],
    ['fr', 'ses yeux examinent les humains', 'his eyes examine humans'],
    ['ha', 'idanunsa suna ganin duk mutane', 'his eyes see all people'],
  ] },
  { text: `The LORD tests the righteous; but wicked people and violence-lovers? His very soul rejects them. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{jam}}.`, sw: [
    ['pcm', 'God test righteous hate violent wicked', 'God tests the righteous and hates violent wicked people'],
    ['yo', 'Olúwa dán olódodo wò ó kórìíra ìwà ipá', 'the LORD tests the righteous and hates violence'],
    ['de', 'Der HERR prüft Gerechte und hasst Gewalttätige', 'the LORD tests the righteous and hates violent people'],
    ['he', 'Adonai tzadik yivchan verasha veohev chamas saneah nafsho', 'the LORD tests the righteous, but his soul hates the wicked and lover of violence'],
    ['ig', 'Onyenweanyị kpọrọ ndị hụrụ ime ihe ike asị', 'the LORD hates those who love violence'],
    ['jam', 'God test di righteous an hate violence', 'God tests the righteous and hates violence'],
  ] },
  { text: `For the wicked, God sends a rain of snares, fire, sulfur, and a scorching storm; that is the cup assigned to them. {{he}}. {{pcm}}; {{yo}}; {{de}}. This warning burns, for real—{{ha}}; {{jam}}; {{es}}.`, sw: [
    ['pcm', 'Fire sulfur storm fall pon wicked', 'fire, sulfur, and storm fall on the wicked'],
    ['yo', 'Iná àti ìjì líle yóò bá ẹlẹ́ṣẹ̀', 'fire and a fierce storm will strike the wicked'],
    ['de', 'Feuer Schwefel und Sturm treffen die Bösen', 'fire, sulfur, and storm strike the wicked'],
    ['he', 'Yamtir al reshaim pachim esh vegafrit veruach zileafot', 'he rains snares, fire, sulfur, and a scorching wind on the wicked'],
    ['ha', 'wuta da guguwa za su same su', 'fire and storm will strike them'],
    ['jam', 'Fire an storm fall pon wicked', 'fire and storm fall on the wicked'],
    ['es', 'fuego y tormenta serán su porción', 'fire and storm will be their portion'],
  ] },
  { text: `The LORD is righteous and loves righteousness; his face looks upon the upright. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm', 'God love right thing see upright people', 'God loves righteousness and sees upright people'],
    ['yo', 'Olúwa fẹ́ òdodo ó sì ń wo olóòótọ́', 'the LORD loves righteousness and looks on the upright'],
    ['de', 'Der HERR liebt Gerechtigkeit und sieht Aufrichtige', 'the LORD loves righteousness and sees the upright'],
    ['he', 'Ki tzadik Adonai tzedakot ahev', 'for the LORD is righteous and loves righteous deeds'],
    ['ig', 'Onyenweanyị hụrụ ezi omume n’anya', 'the LORD loves righteousness'],
    ['ha', 'Ubangiji mai adalci yana son adalci', 'the righteous LORD loves righteousness'],
    ['sw', 'Bwana anawapenda watu wa haki', 'the LORD loves righteous people'],
  ] },
];

writePsalmsDraft(11, rows, 'saved bible.zip Psalm 11 (seven verses)');
