import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}? {{pcm}}? {{de}}—{{yo}}? For real, {{fr}}; {{ig}}; {{ha}}. This silence hurts.`, sw: [
    ['pcm', 'e go reach forever so', 'will it really last forever'],
    ['yo', 'kúrò lọ́dọ̀ mi pátápátá', 'completely away from me'],
    ['de', 'du verbirgst dein Gesicht', 'you hide your face'],
    ['he', 'Ad anah Adonai tishkacheni', 'how long, LORD, will you forget me'],
    ['fr', 'jusqu’à quand me cacheras-tu ton visage', 'how long will you hide your face from me'],
    ['ig', 'Onyenweanyị ruo mgbe ole ka ị ga-echefu m', 'LORD, how long will you forget me'],
    ['ha', 'Ubangiji har yaushe za ka manta da ni', 'LORD, how long will you forget me'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. For real, {{jam}}; {{fr}}; {{ig}}—how long can my enemy stay above me?`, sw: [
    ['pcm', 'I dey wrestle my thoughts daily', 'I wrestle with my thoughts daily'],
    ['yo', 'ìbànújẹ́ wà nínú ọkàn mi', 'sorrow is in my heart'],
    ['de', 'mein Feind erhebt sich über mich', 'my enemy rises over me'],
    ['he', 'Ad anah ashit etzot benafshi', 'how long must I take counsel within my soul'],
    ['jam', 'How long enemy stay over mi', 'how long will the enemy remain above me'],
    ['fr', 'la tristesse remplit mon cœur chaque jour', 'sorrow fills my heart each day'],
    ['ig', 'Mwute dị n’obi m kwa ụbọchị', 'sorrow is in my heart every day'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. Please hear this, for real—{{ha}}; {{jam}}; {{fr}}.`, sw: [
    ['pcm', 'God hear my voice abeg', 'God, please hear my voice'],
    ['yo', 'tan ìmọ́lẹ̀ sí ojú mi', 'bring light to my eyes'],
    ['de', 'sonst schlafe ich den Todesschlaf', 'otherwise I sleep the sleep of death'],
    ['he', 'Habbitah aneni Adonai Elohai', 'look and answer, LORD my God'],
    ['ha', 'Ubangiji ka amsa mini ka haskaka idanuna', 'LORD, answer me and brighten my eyes'],
    ['jam', 'God answer mi light up mi eyes', 'God, answer me and brighten my eyes'],
    ['fr', 'éclaire mes yeux avant la mort', 'light my eyes before death'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}. That boast would sting, for real—{{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm', 'no let dem carry victory', 'do not let them take the victory'],
    ['yo', 'kí wọn má ṣe yọ̀', 'let them not rejoice'],
    ['de', 'wenn ich ins Wanken gerate', 'if I begin to slip'],
    ['he', 'Pen yomar oyvi yekhaltiv', 'lest my enemy say he has prevailed over me'],
    ['ig', 'Ekwela ka ndị iro m ṅụrịa', 'do not let my enemies rejoice'],
    ['ha', 'kada maƙiyana su yi farin ciki da faɗuwata', 'do not let enemies rejoice at my fall'],
    ['jam', 'Nuh let enemy brag seh him win', 'do not let the enemy boast that he won'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}; {{de}}. No cap, {{fr}}; {{ig}}; {{ha}}; {{es}}—your salvation has my heart singing.`, sw: [
    ['pcm', 'sorrow still dey but I lean on you', 'sorrow remains, yet I lean on you'],
    ['yo', 'ọkàn mi yóò yọ̀', 'my heart will rejoice'],
    ['de', 'wegen deiner rettenden Hilfe', 'because of your saving help'],
    ['he', 'Vaani bechasdekha batachti Adonai', 'but I trust your mercy, LORD'],
    ['fr', 'mon cœur se réjouit de ton salut', 'my heart rejoices in your salvation'],
    ['ig', 'Obi m ga-aṅụrị ọṅụ na nzọpụta gị', 'my heart will rejoice in your salvation'],
    ['ha', 'zuciyata za ta yi farin ciki da cetonka', 'my heart will rejoice in your salvation'],
    ['es', 'mi corazón se alegra en tu salvación', 'my heart rejoices in your salvation'],
  ] },
  { text: `{{pcm}}—{{he}}. {{yo}}; {{de}}. For real, the song has a reason: {{jam}}; {{sw}}.`, sw: [
    ['pcm', 'I go sing God now', 'I will sing to God now'],
    ['yo', 'nítorí oore rẹ pọ̀ gan', 'because his goodness is very abundant'],
    ['de', 'er hat mich reich beschenkt', 'he has treated me bountifully'],
    ['he', 'Ashirah laAdonai ki gamal alai', 'I will sing to the LORD because he dealt bountifully with me'],
    ['jam', 'Mi sing to di LORD fi good', 'I sing to the LORD for his goodness'],
    ['sw', 'nitaimba kwa Bwana kwa wema wake', 'I will sing to the LORD for his goodness'],
  ] },
];

writePsalmsDraft(13, rows, 'saved bible.zip Psalm 13 (six verses)');
