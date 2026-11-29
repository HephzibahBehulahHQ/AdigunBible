import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const data = [
  [`If a husband finds something indecent in his wife and sends her away, he gives her a written divorce certificate into her hand. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, this law describes the written dismissal. {{fr}}.`, 'Husband write divorce paper give wife','Ọkọ kọ ìwé ìkọ̀sílẹ̀ fún aya rẹ','Der Mann gibt ihr einen Scheidebrief','Vekhatav lah sefer keritut venatan beyadah','il lui remet un acte de divorce'],
  [`Once she leaves his house, she may become another man's wife. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, her next marriage is part of the case. {{ig}}.`, 'Woman leave house marry another man','Obìnrin kúrò ní ilé fẹ́ ọkùnrin mìíràn','Sie verlässt sein Haus und heiratet erneut','Veyatzah mibeito vehalekhah vehayetah leish acher','Ọ pụtara n’ụlọ wee lụọ nwoke ọzọ'],
  [`If that second husband turns against her and gives her a written divorce, or if he dies, the case keeps moving. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, both paths lead to the next rule. {{ha}}.`, 'Second husband divorce her or die','Ọkọ kejì kọ ọ́ sílẹ̀ tàbí kú','Der zweite Mann scheidet sich oder stirbt','Veseneah haish haacharon vekhatav lah sefer keritut','Miji na biyu ya sake ta ko ya mutu'],
  [`The first husband may not marry her again after that second marriage. The LORD calls that detestable; do not bring sin on the land he gives you—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, no return to that first marriage. {{jam}}.`, 'First husband no take her back','Ọkọ àkọ́kọ́ kò lè tún fẹ́ ẹ','Der erste Mann darf sie nicht zurücknehmen','Lo yukhal baalah harishon lashuv lekachtah','First husband cyaan take her back'],
  [`A newly married man is free from war and public duty for one year. He stays home and brings joy to his new wife—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, give that marriage its first year. {{fr}}.`, 'New husband stay home one year','Ọkọ tuntun dúró nílé fún ọdún kan','Ein frisch Vermählter bleibt ein Jahr daheim','Naki yihyeh leveito shanah echat','il reste chez lui une année entière'],
  [`Do not take either millstone as collateral. That tool grinds a family's food; taking it holds a life in pledge—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, leave their livelihood working. {{ig}}.`, 'No take millstone for loan pledge','Má gba òkúta ọlọ gẹ́gẹ́ bí ìdógò','Nimm keinen Mühlstein als Pfand','Lo yachavol rechayim varechev ki nefesh hu chovel','Anapụla nkume igwe nri dịka ihe ibé'],
  [`If someone kidnaps a fellow Israelite and enslaves or sells that person, the kidnapper must die. Remove that evil from among you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, this is a grave crime. {{ha}}.`, 'Kidnap sell brother thief must die','Ẹni tó jí arákùnrin tà á gbọdọ̀ kú','Wer einen Bruder entführt und verkauft stirbt','Ki yimatze ish gonev nefesh meechav','Mai sace mutum ya sayar da shi ya mutu'],
  [`When a serious skin disease appears, follow carefully everything the Levitical priests teach, just as I commanded them. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, do not improvise their instructions. {{jam}}.`, 'Follow priest rules for skin disease','Tẹ̀lé ìtọ́ni àlùfáà fún àrùn awọ','Befolge bei Hautkrankheit die Priesteranweisung','Hishamer benega hatzaraat lishmor meod','Follow priest instruction fi skin sickness'],
  [`Remember what the LORD your God did to Miriam on the road after you left Egypt. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, keep that story in view. {{fr}}.`, 'Remember wetin God do Miriam','Rántí ohun tí Olúwa ṣe sí Miriamu','Denke an Gottes Handeln an Mirjam','Zakhor et asher asah Adonai Elohekha leMiryam','souviens-toi de Miriam après Égypte'],
  [`When you lend your neighbor something, do not step into that person's house to take collateral. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, wait outside. {{ig}}.`, 'No enter borrower house for pledge','Má wọ ilé olùyá láti gba ìdógò','Betritt nicht das Haus für ein Pfand','Lo tavo el beito laavot avoto','Abanyela n’ụlọ onye ji gị ụgwọ'],
  [`Stand outside; the borrower brings the pledge out to you. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the lender does not go searching inside. {{ha}}.`, 'Stand outside borrower bring pledge','Dúró síta kí olùyá mú ìdógò wá','Bleib draußen der Schuldner bringt das Pfand','Bachutz taamod vehaish yotzi eleikha et haavot','Ka tsaya waje mai bashi ya fito'],
  [`If the borrower is poor, do not sleep while holding that person's pledged garment. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the poor neighbor needs it overnight. {{jam}}.`, 'Poor person pledge no keep overnight','Má pa aṣọ olùyá aláìní mọ́ lálẹ́','Behalte das Pfand des Armen nicht über Nacht','Veim ish ani hu lo tishkav baavoto','Poor neighbor need garment fi night'],
  [`Give that pledge back by sunset so the person can sleep in their own cloak and bless you. The LORD your God counts that as right—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, return it on time. {{fr}}.`, 'Return cloak by sunset for sleep','Dá aṣọ padà ní ìwọ̀ oòrùn fún oorun','Gib den Mantel vor Sonnenuntergang zurück','Hashev tashiv lo et haavot kevo hashemesh','rends le manteau avant le coucher du soleil'],
  [`Do not exploit a poor hired worker, whether a fellow Israelite or a foreigner living in your towns. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the rule protects both. {{ig}}.`, 'No cheat poor worker local foreign','Má ni òṣìṣẹ́ aláìní lára ará tàbí àlejò','Beute arme Arbeiter aus Israel oder Fremde nicht','Lo taashok sakhir ani veevyon','Emegbula onye ọrụ ogbenye ma ọbịa'],
  [`Pay the worker that day before the sun goes down. The wage is needed; if the worker cries to the LORD against you, the sin is yours—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, do not delay pay. {{ha}}.`, 'Pay worker today before sun go down','San owó òṣìṣẹ́ kí oòrùn tó wọ̀','Zahle den Arbeiter vor Sonnenuntergang aus','Beyomo titen sekharo velo tavo alav hashemesh','Biya ma’aikaci kafin rana ta faɗi'],
  [`Parents are not executed for their children's sins, nor children for their parents'. Each person answers for their own offense—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, guilt is personal. {{jam}}.`, 'No kill parent for child sin','Má pa òbí nítorí ẹ̀ṣẹ̀ ọmọ','Töte Eltern nicht wegen Kinderschuld','Lo yumtu avot al banim uvanim lo yumtu al avot','Each person answer fi dem own sin'],
  [`Do not twist justice against a foreigner or an orphan, and do not take a widow's garment as collateral. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, protect those with less power. {{es}}.`, 'No bend justice for stranger orphan','Má yí ìdájọ́ àlejò àti ọmọ aláìní padà','Beuge Recht für Fremde und Waisen nicht','Lo tateh mishpat ger yatom velo tachavol beged almanah','no tuerzas justicia contra extranjero y huérfano'],
  [`Remember: you were enslaved in Egypt, and the LORD your God redeemed you. That is why I command this care—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, let memory shape justice. {{sw}}.`, 'Remember God free una from Egypt','Rántí pé Olúwa rà yín padà láti Ejibiti','Denk daran Gott erlöste euch aus Ägypten','Vezakharta ki eved hayita bemitzrayim vayifdekha Adonai','kumbuka Mungu alikukomboa kutoka Misri'],
  [`Harvesting your field and leave a sheaf behind? Do not go back for it. It belongs to the foreigner, orphan, and widow, and the LORD may bless your work—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, leave that grain for them.`, 'Leave forgotten grain for needy people','Fi ìdì ọkà tí o gbàgbé sílẹ̀','Lass die vergessene Garbe für Bedürftige','Veshakhakhta omer basadeh lo tashuv lekachto'],
  [`When you beat the olives from your trees, do not sweep the branches a second time. Leave what remains for the foreigner, orphan, and widow—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, let them gather it.`, 'Leave leftover olives for needy people','Fi olifi tó kù fún aláìní','Lass übrige Oliven für Bedürftige stehen','Ki tachbot zeytekha lo tefaer acharekha'],
  [`When you gather grapes, do not return to strip the vineyard bare. The rest is for the foreigner, orphan, and widow—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, leave a harvest for them.`, 'Leave leftover grapes for needy people','Fi èso àjàrà tó kù fún aláìní','Lass übrige Trauben für Bedürftige hängen','Ki tivtzor karmekha lo teolel acharekha'],
  [`Remember again that you were enslaved in Egypt. That memory is why this command lands here—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, do not forget the people who need the leftovers.`, 'Remember una slavery for Egypt','Rántí pé ẹrú ni yín ní Ejibiti','Denkt an eure Knechtschaft in Ägypten','Vezakharta ki eved hayita beeretz mitzrayim'],
];

// Place the switches in the verse's sequence of actions, not as an appended
// block of parallel paraphrases. Hover meanings still need language review.
const woven = [
  `If a husband finds the stated indecency and dismisses his wife, {{he}}: {{pcm}}, {{yo}}, {{de}}. The certificate goes into her hand, for real. {{fr}}.`,
  `After that, {{he}}; {{pcm}}, {{yo}}, {{de}}. She may leave and marry another man, no cap. {{ig}}.`,
  `Then if {{he}}—{{pcm}}, {{yo}}, {{de}}—or the second husband dies, the case moves to its next rule, seriously. {{ha}}.`,
  `The first husband {{he}}: {{pcm}}, {{yo}}, {{de}}. The LORD calls taking her back after that second marriage detestable; do not load sin onto his land, for real. {{jam}}.`,
  `For a new husband, {{he}}: {{pcm}}, {{yo}}, {{de}}. No war or public duty for one year; let him bring joy to his wife, no cap. {{fr}}.`,
  `A family's millstones keep food coming, so {{he}}: {{pcm}}, {{yo}}, {{de}}. Taking either as a pledge is taking a life in pledge, seriously. {{ig}}.`,
  `If someone kidnaps a fellow Israelite and enslaves or sells them, {{he}}. {{pcm}}; {{yo}}, {{de}}. The kidnapper dies; remove that evil, seriously. {{ha}}.`,
  `With serious skin disease, {{he}}: {{pcm}}, {{yo}}, {{de}}. Follow all the Levitical priests teach, exactly as commanded, for real. {{jam}}.`,
  `On the Egypt road, {{he}}. {{pcm}}; {{yo}}, {{de}}. Remember what the LORD did to Miriam, no cap. {{fr}}.`,
  `When you make a loan, {{he}}: {{pcm}}, {{yo}}, {{de}}. Do not enter the borrower's house for collateral, for real. {{ig}}.`,
  `Instead, {{he}}; {{pcm}}, {{yo}}, {{de}}. The borrower brings the pledge out while you wait outside, no cap. {{ha}}.`,
  `If that borrower is poor, {{he}}: {{pcm}}, {{yo}}, {{de}}. They need their garment at night, seriously. {{jam}}.`,
  `So {{he}}—{{pcm}}, {{yo}}, {{de}}. Return the cloak by sunset so they can sleep and bless you; the LORD counts it right, for real. {{fr}}.`,
  `For a poor hired worker, {{he}}: {{pcm}}, {{yo}}, {{de}}. Whether local or foreign in your town, do not exploit them, seriously. {{ig}}.`,
  `Pay on time: {{he}}; {{pcm}}, {{yo}}, {{de}}. They need that wage today; if they cry to the LORD over your delay, the sin is yours, for real. {{ha}}.`,
  `The rule for guilt is {{he}}: {{pcm}}, {{yo}}, {{de}}. Parents and children answer for their own offenses, not one another's, no cap. {{jam}}.`,
  `For a foreigner, orphan, or widow, {{he}}: {{pcm}}, {{yo}}, {{de}}. Do not bend justice or seize a widow's garment as collateral, seriously. {{es}}.`,
  `Remember {{he}}—{{pcm}}, {{yo}}, {{de}}. The LORD redeemed you from Egypt's slavery; that memory must shape this care, for real. {{sw}}.`,
  `At harvest, if you forget a sheaf, {{he}}: {{pcm}}, {{yo}}, {{de}}. Leave it for the foreigner, orphan, and widow; the LORD can bless your work, no cap.`,
  `When you beat olives, {{he}}: {{pcm}}, {{yo}}, {{de}}. Do not go back over the branches; leave the rest for the foreigner, orphan, and widow, for real.`,
  `When you gather grapes, {{he}}: {{pcm}}, {{yo}}, {{de}}. Do not strip the vineyard again; the rest belongs to the foreigner, orphan, and widow, no cap.`,
  `One more time, {{he}}: {{pcm}}, {{yo}}, {{de}}. You were enslaved in Egypt; that is why this command stands, for real.`,
];
if (woven.length !== data.length) throw new Error('One woven template is required per verse');
data.forEach((row, index) => { row[0] = woven[index]; });

const refined = new Map([
  [1, {text: `If {{pcm}}, {{yo}}; {{he}}, {{de}}. The written dismissal goes into her hand, for real. {{fr}}.`,
    sw: [['pcm','e find indecency for wife','he finds something indecent concerning his wife'],['yo','ó kọ ìwé ìkọ̀sílẹ̀ fún un','he writes her a divorce certificate'],['he','sefer keritut venatan beyadah','a divorce certificate put in her hand'],['de','und entlässt sie aus dem Haus','and sends her out of the house']] }],
  [2, {text: `After {{yo}}, {{he}}—{{pcm}}; {{de}}. Her next marriage is part of this case, no cap. {{ig}}.`,
    sw: [['yo','ó jáde kúrò ní ilé','she leaves the house'],['he','Veyatzah mibeito vehalekhah vehayetah leish acher','she leaves his house and becomes another man’s wife'],['pcm','she fit marry another man','she may marry another man'],['de','nach dem Weggehen von dort','after departing from there']] }],
  [3, {text: `If {{he}}, {{de}}, or {{yo}}—{{pcm}}. Either divorce or death leads to the next rule, seriously. {{ha}}.`,
    sw: [['he','Veseneah haish haacharon vekhatav lah','the later husband hates her and writes her a certificate'],['de','mit einem Scheidebrief entlassen','sent away with a divorce certificate'],['yo','tàbí kí ó kú','or he dies'],['pcm','second husband fit divorce her','the second husband may divorce her']] }],
  [4, {text: `After {{pcm}}, {{he}}; {{yo}}, and {{de}}. The first husband cannot take her back, no cap. {{jam}}.`,
    sw: [['pcm','after she don marry again','after she has married again'],['he','Lo yukhal baalah harishon lashuv lekachtah','her first husband may not take her back'],['yo','Olúwa kórìíra ìṣe yẹn','the LORD detests that act'],['de','bringt keine Sünde über das Land','do not bring sin upon the land']] }],
  [5, {text: `For the newlywed, {{he}}: {{pcm}}, {{de}}, so {{yo}}. Let that first year bring his wife joy, for real. {{fr}}.`,
    sw: [['he','Naki yihyeh leveito shanah echat','he is free at home for one year'],['pcm','new husband no go war','a new husband does not go to war'],['de','kein öffentlicher Dienst in diesem Jahr','no public duty during this year'],['yo','yóò mú aya rẹ̀ yọ̀','he will bring his wife joy']] }],
  [6, {text: `For a loan, {{he}} {{de}}. {{pcm}}; {{yo}}. Leave the family's food-making tools, seriously. {{ig}}.`,
    sw: [['he','Lo yachavol rechayim varechev','do not take either millstone as collateral'],['de','als Pfand für Schulden','as a pledge for a debt'],['pcm','family dey grind food with am','the family grinds food with it'],['yo','ìgbésí ayé ni o ń gba','you would be taking a livelihood']] }],
  [7, {text: `If {{he}}, {{pcm}}, then {{yo}}; {{de}}. Kidnapping a fellow Israelite is a capital crime, seriously. {{ha}}.`,
    sw: [['he','Ki yimatze ish gonev nefesh meechav','if a man is caught stealing one of his kin'],['pcm','e sell am or enslave am','he sells or enslaves the person'],['yo','ajínigbé náà yóò kú','the kidnapper shall die'],['de','entfernt das Böse aus eurer Mitte','remove evil from among you']] }],
  [8, {text: `With a serious skin disease, {{he}}: {{de}}, {{pcm}}, {{yo}}. Follow their instructions carefully, no cap. {{jam}}.`,
    sw: [['he','Hishamer benega hatzaraat lishmor meod','be very careful concerning the skin disease'],['de','die levitischen Priester lehren','the Levitical priests teach'],['pcm','follow wetin priests teach una','follow what the priests teach you'],['yo','gẹ́gẹ́ bí mo ti pàṣẹ','as I commanded']] }],
  [9, {text: `On the road {{pcm}}, {{he}}: {{yo}}, {{de}}. Keep Miriam's story in view, for real. {{fr}}.`,
    sw: [['pcm','after una comot from Egypt','after you left Egypt'],['he','Zakhor et asher asah Adonai Elohekha leMiryam','remember what the LORD your God did to Miriam'],['yo','rántí Miriamu ní ọ̀nà','remember Miriam on the road'],['de','haltet diese Erinnerung wach','keep this memory alive']] }],
  [10, {text: `When {{de}}, {{he}}. {{pcm}}; {{yo}}. Do not cross that doorway for a pledge, no cap. {{ig}}.`,
    sw: [['de','wenn du ihm etwas leihst','when you lend something to him'],['he','Lo tavo el beito laavot avoto','do not enter his house to take a pledge'],['pcm','borrower house no be your own','the borrower’s home is not yours'],['yo','dúró síta fún ìdógò','wait outside for collateral']] }],
  [11, {text: `Instead, {{he}}: {{yo}} while {{pcm}}; {{de}}. The lender waits outside, for real. {{ha}}.`,
    sw: [['he','Bachutz taamod vehaish yotzi eleikha et haavot','stand outside and the borrower brings you the pledge'],['yo','ìwọ yóò dúró níta','you shall stand outside'],['pcm','borrower carry pledge come meet you','the borrower brings the pledge to you'],['de','er bringt es selbst heraus','he brings it out himself']] }],
  [12, {text: `If {{pcm}}, {{he}}; {{yo}}, {{de}}. That poor neighbor needs their garment overnight, seriously. {{jam}}.`,
    sw: [['pcm','poor neighbor need that cloak','the poor neighbor needs that cloak'],['he','Veim ish ani hu lo tishkav baavoto','if he is poor, do not sleep with his pledge'],['yo','má fi aṣọ rẹ sùn','do not sleep while holding his garment'],['de','das Pfand bleibt nicht über Nacht','the pledge must not stay overnight']] }],
  [13, {text: `By sunset, {{he}} so {{pcm}} and {{yo}}; {{de}}. Return the cloak on time, for real. {{fr}}.`,
    sw: [['he','Hashev tashiv lo et haavot kevo hashemesh','return the pledge to him at sunset'],['pcm','person sleep with own cloak','the person sleeps in their own cloak'],['yo','yóò súre fún ọ','they will bless you'],['de','vor dem HERRN gilt es als gerecht','the LORD counts this as righteousness']] }],
  [14, {text: `For a worker, {{he}}. {{pcm}} {{yo}}—{{de}}. Neither local nor foreign poor laborers may be exploited, seriously. {{ig}}.`,
    sw: [['he','Lo taashok sakhir ani veevyon','do not exploit a poor hired worker'],['pcm','local worker or foreigner too','both local worker and foreigner'],['yo','ní àwọn ìlú yín','in your towns'],['de','kein Lohnraub am Bedürftigen','no wage theft from the needy']] }],
  [15, {text: `Pay promptly: {{he}} because {{pcm}}. If {{yo}}, {{de}}. Their needed wage cannot wait, for real. {{ha}}.`,
    sw: [['he','Beyomo titen sekharo velo tavo alav hashemesh','pay the wage that day before sunset'],['pcm','worker need dat pay today','the worker needs that pay today'],['yo','bí ó ké pe Olúwa','if they cry out to the LORD'],['de','die Schuld fällt auf dich','the guilt falls on you']] }],
  [16, {text: `For punishment, {{he}}; {{pcm}}. {{yo}}—{{de}}. Each person answers for their own offense, no cap. {{jam}}.`,
    sw: [['he','Lo yumtu avot al banim','parents must not die for children'],['pcm','pikin no die for parent sin','children must not die for a parent’s sin'],['yo','olúkúlùkù yóò kú fún ẹ̀ṣẹ̀ tirẹ̀','each person dies for their own sin'],['de','nicht für fremde Schuld','not for another person’s guilt']] }],
  [17, {text: `At court, {{he}}—{{pcm}}. And for a widow, {{yo}} {{de}}. Protect those with less power, seriously. {{es}}.`,
    sw: [['he','Lo tateh mishpat ger yatom','do not pervert justice for foreigner or orphan'],['pcm','no cheat stranger or orphan','do not cheat the foreigner or orphan'],['yo','má gba aṣọ opó','do not take a widow’s garment'],['de','nicht als Pfand nehmen','do not take it as collateral']] }],
  [18, {text: `Remember {{he}} and how {{pcm}}—{{yo}}. {{de}}. Let Egypt's slavery shape your justice, for real. {{sw}}.`,
    sw: [['he','Vezakharta ki eved hayita bemitzrayim','remember you were a slave in Egypt'],['pcm','God don free una','God has set you free'],['yo','Olúwa rà yín padà','the LORD redeemed you'],['de','deshalb gilt dieses Gebot','therefore this command applies']] }],
  [19, {text: `When {{he}}, {{pcm}}—{{de}}—so {{yo}}. Leave that forgotten sheaf for the foreigner, orphan, and widow, no cap.`,
    sw: [['he','Veshakhakhta omer basadeh lo tashuv lekachto','if you forget a sheaf in the field, do not return for it'],['pcm','leave am for stranger orphan widow','leave it for the foreigner, orphan, and widow'],['de','die Garbe bleibt auf dem Feld','the sheaf remains in the field'],['yo','kí Olúwa bù kún iṣẹ́ rẹ','so the LORD blesses your work']] }],
  [20, {text: `When {{he}}, {{pcm}}. {{yo}} {{de}}. Let the foreigner, orphan, and widow gather the rest, for real.`,
    sw: [['he','Ki tachbot zeytekha lo tefaer acharekha','when beating your olives, do not revisit the branches'],['pcm','no sweep tree second time','do not sweep the tree a second time'],['yo','fi tó kù sílẹ̀','leave what remains'],['de','für Fremde Waisen und Witwen','for foreigners, orphans, and widows']] }],
  [21, {text: `At the grape harvest, {{he}}; {{pcm}}. {{yo}} {{de}}. The rest belongs to those with less, no cap.`,
    sw: [['he','Ki tivtzor karmekha lo teolel acharekha','when gathering your vineyard, do not glean after yourself'],['pcm','no strip grape vine again','do not strip the grapevine again'],['yo','fi èso tó kù sílẹ̀','leave the remaining fruit'],['de','für Fremde Waisen und Witwen','for foreigners, orphans, and widows']] }],
  [22, {text: `One more time, {{he}}: {{pcm}}. {{yo}}; {{de}}. That memory is why this command stands, for real.`,
    sw: [['he','Vezakharta ki eved hayita beeretz mitzrayim','remember that you were a slave in Egypt'],['pcm','una be slave for Egypt','you were slaves in Egypt'],['yo','ẹ má ṣe gbàgbé rẹ','do not forget it'],['de','darum gebiete ich euch dies','therefore I command you this']] }],
]);
const extras = {fr:new Set([1,5,9,13]),ig:new Set([2,6,10,14]),ha:new Set([3,7,11,15]),jam:new Set([4,8,12,16]),es:new Set([17]),sw:new Set([18])};
const meanings = [
  'the husband gives his wife a written divorce certificate',
  'she leaves and may marry another man',
  'the second husband divorces her or dies',
  'the first husband may not marry her again',
  'a new husband stays home for one year',
  'do not take a millstone as collateral',
  'kidnapping and selling a fellow Israelite is a capital crime',
  'follow the priests’ directions about serious skin disease',
  'remember what the LORD did to Miriam',
  'the lender must not enter the borrower’s house for a pledge',
  'the lender waits outside while the borrower brings the pledge',
  'do not keep a poor person’s pledged garment overnight',
  'return the cloak by sunset so its owner can sleep in it',
  'do not exploit a poor worker, local or foreign',
  'pay a needy worker the same day before sunset',
  'parents and children answer for their own sins',
  'do not deny justice to foreigners or orphans or take a widow’s cloak',
  'remember the LORD redeemed you from slavery in Egypt',
  'leave forgotten sheaves for the foreigner, orphan, and widow',
  'leave remaining olives for the foreigner, orphan, and widow',
  'leave remaining grapes for the foreigner, orphan, and widow',
  'remember you were enslaved in Egypt',
];
if (meanings.length !== data.length) throw new Error('One contextual gloss meaning is required per verse');
const rows = data.map(([text, pcm, yo, de, he, extra], index) => {
  const verse = index + 1;
  const language = Object.entries(extras).find(([, verses]) => verses.has(verse))?.[0];
  const meaning = meanings[index];
  const custom = refined.get(verse);
  if (custom) return {text: custom.text, sw: [...custom.sw, ...(language ? [[language, extra, meaning]] : [])]};
  return {text,sw:[['pcm',pcm,meaning],['yo',yo,meaning],['de',de,meaning],['he',he,meaning],...(language?[[language,extra,meaning]]:[])]};
});
saveDeuteronomyDraft(24, rows);
