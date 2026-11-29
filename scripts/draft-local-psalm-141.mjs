import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`LORD, {{he}}—{{pcm}}; {{yo}}, {{de}}. I'm calling again; come fast and listen close, for real. {{fr}}; {{ig}}; {{es}}.`,
    ['I dey cry to you', 'I call out to you'], ['yára wá sí ọ̀dọ̀ mi', 'hurry to me'], ['höre auf meine Stimme', 'hear my voice'], ['Adonai keratikha chushah li haazinah koli bekari lakh', 'LORD, I call to you; hurry to me and hear my voice'], [['fr', 'accours vers moi Seigneur', 'hurry to me, LORD'], ['ig', 'gee ntị n olu m', 'listen to my voice'], ['es', 'escucha mi voz Señor', 'hear my voice, LORD']]),
  row(`{{he}}—{{pcm}} before {{yo}}; {{de}} rise with my evening prayer. Let incense and lifted hands meet you as worship, for real. {{fr}}; {{ig}}; {{sw}}.`,
    ['my prayer rise like incense', 'my prayer rises like incense'], ['ẹbọ tùràrí níwájú rẹ', 'an incense offering before you'], ['meine Hände als Abendopfer', 'my hands as an evening offering'], ['tikon tefilati ketoret lefaneikha masat kapai minchat arev', 'let my prayer be incense before you and raised hands an evening offering'], [['fr', 'ma prière comme un encens', 'my prayer like incense'], ['ig', 'ekpere m dịka ihe nsure ọkụ', 'my prayer like incense'], ['sw', 'mikono yangu kama sadaka ya jioni', 'my hands like an evening offering']]),
  row(`{{he}}—{{pcm}} before {{yo}}; {{de}}. LORD, post a guard on the doorway of my lips before a wrong word gets out. {{fr}}; {{ig}}.`,
    ['put guard for my mouth', 'put a guard on my mouth'], ['ẹnu mi àti ètè mi', 'my mouth and my lips'], ['bewache die Tür meiner Lippen', 'guard the door of my lips'], ['shitah Adonai shomrah lefi nitzrah al dal sefatai', 'set a guard, LORD, over my mouth; watch my lips’ door'], [['fr', 'garde la porte de mes lèvres', 'guard the door of my lips'], ['ig', 'chebe ọnụ ụzọ egbugbere ọnụ m', 'guard the door of my lips']]),
  row(`{{he}}—{{pcm}} toward {{yo}}; keep me from {{de}}. Don't let me join the wrongdoers' work or reach for their delicacies. {{fr}}; {{ig}}.`,
    ['no bend my heart to evil', 'do not bend my heart toward evil'], ['iṣẹ́ búburú pẹ̀lú wọn', 'evil deeds with them'], ['mit Übeltätern Böses tun', 'do evil with wrongdoers'], ['al tat libi ledavar ra lehitolel alilot beresha', 'do not incline my heart to evil or wicked acts'], [['fr', 'ne me laisse pas manger leurs délices', 'do not let me eat their delicacies'], ['ig', 'ekwela ka m rie nri ụtọ ha', 'do not let me eat their delicacies']]),
  row(`{{he}}—{{pcm}} from {{yo}}; {{de}} is a kindness, not an injury to my head. Even when trouble hits them, I'll keep praying for them. {{ha}}; {{jam}}.`,
    ['righteous person fit correct me', 'a righteous person may correct me'], ['ìbáwí tó dà bí àánú', 'correction like kindness'], ['kostbares Öl auf meinem Haupt', 'precious oil on my head'], ['yehelmeni tzadik chesed veyokhicheni shemen rosh', 'let the righteous strike me in kindness and reprove me like head oil'], [['ha', 'adali ya gyara ni da alheri', 'a righteous person corrects me kindly'], ['jam', 'mi pray even inna dem trouble', 'I pray even in their trouble']]),
  row(`{{he}}—{{pcm}} at {{yo}}; {{de}}. Even with their judges thrown down among stones, they will hear my words and find them pleasant. {{ha}}; {{jam}}.`,
    ['their judges fall by rocks', 'their judges fall near the rocks'], ['àwọn ibi òkúta náà', 'those stony places'], ['sie hören meine süßen Worte', 'they hear my pleasant words'], ['nishmetu bidei sela shoftehem veshameu amarai ki naemu', 'their judges are thrown down by rock; they hear my words for they are pleasant'], [['ha', 'alkalansu sun fadi a duwatsu', 'their judges fell among rocks'], ['jam', 'dem hear mi pleasant words', 'they hear my pleasant words']]),
  row(`{{he}}—{{pcm}} at {{yo}}; {{de}}. Our bones lie scattered at the grave's mouth, like wood split across the earth. {{ha}}; {{jam}}.`,
    ['our bones scatter by grave', 'our bones scatter by the grave'], ['ẹnu ibojì níbẹ̀ gan', 'the mouth of the grave there'], ['wie gespaltenes Holz auf Erden', 'like split wood on the ground'], ['kemo foleach uvokea baaretz nifzeru atzameinu lefi sheol', 'like splitting wood on earth, our bones are scattered at Sheol’s mouth'], [['ha', 'ƙasusuwanmu sun warwatse kusa da kabari', 'our bones scattered near the grave'], ['jam', 'wi bones scatter by grave mouth', 'our bones scatter at the grave’s mouth']]),
  row(`{{he}}—{{pcm}} toward {{yo}}; {{de}}. GOD the Lord, I trust you; don't leave my soul exposed and emptied out. {{ha}}; {{jam}}.`,
    ['my eyes dey look to you', 'my eyes look to you'], ['Olúwa Ọlọ́run mi nìkan', 'the LORD my God alone'], ['bei dir suche ich Zuflucht', 'in you I seek refuge'], ['ki eleikha Adonai Elohim einai bekha chasiti', 'my eyes are on you, Lord GOD; in you I take refuge'], [['ha', 'kada ka bar raina tsirara', 'do not leave my soul exposed'], ['jam', 'mi trust inna yuh God', 'I trust in you, God']]),
  row(`{{he}}—{{pcm}} from {{yo}}; {{de}} are set by wrongdoers. Keep me clear of every snare they laid for me.`,
    ['save me from dem trap', 'save me from their trap'], ['ìdẹ̀ tí wọ́n fi sílẹ̀', 'the snare they set'], ['Fallen der bösen Täter', 'traps of the evildoers'], ['shomreni midei pach yakshu li umokesot poalei aven', 'keep me from the snare set for me and the traps of wrongdoers']),
  row(`{{he}}—{{pcm}} into {{yo}} while {{de}}. Let wicked people hit their own nets while I walk past free, for real.`,
    ['bad people fall own net', 'wicked people fall in their own net'], ['ìdẹ̀ tiwọn fúnra wọn', 'their own snare'], ['ich aber entkomme ihnen', 'but I escape them'], ['yiplu bemakhmorav reshaim yachad anokhi ad eevor', 'let the wicked fall in their own nets while I pass by']),
];

writePsalmsDraft(141, rows, 'saved local Chapter 141.txt');
