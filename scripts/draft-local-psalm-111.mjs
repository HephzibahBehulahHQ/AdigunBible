import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} with {{yo}} in {{de}}. For real, my whole heart joins the upright congregation in praise. {{fr}}; {{es}}.`,
    ['I go praise the Lord', 'I will praise the LORD'], ['gbogbo ọkàn mi pátápátá', 'my whole heart completely'], ['in der Gemeinde der Aufrichtigen', 'in the congregation of the upright'], ['halelu Yah odeh Adonai bechol levav', 'praise the LORD; I thank him with my whole heart'], [['fr', 'dans la réunion des justes', 'in the gathering of the upright'], ['es', 'alabaré con todo mi corazón', 'I will praise with all my heart']]),
  row(`{{he}}—{{pcm}} keep {{yo}} close and {{de}} his great deeds. No cap, anyone delighted by the LORD's works keeps studying them. {{fr}}; {{sw}}.`,
    ['God big works dey show', 'God’s great works are evident'], ['ìṣe ńlá Olúwa náà', 'the LORD’s great works'], ['wer Freude hat erforscht sie', 'one who delights in them studies them'], ['gedolim maasei Adonai derushim lechol cheftzeihem', 'great are the LORD’s works, sought by all who delight in them'], [['fr', 'les œuvres du Seigneur sont grandes', 'the LORD’s works are great'], ['sw', 'matendo yake ni makuu', 'his deeds are great']]),
  row(`{{he}}—{{pcm}} shines {{yo}} while {{de}} never runs out. For real, his deeds carry honor and glory, and his justice lasts. {{fr}}; {{ig}}.`,
    ['God work get honor', 'God’s work carries honor'], ['ọlá àti ẹwà rẹ̀', 'his honor and splendor'], ['seine Gerechtigkeit bleibt ewig', 'his righteousness remains forever'], ['hod vehadar paalo vetzidkato omedet laad', 'his work has honor and splendor; his righteousness endures forever'], [['fr', 'sa justice dure toujours', 'his justice lasts forever'], ['ig', 'ọrụ ya nwere ebube', 'his work has glory']]),
  row(`{{he}}—{{pcm}} still remember {{yo}} because {{de}}. No cap, the LORD made his wonders memorable and shows compassion. {{fr}}; {{ig}}.`,
    ['people remember God wonders', 'people remember God’s wonders'], ['ìṣe ìyanu tó ṣe', 'the wonders he performed'], ['gnädig und voller Erbarmen', 'gracious and full of compassion'], ['zekher asah lenifleotav chanun verachum Adonai', 'he made remembrance for his wonders; the LORD is gracious and compassionate'], [['fr', 'il est plein de compassion', 'he is full of compassion'], ['ig', 'ọ dị obi ebere', 'he is merciful']]),
  row(`{{he}}—{{pcm}} comes to {{yo}}; {{de}} stays on God's mind. For real, he feeds those who fear him and remembers his covenant. {{ig}}; {{ha}}.`,
    ['God give food to dem', 'God gives them food'], ['àwọn tó bẹ̀rù Olúwa', 'those who fear the LORD'], ['an seinen Bund denkt er', 'he remembers his covenant'], ['teref natan lireav yizkor leolam berito', 'he gave food to those fearing him and remembers his covenant forever'], [['ig', 'o nyere ha nri', 'he gave them food'], ['ha', 'yana tuna alkawarinsa kullum', 'he always remembers his covenant']]),
  row(`{{he}}—{{pcm}} saw {{yo}} when {{de}} came to them. Hold up, God showed his people his power by giving the nations' heritage. {{ig}}; {{ha}}.`,
    ['God show im people power', 'God showed his people power'], ['agbára ìṣe ọwọ́ rẹ̀', 'the power of his works'], ['Erbe der Völker geben', 'give the nations’ inheritance'], ['koach maasav higid leamo latet lahem nachalat goyim', 'he showed his people the power of his works, giving them the nations’ inheritance'], [['ig', 'ike ọrụ ya pụtara ìhè', 'the power of his works became clear'], ['ha', 'ya ba su gadon al ummai', 'he gave them the nations’ inheritance']]),
  row(`{{he}}—{{pcm}} comes from {{yo}}, and {{de}}. No cap, the works of his hands are true and just; every command is trustworthy. {{ha}}; {{jam}}.`,
    ['God hand work be truth', 'the work of God’s hands is true'], ['ìdájọ́ ododo tó péye', 'just judgment that is complete'], ['alle seine Gebote sind zuverlässig', 'all his commands are reliable'], ['maasei yadav emet umishpat neemanim kol pikudav', 'the works of his hands are truth and judgment; all commands are sure'], [['ha', 'ayyukansa gaskiya ne', 'his works are true'], ['jam', 'God command dem stand firm', 'God’s commands stand firm']]),
  row(`{{he}}—{{pcm}} stands {{yo}}, worked {{de}}. For real, his commands hold through all ages in truth and uprightness. {{ha}}; {{jam}}.`,
    ['God word stand forever', 'God’s word stands forever'], ['títí láé àti láéláé', 'forever and ever'], ['in Wahrheit und Geradheit getan', 'done in truth and uprightness'], ['semuchim laad leolam asuyim beemet veyashar', 'they stand forever, made in truth and uprightness'], [['ha', 'suna tsaye har abada', 'they stand forever'], ['jam', 'truth and right stand firm', 'truth and right stand firm']]),
  row(`{{he}}—{{pcm}} reached {{yo}}; {{de}} is his name. Seriously, he ordered his covenant forever and sent his people redemption. {{ha}}; {{jam}}.`,
    ['God send rescue to people', 'God sent redemption to his people'], ['àwọn ènìyàn tirẹ̀ gan', 'his very own people'], ['sein Name ist heilig und ehrfurchtgebietend', 'his name is holy and awe-inspiring'], ['pedut shalach leamo tzivah leolam berito', 'he sent redemption to his people and commanded his covenant forever'], [['ha', 'ya aika fansa ga jama arsa', 'he sent redemption to his people'], ['jam', 'God covenant stay fi eva', 'God’s covenant remains forever']]),
  row(`{{he}}—{{pcm}} starts with {{yo}}; {{de}} belongs to those who obey. No cap, his praise keeps rolling forever. {{jam}}; {{ha}}.`,
    ['wisdom start with fear God', 'wisdom begins with fear of God'], ['ìbẹ̀rù Olúwa tó tọ́', 'proper reverence for the LORD'], ['gute Einsicht durch Gehorsam', 'good understanding through obedience'], ['reshit chokhmah yirat Adonai sechel tov lechol oseihem', 'fear of the LORD is the start of wisdom; those doing his commands have good understanding'], [['jam', 'God praise stay fi eva', 'God’s praise remains forever'], ['ha', 'yabonsa yana dawwama har abada', 'his praise endures forever']]),
];

const voice = [
  `Praise the LORD! I'm bringing my whole heart into this, right there with the upright and the congregation—{{pcm}}, {{yo}}, {{de}}, {{fr}}, {{es}}. {{he}}.`,
  `The LORD's works are massive; people who delight in them keep looking closer, {{pcm}}, {{yo}}, {{de}}, {{fr}}, {{sw}}. {{he}}.`,
  `His work shines with honour and splendour—{{pcm}}, {{yo}}—and his righteousness has no expiry date: {{de}}, {{fr}}, {{ig}}. {{he}}.`,
  `He made his wonders impossible to forget—{{pcm}}, {{yo}}—and the LORD overflows with grace and compassion: {{de}}, {{fr}}, {{ig}}. {{he}}.`,
  `He fed the people who fear him—{{pcm}}, {{yo}}—and his covenant never slips his mind: {{de}}, {{ig}}, {{ha}}. {{he}}.`,
  `He showed his people the full force of his works—{{pcm}}, {{yo}}—so he could give them the nations' inheritance: {{de}}, {{ig}}, {{ha}}. {{he}}.`,
  `Everything his hands do is true and just—{{pcm}}, {{yo}}—and every command he gives can be trusted: {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `Those commands are built to last forever—{{pcm}}, {{yo}}—carried out in truth and uprightness: {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `He sent redemption to his people—{{pcm}}, {{yo}}—and set his covenant to stand forever. His name is holy and deserves deep awe: {{de}}, {{ha}}, {{jam}}. {{he}}.`,
  `Reverence for the LORD is where wisdom starts—{{pcm}}, {{yo}}. Those who live his commands gain sound understanding, {{de}}; praise for him never runs out, {{jam}}, {{ha}}. {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

writePsalmsDraft(111, rows, 'saved local Chapter 111.txt');
