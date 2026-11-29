import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} before {{yo}}; {{de}}. Whole heart, no half-measure: I sing your praise in front of the gods. {{fr}}; {{ig}}; {{es}}.`,
    ['I praise you whole heart', 'I praise you with my whole heart'], ['níwájú àwọn ọlọ́run gbogbo', 'before all the gods'], ['mit ganzem Herzen singen', 'sing with my whole heart'], ['odekha vekhol libi neged elohim azamrekha', 'I thank you with my whole heart and sing before the gods'], [['fr', 'je te loue de tout coeur', 'I praise you with all my heart'], ['ig', 'aga m eji obi m niile too gị', 'I will praise you with my whole heart'], ['es', 'ante los dioses te canto', 'before the gods I sing to you']]),
  row(`{{he}}—{{pcm}} toward {{yo}}. I praise your name for {{de}}; you lifted your word above all your name, for real. {{fr}}; {{ig}}; {{sw}}.`,
    ['I bow toward your temple', 'I bow toward your temple'], ['tẹ́ńpìlì mímọ́ rẹ náà', 'your holy temple'], ['Liebe und Wahrheit von dir', 'your love and truth'], ['eshtachaveh el heikhal kodshekha veodeh et shemekha', 'I bow toward your holy temple and thank your name'], [['fr', 'ta parole au dessus de ton nom', 'your word above your name'], ['ig', 'ị buliri okwu gị elu', 'you lifted your word high'], ['sw', 'neno lako juu ya jina lako', 'your word above your name']]),
  row(`{{he}}—{{pcm}}; {{yo}}. {{de}}—you answered my cry and poured strength right inside my soul. {{fr}}; {{ig}}.`,
    ['when I bin cry you answer', 'when I cried you answered'], ['ìwọ gbọ́ ohùn mi', 'you heard my voice'], ['meine Seele wurde stark', 'my soul became strong'], ['beyom karati vataaneni tarhiveni benafshi oz', 'when I called you answered and strengthened my soul'], [['fr', 'tu as fortifié mon âme', 'you strengthened my soul'], ['ig', 'i mere mkpụrụ obi m ike', 'you strengthened my soul']]),
  row(`{{he}}—{{pcm}} as {{yo}} reaches them; {{de}}. Every earthly king will praise you, LORD, when your own words hit their ears. {{fr}}; {{ig}}.`,
    ['all earth kings praise God', 'all earth’s kings praise God'], ['ọ̀rọ̀ ẹnu rẹ náà', 'the words of your mouth'], ['wenn sie deine Worte hören', 'when they hear your words'], ['yodukha Adonai kol malchei aretz ki shameu imrei fikha', 'all kings of earth will praise you, LORD, for hearing the words of your mouth'], [['fr', 'les rois entendent tes paroles', 'the kings hear your words'], ['ig', 'ndị eze ụwa ga eto gị', 'the kings of earth will praise you']]),
  row(`{{he}}—{{pcm}} in {{yo}}; {{de}}. Those kings won't keep quiet about the LORD's ways when his glory is that great. {{ha}}; {{jam}}.`,
    ['dem go sing God ways', 'they will sing of God’s ways'], ['ọ̀nà Olúwa tí ó tóbi', 'the LORD’s great ways'], ['groß ist seine Herrlichkeit', 'great is his glory'], ['veyashiru bederkhei Adonai ki gadol kevod Adonai', 'they will sing of the LORD’s ways, for his glory is great'], [['ha', 'za su rera hanyoyin Ubangiji', 'they will sing the LORD’s ways'], ['jam', 'dem sing bout God glory', 'they sing of God’s glory']]),
  row(`{{he}}—{{pcm}}; {{yo}} are in his sight, while {{de}}. The LORD is high, but he doesn't overlook the lowly; the proud are known from far off. {{ha}}; {{jam}}.`,
    ['God see di lowly close', 'God regards the lowly'], ['àwọn onírẹ̀lẹ̀ tí ń wà', 'those who are lowly'], ['die Stolzen erkennt er fern', 'he recognizes the proud from afar'], ['ki ram Adonai veshafal yireh vegavoah mimerchak yeda', 'though the LORD is high, he regards the lowly and knows the proud from afar'], [['ha', "yana ganin masu tawali'u", 'he sees the humble'], ['jam', 'proud people God know far', 'God knows the proud from afar']]),
  row(`{{he}}—{{pcm}}; {{yo}} closes in, but {{de}}. You stretch your hand against my enemies' anger; your right hand pulls me through, for real. {{ha}}; {{jam}}.`,
    ['I walk through deep trouble', 'I walk through deep trouble'], ['àárín wàhálà tí mo wà', 'the midst of trouble where I am'], ['du machst mich lebendig', 'you revive me'], ['im elekh bekerev tzarah techayeni yadekha toshieni', 'if I walk amid trouble you revive me; your hand saves me'], [['ha', 'hannun damanka zai cece ni', 'your right hand will save me'], ['jam', 'yuh right hand save mi', 'your right hand saves me']]),
  row(`LORD, {{he}}—{{pcm}}. {{yo}} doesn't run out; {{de}}. The LORD will finish what concerns me; don't drop the work of your own hands. {{ha}}; {{jam}}.`,
    ['God finish wetin concern me', 'God completes what concerns me'], ['àánú rẹ wà títí láé', 'your mercy endures forever'], ['verlass deiner Hände Werk nicht', 'do not abandon the work of your hands'], ['Adonai yigmar baadi chasdekha Adonai leolam', 'the LORD will complete what concerns me; your mercy endures forever'], [['ha', 'kada ka rabu da aikin hannunka', 'do not abandon the work of your hands'], ['jam', 'God nuh lef yuh own handiwork', 'God, do not leave your own handiwork']]),
];

writePsalmsDraft(138, rows, 'saved local Chapter 138.txt');
