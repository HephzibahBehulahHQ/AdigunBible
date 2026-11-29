import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—unless {{pcm}} the house, {{yo}} is empty effort; unless he {{de}}, the watcher's long night achieves nothing. For real, work needs the LORD's hand. {{fr}}; {{ig}}; {{es}}.`,
    ['God build the house', 'God builds the house'], ['iṣẹ́ àwọn akọ́lé di òfo', 'the builders’ work becomes vain'], ['die Stadt selbst bewacht', 'guards the city himself'], ['im Adonai lo yivneh bayit shav amlu vonav bo', 'unless the LORD builds the house, its builders work in vain'], [['fr', 'sans Dieu les bâtisseurs peinent', 'without God builders toil'], ['ig', 'ọ bụrụ na Chineke ewughị ụlọ', 'unless God builds the house'], ['es', 'el vigilante vela en vano', 'the watcher watches in vain']]),
  row(`{{he}}—{{pcm}} early and {{yo}} late for {{de}}, but God gives his loved ones sleep. No cap, anxious striving cannot manufacture his gift. {{fr}}; {{ig}}; {{ha}}; {{jam}}; {{sw}}.`,
    ['wake early work late', 'wake early and work late'], ['oorun tí kò tó', 'sleep that is not enough'], ['Brot voller Sorgen essen', 'eat bread full of sorrows'], ['shav lakhem mashkimei kum meacharei shevet okhlei lechem haatzavim', 'it is vain to rise early, sit late, and eat sorrowful bread'], [['fr', 'il donne le sommeil à ses bien aimés', 'he gives sleep to his beloved'], ['ig', 'ọ na enye ndị ọ hụrụ nanya ụra', 'he gives sleep to those he loves'], ['ha', 'yana ba ƙaunatattunsa barci', 'he gives his beloved sleep'], ['jam', 'God give him loved ones sleep', 'God gives his loved ones sleep'], ['sw', 'huwapa wapendwa wake usingizi', 'he gives his beloved sleep']]),
  row(`{{he}}—{{pcm}} come as {{yo}} from the LORD; {{de}} is a reward. For real, the children are his heritage. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['children na gift from God', 'children are a gift from God'], ['ogún láti ọwọ́ Olúwa', 'an inheritance from the LORD'], ['Frucht des Leibes als Lohn', 'fruit of the womb as reward'], ['hineh nachalat Adonai banim sachar peri habaten', 'children are the LORD’s heritage; womb-fruit is his reward'], [['fr', 'les enfants sont un héritage', 'children are an inheritance'], ['ig', 'ụmụ bụ ihe nketa Chineke', 'children are God’s inheritance'], ['ha', 'yara gado ne daga Ubangiji', 'children are an inheritance from the LORD'], ['jam', 'pickney na gift from God', 'children are a gift from God']]),
  row(`{{he}}—{{pcm}} in {{yo}} is the psalm's picture of {{de}}. No cap, the children born in youth are compared with arrows in a warrior's hand. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['young children like arrows', 'children of youth are like arrows'], ['ọwọ́ akíkanjú tó lágbára', 'the strong warrior’s hand'], ['Kinder aus jungen Jahren', 'children from youthful years'], ['kechitzim beyad gibor ken benei haneurim', 'like arrows in a warrior’s hand are children of youth'], [['fr', 'des flèches dans la main', 'arrows in the hand'], ['ig', 'ụmụ ntorobịa dịka akụ', 'children of youth like arrows'], ['ha', 'yara kamar kibiyoyi ne', 'children are like arrows'], ['jam', 'young pickney like arrows', 'young children are like arrows']]),
  row(`{{he}}—{{pcm}} when {{yo}} is full; {{de}} will not shame him at the gate. For real, the psalm pictures children standing with him against enemies there. {{ha}}; {{jam}}.`,
    ['happy man get full quiver', 'the happy man has a full quiver'], ['àpò ọfà tó kún', 'the quiver that is full'], ['sie werden nicht beschämt', 'they will not be shamed'], ['ashrei hagever asher mile et ashpato mehem', 'happy the man whose quiver is full of them'], [['ha', 'ba zai ji kunya ba', 'he will not be ashamed'], ['jam', 'dem face enemies at gate', 'they face enemies at the gate']]),
];

writePsalmsDraft(127, rows, 'saved local Chapter 127.txt');
