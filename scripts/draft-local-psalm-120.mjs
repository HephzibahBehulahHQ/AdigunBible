import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} from {{yo}}; {{de}}. For real, when trouble closed in, the LORD heard me. {{fr}}; {{ig}}; {{es}}.`,
    ['I cry to God', 'I cried to God'], ['ìpọ́njú tó dì mí mú', 'distress that trapped me'], ['er hörte meinen Ruf', 'he heard my cry'], ['el Adonai batzaratah li karati vayaaneni', 'in my distress I cried to the LORD and he answered me'], [['fr', 'il a entendu mon cri', 'he heard my cry'], ['ig', 'o nuru mkpu m', 'he heard my cry'], ['es', 'escuchó mi clamor', 'he heard my cry']]),
  row(`{{he}}—LORD, {{pcm}} from {{yo}} and {{de}}. Seriously, false speech is what I need rescue from. {{fr}}; {{ig}}; {{sw}}.`,
    ['save my soul from lies', 'save my soul from lies'], ['ètè tí ń parọ́', 'lips that lie'], ['eine trügerische falsche Zunge', 'a deceitful, lying tongue'], ['Adonai hatzilah nafshi misefat sheker milashon remiyah', 'LORD, rescue my soul from lying lips and a deceitful tongue'], [['fr', 'des lèvres qui mentent', 'from lips that lie'], ['ig', 'ire aghụghọ na ekwu ụgha', 'a deceitful tongue that lies'], ['sw', 'ulimi wenye udanganyifu', 'a deceitful tongue']]),
  row(`{{he}}—you {{pcm}}, what will {{yo}} bring? {{de}} is the question aimed at deceit itself. Hold up, what answer is coming to that false tongue? {{fr}}; {{ig}}.`,
    ['you false talking tongue', 'you false-speaking tongue'], ['ìdájọ́ wo ni yóò dé', 'what judgment will come'], ['was soll dir geschehen', 'what shall happen to you'], ['mah yiten lekha umah yosif lakh lashon remiyah', 'what will be given or added to you, deceitful tongue'], [['fr', 'que te sera donné', 'what will be given to you'], ['ig', 'gịnị ka a ga enye gị', 'what will be given you']]),
  row(`{{he}}—{{pcm}} from {{yo}} and {{de}}: that is the hard answer to the lying tongue. Seriously, sharp arrows and juniper coals. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['sharp arrows dey come', 'sharp arrows are coming'], ['ọfà akíkanjú tó mú', 'the mighty warrior’s arrows'], ['glühende Kohlen vom Ginster', 'glowing coals from juniper'], ['chitzei gibor shenunim im gachalei retamim', 'sharp arrows of a warrior with burning coals of juniper'], [['fr', 'flèches aiguës du guerrier', 'sharp arrows of the warrior'], ['ig', 'akụ dị nkọ nke dike', 'sharp arrows of the mighty'], ['ha', 'kibiyoyi masu kaifi sosai', 'very sharp arrows'], ['jam', 'hot coal from juniper bush', 'hot coals from juniper']]),
  row(`{{he}}—{{pcm}} that I lodge in {{yo}} and {{de}}. Seriously, I feel far from peace in Meshech and Kedar's tents. {{ha}}; {{jam}}.`,
    ['woe be to me', 'woe to me'], ['ilẹ̀ Meṣeki tí mo dé', 'the land of Meshech where I arrived'], ['in Kedars Zelten wohnen', 'live in Kedar’s tents'], ['oyah li ki garti Meshekh shakhanti im oholei Kedar', 'woe to me, for I sojourn in Meshech and dwell in Kedar’s tents'], [['ha', 'ina zaune cikin tantunan Kedar', 'I dwell in Kedar’s tents'], ['jam', 'mi stay far in Meshech', 'I stay far away in Meshech']]),
  row(`{{he}}—{{pcm}} has lived {{yo}} beside {{de}}. Seriously, my soul is worn down by long company with peace-haters. {{ha}}; {{jam}}.`,
    ['my soul live long', 'my soul has lived long'], ['pẹ̀lú ẹni tó kórìíra àlàáfíà', 'with one who hates peace'], ['mit Friedenshassern zusammen wohnen', 'dwell with peace-haters'], ['rabat shakhnah lah nafshi im sone shalom', 'my soul has long dwelt with one who hates peace'], [['ha', 'mai ƙin salama yana kusa', 'one hating peace is near'], ['jam', 'peace haters deh round mi', 'peace-haters are around me']]),
  row(`{{he}}—{{pcm}} is my choice; when {{yo}}, {{de}} is theirs. For real, I speak for peace and they answer with war. {{ha}}; {{jam}}.`,
    ['I dey for peace', 'I am for peace'], ['mo bá wọn sọ̀rọ̀', 'I speak to them'], ['sie wollen nur Krieg', 'they want only war'], ['ani shalom vechi adaber hemmah lamilchamah', 'I am for peace, but when I speak they are for war'], [['ha', 'ni mai son zaman lafiya', 'I love peace'], ['jam', 'dem ready fi war', 'they are ready for war']]),
];

writePsalmsDraft(120, rows, 'saved local Chapter 120.txt');
