import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} before {{yo}}; {{de}}. No cap, my whole heart sings your praise before the gods. {{fr}}; {{ig}}; {{es}}.`,
    ['I praise you whole heart', 'I praise you with my whole heart'], ['níwájú àwọn ọlọ́run gbogbo', 'before all the gods'], ['mit ganzem Herzen singen', 'sing with my whole heart'], ['odekha vekhol libi neged elohim azamrekha', 'I thank you with my whole heart and sing before the gods'], [['fr', 'je te loue de tout coeur', 'I praise you with all my heart'], ['ig', 'aga m eji obi m niile too gị', 'I will praise you with my whole heart'], ['es', 'ante los dioses te canto', 'before the gods I sing to you']]),
  row(`{{he}}—{{pcm}} toward {{yo}} and praise your name for {{de}}. For real, your lovingkindness and truth stand firm; you have magnified your word above all your name. {{fr}}; {{ig}}; {{sw}}.`,
    ['I bow toward your temple', 'I bow toward your temple'], ['tẹ́ńpìlì mímọ́ rẹ̀ náà', 'your holy temple'], ['Liebe und Wahrheit von dir', 'your love and truth'], ['eshtachaveh el heikhal kodshekha veodeh et shemekha', 'I bow toward your holy temple and thank your name'], [['fr', 'ta parole au dessus de ton nom', 'your word above your name'], ['ig', 'ị buliri okwu gị elu', 'you lifted your word high'], ['sw', 'neno lako juu ya jina lako', 'your word above your name']]),
  row(`{{he}}—{{pcm}}; {{yo}} answered, and {{de}} filled my soul. Seriously, on the day I called, you made me strong inside. {{fr}}; {{ig}}.`,
    ['when I cry you answer', 'when I cried you answered'], ['ìwọ gbọ́ ohùn mi', 'you heard my voice'], ['meine Seele wurde stark', 'my soul became strong'], ['beyom karati vataaneni tarhiveni benafshi oz', 'when I called you answered and strengthened my soul'], [['fr', 'tu as fortifié mon âme', 'you strengthened my soul'], ['ig', 'i mere mkpụrụ obi m ike', 'you strengthened my soul']]),
  row(`{{he}}—{{pcm}} when {{yo}} reaches them; {{de}}. For real, every king on earth will praise you, LORD, on hearing your words. {{fr}}; {{ig}}.`,
    ['all earth kings praise God', 'all earth’s kings praise God'], ['ọ̀rọ̀ ẹnu rẹ̀ náà', 'the words of your mouth'], ['wenn sie deine Worte hören', 'when they hear your words'], ['yodukha Adonai kol malchei aretz ki shameu imrei fikha', 'all kings of earth will praise you, LORD, for hearing the words of your mouth'], [['fr', 'les rois entendent tes paroles', 'the kings hear your words'], ['ig', 'ndị eze ụwa ga eto gị', 'the kings of earth will praise you']]),
  row(`{{he}}—{{pcm}} in {{yo}}; {{de}} goes loud. No cap, the kings will sing of the LORD's ways because his glory is great. {{ha}}; {{jam}}.`,
    ['dem go sing God ways', 'they will sing of God’s ways'], ['ọ̀nà Olúwa tí ó tóbi', 'the LORD’s great ways'], ['groß ist seine Herrlichkeit', 'great is his glory'], ['veyashiru bederkhei Adonai ki gadol kevod Adonai', 'they will sing of the LORD’s ways, for his glory is great'], [['ha', 'za su rera hanyoyin Ubangiji', 'they will sing the LORD’s ways'], ['jam', 'dem sing bout God glory', 'they sing of God’s glory']]),
  row(`{{he}}—{{pcm}} to {{yo}}, while {{de}}. Seriously, the high LORD regards the lowly, but knows the proud from far away. {{ha}}; {{jam}}.`,
    ['God see di lowly close', 'God regards the lowly'], ['àwọn onírẹ̀lẹ̀ tí ń wà', 'those who are lowly'], ['die Stolzen erkennt er fern', 'he recognizes the proud from afar'], ['ki ram Adonai veshafal yireh vegavoah mimerchak yeda', 'though the LORD is high, he regards the lowly and knows the proud from afar'], [['ha', "yana ganin masu tawali'u", 'he sees the humble'], ['jam', 'proud people God know far', 'God knows the proud from afar']]),
  row(`{{he}}—{{pcm}} through {{yo}}, but {{de}}. Your hand moves against my enemies' anger, and your right hand saves me. For real, trouble does not get the last word. {{ha}}; {{jam}}.`,
    ['I walk through deep trouble', 'I walk through deep trouble'], ['àárín wàhálà tí mo wà', 'the midst of trouble where I am'], ['du machst mich lebendig', 'you revive me'], ['im elekh bekerev tzarah techayeni yadekha toshieni', 'if I walk amid trouble you revive me; your hand saves me'], [['ha', 'hannunka ta cece ni', 'your hand saved me'], ['jam', 'yuh right hand save mi', 'your right hand saves me']]),
  row(`{{he}}—{{pcm}} what concerns me; {{yo}} forever, and {{de}}. LORD, do not abandon the work of your own hands. Seriously, carry your purpose through. {{ha}}; {{jam}}.`,
    ['God finish wetin concern me', 'God completes what concerns me'], ['àánú rẹ̀ wà títí láé', 'your mercy endures forever'], ['verlass deiner Hände Werk nicht', 'do not abandon the work of your hands'], ['Adonai yigmar baadi chasdekha Adonai leolam', 'the LORD will complete what concerns me; your mercy endures forever'], [['ha', 'kada ka rabu da aikin hannunka', 'do not abandon the work of your hands'], ['jam', 'God nah leave im handiwork', 'God does not leave his handiwork']]),
];

writePsalmsDraft(138, rows, 'saved local Chapter 138.txt');
