import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{pcm}}—trouble boxed me in, {{yo}}. {{he}}—he heard me, {{de}}. {{fr}}, {{ig}}; even {{es}} reached him.`,
    ['I bin cry to di LORD', 'I cried to the LORD'], ['ìpọ́njú tó dì mí mú', 'distress that trapped me'], ['er hörte meinen Ruf', 'he heard my cry'], ['el Adonai batzaratah li karati vayaaneni', 'in my distress I cried to the LORD and he answered me'], [['fr', 'entendu', 'heard'], ['ig', 'ọ nụrụ', 'he heard'], ['es', 'mi clamor', 'my cry']]),
  row(`LORD, rescue my soul, {{pcm}}. {{he}}—pull me away from {{yo}} and {{de}}. {{fr}}, {{ig}}, {{sw}}—all that deceitful speech, take it off me.`,
    ['LORD abeg save my soul from lying lips', 'LORD, please save my soul from lying lips'], ['ètè tí ń parọ́', 'lips that lie'], ['eine trügerische falsche Zunge', 'a deceitful, lying tongue'], ['Adonai hatzilah nafshi misefat sheker milashon remiyah', 'LORD, rescue my soul from lying lips and a deceitful tongue'], [['fr', 'des lèvres qui mentent', 'from lips that lie'], ['ig', 'ire aghụghọ', 'deceitful tongue'], ['sw', 'ulimi wenye udanganyifu', 'a deceitful tongue']]),
  row(`You deceitful tongue, {{pcm}}, what will be given to you? {{he}}; {{yo}}? {{de}}? {{fr}}; {{ig}}—what answer awaits you?`,
    ['you tongue wey dey lie', 'you deceitful tongue'], ['ìdájọ́ wo ni yóò dé', 'what judgment will come'], ['was soll dir geschehen', 'what shall happen to you'], ['mah yiten lekha umah yosif lakh lashon remiyah', 'what will be given or added to you, deceitful tongue'], [['fr', 'langue trompeuse', 'deceitful tongue'], ['ig', 'ire aghụghọ', 'deceitful tongue']]),
  row(`Here is the answer: {{he}}—{{yo}} and {{de}}. {{pcm}}; {{fr}}, {{ig}}, {{ha}}; {{jam}}. Sharp warrior arrows and burning juniper coals, for real.`,
    ['sharp arrows dey come', 'sharp arrows are coming'], ['ọfà akíkanjú tó mú', 'the mighty warrior’s arrows'], ['glühende Kohlen vom Ginster', 'glowing coals from juniper'], ['chitzei gibor shenunim im gachalei retamim', 'sharp arrows of a warrior with burning coals of juniper'], [['fr', 'flèches aiguës', 'sharp arrows'], ['ig', 'akụ dị nkọ', 'sharp arrows'], ['ha', 'kibiyoyi masu kaifi', 'sharp arrows'], ['jam', 'hot coal from juniper bush', 'hot coals from juniper']]),
  row(`Woe is me, {{pcm}}. I sojourn in {{yo}}; {{de}}—Kedar's tents are where I dwell. {{he}}; {{ha}}, {{jam}}.`,
    ['Wahala don reach me', 'woe has come upon me'], ['ilẹ̀ Meṣeki tí mo dé', 'the land of Meshech where I arrived'], ['in Kedars Zelten wohnen', 'live in Kedar’s tents'], ['oyah li ki garti Meshekh shakhanti im oholei Kedar', 'woe to me, for I sojourn in Meshech and dwell in Kedar’s tents'], [['ha', 'ina zaune cikin tantunan Kedar', 'I dwell in Kedar’s tents'], ['jam', 'mi stay far in Meshech', 'I stay far away in Meshech']]),
  row(`My soul has spent too long beside a peace-hater, {{he}}. {{pcm}}; {{yo}}. {{de}}—{{ha}}, {{jam}}. I am worn thin.`,
    ['my soul don stay too long with person wey hate peace', 'my soul has lived too long with one who hates peace'], ['pẹ̀lú ẹni tó kórìíra àlàáfíà', 'with one who hates peace'], ['mit einem Friedenshasser zusammen wohnen', 'dwell with one who hates peace'], ['rabat shakhnah lah nafshi im sone shalom', 'my soul has long dwelt with one who hates peace'], [['ha', 'mai ƙin salama yana kusa', 'one hating peace is near'], ['jam', 'peace hater deh round mi', 'a peace-hater is around me']]),
  row(`I am for peace, {{pcm}}. {{he}}—when I speak, {{yo}}, they choose war, {{de}}. {{ha}}; {{jam}}. For real, that is their answer.`,
    ['I dey for peace', 'I am for peace'], ['mo bá wọn sọ̀rọ̀', 'I speak to them'], ['sie wollen nur Krieg', 'they want only war'], ['ani shalom vechi adaber hemmah lamilchamah', 'I am for peace, but when I speak they are for war'], [['ha', 'ni mai son zaman lafiya', 'I love peace'], ['jam', 'dem ready fi war', 'they are ready for war']]),
];

const voice = [
  `Trouble squeezed me tight—{{yo}}—so I cried to the LORD, {{pcm}}, {{he}}. He answered that cry, {{de}}, {{ig}}; my {{es}} was {{fr}}.`,
  `LORD, pull me clear of lying lips—{{yo}}, {{pcm}}—and the tongue that twists truth, {{de}}, {{he}}. {{fr}}, {{ig}}, {{sw}}: save me from every deceitful word.`,
  `You lying tongue—{{pcm}}, {{fr}}, {{ig}}—what will be handed back to you, {{he}}? What more is coming—{{yo}}, {{de}}?`,
  `The reply is sharp: {{pcm}}, {{yo}}, {{fr}}, {{ig}}, {{ha}}—warrior arrows and {{de}}, {{jam}}. {{he}}.`,
  `Woe has reached me—{{pcm}}, {{jam}}. I live as a sojourner in {{yo}} and dwell in {{de}}, {{ha}}. {{he}}.`,
  `I have stayed with a peace-hater too long—{{pcm}}, {{yo}}, {{he}}. {{de}}, {{ha}}, {{jam}}. My soul is worn thin from it.`,
  `{{pcm}}, {{ha}}; I speak for peace, {{yo}}, but their answer is war, {{he}}, {{de}}, {{jam}}. That contrast cuts deep.`,
];
if (voice.length !== rows.length) throw new Error('Psalm 120 voice length mismatch');
for (let index = 0; index < rows.length; index++) rows[index].text = voice[index];

writePsalmsDraft(120, rows, 'saved local Chapter 120.txt');
