import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{pcm}}—{{yo}}. {{he}}. And {{de}}, the watchman stays awake for nothing. {{fr}}; {{ig}}; {{es}}.`,
    ['if God no build di house', 'if God does not build the house'], ['iṣẹ́ àwọn akọ́lé di òfo', 'the builders’ work becomes vain'], ['wenn der HERR die Stadt nicht bewacht', 'if the LORD does not guard the city'], ['im Adonai lo yivneh bayit shav amlu vonav bo', 'unless the LORD builds the house, its builders work in vain'], [['fr', 'sans Dieu les bâtisseurs peinent', 'without God builders toil'], ['ig', 'ọ bụrụ na Chineke ewughị ụlọ', 'unless God builds the house'], ['es', 'el vigilante vela en vano', 'the watcher watches in vain']]),
  row(`{{pcm}}—rising early and sitting up late to eat {{de}} is empty strain. {{he}}—God gives his beloved sleep: {{yo}}, {{fr}}, {{ig}}, {{ha}}, {{jam}}, {{sw}}.`,
    ['wake early work late', 'wake early and work late'], ['Olúwa ń fún àwọn olólùfẹ́ rẹ̀ ní oorun', 'the LORD gives sleep to his beloved'], ['Brot voller Sorgen essen', 'eat bread full of sorrows'], ['shav lakhem mashkimei kum meacharei shevet okhlei lechem haatzavim', 'it is vain to rise early, sit late, and eat sorrowful bread'], [['fr', 'il donne le sommeil à ses bien aimés', 'he gives sleep to his beloved'], ['ig', 'ọ na enye ndị ọ hụrụ nanya ụra', 'he gives sleep to those he loves'], ['ha', 'yana ba ƙaunatattunsa barci', 'he gives his beloved sleep'], ['jam', 'God give him loved ones sleep', 'God gives his loved ones sleep'], ['sw', 'huwapa wapendwa wake usingizi', 'he gives his beloved sleep']]),
  row(`Look, {{pcm}}: children are {{yo}}, the LORD's heritage. {{he}}—{{de}} is his reward. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['children na gift from God', 'children are a gift from God'], ['ogún láti ọwọ́ Olúwa', 'an inheritance from the LORD'], ['Frucht des Leibes als Lohn', 'fruit of the womb as reward'], ['hineh nachalat Adonai banim sachar peri habaten', 'children are the LORD’s heritage; womb-fruit is his reward'], [['fr', 'les enfants sont un héritage', 'children are an inheritance'], ['ig', 'ụmụ bụ ihe nketa Chineke', 'children are God’s inheritance'], ['ha', 'yara gado ne daga Ubangiji', 'children are an inheritance from the LORD'], ['jam', 'pickney na gift from God', 'children are a gift from God']]),
  row(`{{pcm}}—as arrows sit in {{yo}}, so are the children of youth. {{he}}; {{de}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['young children like arrows', 'children of youth are like arrows'], ['ọwọ́ akíkanjú tó lágbára', 'the strong warrior’s hand'], ['Kinder aus jungen Jahren', 'children from youthful years'], ['kechitzim beyad gibor ken benei haneurim', 'like arrows in a warrior’s hand are children of youth'], [['fr', 'des flèches dans la main', 'arrows in the hand'], ['ig', 'ụmụ ntorobịa dịka akụ', 'children of youth like arrows'], ['ha', 'yara kamar kibiyoyi ne', 'children are like arrows'], ['jam', 'young pickney like arrows', 'young children are like arrows']]),
  row(`Happy is the man, {{pcm}}, with {{yo}}—a quiver filled with children. {{he}}—they will not be ashamed, {{de}}, when they speak with enemies at the gate, {{jam}}; {{ha}}.`,
    ['happy man get full quiver', 'the happy man has a full quiver'], ['àpò ọfà tó kún', 'the quiver that is full'], ['sie werden nicht beschämt', 'they will not be shamed'], ['ashrei hagever asher mile et ashpato mehem', 'happy the man whose quiver is full of them'], [['ha', 'ba zai ji kunya ba', 'he will not be ashamed'], ['jam', 'dem talk to enemies at gate', 'they speak with enemies at the gate']]),
];

writePsalmsDraft(127, rows, 'saved local Chapter 127.txt');
