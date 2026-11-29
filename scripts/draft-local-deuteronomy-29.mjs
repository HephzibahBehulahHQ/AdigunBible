import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const lines = [
  `Moab has a covenant scene of its own: the LORD commands Moses to make this bond with Israel alongside the one made at Horeb. For real, both are named.`,
  `Moses calls all Israel together: “You saw with your own eyes what the LORD did to Pharaoh, his servants, and his whole land in Egypt.” No cap, they witnessed it.`,
  `Those huge tests, the signs, the mighty wonders—you saw them for yourself. For real, this was no rumor.`,
  `Yet even after all that, the LORD had not given you a heart that understood, eyes that truly saw, or ears that truly heard until today. Seriously, sight alone was not insight.`,
  `“I led you through the wilderness forty years,” Moses says, “and your clothes did not wear thin; even your sandals held up.” No cap, the journey kept going.`,
  `“Bread wasn't your food, nor wine or strong drink your supply; this was so you would know I am the LORD your God.” For real, the lesson was dependence.`,
  `When you arrived here, Sihon of Heshbon and Og of Bashan came ready to fight; we met them in battle and beat them. No cap, both kings are named.`,
  `Their land became an inheritance for Reuben, Gad, and half of Manasseh. For real, the territory was actually handed over.`,
  `So stay locked in to this covenant: keep its words and live them out, and your work can prosper.`,
  `Look around: all of you stand before the LORD today—tribal leaders, elders, officials, and every man of Israel. For real, nobody is off the list.`,
  `Children, wives, and the foreigner in camp are here too, from the woodcutter to the water carrier. No cap, every station is present.`,
  `You are standing here to enter the LORD your God's covenant and oath, the bond he makes with you today. For real, this is a solemn moment.`,
  `He claims you today as his own people, and he is your God, just as he promised and swore to Abraham, Isaac, and Jacob. No cap, the ancestral promise continues.`,
  `Moses makes it clear: “This covenant and oath are not just for the people standing here.” For real, the reach is wider.`,
  `It embraces those before the LORD with us today and those who are not here today. Seriously, the promise stretches beyond this gathering.`,
  `Remember where you lived in Egypt and the nations you crossed on the way. For real, you know the road behind you.`,
  `You saw their detestable idols—wood, stone, silver, gold—all around them. No cap, the materials could not make them gods.`,
  `So watch your own heart: no man, woman, family, or tribe should turn from the LORD to those nations' gods, growing like a bitter, poisonous root. Seriously, the danger starts within.`,
  `Someone might hear the curse and privately tell himself, “I'll be fine even if I follow my stubborn heart,” piling indulgence on appetite. Let's be real: that confidence is false.`,
  `The LORD will not spare that person; his anger and jealousy will burn, every written curse will settle on him, and his name will be wiped from under heaven. Seriously, hear the full warning.`,
  `The LORD will single that person out from Israel's tribes for calamity under every covenant curse written in this law book. For real, the judgment is not vague.`,
  `Later children and visitors from far away will see the plagues and sickness the LORD placed on the land and ask what happened. No cap, the damage will be visible.`,
  `Sulfur, salt, burning ground—no seed takes, nothing grows, no grass survives, just like Sodom, Gomorrah, Admah, and Zeboiim after the LORD's angry overthrow. Seriously, the comparison is stark.`,
  `The nations will ask, “Why did the LORD do this to this land? Where did such fierce anger come from?” For real, they will want an answer.`,
  `People will answer: “Israel abandoned the LORD's covenant with their ancestors, the one he made when he brought them out of Egypt.” No cap, the broken bond is named.`,
  `They went and served other gods, worshipping gods they had not known and that the LORD had not assigned them. Seriously, they changed their allegiance.`,
  `That is why the LORD's anger burned against the land and every curse written in this book fell on it. For real, the cause and result are linked.`,
  `In anger and fierce indignation the LORD uprooted them from their land and threw them into another, where they are today. Seriously, exile is the outcome.`,
  `What stays hidden belongs to the LORD our God; what he has revealed belongs to us and our children always, so we can live out every word of this law. No cap, act on what is given.`,
];
const covenant = [
  ['pcm','God covenant still dey bind una','God’s covenant still binds you'],
  ['yo','Májẹ̀mú Ọlọ́run wà pẹ̀lú yín','God’s covenant is with you'],
  ['de','Gottes Bund gilt für euch','God’s covenant applies to you'],
  ['he','Brit Adonai im benei Yisrael','The LORD’s covenant is with Israel'],
];
const warning = [
  ['pcm','Make una no follow strange gods','Do not follow foreign gods'],
  ['yo','Ẹ má ṣe tẹ̀lé òrìṣà mìíràn','Do not follow other gods'],
  ['de','Folgt keinen anderen Göttern nach','Do not follow other gods'],
  ['he','Al telekhu acharei elohim acherim','Do not follow other gods'],
];
const extra = {
  fr:new Set([1,5,9,13]), ig:new Set([2,6,10,14]),
  ha:new Set([3,7,11,15]), jam:new Set([4,8,12,16]),
  es:new Set([17]), sw:new Set([18]),
};
const extraPhrases = {
  fr:['gardez les paroles de cette alliance','keep the words of this covenant'],
  ig:['Debe ọgbụgba ndụ Chineke','keep God’s covenant'],
  ha:['Ku kiyaye alkawarin Allah','keep God’s covenant'],
  jam:['Keep di covenant wid God','keep the covenant with God'],
  es:['no sigan a otros dioses','do not follow other gods'],
  sw:['msifuate miungu mingine tena','do not follow other gods'],
};
const rows=lines.map((line,i)=>{
  const verse=i+1;
  const group=verse<17||verse===29?covenant:warning;
  const language=Object.keys(extra).find(key=>extra[key].has(verse));
  return {text:`${line} {{he}}; {{pcm}}; {{yo}}; {{de}}.${language?` {{${language}}}.`:''}`,
    sw:[...group,...(language?[[language,...extraPhrases[language]]]:[])]};
});
saveDeuteronomyDraft(29,rows);
