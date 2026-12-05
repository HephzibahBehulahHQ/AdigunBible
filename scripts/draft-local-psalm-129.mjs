import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`Israel, say it aloud—{{de}}, {{es}}, {{he}}: from my youth they kept pressing me down, {{pcm}}, {{yo}}, {{fr}}, {{ig}}. This trouble is no new thing.`,
    ['dem afflict me plenty times', 'they afflicted me many times'], ['ọjọ́ èwe mi gan', 'the days of my youth'], ['Israel soll es sagen', 'let Israel say it'], ['rabat tzeraruni mineurai yomar na Yisrael', 'often they afflicted me from youth; let Israel say'], [['fr', 'ils m ont souvent opprimé', 'they often oppressed me'], ['ig', 'ha kpagburu m site na nwata', 'they afflicted me from youth'], ['es', 'Israel lo diga ahora', 'let Israel say it now']]),
  row(`Again and again since youth, they came for me—{{pcm}}, {{yo}}, {{he}}—yet they never prevailed, {{de}}, {{fr}}, {{ig}}, {{sw}}. The attack kept returning; victory did not.`,
    ['dem trouble me many times', 'they troubled me many times'], ['ìgbà èwe tí mo wà', 'the youthful time I lived'], ['sie überwältigten mich nicht', 'they did not overcome me'], ['rabat tzeraruni mineurai gam lo yachlu li', 'often they afflicted me from youth, yet could not prevail'], [['fr', 'ils ne m ont pas vaincu', 'they did not defeat me'], ['ig', 'ha enweghị ike imeri m', 'they could not overcome me'], ['sw', 'hawakuweza kunishinda kamwe', 'they could not defeat me']]),
  row(`They treated my back like a field—{{pcm}}, {{yo}}, {{he}}, {{fr}}—cutting long furrows into it, {{de}}, {{ig}}. The pain ran deep.`,
    ['dem plow my back', 'they plowed my back'], ['ẹ̀yìn mi tí wọ́n pa', 'my back that they cut'], ['lange Furchen zogen sie', 'they drew long furrows'], ['al gabi charshu chorshim heerichu lemaanitam', 'plowers plowed my back and lengthened their furrows'], [['fr', 'ils ont labouré mon dos', 'they plowed my back'], ['ig', 'ha kọrọ ogologo ahịrị n azụ', 'they cut long furrows on the back']]),
  row(`But the LORD is righteous—{{pcm}}, {{yo}}, {{he}}—and he cut straight through the wicked people's cords, {{de}}, {{fr}}, {{ig}}.`,
    ['Lord na righteous one always', 'the LORD is always righteous'], ['òdodo Olúwa tó péye', 'the LORD’s complete righteousness'], ['Fesseln der Bösen zerschneiden', 'cut the wicked people’s bonds'], ['Adonai tzadik kitzetz avot reshaim', 'the LORD is righteous; he cut the wicked people’s cords'], [['fr', 'il coupe les cordes des méchants', 'he cuts the wicked people’s cords'], ['ig', 'o gbubiri eriri ndị ajọ mmadụ', 'he cut the wicked people’s cords']]),
  row(`Those who hate Zion—{{yo}}, {{he}}—let them be shamed and forced back, {{pcm}}, {{de}}, {{ha}}, {{jam}}. This is the prayer against them.`,
    ['Zion haters turn back', 'Zion’s haters turn back'], ['àwọn tó kórìíra Síónì', 'those who hate Zion'], ['beschämt kehren sie zurück', 'they return ashamed'], ['yevshu veyisogu achor kol sonei Tziyon', 'let all hating Zion be shamed and turned back'], [['ha', 'masu ƙin Sihiyona su koma baya', 'Zion’s haters turn back'], ['jam', 'Zion haters turn back shame', 'Zion’s haters retreat in shame']]),
  row(`Let them end up like grass on a roof—{{yo}}, {{pcm}}, {{he}}—drying out before it can even grow, {{de}}, {{ha}}, {{jam}}.`,
    ['dem like roof grass', 'they are like roof grass'], ['koríko lórí orùlé ilé', 'grass upon the house roof'], ['verdorrt bevor es wächst', 'withers before it grows'], ['yihyu kachatzir gagot shekadmat shalaf yavesh', 'let them be like roof grass that withers before growing'], [['ha', 'ciyawar rufi tana bushewa', 'roof grass withers'], ['jam', 'roof grass dry quick', 'roof grass dries quickly']]),
  row(`Nobody reaping it gets a handful—{{pcm}}, {{yo}}, {{he}}, {{ha}}—and nobody binding sheaves fills an arm, {{de}}, {{jam}}. There is nothing to gather.`,
    ['mower hand no fill', 'the mower’s hand does not fill'], ['ọwọ́ olùkórè tó ṣófo', 'the empty harvester’s hand'], ['kein Bündel füllt seinen Arm', 'no sheaf fills his arm'], ['shelo mile chafo kotzer vechitzno meammer', 'the reaper does not fill his hand nor the binder his arm'], [['ha', 'mai girbi bai cika hannunsa ba', 'the reaper did not fill his hand'], ['jam', 'no sheaf fill dem arms', 'no sheaf fills their arms']]),
  row(`Even those walking past do not call a blessing over that grass—{{pcm}}, {{he}}, {{ha}}, {{jam}}. No “{{yo}},” no “we bless you in the LORD's name,” {{de}}.`,
    ['passers no bless dem', 'passersby do not bless them'], ['ìbùkún Olúwa lórí yín', 'the LORD’s blessing upon you'], ['wir segnen euch nicht', 'we do not bless you'], ['velo amru haovrim birkat Adonai aleikhem', 'passersby do not say the LORD’s blessing is upon you'], [['ha', 'masu wucewa ba su sa albarka', 'passersby do not give a blessing'], ['jam', 'nobody pass by bless dem', 'nobody passing blesses them']]),
];

writePsalmsDraft(129, rows, 'saved local Chapter 129.txt');
