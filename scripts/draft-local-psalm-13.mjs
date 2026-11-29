import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, how long? Have you forgotten me forever? How long will your face stay hidden from me? {{he}}. {{pcm}}; {{yo}}; {{de}}. This silence hurts, for real—{{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm', 'God how long you go forget me', 'God, how long will you forget me'],
    ['yo', 'Olúwa títí di ìgbà wo ni ìwọ yóò gbàgbé mi', 'LORD, how long will you forget me'],
    ['de', 'HERR wie lange verbirgst du dein Gesicht', 'LORD, how long will you hide your face'],
    ['he', 'Ad anah Adonai tishkacheni netzach tastir et panekha mimeni', 'how long LORD will you forget me, hide your face from me'],
    ['fr', 'jusqu’à quand me cacheras-tu ton visage', 'how long will you hide your face from me'],
    ['ig', 'Onyenweanyị ruo mgbe ole ka ị ga-echefu m', 'LORD, how long will you forget me'],
    ['ha', 'Ubangiji har yaushe za ka manta da ni', 'LORD, how long will you forget me'],
  ] },
  { text: `How long do I have to argue with my own soul while sorrow shows up in my heart every day? How long will my enemy stay above me? {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{jam}}; {{fr}}; {{ig}}.`, sw: [
    ['pcm', 'Sorrow dey my heart every day', 'sorrow is in my heart every day'],
    ['yo', 'Ìbànújẹ́ wà nínú ọkàn mi lójoojúmọ́', 'sorrow is in my heart every day'],
    ['de', 'Wie lange erhebt sich mein Feind über mich', 'how long will my enemy rise above me'],
    ['he', 'Ad anah ashit etzot benafshi yagon bilvavi yomam', 'how long will I take counsel in my soul with sorrow in my heart by day'],
    ['jam', 'How long enemy stay over mi', 'how long will the enemy remain above me'],
    ['fr', 'la tristesse remplit mon cœur chaque jour', 'sorrow fills my heart each day'],
    ['ig', 'Mwute dị n’obi m kwa ụbọchị', 'sorrow is in my heart every day'],
  ] },
  { text: `Look my way and answer me, LORD my God. Light up my eyes before I sink into death's sleep—{{he}}. {{pcm}}; {{yo}}; {{de}}. Please hear this, for real—{{ha}}; {{jam}}; {{fr}}.`, sw: [
    ['pcm', 'God answer me light my eyes', 'God, answer me and light my eyes'],
    ['yo', 'Olúwa dá mi lóhùn tan ojú mi', 'LORD, answer me and light my eyes'],
    ['de', 'HERR antworte und erhelle meine Augen', 'LORD, answer and brighten my eyes'],
    ['he', 'Habbitah aneni Adonai Elohai hairah einai pen ishan hamavet', 'look and answer, LORD my God; light my eyes lest I sleep death'],
    ['ha', 'Ubangiji ka amsa mini ka haskaka idanuna', 'LORD, answer me and brighten my eyes'],
    ['jam', 'God answer mi light up mi eyes', 'God, answer me and brighten my eyes'],
    ['fr', 'éclaire mes yeux avant la mort', 'light my eyes before death'],
  ] },
  { text: `Do not let my enemy say, “I beat him,” or let my troublemakers celebrate when my footing slips. {{he}}. {{pcm}}; {{yo}}; {{de}}. That boast would sting, for real—{{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm', 'No let enemy say e beat me', 'do not let the enemy say he beat me'],
    ['yo', 'Má jẹ́ kí ọ̀tá mi sọ pé ó borí mi', 'do not let my enemy say he defeated me'],
    ['de', 'Lass meinen Feind nicht über mich siegen', 'do not let my enemy prevail over me'],
    ['he', 'Pen yomar oyvi yekhaltiv tzarai yagilu ki emot', 'lest my enemy say I prevailed over him and foes rejoice when I slip'],
    ['ig', 'Ekwela ka ndị iro m ṅụrịa', 'do not let my enemies rejoice'],
    ['ha', 'kada maƙiyana su yi farin ciki da faɗuwata', 'do not let enemies rejoice at my fall'],
    ['jam', 'Nuh let enemy brag seh him win', 'do not let the enemy boast that he won'],
  ] },
  { text: `But I have trusted your mercy. My heart will rise with joy in your salvation—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}; {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm', 'I trust your mercy my heart rejoice', 'I trust your mercy and my heart rejoices'],
    ['yo', 'Mo gbẹ́kẹ̀lé àánú rẹ ọkàn mi yóò yọ̀', 'I trust your mercy; my heart will rejoice'],
    ['de', 'Ich vertraue deiner Gnade mein Herz jubelt', 'I trust your mercy; my heart rejoices'],
    ['he', 'Vaani bechasdekha batachti yagel libi bishuateka', 'but I trust your mercy and my heart rejoices in your salvation'],
    ['fr', 'mon cœur se réjouit de ton salut', 'my heart rejoices in your salvation'],
    ['ig', 'Obi m ga-aṅụrị ọṅụ na nzọpụta gị', 'my heart will rejoice in your salvation'],
    ['ha', 'zuciyata za ta yi farin ciki da cetonka', 'my heart will rejoice in your salvation'],
    ['es', 'mi corazón se alegra en tu salvación', 'my heart rejoices in your salvation'],
  ] },
  { text: `I will sing to the LORD, because he has treated me with generous goodness—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the song has a reason: {{jam}}; {{sw}}.`, sw: [
    ['pcm', 'I go sing God for im goodness', 'I will sing to God for his goodness'],
    ['yo', 'Mo yóò kọrin sí Olúwa nítorí oore rẹ', 'I will sing to the LORD for his goodness'],
    ['de', 'Ich singe dem HERRN für seine Güte', 'I sing to the LORD for his goodness'],
    ['he', 'Ashirah laAdonai ki gamal alai', 'I will sing to the LORD because he dealt bountifully with me'],
    ['jam', 'Mi sing to di LORD fi good', 'I sing to the LORD for his goodness'],
    ['sw', 'nitaimba kwa Bwana kwa wema wake', 'I will sing to the LORD for his goodness'],
  ] },
];

writePsalmsDraft(13, rows, 'saved bible.zip Psalm 13 (six verses)');
