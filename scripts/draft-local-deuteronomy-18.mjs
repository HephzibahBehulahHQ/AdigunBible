import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `{{he}} {{pcm}}; {{yo}} and {{de}}. For real, the Levites' portion comes from the LORD's offerings, not land beside Israel's tribes. {{fr}}.`,
    sw: [['pcm','among una Israel tribe land','among the land of your Israelite tribes'],['yo','wọ́n yóò jẹ ẹbọ Olúwa','they will eat the LORD’s offerings'],['de','vom Anteil des HERRN leben','live from the LORD’s portion'],['he','Lo yihyeh lakohanim haleviyim chelek venachalah','the Levitical priests have no share or inheritance'],['fr','ils vivent des offrandes du Seigneur','they live from the LORD’s offerings']],
  },
  {
    text: `{{pcm}} among their fellow Israelites; {{yo}}—{{he}}—{{de}}. No cap, the LORD himself, not family acreage, is their inheritance. {{ig}}.`,
    sw: [['pcm','no get family land share','receive no family land share'],['yo','Olúwa fúnra rẹ ni ogún wọn','the LORD himself is their inheritance'],['de','wie er ihnen versprochen hat','as he promised them'],['he','Adonai hu nachalato kaasher diber lo','the LORD is his inheritance as he said to him'],['ig','Onyenweanyị bụ ihe nketa ha','the LORD is their inheritance']],
  },
  {
    text: `{{pcm}}, {{he}}: {{yo}}, {{de}}. For real, from an ox or sheep sacrifice the priest gets those exact portions. {{ha}}.`,
    sw: [['pcm','when people sacrifice cow sheep','when people sacrifice an ox or sheep'],['yo','fún àlùfáà ní èjìká','give the priest the shoulder'],['de','beide Backen und den Magen','both cheeks and the stomach'],['he',"Mishpat hakohanim me'et ha'am",'the right of the priests from the people'],['ha','A ba firist kafa da kumatu','give the priest the shoulder and cheeks']],
  },
  {
    text: `{{pcm}}—{{he}}—with {{yo}} {{de}}. Fam, grain, wine, oil, and sheep's fleece all belong on the firstfruits list. {{jam}}.`,
    sw: [['pcm','give priest first grain harvest','give the priest the first grain harvest'],['yo','ọti wáìnì àti òróró','wine and oil'],['de','und die erste Schafwolle','and the first sheep’s fleece'],['he','Reshit degankha titten lo','give him the first of your grain'],['jam','Give di priest di first wool','give the priest the first wool']],
  },
  {
    text: `{{he}} {{pcm}} {{yo}} {{de}}—he and his sons through every generation. For real, service in the LORD's name is why that share is theirs. {{fr}}.`,
    sw: [['pcm','God pick am from tribes','God picked him from the tribes'],['yo','láti dúró ṣe ìránṣẹ́','to stand and serve'],['de','in seinem Namen immerfort','in his name continually'],['he','Ki vo bachar Adonai Elohekha','for the LORD your God chose him'],['fr','il sert en son nom toujours','he serves in his name continually']],
  },
  {
    text: `{{he}}—{{pcm}}—he may go {{yo}} {{de}}. No cap, a Levite's full desire to serve can carry him to the LORD's chosen place. {{ig}}.`,
    sw: [['pcm','Levite fit leave any town','a Levite may leave any town'],['yo','pẹ̀lú gbogbo ìfẹ́ ọkàn rẹ','with all the desire of his heart'],['de','an den erwählten Ort','to the chosen place'],['he','Ki yavo halevi meachad shearekha','if a Levite comes from one of your towns'],['ig','Ọ bịara n’ebe Chineke họọrọ','he comes to the place God chose']],
  },
  {
    text: `{{he}} {{yo}} {{pcm}} {{de}}. For real, he joins the Levites already standing before the LORD. {{ha}}.`,
    sw: [['pcm','with other Levite brothers dem','with his other Levite brothers'],['yo','ní orúkọ Olúwa Ọlọ́run rẹ','in the name of the LORD his God'],['de','die dort vor ihm stehen','who stand there before him'],['he','Vesheret beshem Adonai Elohav','and he ministers in the name of the LORD his God'],['ha','Ya yi hidima tare da su','he serves together with them']],
  },
  {
    text: `{{pcm}} {{yo}}—{{he}}—{{de}}. No cap, selling family property does not cancel that Levite's equal food share. {{jam}}.`,
    sw: [['pcm','give am equal food share','give him an equal food portion'],['yo','pẹ̀lú àwọn Lefi mìíràn','with the other Levites'],['de','trotz Verkauf des Familienbesitzes','despite the sale of family property'],['he','Chelek kechelek yokhelu levado','they eat equal portions apart'],['jam','Property sale nuh cancel him share','sale of property does not cancel his share']],
  },
  {
    text: `{{pcm}}, {{he}} {{yo}} {{de}}. Fam, when the LORD brings you into the land, do not copy those nations' detestable practices. {{fr}}.`,
    sw: [['pcm','as una enter new land','as you enter the new land'],['yo','Má kọ́ ìṣe ìríra wọn','do not learn their detestable practices'],['de','der Völker um euch','of the nations around you'],['he','Lo tilmad laasot ketoavot hagoyim hahem','do not learn to do those nations’ detestable practices'],['fr','ne copie pas leurs pratiques odieuses','do not copy their detestable practices']],
  },
  {
    text: `{{he}}—{{pcm}}—or {{yo}} {{de}}. For real, no divination, omen-reading, spells, or sorcery belongs here either. {{ig}}.`,
    sw: [['pcm','no pass child through fire','do not pass a child through fire'],['yo','má ṣe iṣẹ́ àjẹ́','do not practice sorcery'],['de','keine Zeichen oder Omen deuten','do not interpret signs or omens'],['he','Lo yimatze vekha maavir beno uvito baesh','let no one among you pass son or daughter through fire'],['ig','Emela ịgba afa ma ọlị','do not practice divination']],
  },
  {
    text: `{{he}}—{{pcm}}—{{yo}} {{de}}. No cap, charmers, mediums, spiritists, and those calling the dead are all forbidden. {{ha}}.`,
    sw: [['pcm','no charm person at all','do not charm anyone'],['yo','má ṣe bá ẹ̀mí sọ̀rọ̀','do not speak with spirits'],['de','oder die Toten befragen','or consult the dead'],['he','Veshoel ov veyidoni vedoresh el hametim','one who consults spirits or seeks the dead'],['ha','Kada a nemi shawarar matattu','do not seek counsel from the dead']],
  },
  {
    text: `{{he}}; {{yo}} {{pcm}} {{de}}. For real, those practices are why the LORD drives the nations out before you. {{jam}}.`,
    sw: [['pcm','God drive dem nation comot','God drives those nations out'],['yo','nítorí gbogbo ìṣe ìríra wọ̀nyí','because of all these detestable practices'],['de','vor euren Augen hinaus','out before your eyes'],['he','Ki toavat Adonai kol oseh eleh','everyone doing these things is detestable to the LORD'],['jam','Dem practice bring serious judgment','those practices bring serious judgment']],
  },
  {
    text: `{{he}}—{{pcm}}—{{yo}}—{{de}}. For real, the LORD your God calls for undivided loyalty. {{fr}}.`,
    sw: [['pcm','no divide your heart two ways','do not divide your heart two ways'],['yo','jẹ́ olóòótọ́ fún Olúwa','be loyal to the LORD'],['de','bleib ganz bei ihm','stay wholly with him'],['he','Tamim tihyeh im Adonai Elohekha','be wholehearted with the LORD your God'],['fr','sois entièrement fidèle au Seigneur','be wholly faithful to the LORD']],
  },
  {
    text: `{{he}}; {{pcm}}—{{yo}}—{{de}}. Hold up, the nations you displace listen to diviners, but the LORD has not given you that path. {{ig}}.`,
    sw: [['pcm','but God no give una dat','but God did not give you that'],['yo','má tẹ̀lé àwọn afọṣẹ wọ̀nyí','do not follow these diviners'],['de','nicht euer Weg vor Gott','not your way before God'],['he','Ki hagoyim haeleh el meonenim veel kosmim yishmau','these nations listen to omen readers and diviners'],['ig','Unu esola ụzọ ha','do not follow their path']],
  },
  {
    text: `{{pcm}} {{he}} {{de}}; {{yo}}. For real, listen to the prophet the LORD raises like Moses from your own people. {{ha}}.`,
    sw: [['pcm','God go raise am up','God will raise him up'],['yo','ẹ gbọ́ ọ̀rọ̀ rẹ dáadáa','listen carefully to his words'],['de','aus eurer eigenen Mitte','from your own midst'],['he','Navi mikirbekha meachekha kamoni','a prophet from your brothers like me'],['ha','Ku saurare shi da kyau','listen to him carefully']],
  },
  {
    text: `{{pcm}}, you pleaded, “{{he}}; {{yo}}, {{de}}.” No cap, the great assembly feared the LORD's voice and fire. {{jam}}.`,
    sw: [['pcm','for Horeb big assembly dat day','at Horeb’s great assembly that day'],['yo','kí n má rí iná ńlá náà','let me not see that great fire'],['de','sonst muss ich sterben','otherwise I must die'],['he','Lo osef lishmoa et kol Adonai Elohai','let me not again hear the voice of the LORD my God'],['jam','Di big fire make dem fear death','the great fire made them fear death']],
  },
  {
    text: `The LORD answered Moses: “{{he}}—{{pcm}}—{{yo}}—{{de}}.” For real, he accepted their request. {{fr}}.`,
    sw: [['pcm','wetin dem talk dey right','what they said is right'],['yo','wọn sọ ọ́ dáadáa','they spoke well'],['de','das war gut gesagt','that was well said'],['he','Ki heitivu asher diberu','for they have spoken well'],['fr','ils ont bien parlé dit Dieu','they have spoken well, said God']],
  },
  {
    text: `The LORD declared, “{{he}}; {{pcm}}, {{yo}} {{de}}.” For real, the prophet speaks the commands God gives, not an invented message. {{ig}}.`,
    sw: [['pcm','I go put my words for him mouth','I will put my words in his mouth'],['yo','kí ó sọ gbogbo àṣẹ mi','so he speaks all my commands'],['de','zu seinem eigenen Volk','to his own people'],['he','Navi akim lahem mikerev acheihem kamokha','I will raise a prophet for them from their people like you'],['ig','Okwu Chineke dị n’ọnụ onye amụma','God’s word is in the prophet’s mouth']],
  },
  {
    text: `The LORD continued, “{{he}} {{pcm}}, {{yo}}—{{de}}.” No cap, he holds the hearer accountable for his prophet's words. {{ha}}.`,
    sw: [['pcm','wey prophet talk for my name','which the prophet speaks in my name'],['yo','èmi yóò béèrè lọwọ rẹ̀','I will require it from that person'],['de','ihn werde ich zur Rechenschaft ziehen','I will hold him accountable'],['he','Asher lo yishma el devarai','whoever does not hear my words'],['ha','Ubangiji zai tambaye shi','the LORD will require an answer from him']],
  },
  {
    text: `The LORD warns, “{{he}} {{pcm}} {{yo}}, {{de}}.” For real, falsely claiming divine authority or speaking for other gods is grave. {{jam}}.`,
    sw: [['pcm','wey I no command am','which I did not command him'],['yo','tàbí ní orúkọ òrìṣà mìíràn','or in the name of another god'],['de','muss dieser Prophet sterben','this prophet must die'],['he','Asher yazid ledaber davar bishmi','whoever presumes to speak a word in my name'],['jam','False prophet face serious judgment','the false prophet faces serious judgment']],
  },
  {
    text: `{{yo}}: “{{he}} {{pcm}}—{{de}}?” Hold up, how do we recognize a word the LORD did not speak? {{es}}.`,
    sw: [['pcm','wey God no talk at all','which God did not speak at all'],['yo','a ń béèrè ní ọkàn','we ask within our hearts'],['de','ob es vom HERRN kommt','whether it comes from the LORD'],['he','Eikhah neda et hadavar','how can we know the word'],['es','cómo sabremos que Dios no habló','how will we know God did not speak']],
  },
  {
    text: `If a prophet speaks in the LORD's name and {{he}}, {{pcm}}; {{de}}, so {{yo}}. No cap, the failed word exposes his presumption; do not fear him. {{sw}}.`,
    sw: [['pcm','God no send dat word','God did not send that word'],['yo','má ṣe bẹ̀rù wòlíì náà','do not fear that prophet'],['de','er sprach aus eigener Vermessenheit','he spoke from his own presumption'],['he','Velo yihyeh hadavar velo yavo','if the word does not happen or come to pass'],['sw','msimwogope nabii huyo','do not fear that prophet']],
  },
];

saveDeuteronomyDraft(18, rows);
