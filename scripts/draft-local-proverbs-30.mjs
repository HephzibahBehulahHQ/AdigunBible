import { writeWisdomDraft } from './draft-local-wisdom-common.mjs';

const row = (text, meaning, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', pcm, meaning], ['yo', yo, meaning], ['de', de, meaning], ['he', he, meaning], ...extra] });
const rows = [
  row(`These are Agur son of Jakeh's weighty words, spoken to Ithiel and Ucal. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, remember whose voice this is. {{fr}}.`, 'Agur son of Jakeh gives this oracle to Ithiel and Ucal',
    'Agur Jakeh son talk weighty word to Ithiel and Ucal', 'Agur ọmọ Jakeh sọ ọ̀rọ̀ pàtàkì fún Ithiel àti Ucal', 'Agur Sohn Jakehs spricht seine ernste Botschaft zu Ithiel und Ucal', 'Divrei Agur ben Yakeh hamasa neum hagever leIti el veUkal',
    [['fr', 'Agur fils de Jakeh parle à Ithiel et Ucal', 'Agur son of Jakeh speaks to Ithiel and Ucal']]),
  row(`Honestly, I feel duller than other people and short on human understanding. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, Agur begins with humility. {{ig}}.`, 'Agur says he lacks ordinary human understanding',
    'I no get understanding like other people', 'Mi ò ní òye bí àwọn ènìyàn mìíràn', 'Mir fehlt Verständnis wie anderen Menschen', 'Ki vaar anokhi meish velo vinat adam li',
    [['ig', 'enweghị m nghọta dịka ndị ọzọ', 'I lack understanding like other people']]),
  row(`I have not learned wisdom or gained knowledge of the Holy One. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, he will not pretend to know what he does not. {{ha}}.`, 'Agur has not learned wisdom or knowledge of the Holy One',
    'I no learn wisdom or know Holy One', 'Mi ò kọ́ ọgbọ́n tàbí mọ Ẹni Mímọ́', 'Ich lernte keine Weisheit und kenne den Heiligen nicht', 'Velo lamadti chokhmah vedaat kedoshim eda',
    [['ha', 'ban koyi hikima ko san Mai Tsarki ba', 'I have not learned wisdom or known the Holy One']]),
  row(`Who climbed to heaven and came back down? Who held wind in fists, wrapped waters in a garment, and fixed earth's far edges? {{pcm}}, {{yo}}, {{de}}, {{he}}. Tell me that one's name—and the son's name—if you know. Hold up, these are real questions, not a flex. {{jam}}.`, 'who controls heaven, wind, waters, earth and knows the names of that one and his son',
    'who climb heaven come down hold wind wrap water set earth', 'Ta ló gòkè ọ̀run sọ̀kalẹ̀ di afẹ́fẹ́ mú dì omi kó ilẹ̀ dúró', 'Wer stieg zum Himmel hinab hielt Wind umhüllte Wasser gründete die Erde', 'Mi alah shamayim vayerad mi asaf ruach bechofnav mi tzarar mayim basimlah',
    [['jam', 'who climb heaven hold breeze wrap water an set earth', 'who ascended heaven, held wind, wrapped water, and set earth']]),
  row(`Every word God speaks is tested pure; he shields the ones who take refuge in him. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, his words hold. {{fr}}.`, 'every word of God is pure and God shields those trusting him',
    'every God word clean e shield people wey trust am', 'Gbogbo ọ̀rọ̀ Ọlọ́run mọ́ ó dáàbò bo àwọn tó gbẹ́kẹ̀ lé e', 'Jedes Wort Gottes ist rein er schützt die ihm Vertrauenden', 'Kol imrat Eloah tzerufah magen hu lachosim bo',
    [['fr', 'chaque parole de Dieu est pure et il protège ceux qui se confient', 'every word of God is pure and he shields those who trust']]),
  row(`Do not bolt extra words onto his; he may call you out, and your lie will show. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, do not freestyle God's speech. {{ig}}.`, 'do not add to God’s words lest he rebuke you as a liar',
    'no add word to God own e go rebuke you call lie', 'Má fi ọ̀rọ̀ kún ti Ọlọ́run kí ó má ba ọ wí bí opuro', 'Füge Gottes Worten nichts hinzu sonst tadelt er dich als Lügner', 'Al tosef al devarav pen yochiach bekha venichzavta',
    [['ig', 'atụkwasịla okwu Chineke ihe ka ọ ghara ịkpọ gị onye ụgha', 'do not add to God’s word lest he call you a liar']]),
  row(`I ask two things from you, God; please do not refuse them before I die. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, this is a prayer with a deadline. {{ha}}.`, 'Agur asks God for two things before death',
    'God I beg two things before I die', 'Ọlọ́run mo bẹ̀ ọ́ fún ohun méjì kí n tó kú', 'Gott ich bitte dich um zwei Dinge vor meinem Tod', 'Shtayim shaalti meitakh al timna mimeni beterem amut',
    [['ha', 'Allah ina roƙon abubuwa biyu kafin in mutu', 'God, I ask for two things before I die']]),
  row(`Push falsehood and lies far from me; give me neither poverty nor riches, just the food that fits my need. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, he asks for truth and enough. {{jam}}.`, 'remove lies and give neither poverty nor wealth, only needed food',
    'remove lie give me no poverty no riches just enough food', 'Yọ irọ́ kúrò fún mi ní kì í ṣe òṣì tàbí ọrọ̀ fún mi ní oúnjẹ tó tó', 'Entferne Lüge gib weder Armut noch Reichtum nur nötiges Brot', 'Shav vedvar kazav harchek mimeni resh vaosher al titen li hatrifeni lechem chuki',
    [['jam', 'tek lie far an give mi neither poor nor rich just enough food', 'take lies away and give neither poverty nor riches, only enough food']]),
  row(`If I get full, I might deny you and ask, Who is the LORD? If I am broke, I might steal and dishonor my God's name. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, Agur knows his own weak spots. {{fr}}.`, 'fullness may lead to denying the LORD; poverty may lead to stealing and dishonoring God',
    'if I full I fit deny Lord if poor I fit steal shame God name', 'Tí mo bá yó mo lè sẹ́ OLUWA tí mo bá jẹ́ tálákà mo lè jalè ba orúkọ Ọlọ́run jẹ́', 'Bin ich satt könnte ich den HERRN verleugnen bin ich arm könnte ich stehlen', 'Pen esba vekichashti veamarti mi Adonai ufen ivaresh veganavti vetafasti shem Elohai',
    [['fr', 'rassasié je pourrais renier Dieu pauvre je pourrais voler', 'when full I might deny God; when poor I might steal']]),
  row(`Do not slander a servant to their master; the servant may curse you, and the guilt will land on you. {{pcm}}, {{yo}}, {{de}}, {{he}}. Hold up, careless accusation has a cost. {{ig}}.`, 'do not accuse a servant to a master lest guilt fall on you',
    'no accuse servant to master e fit curse you guilt go meet you', 'Má fi ìránṣẹ́ sùn sí ọ̀gá rẹ kí ègún àti ẹ̀bi má bà ọ', 'Verleumde keinen Diener beim Herrn sonst trifft dich Schuld', 'Al talshen eved el adonav pen yekalelkha veashamta',
    [['ig', 'ebo ebubo ụgha megide ohu n’ihu nna ukwu ya', 'do not falsely accuse a servant before their master']]),
  row(`There is a generation that curses its father and will not bless its mother. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, Agur calls out contempt at home. {{ha}}.`, 'some curse fathers and do not bless mothers',
    'some children curse papa no bless mama', 'Àwọn kan ń fi bàbá bú kò sì yin ìyá', 'Manche verfluchen den Vater und segnen die Mutter nicht', 'Dor aviv yekalel veet imo lo yevarekh',
    [['ha', 'wasu suna la’antar uba ba sa albarkaci uwa', 'some curse father and do not bless mother']]),
  row(`There is a generation convinced it is clean while its filth is still on it. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, self-approval is not the same as being washed. {{jam}}.`, 'some think themselves pure but remain unwashed',
    'some think dem clean but dirt still dey', 'Àwọn kan ro pé wọ́n mọ́ ṣùgbọ́n èérí ṣì wà lára wọn', 'Manche halten sich für rein sind aber ungewaschen', 'Dor tahor beeinav umitzoato lo ruchatz',
    [['jam', 'dem think dem clean but dirt still deh pon dem', 'they think they are clean while dirt remains']]),
  row(`There is a generation with eyes lifted sky-high in pride. {{pcm}}, {{yo}}, {{de}}, {{he}}. Highkey, you can see the arrogance on their faces. {{fr}}.`, 'some look with lofty and arrogant eyes',
    'some people eye high with pride', 'Àwọn kan ń wo sókè pẹ̀lú ìgbéraga', 'Manche blicken hochmütig mit erhobenen Augen', 'Dor mah ramu einav veafapav yinaseu',
    [['fr', 'certains lèvent les yeux avec orgueil', 'some lift their eyes in pride']]),
  row(`There is a generation whose teeth are swords and jaws are knives, swallowing the poor and needy from the earth. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, Agur's image makes predatory power impossible to miss. {{ig}}.`, 'some devour the poor and needy as if with swordlike teeth',
    'some get sword teeth devour poor and needy', 'Àwọn kan ní eyín bí idà wọ́n ń jẹ talákà àti aláìní run', 'Manche haben Schwertzähne und verschlingen Arme und Bedürftige', 'Dor charavot shinav umaachaletot metalaotav leechol aniyim mearetz',
    [['ig', 'ezé ha dị ka mma agha ha na-eripịa ndị ogbenye', 'their teeth are like swords and they devour the poor']]),
  row(`The leech's two daughters cry, Give, give! {{pcm}}, {{yo}}, {{de}}, {{he}}. Agur says three things never fill up—four never say, Enough. Hold up, the list is coming. {{ha}}.`, 'the leech cries for more and four things are never satisfied',
    'leech daughters shout give give four things no satisfy', 'Àwọn ọmọ ẹ̀jẹ̀ ń ké fún sí i ohun mẹ́rin kò tẹ́lọ́rùn', 'Die Töchter des Blutegels rufen Gib vier Dinge werden nie satt', 'Laalukah shtei vanot hav hav shalosh henah lo tisbanah arba lo amru hon',
    [['ha', 'ɗiyan matsattsaku biyu suna cewa ba ni abubuwa huɗu ba su ƙoshi', 'the leech’s two daughters cry give, and four things are not satisfied']]),
  row(`The grave, a womb longing for a child, dry ground still thirsty for water, and fire—none of them says, Enough. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, the ache in this list is real. {{jam}}.`, 'grave, barren womb, thirsty earth, and fire are unsatisfied',
    'grave barren womb dry land fire no say enough', 'Ibojì inú tí kò lóyún ilẹ̀ gbígbẹ àti iná kò ní tó', 'Grab unfruchtbarer Schoß durstige Erde und Feuer sagen nie genug', 'Sheol veotzer rechem eretz lo saveah mayim veesh lo amrah hon',
    [['jam', 'grave barren womb dry land an fire never seh enough', 'grave, barren womb, dry land, and fire never say enough']]),
  row(`The eye mocking a father and sneering at a mother's instruction will meet a grim end: valley ravens peck it, and young eagles feed on it. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, Agur's warning is severe. {{fr}}.`, 'mockery of father and mother is pictured ending in ravens and eagles',
    'eye wey mock papa reject mama raven eagle go pick am', 'Ojú tó fi bàbá ṣe ẹlẹ́yà tí ó kọ ìyá ẹyẹ yóò yọ ọ́', 'Das Auge das Vater verspottet und Mutter verachtet wird von Raben und Adlern gefressen', 'Ayin tilag leav vetavuz likahat em yikruha orvei nachal veyochluha vnei nasher',
    [['fr', 'l’œil qui méprise père et mère sera becqueté par les oiseaux', 'the eye despising father and mother will be pecked by birds']]),
  row(`Three things leave me amazed—four I cannot fully trace. {{pcm}}, {{yo}}, {{de}}, {{he}}. Hold up, Agur is counting wonders now. {{ig}}.`, 'three, even four, things are too wonderful to understand',
    'three things amaze me four I no understand', 'Ohun mẹ́ta yà mí lẹ́nu mẹ́rin mi ò lóye', 'Drei Dinge erstaunen mich vier begreife ich nicht', 'Shalosh henah nifleu mimeni vearba lo yedatim',
    [['ig', 'ihe atọ tụrụ m n’anya anọ enweghị m nghọta', 'three things amaze me and four I do not understand']]),
  row(`An eagle crossing the sky, a snake moving over rock, a ship cutting through the sea, and a man with a young woman—each path amazes me. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, Agur cannot map the mystery of these movements. {{ha}}.`, 'Agur marvels at eagle, serpent, ship, and man with a young woman',
    'eagle fly snake move rock ship sail man with young woman amaze me', 'Ìdí ẹyẹ lójú ọ̀run ejò lórí àpáta ọkọ̀ lókún ọkùnrin pẹ̀lú ọ̀dọ́bìnrin yà mí lẹ́nu', 'Adler am Himmel Schlange auf Fels Schiff im Meer Mann mit junger Frau erstaunen mich', 'Derekh hanesher bashamayim derekh nachash alei tzur derekh oniyah velev yam vederekh gever bealmah',
    [['ha', 'hanyar gaggafa da maciji da jirgi da namiji tare da budurwa tana ba ni mamaki', 'the ways of eagle, snake, ship, and man with a young woman amaze me']]),
  row(`Here is the adulterous woman's pattern in his picture: she eats, wipes her mouth, and says she has done no wrong. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, the point is denial after betrayal. {{jam}}.`, 'an adulterous woman denies wrongdoing as casually as wiping her mouth',
    'adulterous woman eat wipe mouth say I do no wrong', 'Obìnrin alágbèrè jẹun nu ẹnu sọ pé kò ṣe ibi', 'Die ehebrecherische Frau isst wischt den Mund und leugnet Schuld', 'Ken derekh ishah menaafet achlah umachatah piha veamrah lo faalti aven',
    [['jam', 'adulterous woman wipe har mouth an seh she do nuh wrong', 'the adulterous woman wipes her mouth and denies wrongdoing']]),
  row(`Three things shake the earth—four it can barely bear. {{pcm}}, {{yo}}, {{de}}, {{he}}. Hold up, another counted warning is opening. {{fr}}.`, 'three, even four, things disturb the earth',
    'three things shake earth four e no fit bear', 'Ohun mẹ́ta ń mì ilẹ̀ mẹ́rin ilẹ̀ kò lè gbà', 'Drei Dinge erschüttern die Erde vier erträgt sie kaum', 'Tachat shalosh ragzah eretz vetachat arba lo tuchal seet',
    [['fr', 'trois choses secouent la terre quatre lui pèsent', 'three things shake the earth and four weigh on it']]),
  row(`A servant who takes the throne and a fool who eats until full are two of them. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, Agur sees disorder in power without wisdom. {{ig}}.`, 'a servant reigning and a fool filled with food disturb the order',
    'servant become king fool belly full shake things', 'Ìránṣẹ́ di ọba aṣiwèrè yó tán wọ́n ń da nǹkan rú', 'Ein Diener herrscht ein Narr wird satt und alles gerät ins Wanken', 'Tachat eved ki yimloch venaval ki yisba lachem',
    [['ig', 'ohu na-achị na onye nzuzu juputara n’ụtụtụ na-eweta ọgba aghara', 'a servant ruling and a fool filled with food bring disorder']]),
  row(`The list also names a woman considered hateful when she marries and a servant woman replacing her mistress. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, Agur is describing social upheaval, and the wording needs careful reading. {{ha}}.`, 'a hated woman marrying and maidservant succeeding her mistress complete the list',
    'woman wey dem hate marry maid inherit mistress place', 'Obìnrin tí wọ́n kórìíra fẹ́ ọkọ ìránṣẹ́bìnrin gba ipò ọ̀gá rẹ', 'Eine ungeliebte Frau heiratet eine Magd tritt an Stelle ihrer Herrin', 'Tachat senuah ki tivael veshifchah ki tirash gevirtah',
    [['ha', 'matar da ake ƙi ta yi aure baiwa ta gaji uwar gidanta', 'a disliked woman marries and a maid inherits her mistress’s place']]),
  row(`Four tiny creatures on earth show huge wisdom. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, Agur is about to learn from the small ones. {{jam}}.`, 'four small creatures are exceptionally wise',
    'four small creatures get big wisdom', 'Ẹ̀dá kékeré mẹ́rin ní ọgbọ́n ńlá', 'Vier kleine Geschöpfe zeigen große Weisheit', 'Arba hem ketanei aretz vehemah chachamim mechukamim',
    [['jam', 'four likkle creature show big wisdom', 'four small creatures show great wisdom']]),
  row(`Ants are not physically strong, yet they stock food in summer. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, planning makes their smallness count. {{fr}}.`, 'weak ants prepare their food in summer',
    'ants no strong but dem prepare food for summer', 'Èèrà kò lágbára ṣùgbọ́n wọ́n pèsè oúnjẹ ní ìgbà ẹ̀ẹ̀rùn', 'Ameisen sind schwach doch sammeln Sommernahrung', 'Hanemalim am lo az vayakhinu vakayitz lachmam',
    [['fr', 'les fourmis préparent leur nourriture en été', 'ants prepare their food in summer']]),
  row(`Rock hyraxes are a fragile bunch, yet they make homes in the cliffs. {{pcm}}, {{yo}}, {{de}}, {{he}}. Lowkey, shelter is their smart move. {{ig}}.`, 'weak hyraxes make homes in rocks',
    'small weak hyrax make house for rocks', 'Ẹranko kékeré aláìlágbára ń ṣe ilé nínú àpáta', 'Schwache Klippschliefer wohnen sicher im Fels', 'Shefanim am lo atzum vayasimu vasela beitam',
    [['ig', 'anụ ndị na-adịghị ike na-ewu ụlọ n’oké nkume', 'weak animals make homes in the rocks']]),
  row(`Locusts have no king, but they march out together in ordered bands. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, they coordinate without a crown. {{ha}}.`, 'locusts have no king yet move together in bands',
    'locust no king but dem move together in group', 'Eṣú kò ní ọba ṣùgbọ́n wọ́n ń rìn pọ̀ ní ẹgbẹ́', 'Heuschrecken haben keinen König ziehen aber in Gruppen aus', 'Melekh ein laarbeh vayetze chotzetz kulo',
    [['ha', 'fari ba su da sarki amma suna fita tare cikin rukuni', 'locusts have no king but go out together in groups']]),
  row(`A spider can be caught with the hands, yet it finds its way into a king's palace. {{pcm}}, {{yo}}, {{de}}, {{he}}. That's wild: small does not mean shut out. {{jam}}.`, 'a catchable spider still reaches kings’ palaces',
    'spider small hand fit catch am yet e enter king palace', 'Alántakùn kékeré a lè fi ọwọ́ mú un ṣùgbọ́n ó wọ ààfin ọba', 'Eine Spinne fängt man mit Händen doch sie ist im Königspalast', 'Shemamit beyadayim tetapes vehi beheikhlei melekh',
    [['jam', 'spider small but deh inna king palace', 'the spider is small yet present in a king’s palace']]),
  row(`Three creatures stride with style—four move with striking confidence. {{pcm}}, {{yo}}, {{de}}, {{he}}. Hold up, watch Agur's final parade. {{fr}}.`, 'three, even four, have stately movement',
    'three move fine four walk with style', 'Mẹ́ta ń rìn lẹ́wà mẹ́rin ń rìn pẹ̀lú ìyì', 'Drei schreiten stattlich vier gehen eindrucksvoll', 'Shalosh hemah meitivei tzaad vearba meitivei lechet',
    [['fr', 'trois avancent avec allure quatre marchent fièrement', 'three move with style and four walk proudly']]),
  row(`The lion, strongest among beasts, does not back down before any other. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, its stride says courage. {{ig}}.`, 'the lion is strong among beasts and does not retreat',
    'lion strong pass beasts e no retreat', 'Kìnnìún lágbára láàárín ẹranko kò sì sá fún ẹnikẹ́ni', 'Der Löwe ist stark unter Tieren und weicht niemandem', 'Layish gibor babehemah velo yashuv mipnei kol',
    [['ig', 'ọdụm siri ike n’etiti anụmanụ ọ naghị alaghachi azụ', 'the lion is strong among beasts and does not retreat']]),
  row(`A greyhound, a he-goat, and a king whose people do not rise against him complete the list. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, Agur pictures a steady, commanding walk. {{ha}}.`, 'greyhound, he-goat, and unopposed king move with stately bearing',
    'greyhound he goat king wey nobody oppose walk with style', 'Ajá eré ewúrẹ́ akọ àti ọba tí kò sí ẹni tó dìde sí ń rìn pẹ̀lú ìyì', 'Windhund Ziegenbock und unangefochtener König schreiten stattlich', 'Zarzir motnayim o tayish umelekh alkum imo',
    [['ha', 'karen gudu da bunsuru da sarki mara mai adawa suna tafiya da ƙarfi', 'greyhound, he-goat, and unopposed king walk with strength']]),
  row(`If you have acted foolishly by pushing yourself up, or even plotted harm, put a hand over your mouth. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, stop the next proud word before it lands. {{jam}}.`, 'if pride or evil thought takes hold, stop speaking',
    'if pride or evil thought dey put hand for mouth', 'Tí ìgbéraga tàbí èrò ibi bá dé fi ọwọ́ bo ẹnu', 'Wenn Stolz oder böser Gedanke kommt halte die Hand vor den Mund', 'Im navalta behitnase veim zamota yad lepeh',
    [['jam', 'if pride or wicked thought rise put yuh hand pon mouth', 'if pride or evil thought rises, put a hand over the mouth']]),
  row(`Churn milk and butter comes; squeeze a nose and blood comes; press anger and a fight comes. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, the outcome follows the pressure. {{es}}, {{sw}}.`, 'churning produces butter, nose pressure blood, and anger pressure strife',
    'churn milk get butter squeeze nose get blood push anger get fight', 'Lu wàrà di bọ́tà tẹ imú di ẹ̀jẹ̀ ru ìbínú di ìjà', 'Milch rühren bringt Butter Nase drücken bringt Blut Zorn pressen bringt Streit', 'Ki mitz chalav yotzi chemah umitz af yotzi dam umitz apayim yotzi riv',
    [['es', 'batir leche da mantequilla y provocar ira trae pelea', 'churning milk makes butter and provoking anger brings a fight'], ['sw', 'kukamua maziwa huleta siagi kuchochea hasira huleta ugomvi', 'churning milk brings butter and stirring anger brings conflict']]),
];

// Split each source claim across the core switches within the verse flow.
const reframe = (verse, text, pcm, yo, de) => {
  const item = rows[verse - 1];
  item.text = text;
  for (const [language, phrase, gloss] of [['pcm', ...pcm], ['yo', ...yo], ['de', ...de]]) {
    const switchItem = item.sw.find(([key]) => key === language);
    switchItem[1] = phrase;
    switchItem[2] = gloss;
  }
};
reframe(1, `{{he}}—{{pcm}}. {{yo}} heard {{de}}. For real, these are Agur son of Jakeh's weighty words to Ithiel and Ucal. {{fr}}.`,
  ['Agur Jakeh son dey speak', 'Agur son of Jakeh speaks'], ['fún Ithiel àti Ucal', 'to Ithiel and Ucal'], ['eine ernste gewichtige Botschaft', 'a serious weighty message']);
reframe(2, `{{he}}—{{pcm}}. {{yo}}? {{de}}. No cap, I know how little human understanding I carry. {{ig}}.`,
  ['I dull pass other people', 'I am duller than other people'], ['òye ènìyàn kò sí lọ́wọ́ mi', 'human understanding is not with me'], ['geringer als andere Menschen', 'less than other people']);
reframe(3, `{{he}}—{{pcm}}; {{yo}} still eludes me. {{de}}. Seriously, I will not pretend to know the Holy One. {{ha}}.`,
  ['I never learn wisdom well', 'I have not learned wisdom'], ['ìmọ̀ nípa Ẹni Mímọ́', 'knowledge of the Holy One'], ['mir fehlt dieses Wissen', 'I lack this knowledge']);
reframe(4, `{{he}}—who climbed heaven and came back down? {{pcm}}; {{yo}}; {{de}}. What is that one's name, and the son's name, if you know? Hold up, who fixed earth's far edges? {{jam}}.`,
  ['who hold wind for fist', 'who holds the wind in a fist'], ['ta ló di omi mú', 'who held the waters'], ['wer gründete die ganze Erde', 'who established the whole earth']);
reframe(5, `{{he}}—{{pcm}}; {{yo}} shelters {{de}}. No cap, God's tested words hold firm for anyone taking refuge in him. {{fr}}.`,
  ['every God word pure well', 'every word of God is pure'], ['ó ń dáàbò bò wọ́n', 'he protects them'], ['alle die bei ihm Zuflucht suchen', 'all who seek refuge with him']);
reframe(6, `{{he}}—{{pcm}}. {{yo}}, or {{de}}. For real, do not freestyle God's speech; his rebuke will expose a lie. {{ig}}.`,
  ['no add to God word', 'do not add to God’s word'], ['ó lè bá ọ wí', 'he may rebuke you'], ['du stehst als Lügner da', 'you stand exposed as a liar']);
reframe(7, `{{he}}—God, {{pcm}}. {{yo}} {{de}}. Seriously, do not withhold these two requests before I die. {{ha}}.`,
  ['I ask two things abeg', 'I ask for two things, please'], ['má kọ ohun méjèèjì', 'do not refuse both things'], ['vor meinem eigenen Tod', 'before my own death']);
reframe(8, `{{he}}—{{pcm}}. {{yo}} is my ask, and {{de}}. No cap, give me truth and enough food, neither poverty nor riches. {{jam}}.`,
  ['take lies far from me', 'take falsehood far from me'], ['má fún mi ní òṣì tàbí ọrọ̀', 'give me neither poverty nor riches'], ['nur das nötige Brot', 'only the food I need']);
reframe(9, `{{he}}—{{pcm}}? {{yo}}, or {{de}}. For real, fullness might make me deny the LORD, while poverty might make me steal and dishonor his name. {{fr}}.`,
  ['if I full I deny God', 'if I am full I might deny God'], ['tí mo bá tálákà mo lè jalè', 'if I am poor I might steal'], ['den Namen meines Gottes entehren', 'dishonor the name of my God']);
reframe(10, `{{he}}—{{pcm}} to {{yo}}; {{de}}. Hold up, an accusation could bring a servant's curse and leave you guilty. {{ig}}.`,
  ['no slander servant for oga', 'do not slander a servant to the master'], ['ọ̀gá rẹ fúnra rẹ', 'his own master'], ['sonst trifft dich die Schuld', 'otherwise guilt falls on you']);
reframe(11, `{{he}}—{{pcm}}, while {{yo}}. {{de}}. Seriously, a generation can curse its father and withhold blessing from its mother. {{ha}}.`,
  ['some people curse their papa', 'some people curse their father'], ['kò sì yin ìyá wọn', 'and they do not bless their mother'], ['eine solche ganze Generation', 'an entire generation like this']);
reframe(12, `{{he}}—{{pcm}}. {{yo}}, yet {{de}}. No cap, thinking you are clean does not wash the dirt away. {{jam}}.`,
  ['some people think dem clean', 'some people think they are clean'], ['èérí ṣì wà lára wọn', 'filth still remains on them'], ['in eigenen Augen rein', 'pure in their own eyes']);
reframe(13, `{{he}}—{{pcm}}. {{yo}} shows in {{de}}. Highkey, pride lifts their eyes and their eyelids. {{fr}}.`,
  ['some people eye dey high', 'some people’s eyes look lofty'], ['ìgbéraga kún inú wọn', 'pride fills them'], ['ihren hoch erhobenen Lidern', 'their highly raised eyelids']);
reframe(14, `{{he}}—{{pcm}}, {{yo}}, with {{de}}. Seriously, their mouths make prey of the poor and needy on earth. {{ig}}.`,
  ['dem teeth be like sword', 'their teeth are like swords'], ['wọ́n ń jẹ talákà àti aláìní run', 'they devour the poor and needy'], ['Messer in ihren Kiefern', 'knives in their jaws']);
reframe(15, `{{he}}—{{pcm}} cry {{yo}}. {{de}}. Hold up, Agur counts three that never fill up, then four that never say “Enough.” {{ha}}.`,
  ['leech get two daughters', 'the leech has two daughters'], ['fún mi fún mi', 'give me, give me'], ['vier Dinge werden niemals satt', 'four things are never satisfied']);
reframe(16, `{{he}}—{{pcm}}, {{yo}}, {{de}}. Seriously, the grave, barren womb, dry earth, and fire never call out “Enough.” {{jam}}.`,
  ['grave no ever say enough', 'the grave never says enough'], ['inú tí kò lóyún', 'the womb that has not conceived'], ['durstige Erde und Feuer', 'thirsty earth and fire']);
reframe(17, `{{he}}—{{pcm}}. {{yo}}, and {{de}}. Seriously, the eye scorning father and mother meets valley ravens and young eagles. {{fr}}.`,
  ['eye wey mock papa', 'an eye that mocks the father'], ['ó kẹ́gàn ìtọ́ni ìyá', 'it scorns a mother’s instruction'], ['Talraben picken es aus', 'valley ravens peck it out']);
reframe(18, `{{he}}—{{pcm}}; {{yo}}. {{de}}. Hold up, three things amaze me, even four I cannot understand. {{ig}}.`,
  ['three things dey amaze me', 'three things amaze me'], ['mẹ́rin mi ò lóye', 'four I do not understand'], ['wunderbar und schwer zu begreifen', 'wonderful and hard to comprehend']);
reframe(19, `{{he}}—{{pcm}}, {{yo}}, {{de}}, and a man with a young woman. For real, who can trace these four paths? {{ha}}.`,
  ['eagle fly across the sky', 'an eagle flies across the sky'], ['ejò ń rìn lórí àpáta', 'a serpent moves on a rock'], ['ein Schiff im weiten Meer', 'a ship in the wide sea']);
reframe(20, `{{he}}—{{de}}: {{pcm}}. {{yo}}. Seriously, she wipes her mouth after eating and says she has done nothing wrong. {{jam}}.`,
  ['she eat wipe her mouth', 'she eats and wipes her mouth'], ['kò ṣe ibi kankan', 'she has done no wrong'], ['eine ehebrecherische Frau handelt so', 'an adulterous woman acts this way']);
reframe(21, `{{he}}—{{pcm}}; {{yo}}. {{de}}. Hold up, Agur counts three things that shake the earth and a fourth it can scarcely bear. {{fr}}.`,
  ['three things shake the earth', 'three things shake the earth'], ['mẹ́rin ilẹ̀ kò lè gbà', 'four the earth cannot bear'], ['unter dieser schweren Last', 'under this heavy burden']);
reframe(22, `{{he}}—{{pcm}}, then {{yo}}. {{de}}. Seriously, a servant taking power and a fool eating to the full are on the list. {{ig}}.`,
  ['servant take king seat', 'a servant takes the royal seat'], ['aṣiwèrè yó ní oúnjẹ', 'a fool is full of food'], ['beides erschüttert diese Ordnung', 'both disturb this order']);
reframe(23, `{{he}}—{{pcm}}; {{yo}}—{{de}}. Seriously, this is Agur's picture of a disliked woman marrying and a maid succeeding her mistress. {{ha}}.`,
  ['woman wey dem dislike marry', 'a woman they dislike marries'], ['ìránṣẹ́bìnrin gba ipò ọ̀gá rẹ', 'a maid takes her mistress’s place'], ['den Platz ihrer Herrin', 'the place of her mistress']);
reframe(24, `{{he}}—{{pcm}} on earth, but {{yo}}. {{de}}. No cap, small creatures can carry remarkable wisdom. {{jam}}.`,
  ['four small creatures dey here', 'four small creatures are here'], ['ọgbọ́n ńlá wà lára wọn', 'great wisdom is in them'], ['klein und dennoch überaus klug', 'small yet exceptionally wise']);
reframe(25, `{{he}}—{{pcm}}, yet {{yo}} {{de}}. For real, ants prepare their food in summer despite their small strength. {{fr}}.`,
  ['ants no get plenty strength', 'ants are not very strong'], ['wọ́n pèsè oúnjẹ sílẹ̀', 'they prepare food in advance'], ['während der warmen Sommerzeit', 'during the warm summertime']);
reframe(26, `{{he}}—{{pcm}}, yet {{yo}} nest {{de}}. Lowkey, these weak rock hyraxes make the cliffs their shelter. {{ig}}.`,
  ['hyrax no get strong power', 'the hyrax has little strength'], ['wọ́n kọ́ ilé wọn', 'they make their homes'], ['in den festen Felsen', 'in the solid rocks']);
reframe(27, `{{he}}—{{pcm}}, yet {{yo}} move {{de}}. For real, locusts go out in bands without a king. {{ha}}.`,
  ['locust no get any king', 'locusts have no king'], ['wọ́n ń jáde papọ̀', 'they go out together'], ['in geordneten großen Gruppen', 'in large ordered groups']);
reframe(28, `{{he}}—{{pcm}} can catch it, yet {{yo}} {{de}}. That's wild, the little creature turns up in kings’ palaces. {{jam}}.`,
  ['human hand fit catch spider', 'a human hand can catch the spider'], ['ó sì wà níbẹ̀', 'yet it is there'], ['in den Palästen der Könige', 'in the palaces of kings']);
reframe(29, `{{he}}—{{pcm}}, even {{yo}}. {{de}}. Hold up, watch these stately ways of walking. {{fr}}.`,
  ['three move with fine stride', 'three move with a stately stride'], ['mẹ́rin ń rìn pẹ̀lú ìyì', 'four walk with dignity'], ['ihr Gang fällt auf', 'their gait stands out']);
reframe(30, `{{he}}—{{pcm}}; {{yo}}. {{de}}. No cap, the lion is strong among beasts and does not retreat before any. {{ig}}.`,
  ['lion strong pass other beasts', 'the lion is strong among beasts'], ['kò sá fún ẹnikẹ́ni', 'it runs from no one'], ['es weicht keinem Tier zurück', 'it does not retreat before any animal']);
reframe(31, `{{he}}—{{pcm}}, {{yo}}, and {{de}}. For real, the list ends with a king whose people do not rise against him. {{ha}}.`,
  ['greyhound dey move with style', 'the greyhound moves with style'], ['ewúrẹ́ akọ ń rìn', 'the he-goat walks'], ['ein König ohne Gegenwehr', 'a king without opposition']);
reframe(32, `{{he}}—{{pcm}} or {{yo}}? {{de}}. Seriously, if pride or harmful plotting rose in you, put a hand over your mouth. {{jam}}.`,
  ['if you foolish lift yourself', 'if you foolishly exalt yourself'], ['tí o bá gbèrò ibi', 'if you planned evil'], ['leg die Hand auf den Mund', 'put your hand over your mouth']);
reframe(33, `{{he}}—{{pcm}}, {{yo}}, and {{de}}. No cap, pressed milk brings butter, a squeezed nose brings blood, and provoked anger brings strife. {{es}}, {{sw}}.`,
  ['churn milk butter go come', 'churn milk and butter comes'], ['tẹ imú ẹ̀jẹ̀ yóò jáde', 'press the nose and blood comes out'], ['gereizter Zorn erzeugt Streit', 'provoked anger creates strife']);

for (const [verse, meaning] of [
  [1, 'words of Agur son of Jakeh, an oracle to Ithiel and Ucal'],
  [4, 'who ascended heaven, gathered wind, bound waters, and established earth'],
  [8, 'remove falsehood; give neither poverty nor riches, only my allotted food'],
  [9, 'lest I be full and deny the LORD or poor and steal'],
  [14, 'some have swordlike teeth to devour poor and needy'],
  [15, 'the leech has daughters calling give; four things never say enough'],
  [17, 'the eye mocking father and disobeying mother is pecked by birds'],
  [19, 'the ways of eagle, snake, ship, and man with a young woman'],
  [20, 'an adulterous woman eats, wipes her mouth, and says she did no wrong'],
  [23, 'a hated woman marrying and a servant girl inheriting her mistress’s place'],
  [31, 'a greyhound or he-goat, and a king with no uprising against him'],
  [33, 'churning milk yields butter, pressing nose yields blood, stirring anger yields strife'],
]) rows[verse - 1].sw.find((item) => item[0] === 'he')[2] = meaning;

writeWisdomDraft('Proverbs', 30, rows);
