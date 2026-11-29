import { writeWisdomDraft } from './draft-local-wisdom-common.mjs';

const row = (text, meaning, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', pcm, meaning], ['yo', yo, meaning], ['de', de, meaning], ['he', he, meaning], ...extra] });
const rows = [
  row(`Here is an evil I have seen under the sun, and it happens to many people. For real, the Teacher has watched this pattern up close. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`, 'I saw a widespread evil under the sun',
    'I see bad thing under sun plenty people face am', 'Mo rí ohun búburú lábẹ́ oòrùn lórí ọ̀pọ̀ ènìyàn', 'Ich sah ein verbreitetes Übel unter der Sonne', 'Yesh raah asher raiti tachat hashemesh verabah hi al haadam',
    [['fr', 'j’ai vu un mal répandu sous le soleil', 'I saw a widespread evil under the sun']]),
  row(`God gives someone riches, possessions, and honor—everything they could want—yet does not let that person enjoy it; a stranger consumes it instead. No cap, that is painful emptiness and a deep wrong. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}; {{es}}.`, 'God gives a person wealth and honor but no enjoyment',
    'God give person money honor but no enjoyment', 'Ọlọ́run fún ènìyàn ní ọrọ̀ àti ọlá láìjẹ́ kó gbádùn', 'Gott gibt Reichtum und Ehre ohne Genuss', 'Ish asher yiten lo haElohim osher unekhasim vekhavod',
    [['ig', 'Chineke nyere mmadụ akụ na ụba', 'God gave a person wealth'], ['es', 'riqueza sin poder disfrutarla', 'wealth without being able to enjoy it']]),
  row(`Someone might have a hundred children and live many years, but never feel satisfied by good, and not even receive a burial. The Teacher says an untimely birth has a better rest. Seriously, this is grief, not a joke. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}; {{jam}}.`, 'a hundred children and long life cannot help a person without satisfaction',
    'Hundred children long life still no satisfaction', 'Ọmọ ọgọ́rùn-ún àti ọjọ́ pípẹ́ kò mú ìtẹ́lọ́run', 'Hundert Kinder und langes Leben ohne Erfüllung', 'Im yolid ish meah veshanim rabot yichyeh',
    [['ha', 'Yara ɗari da tsawon rai ba su isa ba', 'a hundred children and long life are not enough'], ['jam', 'Hundred pickney long life still no joy', 'a hundred children and long life still bring no joy']]),
  row(`That untimely birth comes into emptiness and goes into darkness, its name covered by darkness. For real, the Teacher leaves the image solemn. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{fr}}.`, 'the untimely birth comes in emptiness and departs in darkness',
    'E come empty and go into darkness', 'Ó wá ní òfo ó sì lọ sínú òkùnkùn', 'Es kommt leer und geht in Dunkelheit', 'Ki va bahevel uvachoshekh yelekh uvachoshekh shemo yekuseh',
    [['fr', 'il vient dans le vide et repart dans les ténèbres', 'it comes in emptiness and departs in darkness']]),
  row(`It never saw the sun or knew this life's struggle, and the Teacher says it has more rest than the person he just described. Hold up, the comparison lands hard. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ig}}.`, 'the untimely birth never saw the sun and has more rest',
    'E never see sun e get more rest', 'Kò rí oòrùn ó sì ní ìsinmi púpọ̀', 'Es sah keine Sonne und hat mehr Ruhe', 'Gam shemesh lo raah velo yada nachat lazeh mizeh',
    [['ig', 'Ọ hụghị anyanwụ ma zuru ike', 'it never saw the sun but has rest']]),
  row(`Even if that person lived two thousand years without enjoying good, everyone still goes to the same place. No cap, extra years alone cannot solve the ache. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ha}}; {{jam}}.`, 'even two thousand years without good end at the same place',
    'Two thousand years no good all go same place', 'Ẹgbẹ̀rún ọdún méjì láìrí rere gbogbo lọ ibi kan', 'Zweitausend Jahre ohne Gutes alle enden gleich', 'Veilu chayah elef shanim paamayim vetovah lo raah',
    [['ha', 'Shekaru dubu biyu ba tare da alheri ba', 'two thousand years without good'], ['jam', 'Two thousand year no good same end', 'two thousand years without good reach the same end']]),
  row(`People work to feed their mouths, yet appetite keeps asking for more. For real, the hunger does not clock out. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}.`, 'people labor for food yet appetite stays unsatisfied',
    'People work for food but hunger no finish', 'Enìyàn ń ṣiṣẹ́ fún oúnjẹ ìfẹ́ inú kò tán', 'Menschen arbeiten fürs Essen doch Hunger bleibt', 'Kol amal haadam lefihu vegam hanefesh lo timale',
    [['fr', 'on travaille pour manger sans être rassasié', 'one works for food without being satisfied']]),
  row(`So what lasting edge does a wise person have over a fool? What does a poor person gain by knowing how to move among the living? Hold up, the Teacher asks without handing out an easy answer. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ig}}; {{sw}}.`, 'what advantage does wisdom give over folly',
    'Wetin wise person gain pass fool', 'Kí ni ọlọ́gbọ́n ní ju aṣiwèrè lọ', 'Was hat ein Weiser mehr als ein Narr', 'Ki mah yoter lechakham min hakesil',
    [['ig', 'Gịnị ka onye amamihe nwere karịa onye nzuzu', 'what does a wise person have over a fool'], ['sw', 'Mwenye hekima ana faida gani', 'what advantage does the wise person have']]),
  row(`Better to see what is in front of you than let desire roam endlessly. Even this feels like mist and a chase after wind. For real, wandering wants do not settle the heart. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ha}}; {{jam}}.`, 'what the eyes see is better than wandering desire',
    'Wetin eye see better pass desire wey waka', 'Ohun tí ojú rí sàn ju ìfẹ́ tí ń rìn', 'Was Augen sehen ist besser als wanderndes Verlangen', 'Tov mareh einayim mehaloch nafesh gam zeh hevel',
    [['ha', 'Abin da ido ya gani ya fi buri yawo', 'what eyes see is better than wandering desire'], ['jam', 'Wah eye see better than wandering desire', 'what eyes see is better than wandering desire']]),
  row(`Whatever has happened was named already, and the human creature is known for what it is. No one can win a quarrel with one stronger than themselves. No cap, there are limits to the argument. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{fr}}.`, 'what has happened is known and humans cannot contest the stronger',
    'Wetin happen already known human no fight stronger', 'Ohun tó ti ṣẹlẹ̀ ti hàn ènìyàn kò lè bá alágbára jà', 'Geschehenes ist bekannt Menschen streiten nicht mit Stärkeren', 'Mah shehayah kevar nikra shemo venoda asher hu adam',
    [['fr', 'l’humain ne peut contester plus fort que lui', 'a human cannot contest one stronger']]),
  row(`Pile up more things and you may only pile up more emptiness; what does a person really gain? For real, more on the outside cannot force meaning inside. {{pcm}}; {{yo}}; {{de}}; {{he}}. {{ig}}.`, 'many things increase emptiness without human gain',
    'Plenty things add emptiness no gain', 'Nǹkan púpọ̀ ń pọ̀ sí òfo láìsí èrè', 'Viele Dinge vermehren Leere ohne Gewinn', 'Ki yesh devarim harbeh marbim havel mah yoter laadam',
    [['ig', 'Ọtụtụ ihe na-abawanye ihe efu', 'many things increase emptiness']]),
  row(`Who knows what is good for a person through these brief, shadow-like days? Who can tell anyone what will happen under the sun after they are gone? Seriously, the future stays out of reach. {{he}}; {{pcm}}; {{yo}}; {{de}}. {{ha}}; {{jam}}.`, 'no person knows what is good through brief life or what follows',
    'Nobody know wetin good for brief life', 'Kò sí ẹni tó mọ ohun rere fún ìgbésí ayé kúkúrú', 'Niemand weiß was im kurzen Leben gut ist', 'Ki mi yodea mah tov laadam bachayim mispar yemei chayei hevlo',
    [['ha', 'Ba wanda ya san abin kirki a rayuwa', 'no one knows what is good in life'], ['jam', 'Nobody know wah good fi short life', 'no one knows what is good for a short life']]),
];

for (const [verse, meaning] of [
  [2, 'God gave the person riches, possessions, and honor'],
  [3, 'a person has a hundred children and lives many years'],
  [6, 'even two thousand years without seeing good'],
  [10, 'what happened was already named and the human creature is known'],
  [12, 'who knows what is good for a person during brief life'],
]) rows[verse - 1].sw.find((item) => item[0] === 'he')[2] = meaning;

writeWisdomDraft('Ecclesiastes', 6, rows);
