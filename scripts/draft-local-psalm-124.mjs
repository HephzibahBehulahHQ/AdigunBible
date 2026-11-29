import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—if {{pcm}}, {{yo}} should {{de}} now. For real, Israel, say plainly who held our side. {{fr}}; {{ig}}; {{es}}.`,
    ['Lord no dey our side', 'the LORD were not on our side'], ['Ísírẹ́lì sọ ó ní báyìí', 'Israel, say it like this now'], ['es jetzt laut sagen', 'say it aloud now'], ['lulei Adonai shehayah lanu yomar na Yisrael', 'if the LORD had not been for us, let Israel say it'], [['fr', 'si Dieu n était pas avec nous', 'if God were not with us'], ['ig', 'ọ bụrụ na Chineke anọghị anyị', 'if God had not been with us'], ['es', 'dígalo ahora Israel', 'let Israel say it now']]),
  row(`{{he}}—if {{pcm}} when {{yo}} rose; {{de}}. Seriously, the LORD was there when people attacked. {{fr}}; {{ig}}; {{sw}}.`,
    ['Lord no dey our side', 'the LORD were not on our side'], ['àwọn ènìyàn dìde sí wa', 'people rose against us'], ['Menschen griffen uns an', 'people attacked us'], ['lulei Adonai shehayah lanu bekum aleinu adam', 'if the LORD had not been for us when people rose against us'], [['fr', 'des hommes se levèrent contre nous', 'people rose against us'], ['ig', 'ndị mmadụ biliri megide anyị', 'people rose against us'], ['sw', 'watu walitushambulia ghafla', 'people attacked us suddenly']]),
  row(`{{he}}—{{pcm}} while {{yo}} burned; {{de}} before we could flee. Seriously, their rage would have swallowed us alive. {{fr}}; {{ig}}.`,
    ['dem for swallow us alive', 'they would have swallowed us alive'], ['ìbínú wọn jó sí wa', 'their anger burned against us'], ['lebendig wären wir verschlungen', 'we would have been swallowed alive'], ['azai chayim belaunu bacharot apam banu', 'then they would have swallowed us alive when anger burned against us'], [['fr', 'leur colère brûlait contre nous', 'their anger burned against us'], ['ig', 'iwe ha dị ọkụ megide anyị', 'their anger burned against us']]),
  row(`{{he}}—{{pcm}} would have {{yo}}; {{de}} over our souls. Hold up, the flood is how the psalm pictures that threat. {{fr}}; {{ig}}.`,
    ['water for cover us', 'water would have covered us'], ['omi tó ń ya wọlé', 'water rushing in'], ['der Strom überflutete unsere Seele', 'the stream overwhelmed our soul'], ['azai hamayim shetafuni nachlah avar al nafsheinu', 'then waters would have swept us away and the stream crossed over our soul'], [['fr', 'le torrent nous submergeait', 'the torrent was overwhelming us'], ['ig', 'mmiri ga ekpuchi anyị', 'water would cover us']]),
  row(`{{he}}—{{pcm}} rose {{yo}} and {{de}} over our souls. Seriously, the raging waters would have taken us under. {{ha}}; {{jam}}.`,
    ['proud water cover us', 'proud waters covered us'], ['omi agbéraga ń ru sókè', 'raging waters surge upward'], ['über unsere Seele hinweg', 'over our soul'], ['azai avar al nafsheinu hamayim hazeidonim', 'then proud waters would have passed over our soul'], [['ha', 'ruwa masu ƙarfi sun mamaye mu', 'strong waters overwhelmed us'], ['jam', 'rough water cover wi soul', 'rough waters covered our soul']]),
  row(`{{he}}—{{pcm}} the LORD; he did not {{yo}} to {{de}}. For real, he refused to hand us over as prey to their teeth. {{ha}}; {{jam}}.`,
    ['make we bless the Lord', 'let us bless the LORD'], ['fi wá lé wọn lọ́wọ́', 'hand us into their hands'], ['Beute für ihre Zähne', 'prey for their teeth'], ['barukh Adonai shelo netananu teref leshineihem', 'blessed is the LORD who did not give us as prey to their teeth'], [['ha', 'bai ba mu ganima ba', 'he did not give us as prey'], ['jam', 'God never mek wi prey', 'God did not make us prey']]),
  row(`{{he}}—{{pcm}} flew {{yo}}; {{de}} broke, and we escaped. No cap, the bird got out of the fowler's trap. {{ha}}; {{jam}}.`,
    ['our soul escape like bird', 'our soul escaped like a bird'], ['ẹyẹ kúrò nínú ìdẹkùn', 'a bird out of the snare'], ['die Falle ist zerbrochen', 'the trap is broken'], ['nafsheinu ketzipor nimletah mipach yokshim hapach nishbar', 'our soul escaped like a bird from the trap; the snare broke'], [['ha', 'tsuntsu ya tsere daga tarko', 'the bird escaped the trap'], ['jam', 'bird fly free from trap', 'the bird flew free from the trap']]),
  row(`{{he}}—{{pcm}} rests in {{yo}}, the Maker of {{de}}. For real, our help is in the LORD's name. {{ha}}; {{jam}}.`,
    ['our help na God name', 'our help is in God’s name'], ['orúkọ Olúwa tó lágbára', 'the LORD’s powerful name'], ['Himmel und Erde gemacht', 'made heaven and earth'], ['ezreinu beshem Adonai oseh shamayim vaaretz', 'our help is in the LORD’s name, maker of heaven and earth'], [['ha', 'taimakonmu cikin sunan Ubangiji', 'our help is in the LORD’s name'], ['jam', 'God name help wi', 'God’s name helps us']]),
];

writePsalmsDraft(124, rows, 'saved local Chapter 124.txt');
