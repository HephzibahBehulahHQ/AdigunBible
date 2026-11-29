import { saveDeuteronomyDraft } from './draft-local-deuteronomy-common.mjs';

const rows = [
  {
    text: `The Levitical priests and their whole tribe do not get a land share beside Israel's tribes. Their provision comes from the LORD's offerings and from him—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, their calling shapes their portion. {{fr}}.`,
    sw: [['pcm','Levite priest no get land share','Levitical priests do not receive a land share'],['yo','Àwọn àlùfáà Lefi kò ní ìpín ilẹ̀','the Levitical priests have no land portion'],['de','Leviten erhalten keinen Landanteil mit Israel','Levites receive no land portion with Israel'],['he','Lo yihyeh lakohanim haleviyim chelek venachalah','the Levitical priests have no share or inheritance'],['fr','ils vivent des offrandes du Seigneur','they live from the LORD’s offerings']],
  },
  {
    text: `No family land allotment among their fellow Israelites; the LORD himself is their inheritance, exactly as he told them. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, his promise is their portion. {{ig}}.`,
    sw: [['pcm','God himself na their own inheritance','God himself is their inheritance'],['yo','Olúwa fúnra rẹ ni ogún wọn','the LORD himself is their inheritance'],['de','Der HERR selbst ist ihr Erbteil','the LORD himself is their inheritance'],['he','Adonai hu nachalato kaasher diber lo','the LORD is his inheritance as he said to him'],['ig','Onyenweanyị bụ ihe nketa ha','the LORD is their inheritance']],
  },
  {
    text: `When someone sacrifices an ox or sheep, here is the priest's share: the shoulder, both cheeks, and the stomach. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, those portions belong to the priest. {{ha}}.`,
    sw: [['pcm','Give priest shoulder cheeks and stomach','give the priest shoulder, cheeks, and stomach'],['yo','Fún àlùfáà ní èjìká ẹrẹ̀kẹ́ àti ikùn','give the priest shoulder, cheeks, and stomach'],['de','Gib dem Priester Schulter Backen und Magen','give the priest shoulder, cheeks, and stomach'],['he','Hazeróa vehalechayayim vehakevah lakohen','the shoulder, cheeks, and stomach for the priest'],['ha','A ba firist kafa da kumatu','give the priest the shoulder and cheeks']],
  },
  {
    text: `Bring him the first of your grain, wine, oil, and sheep's fleece too. {{he}}; {{pcm}}; {{yo}}; {{de}}. Do not leave those firstfruits off the list, fam. {{jam}}.`,
    sw: [['pcm','Give first grain wine oil wool','give first grain, wine, oil, and wool'],['yo','Fún un ní àkọ́so ọkà wáìnì òróró','give him the first grain, wine, and oil'],['de','Gib Erstlinge von Korn Wein Öl Wolle','give firstfruits of grain, wine, oil, and wool'],['he','Reshit degankha tiroshkha veyitzharekha titten lo','give him the first of your grain, wine, and oil'],['jam','Give di priest di first wool','give the priest the first wool']],
  },
  {
    text: `Why this share? The LORD your God picked the priest from all your tribes to stand and serve in his name, he and his sons through the generations. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, that service stays before God. {{fr}}.`,
    sw: [['pcm','God choose priest serve for him','God chose the priest to serve him'],['yo','Olúwa yan án láti ṣe ìránṣẹ́','the LORD chose him to serve'],['de','Der HERR erwählte ihn zum Dienst','the LORD chose him for service'],['he','Ki vo bachar Adonai Elohekha laamod lesharet','for the LORD your God chose him to stand and minister'],['fr','il sert en son nom toujours','he serves in his name continually']],
  },
  {
    text: `A Levite can leave any Israelite town where he has been living and come wholeheartedly to the place the LORD chooses. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, his desire to serve can bring him there. {{ig}}.`,
    sw: [['pcm','Levite fit come from any town','a Levite may come from any town'],['yo','Ọmọ Lefi lè wá láti ìlú kankan','a Levite may come from any town'],['de','Ein Levit darf aus jeder Stadt kommen','a Levite may come from any town'],['he','Ki yavo halevi meachad shearekha','if a Levite comes from one of your towns'],['ig','Ọ bịara n’ebe Chineke họọrọ','he comes to the place God chose']],
  },
  {
    text: `There he serves in the name of the LORD his God, alongside the other Levites standing before the LORD. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, he joins their ministry. {{ha}}.`,
    sw: [['pcm','Serve God with other Levite brothers','serve God with the other Levites'],['yo','Ó sin Olúwa pẹ̀lú àwọn Lefi mìíràn','he serves the LORD with other Levites'],['de','Er dient mit den anderen Leviten','he serves with the other Levites'],['he','Vesheret beshem Adonai Elohav kekhol echav haleviyim','he ministers in the LORD his God’s name like his fellow Levites'],['ha','Ya yi hidima tare da su','he serves together with them']],
  },
  {
    text: `Give that Levite the same food portion as the others. His money from selling family property is separate—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, that sale does not cancel his share. {{jam}}.`,
    sw: [['pcm','Give am same food share still','still give him the same food portion'],['yo','Fún un ní ìpín oúnjẹ tó dọ́gba','give him an equal food portion'],['de','Gib ihm den gleichen Anteil am Essen','give him the same food portion'],['he','Chelek kechelek yokhelu levado mimkarav al haavot','they eat equal portions apart from proceeds of family property'],['jam','Property sale nuh cancel him share','sale of property does not cancel his share']],
  },
  {
    text: `When the LORD your God brings you into the land, do not copy the nations' detestable practices. {{he}}; {{pcm}}; {{yo}}; {{de}}. That's not the way for God's people, fam. {{fr}}.`,
    sw: [['pcm','No copy bad ways of nations','do not copy the nations’ detestable ways'],['yo','Má kọ́ ìṣe ìríra àwọn orílẹ̀ èdè','do not learn the nations’ detestable practices'],['de','Lerne die abscheulichen Bräuche nicht','do not learn the detestable customs'],['he','Lo tilmad laasot ketoavot hagoyim hahem','do not learn to do those nations’ detestable practices'],['fr','ne copie pas leurs pratiques odieuses','do not copy their detestable practices']],
  },
  {
    text: `No one among you is to pass a son or daughter through fire, practice divination, read omens, cast spells, or do sorcery. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, none of these acts belongs here. {{ig}}.`,
    sw: [['pcm','No pass child through fire ever','never pass a child through fire'],['yo','Má mú ọmọ kọjá inú iná','do not pass a child through fire'],['de','Lass kein Kind durchs Feuer gehen','do not let a child pass through fire'],['he','Lo yimatze vekha maavir beno uvito baesh','let no one among you pass son or daughter through fire'],['ig','Emela ịgba afa ma ọlị','do not practice divination']],
  },
  {
    text: `Nor may anyone charm, consult spirits, act as a medium, or call up the dead. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the list keeps going because the ban is broad. {{ha}}.`,
    sw: [['pcm','No ask spirits or call dead','do not consult spirits or call the dead'],['yo','Má pe ẹ̀mí tàbí béèrè lọ́wọ́ òkú','do not call spirits or inquire of the dead'],['de','Befrage keine Geister oder die Toten','do not consult spirits or the dead'],['he','Veshoel ov veyidoni vedoresh el hametim','one who consults spirits or seeks the dead'],['ha','Kada a nemi shawarar matattu','do not seek counsel from the dead']],
  },
  {
    text: `All who do those things are detestable to the LORD. Because of those practices, the LORD your God is driving the nations out before you—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, this warning has weight. {{jam}}.`,
    sw: [['pcm','God drive dem out for bad ways','God drives them out for detestable ways'],['yo','Olúwa lé wọn jáde nítorí ìṣe ìríra','the LORD drives them out for detestable practices'],['de','Der HERR vertreibt sie wegen solcher Taten','the LORD drives them out because of such deeds'],['he','Ki toavat Adonai kol oseh eleh','everyone doing these things is detestable to the LORD'],['jam','Dem practice bring serious judgment','those practices bring serious judgment']],
  },
  {
    text: `Be fully devoted to the LORD your God—{{he}}. {{pcm}}; {{yo}}; {{de}}. No divided loyalty, for real. {{fr}}.`,
    sw: [['pcm','Stay true to God with whole heart','stay wholly faithful to God'],['yo','Jẹ́ olóòótọ́ pátápátá sí Olúwa','be completely faithful to the LORD'],['de','Bleib dem HERRN ganz und gar treu','remain wholly faithful to the LORD'],['he','Tamim tihyeh im Adonai Elohekha','be wholehearted with the LORD your God'],['fr','sois entièrement fidèle au Seigneur','be wholly faithful to the LORD']],
  },
  {
    text: `The nations you will dispossess listen to omen readers and diviners. But the LORD your God has not given you that path—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up, do not follow them. {{ig}}.`,
    sw: [['pcm','Nations follow diviners but una no','nations follow diviners, but you must not'],['yo','Àwọn orílẹ̀ èdè gbọ́ afọṣẹ ṣùgbọ́n ẹ má ṣe bẹ́ẹ̀','the nations listen to diviners, but you must not'],['de','Die Völker hören Wahrsager ihr aber nicht','the nations listen to diviners, but you must not'],['he','Ki hagoyim haeleh el meonenim veel kosmim yishmau','these nations listen to omen readers and diviners'],['ig','Unu esola ụzọ ha','do not follow their path']],
  },
  {
    text: `The LORD your God will raise up a prophet from among your own people, like Moses. Listen to him—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, hear the one God sends. {{ha}}.`,
    sw: [['pcm','God raise prophet from una people','God raises a prophet from your people'],['yo','Olúwa yóò gbé wòlíì dìde láàárín yín','the LORD will raise a prophet among you'],['de','Der HERR erweckt einen Propheten aus euch','the LORD raises a prophet from among you'],['he','Navi mikirbekha meachekha kamoni yakim lekha Adonai','the LORD raises a prophet like me from your own people'],['ha','Ku saurare shi da kyau','listen to him carefully']],
  },
  {
    text: `Remember Horeb, at the great assembly? You asked not to hear the LORD's voice again or see that huge fire, afraid you would die. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, that fear was real. {{jam}}.`,
    sw: [['pcm','For Horeb una fear God fire','at Horeb you feared God’s fire'],['yo','Ní Horebu ẹ bẹ̀rù iná ńlá náà','at Horeb you feared the great fire'],['de','Am Horeb fürchtetet ihr die große Flamme','at Horeb you feared the great flame'],['he','Lo osef lishmoa et kol Adonai Elohai','let me not again hear the voice of the LORD my God'],['jam','Di big fire make dem fear death','the great fire made them fear death']],
  },
  {
    text: `The LORD told Moses, “What they said is right.” {{he}}; {{pcm}}; {{yo}}; {{de}}. He heard their request, for real. {{fr}}.`,
    sw: [['pcm','God say dem talk well','God said they spoke rightly'],['yo','Olúwa ní wọ́n sọ ọ́ dáadáa','the LORD said they spoke well'],['de','Der HERR sagte sie haben gut gesprochen','the LORD said they spoke well'],['he','Ki heitivu asher diberu','for they have spoken well'],['fr','ils ont bien parlé dit Dieu','they have spoken well, said God']],
  },
  {
    text: `The LORD declared, “I will raise a prophet from their own people, like you. I will put my words in his mouth, and he will speak every command I give him.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the message is God's to give. {{ig}}.`,
    sw: [['pcm','God put his words for prophet mouth','God puts his words in the prophet’s mouth'],['yo','Olúwa fi ọ̀rọ̀ rẹ sí ẹnu wòlíì','the LORD puts his words in the prophet’s mouth'],['de','Gott legt seine Worte in den Mund','God puts his words in the mouth'],['he','Venatati devarai befiv vediber aleihem','I will put my words in his mouth and he will speak to them'],['ig','Okwu Chineke dị n’ọnụ onye amụma','God’s word is in the prophet’s mouth']],
  },
  {
    text: `The LORD continued, “Whoever refuses to listen to my words spoken in my name by that prophet, I will call that person to account.” {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, his warning carries authority. {{ha}}.`,
    sw: [['pcm','No ignore God word from prophet','do not ignore God’s word through the prophet'],['yo','Má kọ̀ láti gbọ́ ọ̀rọ̀ Olúwa','do not refuse to hear the LORD’s word'],['de','Wer seine Worte nicht hört verantwortet sich','whoever does not hear his words answers for it'],['he','Asher lo yishma el devarai anokhi edrosh meimo','the one who does not hear my words, I will require it from him'],['ha','Ubangiji zai tambaye shi','the LORD will require an answer from him']],
  },
  {
    text: `But a prophet who speaks in the LORD's name without his command, or speaks for other gods, faces death. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, claiming divine authority falsely is grave. {{jam}}.`,
    sw: [['pcm','Prophet no speak lie for God name','a prophet must not speak falsely in God’s name'],['yo','Wòlíì má sọ ohun tí Olúwa kò pa láṣẹ','the prophet must not say what the LORD did not command'],['de','Ein Prophet spricht nicht ohne Gottes Auftrag','a prophet does not speak without God’s commission'],['he','Asher yazid ledaber davar bishmi','whoever presumes to speak a word in my name'],['jam','False prophet face serious judgment','the false prophet faces serious judgment']],
  },
  {
    text: `You may wonder in your heart, “How can we tell when the LORD did not say a word?” {{he}}; {{pcm}}; {{yo}}; {{de}}. Hold up, that question matters. {{es}}.`,
    sw: [['pcm','How we go know God no talk','how can we know God did not speak'],['yo','Báwo la ṣe mọ̀ pé Olúwa kò sọ','how do we know the LORD did not speak'],['de','Woran erkennen wir Gottes Wort nicht','how do we recognize a word not from God'],['he','Eikhah neda et hadavar asher lo dibero Adonai','how do we know the word the LORD has not spoken'],['es','cómo sabremos que Dios no habló','how will we know God did not speak']],
  },
  {
    text: `Here is the test: if a prophet speaks in the LORD's name and the thing does not happen, the LORD did not say it. The prophet spoke recklessly; do not fear that person. {{he}}; {{pcm}}; {{yo}}; {{de}}. No cap, the failed word exposes the claim. {{sw}}.`,
    sw: [['pcm','If word no happen God no talk','if the word does not happen, God did not speak'],['yo','Bí kò bá ṣẹ Olúwa kò sọ ọ́','if it does not happen, the LORD did not say it'],['de','Wenn es nicht eintrifft sprach Gott nicht','if it does not happen, God did not speak'],['he','Velo yihyeh hadavar velo yavo','if the word does not happen or come to pass'],['sw','msimwogope nabii huyo','do not fear that prophet']],
  },
];

saveDeuteronomyDraft(18, rows);
