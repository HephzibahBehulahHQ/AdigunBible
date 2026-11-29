// Source: saved bible.zip/bible/Nehemiah/Chapter 10.txt (39 verses).
// The signatory lists are drawn directly from the saved source to preserve names.
import { readFileSync } from 'node:fs';
const source = readFileSync(new URL('./Chapter 10.txt', import.meta.url), 'utf8');
const verses = [...source.matchAll(/^Nehemiah 10:(\d+) -->\s*(.+?)\s*$/gmu)].map((m) => m[2]);
if (verses.length !== 39) throw new Error(`Nehemiah 10 source has ${verses.length}/39 verses`);
const r = (text, pcm, yo, de, he, ...extra) => ({ text: text.replaceAll('’', "'"), sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [];
const add = (...args) => rows.push(r(...args));

add(`First on the sealed covenant stood Nehemiah the governor, Hachaliah's son, and Zidkijah. The governor's name opens the list—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{fr}}.`,
  ['Nehemiah seal di covenant with Zidkijah', 'Nehemiah sealed the covenant with Zidkijah'], ['Nehẹmíà ọmọ Hakalia wà nínú májẹ̀mú', 'Nehemiah son of Hachaliah is in the covenant'], ['Nehemia und Zidkija besiegelten den Bund', 'Nehemiah and Zidkijah sealed the covenant'], ['נחמיה בן חכליה וצדקיה חתמו באמנה', 'Nehemiah son of Hachaliah and Zidkijah signed the pledge'], ['fr','Néhémie et Sédécias scellèrent l’engagement','Nehemiah and Zidkijah sealed the pledge']);

const namesFor = (v) => {
  let line = verses[v - 1].replace(/: these were the priests\.?$/iu, '').replace(/[.;,]\s*$/u, '');
  line = line.replace(/^And their brethren,\s*/iu, '').replace(/^The chief of the people;\s*/iu, '').replace(/^And\s+/iu, '');
  const names = line.split(/,\s*/u).map((x) => x.trim()).filter(Boolean);
  if (!names.length || names.some((x) => !/^[A-Z][A-Za-z]+$/u.test(x))) throw new Error(`Nehemiah 10:${v} could not parse names: ${JSON.stringify(names)}`);
  return names;
};
const signerRows = (v, names, group, extra = null) => {
  const first = names[0];
  const lead = v === 10 ? 'Their fellow Levites sign next:' : {
    priest: ['The priestly signatures continue:', 'Next on the priestly roll:', 'The covenant names another priestly line:', 'The priestly record carries on:'],
    levite: ['The Levite signatures continue:', 'Next among the Levites:', 'The Levite roll names:', 'More Levite names follow:'],
    chief: ['The community chiefs sign on:', 'Next on the chiefs’ roll:', 'The leaders’ names continue:', 'The covenant lists these chiefs:'],
  }[group][v % 4];
  const nameText = names.join(', ');
  const p = [`${first} name dey for di seal list`, `dem write ${first} for dis covenant roll`, `${first} join di names wey seal am`, `di pledge list carry ${first} name`][v % 4];
  const y = [`orúkọ ${first} wà nínú àkọsílẹ̀ yìí`, `${first} tún wà lára àwọn tó fi èdìdì`, `àkọsílẹ̀ májẹ̀mú tún dárúkọ ${first}`, `orúkọ ${first} tẹ̀síwájú nínú ìlà yìí`][v % 4];
  const d = [`auch ${first} steht auf der Liste`, `der Name ${first} folgt im Bund`, `${first} gehört zu diesen Unterzeichnern`, `das Verzeichnis nennt nun ${first}`][v % 4];
  const h = [`גם ${first} נזכר ברשימת החותמים`, `שמו של ${first} מופיע בברית הזאת`, `${first} נמנה עם החותמים כאן`, `ברשימה הזאת כתוב גם ${first}`][v % 4];
  const extras = extra ? [extra] : [];
  add(`${lead} ${nameText}. {{pcm}}; {{yo}}; {{de}}; {{he}}${extras.length ? `; {{${extra[0]}}}` : ''}.`,
    [p, `${first} appears in the sealed list`], [y, `${first} is named in the covenant`], [d, `${first} appears among the signatories`], [h, `${first} is recorded among those who sealed`], ...extras);
};
const initialExtras = {
  2:['ig','aha Seraiah dị na ndekọ a','Seraiah’s name is in this record'],
  3:['ha','sunan Pashur yana cikin jerin','Pashur’s name is on the list'],
  4:['jam','Hattush name deh pon di list','Hattush’s name is on the list'],
  5:['fr','Harim figure dans cette liste','Harim appears in this list'],
  6:['ig','aha Daniel dị na ndekọ a','Daniel’s name is in this record'],
  7:['ha','sunan Meshullam yana cikin jerin','Meshullam’s name is on the list'],
  8:['jam','Maaziah name deh pon di list','Maaziah’s name is on the list'],
};
for (let v = 2; v <= 8; v += 1) signerRows(v, namesFor(v), 'priest', initialExtras[v]);
add(`The Levites signed too: Jeshua son of Azaniah, Binnui from Henadad's sons, and Kadmiel. Their family ties are kept in the record—{{pcm}}; {{yo}}; {{de}}; {{he}}.`,
  ['Levites Jeshua Binnui and Kadmiel sign', 'the Levites Jeshua, Binnui, and Kadmiel signed'], ['Jéṣúà ọmọ Asania wà lára wọn', 'Jeshua son of Azaniah was among them'], ['Binnui stammte von Henadads Söhnen ab', 'Binnui descended from Henadad’s sons'], ['ישוע בן עזניה ובנוי וקדמיאל מן הלוים', 'Jeshua son of Azaniah, Binnui, and Kadmiel were Levites']);
for (let v = 10; v <= 13; v += 1) signerRows(v, namesFor(v), 'levite');
for (let v = 14; v <= 27; v += 1) signerRows(v, namesFor(v), 'chief');
if (rows.length !== 27) throw new Error(`Nehemiah 10 signer rows: ${rows.length}/27`);

add(`The rest of the people joined: priests, Levites, gatekeepers, singers, Temple servants, and everyone who had separated from the peoples of the lands to follow God's Law. Their wives, sons, and daughters who could understand stood with them—{{pcm}}; {{yo}}; {{de}}; {{he}}.`,
  ['men women children join di law pledge', 'men, women, and children joined the Law pledge'], ['àwọn obìnrin àti ọmọ tó lóye wà pẹ̀lú', 'the women and children who understood were with them'], ['auch Frauen Söhne und Töchter mit Einsicht', 'also wives, sons, and daughters with understanding'], ['נשים בנים ובנות כל יודע מבין הצטרפו', 'wives, sons, and daughters who understood joined']);
add(`They stood with their leading brothers and bound themselves by oath and its curse: they would walk in God's Law given through Moses, and keep every command, judgment, and statute of the LORD their Lord—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{fr}}.`,
  ['dem swear oath to obey God law', 'they swore an oath to obey God’s Law'], ['wọ́n búra láti pa òfin Ọlọ́run mọ́', 'they swore to keep God’s Law'], ['sie schworen Gottes Gebote und Satzungen zu halten', 'they swore to keep God’s commands and statutes'], ['נכנסו בשבועה לשמור תורת האלהים', 'they entered an oath to keep God’s Law'], ['fr','ils jurèrent de suivre la loi de Dieu','they swore to follow God’s Law']);
add(`“We will not give our daughters to the peoples of the land, and we will not take their daughters for our sons”—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{ig}}.`,
  ['we no give daughters or take dia daughters', 'we will not give daughters or take their daughters'], ['a kò ní fi ọmọbìnrin wa fún wọn', 'we will not give our daughters to them'], ['wir nehmen ihre Töchter nicht für unsere Söhne', 'we will not take their daughters for our sons'], ['לא נתן בנתינו ולא נקח בנתיהם לבנינו', 'we will not give our daughters or take theirs for our sons'], ['ig','anyị agaghị enye ha ụmụ anyị nwanyị','we will not give them our daughters']);
add(`“If the peoples of the land bring goods or food to sell on a Sabbath or holy day, we will not buy. We will leave the seventh year fallow and release every debt”—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{ha}}.`,
  ['we no buy for Sabbath or holy day', 'we will not buy on Sabbath or a holy day'], ['a kò ní rà ní ọjọ́ ìsinmi', 'we will not buy on the Sabbath'], ['im siebten Jahr lassen wir Feld und Schulden ruhen', 'in the seventh year we let field and debts rest'], ['בשבת וביום קדש לא נקנה ונעזב השנה השביעית', 'on Sabbath and holy day we will not buy and will leave the seventh year'], ['ha','ba za mu saya a ranar Asabar ba','we will not buy on the Sabbath']);
add(`We also committed ourselves to give one-third of a shekel each year for service in our God's house—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{jam}}.`,
  ['every year we give one third shekel', 'each year we give one-third of a shekel'], ['ọdún kọ̀ọ̀kan a fún ní ìdámẹ́ta ṣékélì', 'each year we give a third of a shekel'], ['jährlich zahlen wir ein Drittel Schekel', 'yearly we pay one-third of a shekel'], ['שלישית השקל בשנה לעבודת בית אלהינו', 'one-third shekel yearly for the work of our God’s house'], ['jam','wi gi one third shekel every year','we give a third of a shekel each year']);
add(`That support covered the bread set before God, the regular grain and burnt offerings, Sabbath and new-moon offerings, appointed feasts, holy gifts, sin offerings for Israel's atonement, and all the work of God's house—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{es}}.`,
  ['di money cover bread offerings and temple work', 'the money covered bread, offerings, and Temple work'], ['ó bo oúnjẹ mímọ́ àti ẹbọ ètùtù', 'it covered holy bread and atonement offerings'], ['für Schaubrot Opfer Sabbate und Feste', 'for showbread, offerings, Sabbaths, and feasts'], ['ללחם המערכת ולמנחות ולעולות ולכל עבודת הבית', 'for showbread, grain and burnt offerings, and all the house work'], ['es','para las ofrendas y el servicio del templo','for offerings and Temple service']);
add(`Priests, Levites, and people cast lots by ancestral house for the wood offering. At set times each year, they would bring wood to God's house to burn on the LORD's altar, just as the Law said—{{pcm}}; {{yo}}; {{de}}; {{he}}.`,
  ['dem cast lots for altar wood every year', 'they cast lots for altar wood each year'], ['wọ́n ṣẹ́ kèké fún igi pẹpẹ', 'they cast lots for altar wood'], ['jährlich bringen die Familien Holz zum Altar', 'each year families bring wood to the altar'], ['הפילו גורלות על קרבן העצים שנה בשנה', 'they cast lots for the wood offering year by year']);
add(`Year by year, we would bring the first produce of our soil and the first fruit of every tree to the LORD's house—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{fr}}.`,
  ['we bring first fruits every year', 'we bring firstfruits every year'], ['a mú àkọ́so ilẹ̀ àti èso igi wá', 'we bring the first produce of land and trees'], ['jährlich bringen wir die ersten Früchte', 'yearly we bring the first fruits'], ['נביא בכורי אדמתנו ופרי כל עץ', 'we bring the first produce of our land and every tree'], ['fr','nous apportons les premiers fruits chaque année','we bring the first fruits every year']);
add(`We would fulfill the Law's duty concerning our firstborn sons and cattle, and bring the firstborn animals of our herds and flocks to the priests serving in God's house—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{ig}}.`,
  ['we follow law for firstborn sons and animals', 'we follow the Law concerning firstborn sons and animals'], ['a mú ojúṣe àkọ́bí àwọn ọmọ wa ṣẹ', 'we fulfill the duty concerning our firstborn sons'], ['für erstgeborene Söhne erfüllen wir das Gesetz', 'for firstborn sons we fulfill the Law'], ['נקיים מצות בכור בנינו ובהמתנו', 'we fulfill the firstborn command for our sons and cattle'], ['ig','anyị ga-eme iwu banyere ọkpara','we obey the Law concerning firstborn sons']);
add(`We would bring the first of our dough, our contributions, fruit from every kind of tree, wine, and oil to the priests in the chambers of God's house. We would give field tithes to the Levites, who collect them in the towns where we farm—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{ha}}.`,
  ['we bring first dough wine oil and tithes', 'we bring first dough, wine, oil, and tithes'], ['a mú àkọ́so ìyẹ̀fun ọtí àti òróró', 'we bring first dough, wine, and oil'], ['die Leviten erhalten den Zehnten auf dem Land', 'the Levites receive the tithe in the countryside'], ['ראשית עריסותינו ויין ושמן נביא לכהנים', 'we bring first dough, wine, and oil to the priests'], ['ha','za mu kawo amfanin farko ga firistoci','we will bring first produce to the priests']);
add(`An Aaron-descended priest would be with the Levites as they received the tithes. The Levites would then bring a tithe of those tithes to God's house, into the treasury chambers—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{jam}}.`,
  ['Levites bring tithe from tithe to storehouse', 'Levites bring the tithe of tithes to the storehouse'], ['àwọn Léfì mú ìdámẹ́wàá nínú ìdámẹ́wàá', 'the Levites bring a tithe from the tithe'], ['ein Priester aus Aarons Linie ist dabei', 'a priest from Aaron’s line is present'], ['הלוים יעלו מעשר מן המעשר לאוצר', 'the Levites bring a tithe of the tithe to the storehouse'], ['jam','di Levites carry tithe go store room','the Levites carry the tithe to the storeroom']);
add(`Israel's people and the Levites would bring grain, new wine, and oil to the chambers holding the sanctuary vessels, where the priests, gatekeepers, and singers served. “We will not abandon the house of our God”—{{pcm}}; {{yo}}; {{de}}; {{he}}; {{sw}}.`,
  ['we no go abandon God house', 'we will not abandon God’s house'], ['a kò ní kọ ilé Ọlọ́run wa sílẹ̀', 'we will not abandon our God’s house'], ['wir vernachlässigen das Haus unseres Gottes nicht', 'we will not neglect our God’s house'], ['לא נעזב את בית אלהינו', 'we will not abandon the house of our God'], ['sw','hatutaiacha nyumba ya Mungu wetu','we will not abandon the house of our God']);

if (rows.length !== 39) throw new Error(`Nehemiah 10 has ${rows.length}/39 verses`);
export default rows;
