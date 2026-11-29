// Provisional original AdigunBible draft from saved bible.zip/bible/1 Chronicles/Chapter 24.txt.
// Keep all 24 lots and kinship names in their exact sequence; roster idiom needs editorial review.
const r = (text, pcm, yo, de, he) => [
  text.replaceAll('’', "'"),
  ['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he],
];
const lead = [
  r(`Aaron's priestly line opens with {{pcm}}. {{yo}} followed; {{de}}. {{he}}. Four sons are named.`,
    ['Nadab and Abihu first','Nadab and Abihu first'], ['Eleasari àti Itamari náà','Eleazar and Ithamar too'], ['vier Söhne des Aaron','Aaron’s four sons'], ['Aharon Nadav Avihu Elazar Itamar','Aaron, Nadab, Abihu, Eleazar, Ithamar']),
  r(`Nadab and Abihu {{pcm}} and left no children. So {{yo}} in the priestly office; {{de}}. {{he}}.`,
    ['die before dem papa','died before their father'], ['Eleasari àti Itamari sìn','Eleazar and Ithamar served'], ['ohne eigene Kinder gestorben','died without children of their own'], ['Elazar veItamar kohanim hayu','Eleazar and Ithamar served as priests']),
  r(`David arranged the priestly duties with {{pcm}} from Eleazar's line and {{yo}} from Ithamar's. {{de}}; {{he}}. Each service group had its turn.`,
    ['Zadok represent one side','Zadok represented one side'], ['Ahimeleki ọmọ ìdílé Itamari','Ahimelech of Ithamar’s line'], ['nach ihren Diensten verteilt','distributed according to their duties'], ['Tzadok meElazar Achimelekh meItamar','Zadok from Eleazar, Ahimelech from Ithamar']),
  r(`Eleazar's branch had more leading households: {{pcm}}, against {{yo}}. {{de}}; {{he}}. The split matched the actual family count.`,
    ['sixteen chiefs for Eleazar','sixteen chiefs for Eleazar'], ['mẹ́jọ fún ìdílé Itamari','eight for Ithamar’s family'], ['sechzehn gegen acht Vorsteher','sixteen against eight leaders'], ['shisha asar leElazar shmonah leItamar','sixteen for Eleazar, eight for Ithamar']),
  r(`They assigned the groups {{pcm}} between the two lines. Sanctuary leaders and God's-house leaders came {{yo}}; {{de}}. {{he}}.`,
    ['by drawing dem lots','by drawing the lots'], ['láti ìdílé méjèèjì náà','from both families'], ['Vorsteher für Heiligtum und Haus','leaders for sanctuary and house'], ['goralot leElazar uleItamar naflu','lots fell to Eleazar and Ithamar']),
  r(`Shemaiah, Nethaneel's son and a Levite scribe, {{pcm}} before David, the princes, Zadok, Ahimelech son of Abiathar, and the priestly and Levitical family heads. {{yo}} was taken for each line; {{de}}. {{he}}.`,
    ['write di names down','wrote the names down'], ['ilé olórí kọ̀ọ̀kan náà','one leading household each'], ['vor König und Priestern notiert','recorded before king and priests'], ['Shemayah ben Netanel sofer katav','Shemaiah son of Nethaneel the scribe wrote']),
];
const pairData = [
  ['first','Jehoiarib','second','Jedaiah','àkọ́kọ́','kejì','rishon','sheni'],
  ['third','Harim','fourth','Seorim','ẹ̀kẹta','ẹ̀kẹrin','shlishi','revii'],
  ['fifth','Malchijah','sixth','Mijamin','ẹ̀karùnún','ẹ̀kẹfà','chamishi','shishi'],
  ['seventh','Hakkoz','eighth','Abijah','ẹ̀keje','ẹ̀kẹjọ','shevii','shmini'],
  ['ninth','Jeshuah','tenth','Shecaniah','ẹ̀kẹsànán','ẹ̀kẹwàá','tshii','asiri'],
  ['eleventh','Eliashib','twelfth','Jakim','kọkànlá','kejìlá','achad asar','shneim asar'],
  ['thirteenth','Huppah','fourteenth','Jeshebeab','kẹtàlá','kẹrìnlá','shloshah asar','arbaah asar'],
  ['fifteenth','Bilgah','sixteenth','Immer','kẹẹ̀ẹ́dógún','kẹrìndínlógún','chamishah asar','shishah asar'],
  ['seventeenth','Hezir','eighteenth','Aphses','kẹtàdínlógún','kejìdínlógún','shivah asar','shmonah asar'],
  ['nineteenth','Pethahiah','twentieth','Jehezekel','kọkàndínlógún','ogún','tishah asar','esrim'],
  ['twenty-first','Jachin','twenty-second','Gamul','kọkànlélógún','kejìlélógún','esrim veechad','esrim ushnayim'],
  ['twenty-third','Delaiah','twenty-fourth','Maaziah','kẹtàlélógún','kẹrìnlélógún','esrim ushloshah','esrim vearbaah'],
];
const lots = pairData.map(([first, a, second, b, yoA, yoB, heA, heB]) => r(
  `The lot moved on: {{pcm}}; {{yo}}. {{de}}; {{he}}. Both priestly turns were set.`,
  [`lot ${first} pick ${a}`,`the ${first} lot chose ${a}`],
  [`ìpín ${yoB} jẹ́ ti ${b}`,`the ${second} portion belonged to ${b}`],
  [`${a} und ${b} erhielten Dienst`,` ${a} and ${b} received duty`],
  [`goral ${heA} le${a} ${heB} le${b}`,`lot ${first} to ${a}, ${second} to ${b}`],
));
const tail = [
  r(`That was {{pcm}} for entry to the LORD's house, following Aaron's pattern. {{yo}} had commanded it; {{de}}. {{he}}.`,
    ['order for their service','order for their service'], ['Olúwa Ọlọ́run Ísírẹ́lì náà','the LORD God of Israel'], ['nach Aarons Vorschrift geordnet','ordered by Aaron’s rule'], ['mishmerot leavodat beit Adonai','courses for the LORD’s house service']),
  r(`The remaining Levite lines began with Amram: {{pcm}}. {{yo}}; {{de}}. {{he}}.`,
    ['Shubael for dis branch','Shubael in this branch'], ['Jehdeya ọmọ Ṣubaeli ni','Jehdeiah was Shubael’s son'], ['Amrams Nachkommen hier erfasst','Amram’s descendants recorded here'], ['Shuvael beno Yechdeyahu acharav','Shubael, then his son Jehdeiah']),
  r(`Rehabiah's branch named {{pcm}} first. {{yo}} held that place; {{de}}. {{he}}.`,
    ['Isshiah lead di line','Isshiah led the line'], ['Iṣṣia ni ọmọ àkọ́kọ́','Isshiah was the first son'], ['Erstgeborener dieser Familie genannt','firstborn of this family named'], ['Yishiyah rosh livnei Rechavyah','Isshiah chief of Rehabiah’s sons']),
  r(`The Izharite entry gives {{pcm}}; {{yo}}. {{de}}; {{he}}. Two generations are on the line.`,
    ['Shelomoth for dis family','Shelomoth in this family'], ['Jahati ọmọ Ṣelomoti ni','Jahath was Shelomoth’s son'], ['Vater und Sohn verzeichnet','father and son recorded'], ['Shlomot veno Yachat acharav','Shelomoth and then his son Jahath']),
  r(`Hebron's sons stayed in order: {{pcm}}, Amariah second, Jahaziel third, Jekameam fourth. {{yo}}; {{de}}. {{he}}.`,
    ['Jeriah take first turn','Jeriah took first place'], ['mẹ́rin ọmọ Hebroni ni','Hebron had four sons'], ['vier Namen der Reihe nach','four names in sequence'], ['Yeriya Amaryahu Yachaziel Yekamam','Jeriah, Amariah, Jahaziel, Jekameam']),
  r(`From Uzziel came {{pcm}}; {{yo}}. {{de}}; {{he}}. The line moved father to son.`,
    ['Micah for dis line','Micah in this line'], ['Ṣamiri ọmọ Mika ni','Shamir was Micah’s son'], ['Vater dann Sohn genannt','father then son named'], ['Mikhah veno Shamir acharav','Micah and his son Shamir after him']),
  r(`{{pcm}}; Isshiah's son was {{yo}}. {{de}}; {{he}}. Keep the brother and son distinct.`,
    ['Isshiah be Micah brother','Isshiah was Micah’s brother'], ['Sekaraya ọmọ Iṣṣia ni','Zechariah was Isshiah’s son'], ['Bruder und Sohn unterschieden','brother and son distinguished'], ['Yishiyah achi Mikhah Zacharyah veno','Isshiah brother of Micah; Zechariah his son']),
  r(`Merari's sons were {{pcm}}. {{yo}}; {{de}}. {{he}}.`,
    ['Mahli and Mushi together','Mahli and Mushi together'], ['Beno ọmọ Jaasiya ni','Beno was Jaaziah’s son'], ['Meraris Söhne zuerst genannt','Merari’s sons first named'], ['benei Merari Machli uMushi','Merari’s sons Mahli and Mushi']),
  r(`Through Jaaziah, the Merari list starts with {{pcm}}, then Shoham, Zaccur, and Ibri. {{yo}}; {{de}}. {{he}}.`,
    ['Beno start dis list','Beno started this list'], ['ọmọ mẹ́rin ni wọ̀nyí','these were four sons'], ['Schoham Sakkur und Ibri','Shoham, Zaccur, and Ibri'], ['Beno Shoham Zakur veIvri','Beno, Shoham, Zaccur, and Ibri']),
  r(`Mahli's line named Eleazar: {{pcm}}. {{yo}}; {{de}}. {{he}}. The line had no sons to list.`,
    ['Eleazar without any sons','Eleazar without any sons'], ['kò ní ọmọkùnrin rárá','he had no sons at all'], ['keine männlichen Nachkommen gehabt','had no male descendants'], ['Elazar ben Machli ein banim','Eleazar son of Mahli had no sons']),
  r(`Kish's son was {{pcm}}. {{yo}} is the name kept; {{de}}. {{he}}.`,
    ['Jerahmeel for dis line','Jerahmeel in this line'], ['Jeramẹ́lì ọmọ Kiṣi ni','Jerahmeel was Kish’s son'], ['ein Sohn des Kisch','one son of Kish'], ['Yerahmeel ben Kish hu','Jerahmeel was Kish’s son']),
  r(`For Mushi, {{pcm}}, then Eder and Jerimoth. {{yo}}; {{de}}. {{he}}. The Levite register keeps all three.`,
    ['Mahli begin di names','Mahli began the names'], ['ọmọ Muṣi mẹ́ta ni','Mushi had three sons'], ['Eder und Jerimot folgen','Eder and Jerimoth follow'], ['Machli Eder veYerimot shloshah','Mahli, Eder, Jerimoth were three']),
  r(`These Levites {{pcm}} just as their Aaronite brothers did, before King David, Zadok, Ahimelech, and the priestly and Levitical family heads. {{yo}}; {{de}}. {{he}}.`,
    ['draw lots for duty','drew lots for duty'], ['àwọn àgbà pẹ̀lú kékeré','the elders with the younger'], ['vor König und Priestern ausgelost','drawn before king and priests'], ['goralot lifnei David veTzadok','lots before David and Zadok']),
];
const rows = [...lead, ...lots, ...tail];
if (rows.length !== 31) throw new Error(`1 Chronicles 24 draft incomplete: ${rows.length}/31 verses`);
const extras = {
  1:['fr','Aaron avait quatre fils','Aaron had four sons'],
  2:['ig','Eleazar na Itama jere ozi','Eleazar and Ithamar served'],
  3:['ha','Zadok da Ahimelek suka raba','Zadok and Ahimelech divided them'],
  4:['jam','sixteen an eight leaders','sixteen and eight leaders'],
  5:['fr','les lots fixèrent les tours','the lots fixed the turns'],
  6:['ig','Shemaya dekọrọ aha niile','Shemaiah recorded all the names'],
  7:['ha','Jehoiarib shi ne na farko','Jehoiarib was first'],
  8:['jam','Harim get di third lot','Harim got the third lot'],
  9:['fr','Malchija reçut le cinquième','Malchijah received the fifth'],
  10:['ig','Abija nwetara òkè nke asatọ','Abijah received the eighth portion'],
  11:['ha','Yeshuwa ya samu na tara','Jeshuah received the ninth'],
  12:['jam','Jakim get di twelfth lot','Jakim got the twelfth lot'],
  13:['fr','Huppa reçut le treizième','Huppah received the thirteenth'],
  14:['ig','Ima nwetara nke iri na isii','Immer received the sixteenth'],
  15:['ha','Hezir ya samu na goma sha bakwai','Hezir received the seventeenth'],
  16:['jam','Jehezekel get di twentieth lot','Jehezekel got the twentieth lot'],
  17:['es','Jaquín recibió el vigésimo primero','Jachin received the twenty-first'],
  18:['sw','Maazia alipata zamu ya ishirini na nne','Maaziah received the twenty-fourth turn'],
};
export default rows.map((row, index) => {
  const extra = extras[index + 1];
  if (!extra) return row;
  const injected = row[0].replace(/([.!?])([’'”"]*)$/, `—{{${extra[0]}}}$1$2`);
  if (injected === row[0]) throw new Error(`1 Chronicles 24 verse ${index + 1}: extra switch not inserted`);
  return [injected, ...row.slice(1), extra];
});
