import { writeWisdomDraft } from './draft-local-wisdom-common.mjs';

const row = (text, meaning, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...(Array.isArray(pcm) ? pcm : [pcm, meaning])], ['yo', ...(Array.isArray(yo) ? yo : [yo, meaning])], ['de', ...(Array.isArray(de) ? de : [de, meaning])], ['he', ...(Array.isArray(he) ? he : [he, meaning])], ...extra] });
const rows = [
  row(`{{he}}—{{pcm}}. {{yo}}, and {{de}}. For real, the Teacher has seen this evil under the sun, and it presses on many people. {{fr}}.`, 'I saw a widespread evil under the sun',
    ['I see bad thing for earth', 'I saw an evil thing on earth'], ['ó kan ọ̀pọ̀ ènìyàn', 'it affects many people'], ['ein weit verbreitetes Übel', 'a widespread evil'], 'Yesh raah asher raiti tachat hashemesh verabah hi al haadam',
    [['fr', 'j’ai vu un mal répandu sous le soleil', 'I saw a widespread evil under the sun']]),
  row(`{{he}}—{{pcm}}. {{yo}}, yet {{de}}; a stranger consumes the riches instead. No cap, everything is there except the joy of having it. That is painful emptiness. {{ig}}; {{es}}.`, 'God gives a person wealth and honor but no enjoyment',
    ['God give riches and honour', 'God gives riches and honor'], ['kò jẹ́ kó gbádùn wọn', 'he is not allowed to enjoy them'], ['ein Fremder verzehrt alles', 'a stranger consumes it all'], 'Ish asher yiten lo haElohim osher unekhasim vekhavod',
    [['ig', 'Chineke nyere mmadụ akụ na ụba', 'God gave a person wealth'], ['es', 'riqueza sin poder disfrutarla', 'wealth without being able to enjoy it']]),
  row(`{{he}}—{{pcm}}. {{yo}}, yet {{de}}. And if this person has no burial, the Teacher says an untimely birth has more rest. Seriously, this is a hard grief to name. {{ha}}; {{jam}}.`, 'a hundred children and long life cannot help a person without satisfaction',
    ['hundred children long life still empty', 'a hundred children and long life still leave emptiness'], ['ọmọ ọgọ́rùn-ún kò mú ìtẹ́lọ́run', 'a hundred children do not bring satisfaction'], ['überhaupt kein Begräbnis findet', 'receives no burial at all'], 'Im yolid ish meah veshanim rabot yichyeh',
    [['ha', 'Yara ɗari da tsawon rai ba su isa ba', 'a hundred children and long life are not enough'], ['jam', 'Hundred pickney long life still no joy', 'a hundred children and long life still bring no joy']]),
  row(`{{he}}—{{pcm}}, {{yo}}, and {{de}}. For real, the untimely birth comes in emptiness, departs in darkness, and its name lies under that darkness. {{fr}}.`, 'the untimely birth comes in emptiness and departs in darkness',
    ['e come for empty life', 'it comes into emptiness'], ['ó sì lọ sínú òkùnkùn', 'and it departs into darkness'], ['sein Name bleibt im Dunkel', 'its name remains in darkness'], 'Ki va bahevel uvachoshekh yelekh uvachoshekh shemo yekuseh',
    [['fr', 'il vient dans le vide et repart dans les ténèbres', 'it comes in emptiness and departs in darkness']]),
  row(`{{he}}—{{pcm}}. {{yo}}, while {{de}}. It never saw the sun or knew this life, yet the Teacher says it has more rest than that unsatisfied person. Seriously. {{ig}}.`, 'the untimely birth never saw the sun and has more rest',
    ['e never see the sun', 'it never saw the sun'], ['kò mọ ayé rárá', 'it did not know this life at all'], ['es hat mehr Ruhe als jener', 'it has more rest than that one'], 'Gam shemesh lo raah velo yada nachat lazeh mizeh',
    [['ig', 'Ọ hụghị anyanwụ ma zuru ike', 'it never saw the sun but has rest']]),
  row(`{{he}}—{{pcm}}. {{yo}}, and {{de}}. Even two thousand years without seeing good end where everyone else ends. For real, more years do not fix that emptiness. {{ha}}; {{jam}}.`, 'even two thousand years without good end at the same place',
    ['two thousand years pass by', 'two thousand years pass by'], ['kò rí ohun rere rárá', 'he sees no good at all'], ['alle gehen an denselben Ort', 'all go to the same place'], 'Veilu chayah elef shanim paamayim vetovah lo raah',
    [['ha', 'Shekaru dubu biyu ba tare da alheri ba', 'two thousand years without good'], ['jam', 'Two thousand year no good same end', 'two thousand years without good reach the same end']]),
  row(`{{he}}—{{pcm}}. {{yo}}, but {{de}}. For real, all this labor feeds the mouth while the appetite keeps asking for more. {{fr}}.`, 'people labor for food yet appetite stays unsatisfied',
    ['people work make mouth chop', 'people labor to feed their mouths'], ['ìfẹ́ inú kò tán', 'the appetite is not filled'], ['der Mund bekommt seinen Anteil', 'the mouth receives its portion'], 'Kol amal haadam lefihu vegam hanefesh lo timale',
    [['fr', 'on travaille pour manger sans être rassasié', 'one works for food without being satisfied']]),
  row(`{{he}}—{{pcm}}? {{yo}}? And {{de}}? Hold up, what does a poor person gain by knowing how to move among the living? The Teacher leaves that question open. {{ig}}; {{sw}}.`, 'what advantage does wisdom give over folly',
    ['wetin wise person gain pass fool', 'what does a wise person gain beyond a fool'], ['tálákà tó mọ bí a ṣe ń rìn', 'a poor person who knows how to walk'], ['welchen Vorteil hat ein Armer', 'what advantage has a poor person'], 'Ki mah yoter lechakham min hakesil',
    [['ig', 'Gịnị ka onye amamihe nwere karịa onye nzuzu', 'what does a wise person have over a fool'], ['sw', 'Mwenye hekima ana faida gani', 'what advantage does the wise person have']]),
  row(`{{he}}—{{pcm}}. {{yo}} rather than {{de}}. For real, what your eyes can see beats desire that keeps roaming; even that comparison feels like mist and chasing wind. {{ha}}; {{jam}}.`, 'what the eyes see is better than wandering desire',
    ['wetin eye see better pass', 'what the eyes see is better'], ['ojú ń rí ohun tó wà', 'eyes see what is present'], ['wanderndes Verlangen ohne Ziel', 'wandering desire without destination'], 'Tov mareh einayim mehaloch nafesh gam zeh hevel',
    [['ha', 'Abin da ido ya gani ya fi buri yawo', 'what eyes see is better than wandering desire'], ['jam', 'Wah eye see better than wandering desire', 'what eyes see is better than wandering desire']]),
  row(`{{he}}—{{pcm}}. {{yo}}, and {{de}}. No cap, what has happened was named already; a human being cannot win an argument against one stronger. {{fr}}.`, 'what has happened is known and humans cannot contest the stronger',
    ['wetin happen already get name', 'what happened already has a name'], ['ènìyàn kò lè bá alágbára jà', 'a human cannot contend with one stronger'], ['der Stärkere bleibt überlegen', 'the stronger one remains superior'], 'Mah shehayah kevar nikra shemo venoda asher hu adam',
    [['fr', 'l’humain ne peut contester plus fort que lui', 'a human cannot contest one stronger']]),
  row(`{{he}}—{{pcm}}. {{yo}} as {{de}}. For real, pile up more things and you may pile up more mist; what does anyone gain? {{ig}}.`, 'many things increase emptiness without human gain',
    ['plenty things add empty noise', 'many things add emptiness'], ['ọ̀rọ̀ púpọ̀ tún ń pọ̀ sí', 'many words keep multiplying'], ['ohne Nutzen für Menschen', 'without benefit for people'], 'Ki yesh devarim harbeh marbim havel mah yoter laadam',
    [['ig', 'Ọtụtụ ihe na-abawanye ihe efu', 'many things increase emptiness']]),
  row(`{{he}}—{{pcm}}? {{yo}} through these shadow-short days, and {{de}}? Seriously, who can tell anyone what will happen under the sun after they are gone? {{ha}}; {{jam}}.`, 'no person knows what is good through brief life or what follows',
    ['who sabi wetin good for life', 'who knows what is good in life'], ['ọjọ́ ayé wa dà bí òjìji', 'the days of our life are like a shadow'], ['wer kennt das Danach', 'who knows what comes afterward'], 'Ki mi yodea mah tov laadam bachayim mispar yemei chayei hevlo',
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
