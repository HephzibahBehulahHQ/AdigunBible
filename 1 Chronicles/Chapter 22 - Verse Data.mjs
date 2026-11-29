// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 22.txt.
// Preserve David's speech, the LORD's quoted promise, all quantities, and the temple preparation.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const rows = [
  r(`David said, “{{pcm}}. Here is {{yo}} for Israel; {{de}}. {{he}}.” He named the place for worship.`,
    ['Dis na God house','this is God’s house'], ['pẹpẹ ẹbọ sísun náà','the altar of burnt offering'], ['das Haus des Herrn','the house of the LORD'], ['mizbeach haolah leYisrael hu','this is Israel’s burnt offering altar']),
  r(`David gathered {{yo}} and appointed masons. {{pcm}} for God's house; {{de}}. {{he}}.`,
    ['Dem cut di stones','they cut the stones'], ['àwọn àlejò inú ilẹ̀ Ísírẹ́lì','the foreigners in the land of Israel'], ['behauene Steine dafür vorbereitet','prepared cut stones for it'], ['David hekin avanim habayit','David prepared stones for the house']),
  r(`He stockpiled {{pcm}} for nails on the gate doors and their fittings. Bronze was {{yo}}; {{de}}. {{he}}. The supply was massive.`,
    ['iron plenty plenty there','iron in great abundance'], ['púpọ̀ tí kò ṣeé kà','so much it could not be counted'], ['Nägel für Tore und Fugen','nails for gates and joints'], ['nechoshet larov ein mishkal','bronze in abundance without weight']),
  r(`The cedar pile kept growing. {{pcm}} to David from {{yo}}; {{de}}. {{he}}.`,
    ['Dem bring plenty cedar','they brought much cedar'], ['Sídónì àti Tírè náà','Sidon and Tyre'], ['Zedernholz in großer Menge','cedar wood in great quantity'], ['etz arazim larov leDavid','abundant cedar wood for David']),
  r(`David said, “Solomon my son {{pcm}}, while the LORD's house must be {{yo}} and known with glory through every land. {{de}}; {{he}}.” So he prepared abundantly before his death.`,
    ['still young and tender','was still young and tender'], ['ilé ńlá tí ó lẹ́wà','a magnificent house'], ['in allen Ländern berühmt','famous in all lands'], ['David hekin larov lifnei moto','David prepared abundantly before his death']),
  r(`David called Solomon and {{pcm}}: build {{yo}}. {{de}}; {{he}}. The father gave his son the charge directly.`,
    ['give am dis assignment','gave him this assignment'], ['ilé fún Olúwa Ọlọ́run Ísírẹ́lì','a house for the LORD God of Israel'], ['Salomo zum Bau beauftragt','commissioned Solomon to build'], ['David tzivah et Shlomo beno','David commanded his son Solomon']),
  r(`David told him, “My son, {{pcm}} a house for {{yo}}. {{de}}; {{he}}. That desire sat in my heart.”`,
    ['I bin wan build','I wanted to build'], ['orúkọ Olúwa Ọlọ́run mi','the name of the LORD my God'], ['ein Haus für ihn','a house for him'], ['bilvavi livnot bayit Adonai','in my heart to build the LORD’s house']),
  r(`“But the LORD's word came: ‘You {{pcm}} before me. {{yo}} a house in my name; {{de}}. {{he}}.’” David relayed the refusal.`,
    ['fight wars shed blood','fought wars and shed blood'], ['ìwọ kì yóò kọ́','you shall not build'], ['viel Blut auf Erden vergossen','shed much blood on earth'], ['lo tivneh bayit lishmi','you shall not build a house for my name']),
  r(`“The LORD said, ‘A son {{pcm}}, a man of rest. I will give him {{yo}}. His name will be Solomon; {{de}}. {{he}}.’”`,
    ['go be born to you','will be born to you'], ['ìsinmi kúrò lọ́wọ́ ọ̀tá','rest from enemies'], ['Frieden und Ruhe für Israel','peace and quiet for Israel'], ['Shlomo ish menuchah yihyeh','Solomon will be a man of rest']),
  r(`“‘He {{pcm}} for my name; he will be my son and I his father. {{yo}} over Israel forever; {{de}}. {{he}}.’” The promise came from God.`,
    ['go build di house','will build the house'], ['ìtẹ́ ìjọba rẹ̀ yóò dúró','his kingdom’s throne will stand'], ['für immer fest gegründet','established forever'], ['ani ehyeh lo leav','I will be a father to him']),
  r(`David continued, “My son, may {{yo}} be with you. {{pcm}} and build the house just as he said; {{de}}. {{he}}.”`,
    ['You go prosper well','you will prosper well'], ['Olúwa Ọlọ́run rẹ náà','the LORD your God'], ['das Haus wirklich bauen','really build the house'], ['Adonai imkha vehitzlach Shlomo','the LORD be with you and prosper you, Solomon']),
  r(`“May the LORD {{pcm}} and understanding as he places Israel under your care. Then {{yo}}; {{de}}. {{he}}.” The goal was obedience.`,
    ['give you true wisdom','give you true wisdom'], ['pa òfin Ọlọ́run rẹ mọ́','keep the law of your God'], ['Einsicht für Israels Führung','understanding for leading Israel'], ['tishmor torat Adonai Elohekha','keep the law of the LORD your God']),
  r(`“You will prosper if you {{pcm}} the statutes and judgments the LORD gave Moses for Israel. {{yo}}; {{de}}. {{he}}.” Courage and obedience went together.`,
    ['take care obey all','carefully obey all'], ['jẹ́ alágbára kí o ní ìgboyà','be strong and courageous'], ['fürchte dich nicht davor','do not be afraid of it'], ['al tira veal techat','do not fear or be dismayed']),
  r(`“Even in my trouble, I have set aside {{pcm}} for the LORD's house, plus {{yo}}. Bronze and iron cannot be weighed for their abundance; {{de}}. {{he}}. Add more as you can.”`,
    ['one hundred thousand gold talents','one hundred thousand talents of gold'], ['míliọ̀nù kan taálẹ́ńtì fàdákà','one million talents of silver'], ['Holz und Steine bereitgelegt','timber and stone prepared'], ['zahav meah elef kikar','gold one hundred thousand talents']),
  r(`“You have plenty of workers too: {{pcm}}, stone and timber workers, and skilled makers for every kind of job. {{yo}}; {{de}}. {{he}}.”`,
    ['dem stone cutters ready','the stone cutters are ready'], ['àwọn oníṣẹ́ ọwọ́ onírúurú','craftspeople of every kind'], ['Arbeiter für Holz und Stein','workers for wood and stone'], ['kol chachamim lechol melakhah','all skilled people for every work']),
  r(`“Gold, silver, bronze, iron—{{pcm}}. So get up and {{yo}}; may the LORD be with you. {{de}}; {{he}}.” David pressed Solomon to begin.`,
    ['nobody fit count am','no one can count it'], ['bẹ̀rẹ̀ iṣẹ́ náà báyìí','begin the work now'], ['steh auf und handle','rise and act'], ['Adonai imkha kum vaaseh','the LORD be with you; rise and do']),
  r(`David {{pcm}}—{{yo}}—to help his son Solomon. {{de}}; {{he}}.`,
    ['call dem leaders together','called the leaders together'], ['gbogbo àwọn olórí Ísírẹ́lì','all the leaders of Israel'], ['die Fürsten zur Hilfe gerufen','the princes called to help'], ['David tzivah sarei Yisrael','David commanded Israel’s leaders']),
  r(`David reminded them, “Isn't the LORD your God {{pcm}}? Hasn't he given you {{yo}}? He put the land's inhabitants in my hand; {{de}}. {{he}}.”`,
    ['right here with una','right here with you'], ['ìsinmi ní gbogbo agbègbè','rest on every side'], ['das Land wurde unterworfen','the land was subdued'], ['haaretz nichneah lifnei Adonai','the land was subdued before the LORD']),
  r(`“Now set {{pcm}} to seek the LORD your God. Get up and build {{yo}}, so the LORD's covenant ark and God's holy vessels can enter {{de}}. {{he}}.”`,
    ['una heart and soul','your heart and soul'], ['ibi mímọ́ Olúwa Ọlọ́run','the sanctuary of the LORD God'], ['das Haus seines Namens','the house of his name'], ['aron brit Adonai uklei hakodesh','the LORD’s covenant ark and holy vessels']),
];
if (rows.length !== 19) throw new Error(`1 Chronicles 22 draft incomplete: ${rows.length}/19 verses`);
const extras = {
  1:['fr','voici la maison du Seigneur','here is the LORD’s house'],
  2:['ig','ndị ọbịa kwadebere nkume','the foreigners prepared stones'],
  3:['ha','tagulla ba ta da lissafi','the bronze was beyond counting'],
  4:['jam','cedar come from Tyre','cedar came from Tyre'],
  5:['fr','Salomon était encore jeune','Solomon was still young'],
  6:['ig','Solomọn ga-ewu ụlọ Chineke','Solomon will build God’s house'],
  7:['ha','Dauda ya yi niyyar ginawa','David intended to build'],
  8:['jam','David cyaan build di house','David cannot build the house'],
  9:['fr','Salomon connaîtra la paix','Solomon will know peace'],
  10:['ig','ọ ga-ewu ụlọ nye Chineke','he will build a house for God'],
  11:['ha','Ubangiji ya kasance tare da kai','may the LORD be with you'],
  12:['jam','God give Solomon wisdom','God give Solomon wisdom'],
  13:['fr','sois fort et courageux','be strong and courageous'],
  14:['ig','ọla na ọlaọcha bara ụba','gold and silver were abundant'],
  15:['ha','masu aiki suna da yawa','there are many workers'],
  16:['jam','rise up an work','rise up and work'],
  17:['es','ayuden a Salomón ahora','help Solomon now'],
  18:['sw','Bwana amewapa pumziko pande zote','the LORD has given you rest on every side'],
};
export default rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 22 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
