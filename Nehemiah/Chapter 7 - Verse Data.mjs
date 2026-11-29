// Source: saved bible.zip/bible/Nehemiah/Chapter 7.txt (73 verses).
// Provisional editorial data. The roster is indexed by the saved source, not Ezra 2;
// differences in names and counts between the two chapters are intentional.
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('./Chapter 7.txt', import.meta.url), 'utf8');
const verses = [...source.matchAll(/^Nehemiah 7:(\d+) -->\s*(.+?)\s*$/gmu)].map((m) => m[2]);
if (verses.length !== 73) throw new Error(`Nehemiah 7 source has ${verses.length}/73 verses`);
const rows = [];
const r = (text, sw) => rows.push({ text, sw });

const core = (kind, i, extra = []) => {
  const variants = {
    roster: [
      [
        ['pcm', 'dem family name dey inside di register', 'their family name is in the register'],
        ['yo', 'àwọn ìdílé wọ̀nyí wà nínú àkọsílẹ̀', 'these families are in the register'],
        ['de', 'diese Familien stehen in der Liste', 'these families are in the list'],
        ['he', 'אלה בתי האב הרשומים כאן', 'these ancestral households are recorded here'],
      ],
      [
        ['pcm', 'di record show how many of dem', 'the record shows how many of them'],
        ['yo', 'àkọsílẹ̀ náà sọ iye àwọn ènìyàn', 'the register states the number of people'],
        ['de', 'die Liste nennt ihre genaue Zahl', 'the list states their exact number'],
        ['he', 'זה מספר בני המשפחה הזאת', 'this is the number of this family’s members'],
      ],
      [
        ['pcm', 'na dis group follow for di count', 'this group follows in the count'],
        ['yo', 'àwọn wọ̀nyí tún wà nínú ìṣírò', 'these too are in the count'],
        ['de', 'auch diese Gruppe steht im Verzeichnis', 'this group also appears in the register'],
        ['he', 'גם אלה נכללו ברשימה הזאת', 'these too were included in this list'],
      ],
      [
        ['pcm', 'di next line carry dia people', 'the next line contains their people'],
        ['yo', 'ìlà tó tẹ̀lé ka àwọn ènìyàn wọn', 'the next line counts their people'],
        ['de', 'die nächste Zeile zählt ihre Leute', 'the next line counts their people'],
        ['he', 'השורה הבאה מונה את אנשיהם', 'the next line counts their people'],
      ],
    ],
    names: [
      [
        ['pcm', 'dem names still dey for di record', 'their names remain in the record'],
        ['yo', 'orúkọ wọn wà nínú àkọsílẹ̀ yìí', 'their names are in this register'],
        ['de', 'ihre Namen stehen weiter im Verzeichnis', 'their names continue in the register'],
        ['he', 'שמותיהם ממשיכים להופיע ברשימה הזאת', 'their names continue to appear in this list'],
      ],
      [
        ['pcm', 'di list carry dis family names', 'the list contains these family names'],
        ['yo', 'àwọn orúkọ ìdílé yìí tẹ̀síwájú', 'these family names continue'],
        ['de', 'die Liste führt diese Familien weiter', 'the list continues with these families'],
        ['he', 'הרשימה ממשיכה בשמות בתי האב', 'the list continues with ancestral house names'],
      ],
    ],
  };
  return [...variants[kind][i % variants[kind].length], ...extra];
};
const tag = (code) => `{{${code}}}`;
const note = (sw) => sw.map(([code]) => tag(code)).join('; ');
const append = (text, sw) => r(`${text} ${note(sw)}.`, sw);

append(`The wall stood complete; I hung its doors and assigned the gatekeepers, singers, and Levites. The city had a working watch now, for real.`, [
  ['pcm', 'di wall don complete and doors dey', 'the wall was complete and the doors were set'],
  ['yo', 'mo yan àwọn aṣọ́bodè àti àwọn akọrin', 'I appointed gatekeepers and singers'],
  ['de', 'die Leviten wurden ebenfalls eingesetzt', 'the Levites were appointed as well'],
  ['he', 'השערים קיבלו דלתות ושומרים מונו', 'the gates received doors and guards were appointed'],
  ['fr', 'la muraille était achevée', 'the wall was completed'],
]);
append(`I put my brother Hanani and Hananiah, the palace commander, over Jerusalem. Hananiah was faithful and feared God more than many did; that trust mattered.`, [
  ['pcm', 'I put Hanani and Hananiah in charge', 'I put Hanani and Hananiah in charge'],
  ['yo', 'ọkùnrin olóòótọ́ ni Hananíà jẹ́', 'Hananiah was a faithful man'],
  ['de', 'er fürchtete Gott mehr als viele', 'he feared God more than many'],
  ['he', 'חנניה היה איש נאמן וירא אלהים', 'Hananiah was a faithful man who feared God'],
  ['ig', 'ọ bụ nwoke kwesịrị ntụkwasị obi', 'he was a trustworthy man'],
]);
append(`I told them, “Keep Jerusalem's gates shut until the sun is hot. While the guards are still there, shut and bar the doors; assign city residents to watch, each at a post and across from home.” The watch had to stay sharp.`, [
  ['pcm', 'make gate no open till sun hot', 'do not open the gate until the sun is hot'],
  ['yo', 'ẹ ti àwọn ilẹ̀kùn pa kí ẹ sì dì wọ́n', 'shut the doors and bar them'],
  ['de', 'jeder soll gegenüber seinem Haus wachen', 'each should watch opposite his house'],
  ['he', 'אל תפתחו השערים עד חום השמש', 'do not open the gates until the sun is hot'],
  ['ha', 'kowa ya tsaya gadi kusa da gidansa', 'each should stand guard near his house'],
]);
append(`Jerusalem spread wide, but so few people lived inside it, and the houses still had not been built. Room everywhere; homes still waiting to rise.`, [
  ['pcm', 'di city wide but people no plenty', 'the city was large but people were few'],
  ['yo', 'ilé púpọ̀ kò tíì jẹ́ kíkọ́', 'many houses had not yet been built'],
  ['de', 'die Stadt war groß und dünn besiedelt', 'the city was large and sparsely populated'],
  ['he', 'העיר רחבה והעם מעט בתוכה', 'the city was spacious and the people few within it'],
  ['jam', 'di city big but people few', 'the city was big but people were few'],
]);
append(`God put it on my heart to gather the nobles, officials, and people for a family registration. Then I found the first returnees' register already written down. The record was waiting, no cap.`, [
  ['pcm', 'God put am for my heart', 'God put it in my heart'],
  ['yo', 'mo kó àwọn olórí àti ènìyàn jọ', 'I gathered the leaders and people'],
  ['de', 'ich fand das alte Geschlechtsregister', 'I found the old genealogy register'],
  ['he', 'מצאתי ספר היחש של העולים הראשונים', 'I found the genealogy book of the first returnees'],
  ['fr', 'j’ai trouvé le premier registre', 'I found the first register'],
]);
append(`Here is what it recorded: descendants from the province whom Babylon's King Nebuchadnezzar had deported came back from captivity to Jerusalem and Judah, each to their own city. That homecoming had names.`, [
  ['pcm', 'dem come back from Babylon captivity', 'they came back from Babylonian captivity'],
  ['yo', 'ọ̀kọ̀ọ̀kan padà sí ìlú tirẹ̀', 'each returned to their own city'],
  ['de', 'Nebukadnezar hatte sie nach Babylon verschleppt', 'Nebuchadnezzar had deported them to Babylon'],
  ['he', 'שבו מן הגולה איש לעירו', 'they returned from exile, each to his city'],
  ['sw', 'walirudi kila mmoja mjini kwake', 'each returned to his own city'],
]);
append(`They came with Zerubbabel, Jeshua, Nehemiah, Azariah, Raamiah, Nahamani, Mordecai, Bilshan, Mispereth, Bigvai, Nehum, and Baanah. Then the count of Israel's men rolls out.`, [
  ['pcm', 'di names start dis Israel count', 'these names begin Israel’s count'],
  ['yo', 'àwọn ènìyàn wọ̀nyí wá pẹ̀lú Serubabeli', 'these people came with Zerubbabel'],
  ['de', 'mit diesen Männern beginnt die Zählung', 'with these men the count begins'],
  ['he', 'עם זרבבל באו האנשים האלה', 'these people came with Zerubbabel'],
  ['es', 'así comienza el recuento', 'thus the count begins'],
]);

// Each tuple follows its source verse exactly; these figures deliberately differ
// from Ezra 2 in places. Keep names and numbers distinct from the parallel list.
const census = [
  ['Parosh',2172,'family'],['Shephatiah',372,'family'],['Arah',652,'family'],
  ['Pahathmoab, through Jeshua and Joab',2818,'family'],['Elam',1254,'family'],
  ['Zattu',845,'family'],['Zaccai',760,'family'],['Binnui',648,'family'],
  ['Bebai',628,'family'],['Azgad',2322,'family'],['Adonikam',667,'family'],
  ['Bigvai',2067,'family'],['Adin',655,'family'],['Ater of Hezekiah',98,'family'],
  ['Hashum',328,'family'],['Bezai',324,'family'],['Hariph',112,'family'],
  ['Gibeon',95,'family'],['Bethlehem and Netophah',188,'place'],
  ['Anathoth',128,'place'],['Bethazmaveth',42,'place'],
  ['Kirjathjearim, Chephirah, and Beeroth',743,'place'],
  ['Ramah and Gaba',621,'place'],['Michmas',122,'place'],
  ['Bethel and Ai',123,'place'],['the other Nebo',52,'place'],
  ['the other Elam',1254,'family'],['Harim',320,'family'],
  ['Jericho',345,'family'],['Lod, Hadid, and Ono',721,'family'],
  ['Senaah',3930,'family'],['Jedaiah, of Jeshua’s house',973,'priest'],
  ['Immer',1052,'priest'],['Pashur',1247,'priest'],['Harim',1017,'priest'],
  ['Jeshua, Kadmiel, and Hodevah’s descendants',74,'levite'],
  ['Asaph',148,'singer'],
  ['Shallum, Ater, Talmon, Akkub, Hatita, and Shobai',138,'gatekeeper'],
];
if (census.length !== 38) throw new Error(`census has ${census.length}/38 entries`);
const intros = ['Next in the register:', 'The count keeps moving:', 'Look at this next line:', 'Another entry reads:', 'Here is the next recorded group:', 'The family roll continues:'];
for (const [i, [name, count, kind]] of census.entries()) {
  const v = i + 8;
  const simple = /^[A-Za-z]+$/u.test(name);
  const topic = kind === 'place' ? `people of ${name}` : kind === 'priest' ? `priests from ${name}` : kind === 'levite' ? `Levites from ${name}` : kind === 'singer' ? `singers of ${name}` : kind === 'gatekeeper' ? `gatekeeping families of ${name}` : simple ? `${name}'s descendants` : `descendants of ${name}`;
  const pidginGroup = kind === 'family' ? (simple ? `${name} family` : 'dis family') : kind === 'place' ? (simple ? `${name} town` : 'dis town group') : kind === 'priest' ? 'dis priest family' : kind === 'levite' ? 'di Levite family' : kind === 'singer' ? 'Asaph singer family' : 'di gatekeeper families';
  const yorubaGroup = kind === 'family' ? `ìdílé ${simple ? name : 'yìí'}` : kind === 'place' ? 'àwọn ènìyàn ibẹ̀' : kind === 'priest' ? 'àwọn àlùfáà yìí' : kind === 'levite' ? 'àwọn ọmọ Léfì' : kind === 'singer' ? 'àwọn akọrin yìí' : 'àwọn aṣọ́bodè yìí';
  const germanGroup = kind === 'family' ? (simple ? `die Nachkommen von ${name}` : 'diese Familie') : kind === 'place' ? (simple ? `die Leute aus ${name}` : 'diese Ortsgruppe') : kind === 'priest' ? 'diese Priesterfamilie' : kind === 'levite' ? 'diese Levitenfamilien' : kind === 'singer' ? 'die Sängerfamilie Asafs' : 'diese Torhüterfamilien';
  const germanSingular = (kind === 'family' && !simple) || (kind === 'place' && !simple) || kind === 'priest' || kind === 'singer';
  const hebrewGroup = kind === 'family' ? 'בני המשפחה הזאת' : kind === 'place' ? (/\band\b|,/u.test(name) ? 'אנשי המקומות האלה' : 'אנשי המקום הזה') : kind === 'priest' ? 'בני משפחות הכהנים' : kind === 'levite' ? 'בני משפחות הלוים' : kind === 'singer' ? 'בני משפחת המשוררים' : 'בני משפחות השוערים';
  const pcm = [
    `na ${count} people for ${pidginGroup}`,
    `${pidginGroup} count na ${count} people`,
    `dem list ${count} people for ${pidginGroup}`,
    `${count} people dey for ${pidginGroup}`,
  ][i % 4];
  const yo = [
    `${yorubaGroup} jẹ́ ${count} ní iye`,
    `àkọsílẹ̀ ka ${count} fún ${yorubaGroup}`,
    `iye ${yorubaGroup} jẹ́ ${count}`,
    `${count} ni iye ${yorubaGroup} nínú àkọsílẹ̀`,
  ][i % 4];
  const de = [
    `${germanGroup} ${germanSingular ? 'zählte' : 'zählten'} ${count} Personen`,
    `für diese Gruppe stehen ${count} Menschen im Register`,
    `das Verzeichnis nennt hier ${count} Menschen`,
    `hier wurden ${count} Menschen aus dieser Gruppe gezählt`,
  ][i % 4];
  const he = [
    `${hebrewGroup} נמנו כאן ${count}`,
    `מספר ${hebrewGroup} ברשימה הוא ${count}`,
    `ברשימה הזאת נכללו ${count} מן ${hebrewGroup}`,
    `${hebrewGroup} הגיעו למנין של ${count}`,
  ][i % 4];
  const sw = [
    ['pcm', pcm, `there are ${count} people in this ${kind === 'place' ? 'place group' : 'family group'}`],
    ['yo', yo, `the number of ${topic} is ${count}`],
    ['de', de, `this register line counts ${count} people`],
    ['he', he, `${count} members of this group were counted here`],
    ...(i < 4 ? [
    [['ha','mutanen nan suna cikin wannan lissafi','these people are in this count'],['jam','dem family deh pon di register','their family is in the register'],['fr','cette famille figure au registre','this family appears in the register'],['ig','ezinụlọ a dị n’akwụkwọ ndekọ','this family is in the register']][i]
    ] : []),
  ];
  r(`${intros[i % intros.length]} ${topic}, ${count.toLocaleString('en-US')} people. ${note(sw)}.`, sw);
  if (rows.length !== v) throw new Error(`census row ${v} misplaced`);
}

// These unnumbered source entries are lists of temple servants' and Solomon's
// servants' ancestral houses, not separate headcounts.
for (let v = 46; v <= 59; v += 1) {
  const rosterText = verses[v - 1].replace(/^The children of Solomon's servants:\s*/u, '');
  const names = [...rosterText.matchAll(/children of\s+([^,\.]+?)(?=,|\.|$)/gu)].map((m) => m[1].trim());
  if (!names.length) throw new Error(`Nehemiah 7:${v} has no parsed family names`);
  const group = v <= 56 ? `Temple servants` : `Solomon's servants`;
  const lowerGroup = v <= 56 ? `temple servants` : `Solomon's servants`;
  const lead = [
    `${group} next on the roll:`, `The ${lowerGroup} register names`,
    `Then come these ${lowerGroup} families:`, `The next ${lowerGroup} households are`,
  ][(v - 46) % 4];
  const sw = core('names', v, v <= 49 ? [
    [['fr','leurs noms restent inscrits','their names remain recorded'],['ig','aha ha ka dị na ndekọ','their names remain in the record'],['ha','sunayensu na cikin jerin','their names are in the list'],['jam','dem name still deh pon di list','their names are still in the list']][v - 46]
  ] : []);
  r(`${lead} ${names.join(', ')}. Their family lines stay on the record: ${note(sw)}.`, sw);
  if (rows.length !== v) throw new Error(`name row ${v} misplaced`);
}

append(`Together the Temple servants and descendants of Solomon's servants numbered 392. One count for both groups, right there on the roll.`, [
  ['pcm', 'all of dem together na 392', 'all of them together were 392'],
  ['yo', 'gbogbo wọn jẹ́ 392 ní iye', 'all of them numbered 392'],
  ['de', 'zusammen waren es dreihundertzweiundneunzig', 'together they were 392'],
  ['he', 'כולם יחד היו שלוש מאות תשעים ושנים', 'all together they were 392'],
  ['es', 'el total fue de 392', 'the total was 392'],
]);
append(`Others came up from Telmelah, Telharesha, Cherub, Addon, and Immer, but could not show their father's house or prove Israelite descent. The missing family record mattered.`, [
  ['pcm', 'dem no fit show dia family line', 'they could not show their family line'],
  ['yo', 'wọn kò lè fi ìran wọn hàn', 'they could not show their lineage'],
  ['de', 'ihre Abstammung ließ sich nicht belegen', 'their ancestry could not be established'],
  ['he', 'לא יכלו להגיד בית אבותם', 'they could not declare their ancestral house'],
  ['sw', 'hawakuweza kuthibitisha ukoo wao', 'they could not prove their lineage'],
]);
append(`That group included Delaiah's, Tobiah's, and Nekoda's descendants: 642 altogether. Their names were there; proof of descent was the issue.`, [
  ['pcm', 'dem three families count 642', 'those three families numbered 642'],
  ['yo', 'ìdílé mẹ́tẹ̀ẹ̀ta wọ̀nyí jẹ́ 642', 'these three families numbered 642'],
  ['de', 'diese drei Familien zählten 642', 'these three families numbered 642'],
  ['he', 'שלוש המשפחות האלה מנו שש מאות ארבעים ושנים', 'these three families numbered 642'],
  ['fr', 'ces trois familles comptaient 642', 'these three families numbered 642'],
]);
append(`Among the priestly families were Habaiah's, Koz's, and Barzillai's descendants. One ancestor had married a daughter of Barzillai the Gileadite and taken her family's name; that is how his line was named.`, [
  ['pcm', 'one ancestor marry Barzillai daughter', 'one ancestor married a daughter of Barzillai'],
  ['yo', 'ó gba orúkọ ìdílé aya rẹ̀', 'he took his wife’s family name'],
  ['de', 'er nahm den Namen ihrer Familie an', 'he took her family’s name'],
  ['he', 'הוא נשא מבנות ברזלי ונקרא בשמם', 'he married a daughter of Barzillai and was called by their name'],
  ['ig', 'ọ lụrụ ada Barzillai', 'he married a daughter of Barzillai'],
]);
append(`They searched the genealogy register for their names, but found no entry. So they were treated as ritually unfit and shut out of the priesthood. The missing record had real weight.`, [
  ['pcm', 'dem search register but no find am', 'they searched the register but did not find it'],
  ['yo', 'a yọ wọ́n kúrò nínú iṣẹ́ àlùfáà', 'they were removed from priestly service'],
  ['de', 'ihr Eintrag wurde nicht gefunden', 'their entry was not found'],
  ['he', 'כתב היחש לא נמצא ויגאלו מן הכהנה', 'the genealogy record was not found, so they were excluded from priesthood'],
  ['ha', 'ba a sami sunayensu ba', 'their names were not found'],
]);
append(`The governor told them not to eat the most holy food until a priest could decide by Urim and Thummim. They had to wait for that ruling.`, [
  ['pcm', 'make dem no eat di holy food yet', 'they must not eat the holy food yet'],
  ['yo', 'kí wọ́n dúró de àlùfáà', 'they should wait for a priest'],
  ['de', 'bis ein Priester mit Urim und Tummim kam', 'until a priest with Urim and Thummim came'],
  ['he', 'לא יאכלו מן הקדשים עד עמד כהן', 'they must not eat the holy food until a priest arose'],
  ['jam', 'dem haffi wait fi di priest', 'they had to wait for the priest'],
]);
append(`The whole congregation counted 42,360 people. One gathered community, one recorded total.`, [
  ['pcm', 'all di people together na 42360', 'all the people together numbered 42,360'],
  ['yo', 'gbogbo ìjọ ènìyàn náà jẹ́ 42360', 'the whole congregation numbered 42,360'],
  ['de', 'die ganze Gemeinde zählte 42360 Menschen', 'the whole congregation numbered 42,360 people'],
  ['he', 'כל הקהל יחד ארבעים ושנים אלף ושלש מאות וששים', 'the entire assembly together was 42,360'],
  ['es', 'toda la asamblea sumaba 42360', 'the whole assembly numbered 42,360'],
]);
append(`Beyond that count came 7,337 male and female servants, and 245 male and female singers. The register kept those numbers separate.`, [
  ['pcm', 'servants and singers dey outside dat count', 'servants and singers were outside that count'],
  ['yo', 'àwọn ìránṣẹ́ jẹ́ 7337 ní iye', 'the servants numbered 7,337'],
  ['de', 'dazu kamen 245 Sänger und Sängerinnen', 'in addition there were 245 male and female singers'],
  ['he', 'ועבדיהם שבעת אלפים שלש מאות שלשים ושבעה', 'and their servants numbered 7,337'],
  ['fr', 'les chanteurs étaient 245', 'the singers numbered 245'],
]);
append(`Their animals were counted too: 736 horses and 245 mules. Even the travel strength made the list.`, [
  ['pcm', 'dem count 736 horses and 245 mules', 'they counted 736 horses and 245 mules'],
  ['yo', 'ẹṣin jẹ́ 736 àti ìbaaka jẹ́ 245', 'horses were 736 and mules were 245'],
  ['de', '736 Pferde und 245 Maultiere', '736 horses and 245 mules'],
  ['he', 'סוסיהם שבע מאות שלשים וששה ופרדיהם מאתים ארבעים וחמשה', 'their horses were 736 and their mules 245'],
  ['ig', 'ịnyịnya ha dị 736', 'their horses numbered 736'],
]);
append(`Then 435 camels and 6,720 donkeys. The inventory was exact, no cap.`, [
  ['pcm', 'dem get 435 camels and 6720 donkeys', 'they had 435 camels and 6,720 donkeys'],
  ['yo', 'ràkúnmí jẹ́ 435 àti kẹ́tẹ́kẹ́tẹ́ jẹ́ 6720', 'camels were 435 and donkeys 6,720'],
  ['de', '435 Kamele und 6720 Esel', '435 camels and 6,720 donkeys'],
  ['he', 'גמליהם ארבע מאות שלשים וחמשה וחמרים ששת אלפים שבע מאות ועשרים', 'their camels were 435 and donkeys 6,720'],
  ['ha', 'rakuma 435 da jakuna 6720', '435 camels and 6,720 donkeys'],
]);
append(`Some ancestral heads gave toward the work. The governor put 1,000 gold darics, 50 basins, and 530 priestly garments into the treasury. That gift backed the work in full view.`, [
  ['pcm', 'governor give gold basins and priest clothes', 'the governor gave gold, basins, and priestly clothes'],
  ['yo', 'ọ̀gá náà fi ẹ̀bùn sínú ilé ìṣúra', 'the governor put a gift into the treasury'],
  ['de', 'der Statthalter gab Gold und Priestergewänder', 'the governor gave gold and priestly garments'],
  ['he', 'התרשתא נתן לאוצר זהב מזרקים ובגדי כהנים', 'the governor gave gold, basins, and priestly garments to the treasury'],
  ['jam', 'di governor give fi di work', 'the governor gave toward the work'],
]);
append(`Other ancestral heads gave the work treasury 20,000 gold darics and 2,200 pounds of silver. The support kept coming.`, [
  ['pcm', 'dem leaders give gold and silver', 'the leaders gave gold and silver'],
  ['yo', 'àwọn olórí fi wúrà àti fàdákà fún iṣẹ́', 'the leaders gave gold and silver for the work'],
  ['de', 'die Familienoberhäupter gaben Gold und Silber', 'the ancestral heads gave gold and silver'],
  ['he', 'ראשי האבות נתנו זהב וכסף לאוצר המלאכה', 'the ancestral heads gave gold and silver to the work treasury'],
  ['fr', 'les chefs ont donné pour l’œuvre', 'the heads gave for the work'],
]);
append(`The rest of the people gave 20,000 gold darics, 2,000 pounds of silver, and 67 priestly garments. Their share belongs in the record too.`, [
  ['pcm', 'di rest people give dia own share', 'the rest of the people gave their own share'],
  ['yo', 'àwọn ènìyàn tó kù fúnni pẹ̀lú', 'the remaining people gave as well'],
  ['de', 'die übrigen Leute gaben ebenfalls', 'the rest of the people also gave'],
  ['he', 'יתר העם נתנו זהב כסף ובגדי כהנים', 'the rest of the people gave gold, silver, and priestly garments'],
  ['ig', 'ndị fọdụrụ nyekwara onyinye', 'the remaining people also gave gifts'],
]);
append(`Then the priests, Levites, gatekeepers, singers, some of the people, the Temple servants, and all Israel settled in their own towns. When the seventh month arrived, Israel's people were in their towns. Home, for real.`, [
  ['pcm', 'all Israel settle for dia own towns', 'all Israel settled in their own towns'],
  ['yo', 'ọmọ Ísírẹ́lì wà ní ìlú tiwọn', 'Israel’s people were in their own towns'],
  ['de', 'im siebten Monat wohnten sie in ihren Städten', 'in the seventh month they lived in their towns'],
  ['he', 'בחדש השביעי היו בני ישראל בעריהם', 'in the seventh month Israel’s people were in their towns'],
  ['sw', 'walikaa katika miji yao wenyewe', 'they lived in their own towns'],
]);

if (rows.length !== 73) throw new Error(`Nehemiah 7 rows: ${rows.length}/73`);
export default rows;
