import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`See your neighbor's ox or sheep wandering off? Do not turn your face away. Take the animal back to its owner—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, look out for your neighbor. {{fr}}.`, 'No hide from lost cow or sheep','Má kọjú sílẹ̀ fún màlúù tí ó sọnù','Bring das verirrte Rind oder Schaf zurück','Lo tireh et shor achikha nidachim','ramène la bête égarée à ton prochain'],
  [`If the owner lives far away or you do not know who it is, take the animal home. Keep it until the owner comes looking, then give it back—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, care for what you found. {{ig}}.`, 'Keep lost animal until owner come','Tọ́jú ẹranko náà títí olúwa yóò fi wá','Bewahre das Tier bis zur Rückgabe auf','Vaasafto el tokh beitekha','Debe ya n’ụlọ ruo mgbe onye nwe ya bịara'],
  [`Same rule for a donkey, a coat, or anything your neighbor loses and you find. Do not pretend you did not see it—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, return what belongs to someone else. {{ha}}.`, 'Return donkey coat any lost thing','Dá kẹ́tẹ́kẹ́tẹ́ aṣọ àti ohun tó sọnù padà','Gib Esel Kleidung und Verlorenes zurück','Ken taaseh lekhol avedat achikha','Mayar da kowace dukiyar makwabcinka'],
  [`If your neighbor's donkey or ox goes down on the road, do not walk past. Help lift it back up—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, lend your hands. {{jam}}.`, 'Help neighbor raise fallen donkey ox','Ran aládùúgbò lọ́wọ́ gbé ẹranko dìde','Hilf dem Nachbarn sein Tier aufzurichten','Hakem takim imo et behamato','Help yuh neighbor lift di animal'],
  [`A woman must not wear a man's apparel, and a man must not wear a woman's garment. The LORD your God calls doing so detestable—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the command is stated plainly. {{fr}}.`, 'Woman no wear man clothes reverse too','Obìnrin má wọ aṣọ ọkùnrin ọkùnrin náà má wọ tirẹ̀','Frau trägt keine Männerkleidung Mann keine Frauenkleidung','Lo yihyeh khli gever al ishah','Dieu désapprouve cette pratique vestimentaire'],
  [`Come upon a bird's nest in a tree or on the ground, with eggs or chicks under their mother? Do not take mother and young together—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, leave the mother. {{ig}}.`, 'No take mother bird with young','Má mú ìyá ẹyẹ pọ̀ mọ́ ọmọ rẹ̀','Nimm Muttervogel und Junge nicht zusammen','Ki yikare kan tzipor lefanekha','Ahapụla nne nnụnụ na ụmụ ya ọnụ'],
  [`Let the mother bird fly free; you may take the young. Then it may go well with you and your days may be long—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, follow the distinction. {{ha}}.`, 'Free mother bird take young only','Jẹ́ kí ìyá ẹyẹ lọ mú ọmọ nìkan','Lass den Muttervogel frei nimm die Jungen','Shaleach teshalach et haem','Saki uwar tsuntsu ka ɗauki ƙanana'],
  [`Building a new house? Put a protective railing around its roof, so nobody falls and brings blood guilt on your household. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, guard the roof edge. {{jam}}.`, 'Build roof rail so nobody fall','Ṣe odi ààbò lórí òrùlé tuntun','Baue eine Brüstung auf dem neuen Dach','Ki tivneh bayit chadash veasita maakeh legagekha','Put rail pon roof keep people safe'],
  [`Do not plant mixed kinds of seed in your vineyard; that mix would defile the crop and the vineyard's yield. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, keep that planting rule. {{fr}}.`, 'No mix different seed for vineyard','Má gbin irúgbìn onírúurú sínú ọgbà àjàrà','Säe keine verschiedenen Samen im Weinberg','Lo tizra karmecha kilayim','ne mélange pas les semences dans la vigne'],
  [`Do not hitch an ox and a donkey together to plow. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, that pair must not pull the same furrow. {{ig}}.`, 'No plow with cow donkey together','Má fi màlúù àti kẹ́tẹ́kẹ́tẹ́ tulẹ̀ pọ̀','Pflüge nicht mit Ochse und Esel zusammen','Lo tacharosh beshor uvachamor yachdav','Ejikọtala ehi na ịnyịnya ibu ịkọ ugbo'],
  [`Do not wear cloth woven from wool and linen together. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, keep the two fibers apart in this garment. {{ha}}.`, 'No wear wool linen cloth together','Má wọ aṣọ irun àti ọ̀gbọ̀ pọ̀','Trage Wolle und Leinen nicht zusammen','Lo tilbash shaatnez tzemer ufishtim yachdav','Kada ku sa ulu da lilin tare'],
  [`Put tassels on the four corners of the garment you wrap around yourself. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, all four corners get them. {{jam}}.`, 'Put tassels for four cloth corners','Ṣe aṣọ ìsàlẹ̀ ní igun mẹ́rin aṣọ','Mach Quasten an die vier Gewandecken','Gedilim taaseh lakh al arba kanfot kesutekha','Put tassel pon all four corner'],
  [`Suppose a man marries a woman, sleeps with her, then turns against her. {{he}}; {{pcm}}; {{yo}}; {{de}}. Hold up, the next charge begins with his hostility. {{fr}}.`, 'Man marry wife then hate her','Ọkùnrin fẹ́ aya lẹ́yìn náà kórìíra rẹ̀','Ein Mann heiratet und verachtet seine Frau','Ki yikach ish ishah uva eleha','il épouse puis se retourne contre elle'],
  [`He spreads a damaging accusation, saying, “I married her, but when I came to her I found no sign she was a virgin.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, he puts her name at risk. {{ig}}.`, 'He accuse wife spoil her name','Ó fi ẹ̀sùn kan aya rẹ ba orúkọ jẹ́','Er beschuldigt seine Frau und schadet ihrem Ruf','Vesam lah alilot devarim vehotzi aleha shem ra','O mebiri aha nwunye ya site n’ebubo'],
  [`Then the young woman's father and mother bring the evidence of her virginity to the town elders at the gate. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, both parents present it publicly. {{ha}}.`, 'Parents bring evidence before town elders','Baba àti ìyá mú ẹ̀rí wá sí àgbà ìlú','Vater und Mutter bringen Beweise zu den Ältesten','Velakach avi hanaarah veimah vehotziu et betulei hanaarah','Iyaye sun kawo shaida gaban dattawa'],
  [`Her father tells the elders, “I gave my daughter to this man as his wife, and now he hates her.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, he states the relationship and the accusation's setting. {{jam}}.`, 'Father say I give daughter wife','Baba ní mo fi ọmọbìnrin mi fún un','Der Vater sagt ich gab ihm meine Tochter','Veamar avi hanaarah el hazekenim','Di father tell elders him gave daughter'],
  [`He adds, “He says she was not a virgin, but here is the evidence.” The parents spread the cloth before the town elders—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the charge is tested in public. {{es}}.`, 'Parents show cloth to town elders','Wọ́n tẹ́ aṣọ náà níwájú àgbà ìlú','Sie breiten das Tuch vor den Ältesten aus','Ufarshu hasimlah lifnei ziknei hair','extienden la tela ante los ancianos'],
  [`The elders take that man and discipline him. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the false accusation has a consequence. {{sw}}.`, 'Elders take man discipline am','Àwọn àgbà mú ọkùnrin náà bá a wí','Die Ältesten nehmen den Mann und bestrafen ihn','Velakechu ziknei hair hahi et haish veyisseru oto','wazee wanamwadhibu mtu huyo'],
  [`They fine him one hundred silver shekels, paid to her father, for ruining an Israelite virgin's name. She remains his wife, and he may never divorce her—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the sentence bars dismissal.`, 'Fine hundred silver no divorce wife','San owó fàdákà ọgọ́rùn-ún má kọ aya','Hundert Silberschekel zahlen Frau nicht entlassen','Veanshu oto meah kesef venatnu laavi hanaarah'],
  [`But if the accusation proves true and the evidence of virginity is absent, the case takes a different turn. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the finding changes the judgment.`, 'If accusation true evidence no dey','Bí ẹ̀sùn bá jẹ́ òtítọ́ ẹ̀rí kò sí','Wenn die Anklage wahr ist fehlt der Beweis','Veim emet hayah hadavar hazeh'],
  [`The young woman is brought to her father's doorway, where the town's men stone her to death. The law calls her conduct a disgrace in Israel and says to remove the evil. {{he}}; {{pcm}}; {{yo}}; {{de}}. This is a grave penalty, for real.`, 'Town men stone her until death','Àwọn ọkùnrin ìlú sọ ọ́ lókùúta pa','Die Männer der Stadt steinigen sie zu Tode','Vesakaluha anshei irah baavanim vametah'],
  [`If a man is found having sex with a married woman, both the man and the woman are to die; the evil is removed from Israel. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the sentence names both people.`, 'Both man woman die for adultery','Ọkùnrin àti obìnrin méjèèjì ni yóò kú','Mann und Frau sterben beide bei Ehebruch','Umetu gam shneihem haish hashokhev im haishah'],
  [`Now consider a virgin pledged to marry a man. Another man meets her in a town and lies with her—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up, the location matters to the case that follows.`, 'Betrothed girl man meet for town','Ọkùnrin pàdé ọmọbìnrin tí a ti fẹ́ sílẹ̀','Ein Mann trifft eine Verlobte in der Stadt','Ki yihyeh naarah vetulah meorasah leish'],
  [`The law takes both to the town gate for death by stoning: the young woman because she did not cry out in town, the man because he violated his neighbor's pledged wife. {{he}}; {{pcm}}; {{yo}}; {{de}}. This is a severe judgment, for real.`, 'Both face stoning at town gate','Wọ́n mú àwọn méjèèjì sí ẹnubodè ìlú','Beide werden am Stadttor gesteinigt','Vesakaltam otam baavanim vametu'],
  [`But if the man finds a betrothed young woman in a field and forces himself on her, only that man is to die. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the forced attack is his crime.`, 'Man force betrothed girl for field','Ọkùnrin fipá bá ọmọbìnrin ní pápá','Der Mann überwältigt die Verlobte auf dem Feld','Uhechezik bah haish veshakhav imah'],
  [`Do nothing to the young woman; she has committed no capital offense. The attack is like a man rising up to murder his neighbor—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, she is not guilty here.`, 'Girl get no death guilt here','Ọmọbìnrin náà kò ní ẹ̀ṣẹ̀ ikú','Das Mädchen trägt keine Schuld am Tod','Velanaarah lo taaseh davar'],
  [`He found her in the field; she cried out, but no one was there to rescue her. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, her cry did not bring help.`, 'She cry nobody come save her','Ó ké ṣùgbọ́n kò sí olùgbàlà','Sie schrie doch niemand rettete sie','Ki vasadeh metzaah tzaakah hanaarah hameorasah'],
  [`If a man finds an unbetrothed virgin, seizes her, and lies with her, and they are discovered, the case proceeds—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, do not erase that he seized her.`, 'Man seize unbetrothed girl lie with','Ọkùnrin fipá mú ọmọbìnrin tí a kò fẹ́','Ein Mann ergreift eine unverlobte Jungfrau','Ki yimtza ish naarah vetulah asher lo orasah utefasah'],
  [`He must pay her father fifty silver shekels, marry her because he violated her, and never divorce her. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, these are the terms this law states.`, 'Pay father fifty silver marry her','San owó fàdákà àádọ́ta fún baba rẹ','Zahle ihrem Vater fünfzig Silberschekel','Venatan haish hashokhev imah laavi hanaarah chamishim kesef'],
  [`A man must not marry his father's wife or uncover his father's marital bed. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, that boundary is stated at the close.`, 'No man take him father wife','Ọkùnrin má fẹ́ aya baba rẹ','Ein Mann nimmt die Frau seines Vaters nicht','Lo yikach ish et eshet aviv'],
];

// Keep each language switch inside the verse's action rather than appending
// four translated restatements after the complete English sentence.
const woven = [
  `See your neighbor's stray ox or sheep? {{he}}; {{pcm}}. {{yo}}—{{de}}. Take it back, fam. {{fr}}.`,
  `If the owner is far off or unknown, {{he}}: {{pcm}}, {{yo}}, then {{de}} when they come looking. Care for it, no cap. {{ig}}.`,
  `A donkey, coat, or any lost thing gets the same care: {{he}}. {{pcm}}; {{yo}} and {{de}}. Do not act like you never saw it, for real. {{ha}}.`,
  `When your neighbor's animal falls on the road, {{he}}. {{pcm}}; {{yo}}—{{de}}. Put your hands to work, fam. {{jam}}.`,
  `Here the LORD draws a clothing boundary: {{he}}. {{pcm}}; {{yo}}; {{de}}. He calls crossing it detestable, seriously. {{fr}}.`,
  `Find a nest with a mother sitting over eggs or chicks? {{he}}. {{pcm}}; {{yo}}—{{de}}. Leave the mother, for real. {{ig}}.`,
  `But {{he}}: {{pcm}}, {{yo}}; {{de}}. The young may be taken, and obedience brings well-being and long days, no cap. {{ha}}.`,
  `New house? {{he}}; {{pcm}}, {{yo}}, {{de}}. A roof without a guard can spill blood on your household, seriously. {{jam}}.`,
  `In the vineyard, {{he}}. {{pcm}}; {{yo}}—{{de}}. The mixed planting would defile both crop and yield, for real. {{fr}}.`,
  `At the plow, {{he}}. {{pcm}}; {{yo}} and {{de}}. Do not yoke ox and donkey together, no cap. {{ig}}.`,
  `For this garment, {{he}}: {{pcm}}, {{yo}} and {{de}}. Wool woven with linen is barred here, for real. {{ha}}.`,
  `On your wrap, {{he}}; {{pcm}}, {{yo}}, {{de}}. Four corners, four tassels, no cap. {{jam}}.`,
  `When {{he}}, {{pcm}} and {{yo}}, {{de}}. He has married and slept with her, then turned hostile; hold up, that matters. {{fr}}.`,
  `He {{he}}—{{pcm}}; {{yo}} and {{de}}. His accusation says he found no sign of virginity; her name is on the line, seriously. {{ig}}.`,
  `Her father and mother {{he}}: {{pcm}}, {{yo}}, {{de}}. Both parents bring the evidence to the elders at the gate, for real. {{ha}}.`,
  `Her father {{he}} and says, “{{pcm}}; {{yo}}, {{de}}.” He gave this daughter as a wife, and the husband now hates her, for real. {{jam}}.`,
  `He answers the charge: “He says she was no virgin; here is the proof.” {{he}}—{{pcm}}, {{yo}}, {{de}}. The cloth goes before the elders, no cap. {{es}}.`,
  `Then {{he}}; {{pcm}}, {{yo}}, {{de}}. The elders discipline the accusing husband, seriously. {{sw}}.`,
  `The penalty is {{he}}: {{pcm}}, {{yo}}, {{de}}. One hundred silver shekels go to her father; she stays his wife, and he may never divorce her, for real.`,
  `But if {{he}}—{{pcm}}, {{yo}}, {{de}}—the accusation is true and the proof is absent. The verdict changes, seriously.`,
  `Then {{he}}: {{pcm}}, {{yo}}, {{de}}. The town's men stone her at her father's doorway; the law calls this a disgrace and says remove the evil, seriously.`,
  `If a man lies with a married woman, {{he}}: {{pcm}}, {{yo}}, {{de}}. Both die under this law, and evil is removed from Israel, seriously.`,
  `Suppose {{he}} and another man {{pcm}}: {{yo}}, {{de}}. She is pledged to marry; the encounter is in town, and that location matters, hold up.`,
  `Under this case, {{he}}: {{pcm}}, {{yo}}, {{de}}. Both are stoned at the gate—she did not cry out in town, and he violated his neighbor's pledged wife. Seriously.`,
  `But out in the field, {{he}}; {{pcm}}, {{yo}}, {{de}}. He forces the betrothed woman; only the attacker dies, for real.`,
  `For the young woman, {{he}}: {{pcm}}, {{yo}}, {{de}}. She has no death-worthy crime; this assault is like murder, seriously.`,
  `She was in the field: {{he}}; {{pcm}}, {{yo}}, {{de}}. She cried out and nobody came to rescue her, for real.`,
  `If {{he}}, {{pcm}}; {{yo}}, {{de}}. He seizes an unbetrothed virgin, lies with her, and they are discovered—do not erase the seizure, seriously.`,
  `His required payment is {{he}}: {{pcm}}, {{yo}}, {{de}}. Fifty silver shekels go to her father; he must marry her and may never divorce her, for real.`,
  `Finally, {{he}}: {{pcm}}, {{yo}}, {{de}}. A man must not take his father's wife or violate his father's marriage bed, no cap.`,
];
if (woven.length !== data.length) throw new Error('One woven template is required per verse');
data.forEach((row, index) => { row[0] = woven[index]; });

const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'return your neighbor’s stray ox or sheep',
  'keep the found animal safe until its owner claims it',
  'return any lost property belonging to your neighbor',
  'help your neighbor lift a fallen animal',
  'do not wear the clothing assigned here to the other sex',
  'do not take a mother bird together with her young',
  'release the mother bird while taking the young',
  'put a protective railing on the new roof',
  'do not mix different kinds of seed in the vineyard',
  'do not plow with an ox and donkey together',
  'do not wear wool and linen woven together',
  'place tassels on the four corners of the garment',
  'a husband marries then turns against his wife',
  'he accuses his wife and damages her reputation',
  'her parents bring evidence to the town elders',
  'her father tells the elders he gave his daughter in marriage',
  'the parents display the cloth before the elders',
  'the town elders discipline the accusing husband',
  'he pays one hundred silver shekels and may not divorce her',
  'the accusation is true and the evidence is absent',
  'the town’s men stone the young woman to death',
  'both the married woman and the man die for adultery',
  'a man meets a betrothed virgin in the town',
  'both are stoned at the town gate under this law',
  'a man forces himself on a betrothed woman in the field',
  'the young woman has no crime deserving death',
  'she cried in the field but no one rescued her',
  'a man seizes an unbetrothed virgin and lies with her',
  'he pays fifty silver shekels and may not divorce her',
  'a man must not marry his father’s wife',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const meaning = meanings[index];
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  return {
    text,
    sw: [
      ['pcm', pcm, meaning], ['yo', yo, meaning], ['de', de, meaning], ['he', he, meaning],
      ...(language ? [[language, extra, meaning]] : []),
    ],
  };
});
saveDeuteronomyDraft(22, rows);
