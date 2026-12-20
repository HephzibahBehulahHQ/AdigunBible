import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`Israel, say this out loud—{{yo}}, {{de}}, {{es}}: if the LORD had not stood with us, {{pcm}}, {{he}}, {{fr}}, {{ig}}—where would we be?`,
    ['if di LORD no bin dey our side', 'if the LORD had not been on our side'], ['Ísírẹ́lì sọ ó ní báyìí', 'Israel, say it like this now'], ['es jetzt laut sagen', 'say it aloud now'], ['lulei Adonai shehayah lanu yomar na Yisrael', 'if the LORD had not been for us, let Israel say it'], [['fr', 'si Dieu n était pas avec nous', 'if God were not with us'], ['ig', 'ọ bụrụ na Chineke anọghị anyị', 'if God had not been with us'], ['es', 'dígalo ahora Israel', 'let Israel say it now']]),
  row(`If the LORD had not been beside us, {{pcm}}, when people rose against us, {{yo}}, {{he}}, {{de}}, {{fr}}, {{ig}}, {{sw}}—that was the moment.`,
    ['if di LORD no bin dey our side', 'if the LORD had not been on our side'], ['àwọn ènìyàn dìde sí wa', 'people rose against us'], ['Menschen griffen uns an', 'people attacked us'], ['lulei Adonai shehayah lanu bekum aleinu adam', 'if the LORD had not been for us when people rose against us'], [['fr', 'des hommes se levèrent contre nous', 'people rose against us'], ['ig', 'ndị mmadụ biliri megide anyị', 'people rose against us'], ['sw', 'watu walitushambulia', 'people attacked us']]),
  row(`They would have swallowed us alive—{{pcm}}, {{he}}, {{de}}—as their anger blazed against us, {{yo}}, {{fr}}, {{ig}}. That is how close it came.`,
    ['dem for swallow us alive', 'they would have swallowed us alive'], ['ìbínú wọn jó sí wa', 'their anger burned against us'], ['lebendig wären wir verschlungen', 'we would have been swallowed alive'], ['azai chayim belaunu bacharot apam banu', 'then they would have swallowed us alive when anger burned against us'], [['fr', 'leur colère brûlait contre nous', 'their anger burned against us'], ['ig', 'iwe ha dị ọkụ megide anyị', 'their anger burned against us']]),
  row(`The flood would have taken us under—{{yo}}, {{pcm}}, {{fr}}, {{ig}}. {{he}}; the rushing stream would have gone over our very souls, {{de}}.`,
    ['water for cover us', 'water would have covered us'], ['omi tó ń ya wọlé', 'water rushing in'], ['der Strom überflutete unsere Seele', 'the stream overwhelmed our soul'], ['azai hamayim shetafuni nachlah avar al nafsheinu', 'then waters would have swept us away and the stream crossed over our soul'], [['fr', 'le torrent nous submergeait', 'the torrent was overwhelming us'], ['ig', 'mmiri ga ekpuchi anyị', 'water would cover us']]),
  row(`Those proud, raging waters would have rolled right over our souls—{{yo}}, {{pcm}}, {{de}}, {{he}}, {{ha}}, {{jam}}. We would have gone under.`,
    ['di raging waters for cover our soul', 'the raging waters would have covered our soul'], ['omi agbéraga ń ru sókè', 'raging waters surge upward'], ['über unsere Seele hinweg', 'over our soul'], ['azai avar al nafsheinu hamayim hazeidonim', 'then proud waters would have passed over our soul'], [['ha', 'ruwa masu ƙarfi sun mamaye mu', 'strong waters overwhelmed us'], ['jam', 'rough water cover wi soul', 'rough waters covered our soul']]),
  row(`So bless the LORD—{{pcm}}, {{he}}. He did not give us to their teeth as prey, {{yo}}, {{de}}, {{ha}}, {{jam}}. We were spared.`,
    ['make we bless di LORD', 'let us bless the LORD'], ['fi wá ṣe ohun ọdẹ fún eyín wọn', 'make us prey for their teeth'], ['Beute für ihre Zähne', 'prey for their teeth'], ['barukh Adonai shelo netananu teref leshineihem', 'blessed is the LORD who did not give us as prey to their teeth'], [['ha', 'bai ba mu ganima ba', 'he did not give us as prey'], ['jam', 'God never mek wi prey', 'God did not make us prey']]),
  row(`Our soul flew free like a bird—{{pcm}}, {{yo}}, {{ha}}, {{jam}}. The snare broke, {{he}}, {{de}}, and we escaped its grip.`,
    ['our soul don escape like bird', 'our soul escaped like a bird'], ['ẹyẹ kúrò nínú ìdẹkùn', 'a bird out of the snare'], ['die Falle ist zerbrochen', 'the trap is broken'], ['nafsheinu ketzipor nimletah mipach yokshim hapach nishbar', 'our soul escaped like a bird from the trap; the snare broke'], [['ha', 'tsuntsu ya tsere daga tarko', 'the bird escaped the trap'], ['jam', 'bird fly free from trap', 'the bird flew free from the trap']]),
  row(`Our help rests in the LORD's name—{{pcm}}, {{yo}}, {{he}}, {{ha}}, {{jam}}. This is the one who made heaven and earth, {{de}}.`,
    ['our help na God name', 'our help is in God’s name'], ['ìrànlọ́wọ́ wa wà nínú orúkọ Olúwa', 'our help is in the LORD’s name'], ['Himmel und Erde gemacht', 'made heaven and earth'], ['ezreinu beshem Adonai oseh shamayim vaaretz', 'our help is in the LORD’s name, maker of heaven and earth'], [['ha', 'taimakonmu cikin sunan Ubangiji', 'our help is in the LORD’s name'], ['jam', 'God name help wi', 'God’s name helps us']]),
];

writePsalmsDraft(124, rows, 'saved local Chapter 124.txt');
