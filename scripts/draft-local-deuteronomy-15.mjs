import { writeFileSync } from 'node:fs';

// The prose is original; the saved local source remains the meaning reference.
// Each switch is placed inside the one AdigunBible verse and receives a hover gloss.
const rows = [
  {
    text: `The seven-year clock reaches its end? {{he}}. Israel calls a release; {{pcm}}. {{yo}}—{{de}}. That debt does not keep its old grip, for real.`,
    sw: [
      ['pcm', 'Every seven year make release', 'make a release every seven years'],
      ['yo', 'Ní gbogbo ọdún méje ṣe ìdásílẹ̀', 'make a release every seven years'],
      ['de', 'Am Ende von sieben Jahren erfolgt Erlass', 'at the end of seven years comes release'],
      ['he', 'Miketz sheva shanim taaseh shemittah', 'at the end of seven years make a release'],
      ['fr', 'tous les sept ans remettez les dettes', 'every seven years release the debts'],
    ],
  },
  {
    text: `Here is how the release lands: {{pcm}}. A lender lets the neighbor's loan go, no payment chase against a fellow Israelite. {{yo}}; {{de}}—{{he}}. It is the LORD's release, no cap. {{ig}}.`,
    sw: [
      ['pcm', 'No chase your brother for debt', 'do not demand a debt from your brother'],
      ['yo', 'Má gba gbèsè lọ́wọ́ arákùnrin rẹ', 'do not demand a debt from your brother'],
      ['de', 'Fordere die Schuld vom Bruder nicht zurück', 'do not demand the debt back from your brother'],
      ['he', 'Ki kara shemittah laAdonai', 'because a release has been proclaimed to the LORD'],
      ['ig', 'Hapụ ụgwọ nwanne gị', 'release your sibling’s debt'],
    ],
  },
  {
    text: `A foreign borrower can still be asked to repay—{{de}}. But your fellow Israelite? {{he}}. {{pcm}}; {{yo}}. The release reaches that sibling's debt, straight up.`,
    sw: [
      ['pcm', 'Foreigner fit repay but brother release', 'a foreigner may repay, but release your brother'],
      ['yo', 'Gba lọ́wọ́ àlejò ṣùgbọ́n dá arákùnrin sílẹ̀', 'collect from a foreigner but release a brother'],
      ['de', 'Fordere es vom Fremden erlasse es dem Bruder', 'demand it from the foreigner; release it for the brother'],
      ['he', 'Et achikha tashmet yadekha mimenu', 'release what your brother owes from your hand'],
    ],
  },
  {
    text: `God's promise hits big time: no one among you needs to stay poor—{{yo}}—for the LORD will richly bless the land he gives you to inherit. {{pcm}}; {{de}}; {{he}}. Hear his call and live it out. {{ha}}.`,
    sw: [
      ['pcm', 'God go bless di land well', 'God will richly bless the land'],
      ['yo', 'Kò ní sí aláìní láàárín yín', 'there will be no poor among you'],
      ['de', 'Der HERR segnet euch im Land', 'the LORD blesses you in the land'],
      ['he', 'Ki varekh yevarekhkha Adonai baaretz', 'the LORD will surely bless you in the land'],
      ['ha', 'Ba za a sami matalauta ba', 'there will be no poor people'],
    ],
  },
  {
    text: `Hold up and listen close: {{he}}. The blessing comes if you truly hear the LORD your God and live out every command Moses gives today. {{pcm}}; {{yo}}; {{de}}. Half-listening misses the assignment. {{jam}}.`,
    sw: [
      ['pcm', 'Hear God well obey all commands', 'listen carefully to God and obey every command'],
      ['yo', 'Tẹ́tí sí Olúwa kí o pa àṣẹ mọ́', 'listen to the LORD and keep the command'],
      ['de', 'Höre genau und halte alle Gebote', 'listen closely and keep every command'],
      ['he', 'Im shamoa tishma bekol Adonai Elohekha', 'if you truly listen to the voice of the LORD your God'],
      ['jam', 'Hear God an keep di command', 'listen to God and keep the command'],
    ],
  },
  {
    text: `The LORD's promised blessing? {{pcm}}: you lend to many nations and borrow from none. {{yo}}; {{de}}. You rule many nations, and they do not rule you—{{he}}. That is the full promise, for real. {{fr}}.`,
    sw: [
      ['pcm', 'Una lend nations no borrow back', 'you lend to nations and do not borrow'],
      ['yo', 'Ẹ yá ọ̀pọ̀ orílẹ̀ èdè ẹ kì yóò tọrọ', 'you lend to many nations and do not borrow'],
      ['de', 'Ihr leiht vielen Völkern und borgt nicht', 'you lend to many peoples and do not borrow'],
      ['he', 'Vehalvita goyim rabbim veata lo tilveh', 'you lend to many nations and do not borrow'],
      ['fr', 'vous prêtez aux nations sans emprunter', 'you lend to nations without borrowing'],
    ],
  },
  {
    text: `See a poor sibling in one of your towns in the land God gives? Hold up: {{he}}. Do not harden your heart or snap your hand shut. {{pcm}}; {{yo}}; {{de}}. That person is fam; do not dodge their need. {{ig}}.`,
    sw: [
      ['pcm', 'No close hand from poor brother', 'do not close your hand to your poor brother'],
      ['yo', 'Má sé ọwọ́ rẹ sí arákùnrin aláìní', 'do not close your hand to your poor brother'],
      ['de', 'Verschließe dein Herz und deine Hand nicht', 'do not close your heart and hand'],
      ['he', 'Lo teametz et levavekha velo tikpotz yadekha', 'do not harden your heart or close your hand'],
      ['ig', 'Emela ka obi gị sie ike', 'do not harden your heart'],
    ],
  },
  {
    text: `Open that hand wide—{{yo}}—and lend enough to cover what your sibling actually lacks. {{he}}; {{pcm}}. {{de}}. No token gesture: meet the need, for real. {{fr}}.`,
    sw: [
      ['pcm', 'Open hand lend wetin e need', 'open your hand and lend what the person needs'],
      ['yo', 'Ṣí ọwọ́ rẹ yá ohun tó nílò', 'open your hand and lend what is needed'],
      ['de', 'Öffne deine Hand und leihe genug', 'open your hand and lend enough'],
      ['he', 'Patoakh tiftakh et yadekha lo', 'you shall open your hand to him'],
      ['fr', 'ouvre ta main et prête assez', 'open your hand and lend enough'],
    ],
  },
  {
    text: `Watch that shady thought trying to slip in: the seventh-year release is close, so you hold back from the poor sibling. {{pcm}}. If they cry to the LORD because you gave nothing, the sin lands on you. {{he}}; {{yo}}; {{de}}. No cap, that cold-hearted move is wrong. {{jam}}.`,
    sw: [
      ['pcm', 'No hold help because release near', 'do not withhold help because release is near'],
      ['yo', 'Má kọ̀ láti fún un nítorí ìdásílẹ̀', 'do not refuse to give because of the release'],
      ['de', 'Verweigere Hilfe nicht wegen des Erlassjahres', 'do not withhold help because of the release year'],
      ['he', 'Karvah shnat hasheva shnat hashemittah', 'the seventh year, the year of release, is near'],
      ['jam', 'Nuh hold back from di poor', 'do not hold back from the poor'],
    ],
  },
  {
    text: `Give freely, and let no resentment ride along with the gift. {{yo}}; {{pcm}}. Because of that generosity, the LORD your God blesses your work and everything your hand takes up—{{he}}; {{de}}. No cap, give with an open heart. {{ha}}.`,
    sw: [
      ['pcm', 'Give am freely no vex inside', 'give freely without resentment'],
      ['yo', 'Fi tọkàntọkàn fún un láì bínú', 'give wholeheartedly without resentment'],
      ['de', 'Gib ihm gern ohne inneren Groll', 'give gladly without inward resentment'],
      ['he', 'Naton titen lo velo yera levavekha', 'give to him and do not let your heart resent it'],
      ['ha', 'Ka bayar ba tare da nadama ba', 'give without regret'],
    ],
  },
  {
    text: `People in need will not vanish from the land. {{he}}. So the command stays live: open your hand to your sibling, to the poor and needy around you. {{pcm}}; {{yo}}; {{de}}. Keep that door open, fam. {{es}}.`,
    sw: [
      ['pcm', 'Poor people still dey open hand', 'poor people remain; open your hand'],
      ['yo', 'Ṣí ọwọ́ rẹ sí aláìní ní ilẹ̀ rẹ', 'open your hand to the poor in your land'],
      ['de', 'Öffne deine Hand den Bedürftigen im Land', 'open your hand to the needy in the land'],
      ['he', 'Ki lo yechdal evyon mikerev haaretz', 'the needy will not cease from the land'],
      ['es', 'abre tu mano al pobre', 'open your hand to the poor'],
    ],
  },
  {
    text: `A fellow Hebrew, man or woman, sold into service? Count six years of service; in year seven, let them walk free. {{pcm}}; {{yo}}. {{he}}—{{de}}. For real, that release is for both. {{jam}}.`,
    sw: [
      ['pcm', 'Six year serve seventh go free', 'serve six years and go free in the seventh'],
      ['yo', 'Ó sìn ọdún mẹ́fà ní keje ó lọ lómìnira', 'serve six years and go free in the seventh'],
      ['de', 'Sechs Jahre dienen im siebten frei gehen', 'serve six years, go free in the seventh'],
      ['he', 'Shesh shanim uvashana hashviit teshalchenu chofshi', 'six years; in the seventh send them free'],
      ['jam', 'Let dem go free year seven', 'let them go free in year seven'],
    ],
  },
  {
    text: `When that seventh-year release hits, do not send the person away with nothing. {{he}}—empty hands miss the assignment. {{pcm}}; {{yo}}; {{de}}. For real, give freedom a start they can hold.`,
    sw: [
      ['pcm', 'No send dem go empty hand', 'do not send them away empty-handed'],
      ['yo', 'Má jẹ́ kí ó lọ lọ́wọ́ òfo', 'do not let the person leave empty-handed'],
      ['de', 'Schicke ihn nicht mit leeren Händen fort', 'do not send him away empty-handed'],
      ['he', 'Ki teshalchenu chofshi meimakh lo teshalchenu reikam', 'when you send him free, do not send him empty-handed'],
    ],
  },
  {
    text: `Stock that release generously from your flock, threshing-floor harvest, and winepress. {{yo}}; {{pcm}}. Give from what the LORD your God gave you—{{he}}; {{de}}. No tiny send-off after six years, for real. {{fr}}.`,
    sw: [
      ['pcm', 'Give from flock grain and wine', 'give from flock, grain, and wine'],
      ['yo', 'Fún un láti agbo ọkà àti wáìnì', 'give from flock, grain, and wine'],
      ['de', 'Gib von Herde Tenne und Kelter', 'give from flock, threshing floor, and winepress'],
      ['he', 'Haanek taanik lo mitzonkha umigorneka umiyikveka', 'provide generously from flock, threshing floor, and winepress'],
      ['fr', 'donne-lui généreusement de ton troupeau', 'give generously from your flock'],
    ],
  },
  {
    text: `Remember your story, fam: you were enslaved in Egypt, and the LORD your God brought you out by redemption. {{he}}. That is why this command lands today—{{pcm}}; {{yo}}; {{de}}. Never treat another person's freedom as a small thing. {{ig}}.`,
    sw: [
      ['pcm', 'Remember Egypt God redeem una there', 'remember that God redeemed you from Egypt'],
      ['yo', 'Rántí pé ẹrú ni ọ ní Ejibiti Olúwa rà ọ padà', 'remember you were enslaved in Egypt and the LORD redeemed you'],
      ['de', 'Denk an Ägypten der HERR erlöste dich', 'remember Egypt; the LORD redeemed you'],
      ['he', 'Vezakharta ki eved hayita beeretz mitzrayim', 'remember that you were a servant in the land of Egypt'],
      ['ig', 'Cheta na ị bụ ohu nIjipt', 'remember that you were a slave in Egypt'],
    ],
  },
  {
    text: `But the servant might say, “I will not leave you.” Hold up, hear his reason: he loves you and your household, and life with you has been good to him. {{pcm}}; {{yo}}—{{he}}; {{de}}. He wants to stay.`,
    sw: [
      ['pcm', 'I love dis house I stay', 'I love this household and will stay'],
      ['yo', 'Mo fẹ́ ọ àti ilé rẹ mi ò lọ', 'I love you and your household; I will not go'],
      ['de', 'Ich liebe dich und dein Haus ich bleibe', 'I love you and your household; I stay'],
      ['he', 'Ki yehavkha veet betekha ki tov lo imakh', 'because he loves you and your house and is well with you'],
    ],
  },
  {
    text: `Then take an awl and pierce his ear against the door; he becomes your servant for life. {{he}}—{{yo}}. Do the same for a female servant. {{pcm}}; {{de}}. For real, the door and the ear mark this choice.`,
    sw: [
      ['pcm', 'Pierce ear for door serve forever', 'pierce the ear at the door for lifelong service'],
      ['yo', 'Fi ìlu gun etí rẹ mọ́ ilẹ̀kùn', 'pierce his ear with an awl at the door'],
      ['de', 'Durchbohre sein Ohr an der Tür', 'pierce his ear at the door'],
      ['he', 'Velakahta et hamartzea venatata beozno uvadelet', 'take the awl and put it through his ear at the door'],
    ],
  },
  {
    text: `Do not catch a bitter attitude when you set the servant free. Six years of service gave you twice the value of hired labor, and the LORD your God will bless your work. {{pcm}}; {{yo}}. {{he}}; {{de}}. No cap, let the person go without that resentful look. {{jam}}.`,
    sw: [
      ['pcm', 'No vex when free dem after six', 'do not resent freeing them after six years'],
      ['yo', 'Má bínú nígbà tí o bá dá a sílẹ̀', 'do not resent it when you release the person'],
      ['de', 'Sei nicht verdrießlich wenn du ihn freilässt', 'do not be resentful when you set him free'],
      ['he', 'Lo yiksheh veeinekha beshalachakha oto chofshi', 'do not let it seem hard to send him free'],
      ['jam', 'Nuh vex when yuh let dem go', 'do not resent letting them go'],
    ],
  },
  {
    text: `Every firstborn male from herd and flock? Set each one apart for the LORD your God. {{he}}; {{yo}}. Do not put the firstborn ox to work or shear the firstborn sheep. {{pcm}}; {{de}}. Their first place is holy, for real. {{ha}}.`,
    sw: [
      ['pcm', 'First male cow sheep belong God', 'firstborn males of cattle and sheep belong to God'],
      ['yo', 'Ya akọ́bí sí mímọ́ fún Olúwa', 'set the firstborn apart as holy for the LORD'],
      ['de', 'Weihe jedes männliche Erstgeborene dem HERRN', 'dedicate every firstborn male to the LORD'],
      ['he', 'Kol habekhor hazakhar takdish laAdonai Elohekha', 'dedicate every firstborn male to the LORD your God'],
      ['ha', 'Ɗan fari na shanu da tumaki', 'firstborn of cattle and sheep'],
    ],
  },
  {
    text: `Year after year, you and your household gather to eat that firstborn before the LORD your God, in the place he chooses. {{he}}; {{pcm}}. {{yo}}—{{de}}. For real, his chosen place is where the family shares it. {{sw}}.`,
    sw: [
      ['pcm', 'Every year chop am before God', 'eat it before God every year'],
      ['yo', 'Ẹ jẹ ẹ níwájú Olúwa ní ibi tí ó yàn', 'eat it before the LORD in the place he chooses'],
      ['de', 'Jedes Jahr vor dem HERRN dort essen', 'eat there before the LORD each year'],
      ['he', 'Lifnei Adonai Elohekha tokhalenu shana veshana', 'eat it before the LORD your God year by year'],
      ['sw', 'Kila mwaka mbele za Bwana', 'every year before the LORD'],
    ],
  },
  {
    text: `But a firstborn animal that is lame, blind, or has any serious defect does not go on the altar as a sacrifice to the LORD. {{he}}—the blemish changes the rule. {{pcm}}; {{yo}}; {{de}}. No cap, do not offer what is damaged. {{ha}}.`,
    sw: [
      ['pcm', 'No offer lame blind animal God', 'do not offer a lame or blind animal to God'],
      ['yo', 'Má fi ẹranko arọ tàbí afọ́jú rúbọ', 'do not sacrifice a lame or blind animal'],
      ['de', 'Opfere kein lahmes oder blindes Tier', 'do not sacrifice a lame or blind animal'],
      ['he', 'Vekhi yihyeh vo mum piseach o iver', 'if it has a defect, is lame or blind'],
      ['ha', 'Kada a miƙa gurgu ko makaho', 'do not present a lame or blind one'],
    ],
  },
  {
    text: `That blemished animal can be eaten in your towns. {{pcm}}; {{yo}}. The ritually clean and unclean may both eat, like they eat gazelle or deer—{{he}}; {{de}}. Same table access here, for real. {{ig}}.`,
    sw: [
      ['pcm', 'Clean unclean fit chop for town', 'clean and unclean people may eat it in town'],
      ['yo', 'Mímọ́ àti aláìmọ́ jẹ ẹ ní ìlú', 'clean and unclean eat it in town'],
      ['de', 'Reine und Unreine essen es daheim', 'clean and unclean people eat it at home'],
      ['he', 'Bisharekha tokhalenu hatame vehatahor yachdav', 'eat it in your towns, unclean and clean together'],
      ['ig', 'Ndị dị ọcha na ndị adịghị ọcha', 'the clean and the unclean people'],
    ],
  },
  {
    text: `One line stays firm, no cap: do not eat its blood. {{he}}. Pour that blood onto the ground like water—{{pcm}}; {{yo}}; {{de}}. You may eat the animal; its blood stays off the plate. {{fr}}.`,
    sw: [
      ['pcm', 'No chop blood pour am ground', 'do not eat the blood; pour it on the ground'],
      ['yo', 'Má jẹ ẹ̀jẹ̀ tú u sí ilẹ̀', 'do not eat blood; pour it on the ground'],
      ['de', 'Iss das Blut nicht gieß es aus', 'do not eat the blood; pour it out'],
      ['he', 'Rak et damo lo tokhel al haaretz tishpekhenu kamayim', 'do not eat its blood; pour it on the ground like water'],
      ['fr', 'ne mange pas le sang', 'do not eat the blood'],
    ],
  },
];

const paletteWord = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:LORD|God|Adonai|Olúwa|HERR|Elohekha)$/iu.test(token)) return '🙏';
  if (/(?:release|free|freedom|shemittah|ìdásílẹ̀|lómìnira|Erlass|chofshi|blood|ẹ̀jẹ̀|dam|sang)/iu.test(token)) return '🕊️';
  if (/(?:poor|need|aláìní|evyon|Bedürftig|matalauta|debt|gbèsè|Schuld)/iu.test(token)) return '🫶';
  if (/(?:heart|love|obi|levav|zucch|zuciya)/iu.test(token)) return '❤️';
  if (/(?:hand|ọwọ́|yad|give|lend|fún|Gib|leihe|prête)/iu.test(token)) return '🫶';
  if (/(?:year|seven|shanim|shan|ọdún|Jahr|land|earth|ilẹ̀|baaretz)/iu.test(token)) return '🌍';
  if (/(?:sin|wicked|hard|guilt|slave|serve|servant|eved|bọ|bínú)/iu.test(token)) return '🔥';
  if (/(?:listen|hear|voice|look|eye|Tẹ́tí|Höre|shamoa)/iu.test(token)) return '👀';
  if (/(?:bless|promise|bù|segnet|varekh)/iu.test(token)) return '💯';
  return '✨';
};
const decorate = (text) => text.replace(paletteWord, (token) => `${token}${emojiFor(token)}`);
const marker = ([language, phrase, meaning]) => `[[${language}|${decorate(phrase)}|${meaning}]]`;
const lines = rows.map(({ text, sw }, index) => {
  const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  const parts = text.split(/(\{\{[a-z]+\}\})/gu);
  return `${index + 1}|${parts.map((part) => {
    const name = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!name) return decorate(part);
    if (!switches[name]) throw new Error(`Verse ${index + 1}: missing ${name} switch`);
    return marker(switches[name]);
  }).join('')}`;
});
writeFileSync('Deuteronomy/Chapter 15 - Working Draft.md',
  `# Deuteronomy 15 — local editorial draft\n\nSource: saved local Deuteronomy 15. Editorial review in progress; visual review pending. Bracketed switches compile into contextual hover glosses.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${lines.length} verses`);
