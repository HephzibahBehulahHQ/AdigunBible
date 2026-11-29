import { writeFileSync } from 'node:fs';

// Scripture reference: the owner's bible.zip, bible/1 Kings/Chapter 8.txt.
// Each switch belongs inside the single AdigunBible verse and carries a gloss.
const rows = [
  {
    text: `Solomon pulled Israel's elders, tribal heads, and family chiefs into Jerusalem—{{pcm}}. From David's city, Zion, they were to bring {{he}} up to the king. {{yo}}; {{de}}. This gathering was for the LORD's covenant ark, no cap. {{fr}}.`,
    sw: [
      ['pcm', 'Solomon call all di leaders', 'Solomon summoned all the leaders'],
      ['yo', 'Àwọn olórí ẹ̀yà kó jọ', 'the tribal leaders gathered together'],
      ['de', 'Die Ältesten kamen nach Jerusalem', 'the elders came to Jerusalem'],
      ['he', 'aron berit Adonai miTziyon', 'the ark of the LORD’s covenant from Zion'],
      ['fr', 'les chefs se rassemblent à Jérusalem', 'the leaders gather in Jerusalem'],
    ],
  },
  {
    text: `All Israel showed up before Solomon for the festival—{{pcm}}. The calendar said Ethanim, {{he}}, the seventh month. {{yo}}. {{de}}. A whole people gathered, for real.`,
    sw: [
      ['pcm', 'Everybody gather for di feast', 'everyone gathered for the festival'],
      ['yo', 'Ní oṣù keje wọn péjọ', 'they gathered in the seventh month'],
      ['de', 'Im siebten Monat zum Fest', 'in the seventh month for the festival'],
      ['he', 'bechodesh haEtanim hachodesh hashvii', 'in the month Ethanim, the seventh month'],
    ],
  },
  {
    text: `The elders arrived—{{yo}}—and the priests took up the ark. {{pcm}}. {{de}}; {{he}}. Straight up, the sacred carrying was in the priests' hands.`,
    sw: [
      ['pcm', 'Di priests carry di ark', 'the priests carried the ark'],
      ['yo', 'Àwọn àgbà Ísírẹ́lì dé ibẹ̀', 'the elders of Israel arrived there'],
      ['de', 'Die Priester trugen die Lade', 'the priests carried the ark'],
      ['he', 'hakohanim nasu et haaron', 'the priests carried the ark'],
    ],
  },
  {
    text: `They brought up the LORD's ark, the meeting tent, and every holy vessel from it. {{he}}; {{pcm}}. The priests and Levites carried the whole sacred load—{{yo}}; {{de}}. No detail got left behind, for real.`,
    sw: [
      ['pcm', 'Dem bring di holy things', 'they brought the holy things'],
      ['yo', 'Àwọn àlùfáà àti ọmọ Léfì gbé', 'the priests and Levites carried them'],
      ['de', 'Priester und Leviten brachten alles', 'priests and Levites brought everything'],
      ['he', 'aron Adonai ohel moed vekelei hakodesh', 'the LORD’s ark, meeting tent, and holy vessels'],
    ],
  },
  {
    text: `Before the ark, Solomon and the gathered Israelite crowd offered sheep and cattle. {{pcm}}. The count? Way beyond counting—{{yo}}; {{de}}. {{he}}. That's wild: the sacrifices filled the moment. {{jam}}.`,
    sw: [
      ['pcm', 'Dem sacrifice plenty sheep and cattle', 'they sacrificed many sheep and cattle'],
      ['yo', 'Ọ̀pọ̀ àgùntàn àti màlúù ni wọ́n rú', 'they offered many sheep and cattle'],
      ['de', 'Schafe und Rinder ohne Zahl', 'sheep and cattle beyond number'],
      ['he', 'tzon uvakar asher lo yisafru', 'sheep and cattle that could not be counted'],
      ['jam', 'Too much fi count dem', 'too many to count'],
    ],
  },
  {
    text: `The priests carried {{he}} into its place: the inner sanctuary, the Most Holy Place, beneath the cherubim's wings. {{pcm}}. {{yo}}; {{de}}. No cap, the ark reached its appointed place.`,
    sw: [
      ['pcm', 'Priests put di ark inside', 'the priests placed the ark inside'],
      ['yo', 'Wọ́n gbé àpótí májẹ̀mú wọlé', 'they carried the covenant ark inside'],
      ['de', 'Ins Allerheiligste unter die Flügel', 'into the Most Holy Place under the wings'],
      ['he', 'aron berit Adonai el devir', 'the ark of the LORD’s covenant into the inner sanctuary'],
    ],
  },
  {
    text: `Those cherubim spread their wings over the ark—{{he}}. Their wings covered both ark and carrying poles from above. {{pcm}}; {{yo}}; {{de}}. The sheltering wings filled that space, for real. {{ig}}.`,
    sw: [
      ['pcm', 'Di wings cover ark and poles', 'the wings covered the ark and poles'],
      ['yo', 'Ìyẹ́ wọn bo àpótí náà', 'their wings covered the ark'],
      ['de', 'Die Flügel bedeckten auch die Stangen', 'the wings also covered the poles'],
      ['he', 'hakruvim porsim kenafayim al haaron', 'the cherubim spread wings over the ark'],
      ['ig', 'Nku ha kpuchiri igbe ahụ', 'their wings covered that chest'],
    ],
  },
  {
    text: `The poles stuck out enough to be seen from the Holy Place before the inner sanctuary, but not from outside. {{pcm}}; {{yo}}. {{de}}. They were still there at the time this was told—{{he}}. For real, that location mattered.`,
    sw: [
      ['pcm', 'Poles show inside no show outside', 'the poles were visible inside but not outside'],
      ['yo', 'Ọ̀pá náà hàn nínú ilé', 'the poles were visible inside the house'],
      ['de', 'Draußen waren die Stangen unsichtbar', 'outside the poles were invisible'],
      ['he', 'vayihyu sham ad hayom hazeh', 'they remained there until this day'],
    ],
  },
  {
    text: `Inside the ark? Only the two stone tablets Moses placed there at Horeb. {{he}}. They carried the covenant the LORD made with Israel after bringing them out of Egypt—{{pcm}}; {{yo}}; {{de}}. No cap, nothing else was in that ark. {{ha}}.`,
    sw: [
      ['pcm', 'Only two stone tablets dey', 'only two stone tablets were there'],
      ['yo', 'Òkúta méjì nìkan ni inú rẹ̀', 'only two stone tablets were inside it'],
      ['de', 'Mose legte zwei Steintafeln hinein', 'Moses placed two stone tablets inside'],
      ['he', 'shnei luchot haavanim asher hiniach Moshe', 'the two stone tablets that Moses placed'],
      ['ha', 'Alluna biyu kawai a ciki', 'only two tablets inside'],
    ],
  },
  {
    text: `When the priests stepped out of the Holy Place, hold up—{{he}} filled the LORD's house. {{pcm}}; {{yo}}; {{de}}. The cloud rolled in right then.`,
    sw: [
      ['pcm', 'Cloud full di house now', 'the cloud filled the house now'],
      ['yo', 'Ìkùukùu kún ilé Olúwa', 'the cloud filled the LORD’s house'],
      ['de', 'Die Wolke erfüllte das Haus', 'the cloud filled the house'],
      ['he', 'heanan male et beit Adonai', 'the cloud filled the LORD’s house'],
    ],
  },
  {
    text: `The priests could not stay on their feet to serve. Why? {{he}} filled the LORD's house in that cloud. {{pcm}}; {{yo}}; {{de}}. For real, his glory stopped the service in its tracks. {{fr}}.`,
    sw: [
      ['pcm', 'Priests no fit stand minister', 'the priests could not stand to minister'],
      ['yo', 'Ògo Olúwa kún ilé náà', 'the LORD’s glory filled the house'],
      ['de', 'Die Herrlichkeit erfüllte das Haus', 'the glory filled the house'],
      ['he', 'kevod Adonai male et habayit', 'the LORD’s glory filled the house'],
      ['fr', 'la gloire remplit la maison', 'the glory fills the house'],
    ],
  },
  {
    text: `Solomon spoke: “The LORD said he would dwell in deep darkness—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, that was the word Solomon recalled.`,
    sw: [
      ['pcm', 'God say e go dwell dark', 'God said he would dwell in darkness'],
      ['yo', 'Olúwa sọ pé òun yóò gbé nínú òkùnkùn', 'the LORD said he would dwell in darkness'],
      ['de', 'Der HERR wohnt im Dunkel', 'the LORD dwells in darkness'],
      ['he', 'Adonai amar lishkon baarafel', 'the LORD said he would dwell in thick darkness'],
    ],
  },
  {
    text: `“I have built you a settled house, a place to dwell forever,” Solomon continued. {{pcm}}; {{yo}}. {{de}}; {{he}}. For real, this was his dedication of the house.`,
    sw: [
      ['pcm', 'I build house for you', 'I built a house for you'],
      ['yo', 'Mo kọ́ ilé fún ọ', 'I built a house for you'],
      ['de', 'Ein festes Haus für immer', 'a settled house for ever'],
      ['he', 'beit zevul lakh leshivtekha olamim', 'a lofty house for you to dwell in forever'],
    ],
  },
  {
    text: `The king turned toward the standing assembly and blessed all Israel. {{pcm}}. {{yo}}; {{de}}; {{he}}. Everyone stood as Solomon spoke, for real.`,
    sw: [
      ['pcm', 'King bless all di people', 'the king blessed all the people'],
      ['yo', 'Gbogbo ìjọ Ísírẹ́lì dúró', 'the whole assembly of Israel stood'],
      ['de', 'Der König segnete die Versammlung', 'the king blessed the assembly'],
      ['he', 'vayevarekh et kol kehal Yisrael', 'he blessed the whole assembly of Israel'],
    ],
  },
  {
    text: `Solomon said, “Blessed be the LORD, Israel's God! {{he}}. He spoke a promise to my father David, then fulfilled it with his own hand.” {{pcm}}; {{yo}}; {{de}}. No cap, what God said came through. {{ig}}.`,
    sw: [
      ['pcm', 'God talk am and do am', 'God said it and did it'],
      ['yo', 'Olúwa sọ ó sì mú ṣẹ', 'the LORD spoke and fulfilled it'],
      ['de', 'Er sprach und erfüllte es', 'he spoke and fulfilled it'],
      ['he', 'barukh Adonai Elohei Yisrael', 'blessed be the LORD God of Israel'],
      ['ig', 'Chineke kwuru ya meekwa ya', 'God said it and did it'],
    ],
  },
  {
    text: `Solomon recalled the LORD's words: “Since I led my people Israel out of Egypt, I chose no city among their tribes for a house bearing my name—{{he}}. Instead, I chose David to lead Israel.” {{pcm}}; {{yo}}; {{de}}. The choice of leader was clear, for real. {{fr}}.`,
    sw: [
      ['pcm', 'God choose David lead Israel', 'God chose David to lead Israel'],
      ['yo', 'Kò yan ìlú kankan tẹ́lẹ̀', 'he had not chosen any city before'],
      ['de', 'David sollte mein Volk führen', 'David was to lead my people'],
      ['he', 'lo vacharti beir mikol shivtei Yisrael', 'I chose no city from all the tribes of Israel'],
      ['fr', 'David conduira mon peuple Israël', 'David will lead my people Israel'],
    ],
  },
  {
    text: `“My father David carried this dream in his heart: build a house for the name of the LORD, Israel's God.” {{he}}; {{pcm}}. {{yo}}; {{de}}. Highkey, his heart was set on that house.`,
    sw: [
      ['pcm', 'David wan build God house', 'David wanted to build God’s house'],
      ['yo', 'Dáfídì fẹ́ kọ́ ilé Olúwa', 'David wanted to build the LORD’s house'],
      ['de', 'David wollte dem HERRN ein Haus bauen', 'David wanted to build a house for the LORD'],
      ['he', 'vayehi im levav David avi', 'it was in the heart of David my father'],
    ],
  },
  {
    text: `“The LORD told my father David, ‘That wish to build a house for my name? You did well to carry it in your heart.’” {{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the intention mattered to God. {{ig}}.`,
    sw: [
      ['pcm', 'God see wetin dey your heart', 'God saw what was in your heart'],
      ['yo', 'Ìfẹ́ inú rẹ dára gan', 'the desire in your heart was good'],
      ['de', 'Dein Vorhaben war gut gemeint', 'your intention was good'],
      ['he', 'tov ki haya im levavekha', 'it was good that it was in your heart'],
      ['ig', 'Ọ dị mma n’obi gị', 'it was good in your heart'],
    ],
  },
  {
    text: `“But the LORD added, ‘You will not build that house. Your own son will rise after you and build it for my name.’” {{he}}; {{pcm}}. {{yo}}; {{de}}. No cap, the work would pass to David's son.`,
    sw: [
      ['pcm', 'Your son go build am', 'your son will build it'],
      ['yo', 'Ọmọ rẹ ni yóò kọ́ ọ', 'your son will build it'],
      ['de', 'Dein Sohn wird das Haus bauen', 'your son will build the house'],
      ['he', 'binkha hu yivneh habayit lishmi', 'your son will build the house for my name'],
    ],
  },
  {
    text: `“The LORD kept that word—{{he}}. I succeeded my father David, took Israel's throne as promised, and built this house for the LORD's name.” {{pcm}}; {{yo}}; {{de}}. Promise to throne to house: all of it came through, for real.`,
    sw: [
      ['pcm', 'God word don come true', 'God’s word has come true'],
      ['yo', 'Ọ̀rọ̀ Olúwa ti ṣẹ báyìí', 'the LORD’s word has now been fulfilled'],
      ['de', 'Ich sitze auf Israels Thron', 'I sit on Israel’s throne'],
      ['he', 'vayakem Adonai et devaro', 'the LORD fulfilled his word'],
    ],
  },
  {
    text: `“I made a place there for the ark holding the LORD's covenant with our ancestors, made when he brought them out of Egypt.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, the covenant had its place in the house. {{ha}}.`,
    sw: [
      ['pcm', 'Ark hold covenant God make', 'the ark held the covenant God made'],
      ['yo', 'Àpótí májẹ̀mú wà níbẹ̀', 'the covenant ark was there'],
      ['de', 'Die Lade bekam ihren Platz', 'the ark received its place'],
      ['he', 'haaron asher sham berit Adonai', 'the ark where the LORD’s covenant is'],
      ['ha', 'Akwatin alkawari yana wurin', 'the covenant ark is in that place'],
    ],
  },
  {
    text: `Solomon stood before the LORD's altar, the whole Israelite assembly watching. Then he spread both hands toward heaven—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up: his prayer was about to begin.`,
    sw: [
      ['pcm', 'Solomon spread hand face heaven', 'Solomon spread his hands toward heaven'],
      ['yo', 'Ó na ọwọ́ rẹ sí ọ̀run', 'he stretched his hands toward heaven'],
      ['de', 'Vor dem Altar stand Salomo', 'Solomon stood before the altar'],
      ['he', 'vayifros kapav el hashamayim lifnei Adonai', 'he spread his hands toward heaven before the LORD'],
    ],
  },
  {
    text: `He prayed, “LORD, God of Israel, no one in heaven above or earth below compares with you—{{he}}. You keep covenant love with servants who walk before you with their whole heart.” {{pcm}}; {{yo}}; {{de}}. For real, your faithfulness stands alone. {{fr}}.`,
    sw: [
      ['pcm', 'No god dey like you', 'no god is like you'],
      ['yo', 'Kò sí Ọlọ́run bí ìwọ', 'there is no God like you'],
      ['de', 'Du hältst deinen Bund', 'you keep your covenant'],
      ['he', 'ein kamokha Elohim bashamayim uvaaretz', 'no God is like you in heaven or on earth'],
      ['fr', 'tu gardes ton alliance fidèle', 'you keep your covenant faithfully'],
    ],
  },
  {
    text: `“You kept the promise you made to your servant David, my father. Your mouth spoke it; your hand made it real today—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, the fulfillment is right here.`,
    sw: [
      ['pcm', 'You talk am you do am', 'you said it and you did it'],
      ['yo', 'Ẹnu rẹ sọ ọwọ́ rẹ ṣe', 'your mouth spoke and your hand did it'],
      ['de', 'Dein Wort wurde heute Wirklichkeit', 'your word became reality today'],
      ['he', 'dibarta befikha uveyadekha mileta', 'you spoke with your mouth and fulfilled with your hand'],
    ],
  },
  {
    text: `“So now, LORD God of Israel, keep that promise to David: a man from his line before you on Israel's throne, if his children watch their steps and walk before you as he did—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, that condition holds. {{ig}}.`,
    sw: [
      ['pcm', 'David children must follow God way', 'David’s children must follow God’s way'],
      ['yo', 'Àwọn ọmọ rẹ gbọdọ̀ rìn dáadáa', 'his children must walk rightly'],
      ['de', 'Seine Kinder achten auf ihren Weg', 'his children watch their way'],
      ['he', 'banekha yishmeru et darkam lefanai', 'your children shall keep their way before me'],
      ['ig', 'Ụmụ ya ga eje ije ziri ezi', 'his children will walk rightly'],
    ],
  },
  {
    text: `“God of Israel, let the word you spoke to David your servant stand confirmed.” {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, Solomon was asking God to make that promise hold.`,
    sw: [
      ['pcm', 'Make your word stand true', 'let your word prove true'],
      ['yo', 'Jẹ́ kí ọ̀rọ̀ rẹ ṣẹ', 'let your word come to pass'],
      ['de', 'Bestätige dein Wort an David', 'confirm your word to David'],
      ['he', 'yeamen na devarekha Elohei Yisrael', 'let your word be confirmed, God of Israel'],
    ],
  },
  {
    text: `“But hold up—will God really live on earth? Even the highest heavens cannot contain you—{{he}}—so how could this house I built hold you?” {{pcm}}; {{yo}}; {{de}}. No cap, your greatness outruns these walls. {{ha}}.`,
    sw: [
      ['pcm', 'Heaven no fit contain you', 'heaven cannot contain you'],
      ['yo', 'Ọ̀run kò lè gba ọ', 'heaven cannot contain you'],
      ['de', 'Der Himmel kann dich nicht fassen', 'heaven cannot contain you'],
      ['he', 'hashamayim ushmei hashamayim lo yekhalkelukha', 'heaven and the highest heavens cannot contain you'],
      ['ha', 'Sama ba ta iya ɗaukar ka', 'heaven cannot contain you'],
    ],
  },
  {
    text: `“Still, LORD my God, please turn toward your servant's plea. Hear the cry and prayer I bring before you today—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, Solomon asked to be heard. {{sw}}.`,
    sw: [
      ['pcm', 'Abeg hear my prayer today', 'please hear my prayer today'],
      ['yo', 'Jọ̀wọ́ gbọ́ àdúrà mi lónìí', 'please hear my prayer today'],
      ['de', 'Höre heute mein Flehen an', 'hear my plea today'],
      ['he', 'peneh el tefillat avdekha Adonai', 'turn to the prayer of your servant, LORD'],
      ['sw', 'usikie sala yangu leo', 'hear my prayer today'],
    ],
  },
  {
    text: `“Keep your eyes on this house day and night, the place where you said your name would be—{{he}}. Hear the prayers your servant directs toward it.” {{pcm}}; {{yo}}; {{de}}. No cap, every day and every night. {{jam}}.`,
    sw: [
      ['pcm', 'Look dis house day and night', 'look toward this house day and night'],
      ['yo', 'Wo ilé yìí lọ́sàn lálẹ́', 'look toward this house by day and night'],
      ['de', 'Deine Augen bleiben darauf gerichtet', 'your eyes remain directed toward it'],
      ['he', 'eineikha petuchot el habayit hazeh', 'your eyes open toward this house'],
      ['jam', 'Hear di prayer day an night', 'hear the prayer day and night'],
    ],
  },
  {
    text: `“When your servant and your people Israel pray toward this place, hear them in heaven, your dwelling place. And when you hear, forgive—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, mercy is the plea.`,
    sw: [
      ['pcm', 'Hear us and forgive us', 'hear us and forgive us'],
      ['yo', 'Gbọ́ wa kí o dárí jì', 'hear us and forgive us'],
      ['de', 'Höre im Himmel und vergib', 'hear in heaven and forgive'],
      ['he', 'shma hashamayim vesalachta laam Yisrael', 'hear from heaven and forgive the people Israel'],
    ],
  },
  {
    text: `“If someone wrongs a neighbor and must swear an oath, then that oath comes before your altar in this house—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up: bring the case before you.”`,
    sw: [
      ['pcm', 'Person wrong neighbor swear oath', 'a person wrongs a neighbor and swears an oath'],
      ['yo', 'Ẹni ṣẹ̀ sí aládùúgbò rẹ', 'someone wronged a neighbor'],
      ['de', 'Der Eid kommt vor deinen Altar', 'the oath comes before your altar'],
      ['he', 'asher yecheta ish lereehu', 'when a man sins against his neighbor'],
    ],
  },
  {
    text: `“Hear from heaven and judge your servants. Let the guilty bear their own wrong; let the righteous receive what fits their right conduct—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, Solomon asked for a just verdict. {{fr}}.`,
    sw: [
      ['pcm', 'Judge guilty and clear righteous', 'judge the guilty and vindicate the righteous'],
      ['yo', 'Dá ẹlẹ́ṣẹ̀ lẹ́bi dá olódodo láre', 'condemn the wicked and vindicate the righteous'],
      ['de', 'Richte gerecht zwischen deinen Dienern', 'judge justly between your servants'],
      ['he', 'shamata hashamayim veasita veshafatta avadekha', 'hear in heaven, act, and judge your servants'],
      ['fr', 'juge avec justice tes serviteurs', 'judge your servants with justice'],
    ],
  },
  {
    text: `“When Israel loses to an enemy because they sinned against you, but turns back, confesses your name, and prays in this house—{{he}}—hear that plea.” {{pcm}}; {{yo}}; {{de}}. No cap, repentance is the turning point.`,
    sw: [
      ['pcm', 'Dem fall before enemy for sin', 'they fall before the enemy because of sin'],
      ['yo', 'Wọ́n yí padà wọ́n gbàdúrà', 'they turn back and pray'],
      ['de', 'Sie bekennen deinen Namen wieder', 'they confess your name again'],
      ['he', 'behinagef amekha Yisrael lifnei oyev', 'when your people Israel are defeated before an enemy'],
    ],
  },
  {
    text: `“Then hear in heaven, forgive Israel's sin, and lead your people back to the land you gave their ancestors—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, let mercy bring them home.`,
    sw: [
      ['pcm', 'Forgive dem bring dem home', 'forgive them and bring them home'],
      ['yo', 'Dárí ẹ̀ṣẹ̀ wọn jì wọ́n', 'forgive them their sin'],
      ['de', 'Bring dein Volk ins Land zurück', 'bring your people back into the land'],
      ['he', 'shamata hashamayim vesalachta lechatat amekha', 'hear in heaven and forgive the sin of your people'],
    ],
  },
  {
    text: `“When heaven shuts and the rain stops because your people sinned, and you humble them, if they pray toward this house, confess your name, and turn from sin—{{he}}—hear.” {{pcm}}; {{yo}}; {{de}}. No cap, they must turn back. {{jam}}.`,
    sw: [
      ['pcm', 'Rain stop dem turn from sin', 'rain stops; they turn from sin'],
      ['yo', 'Òjò dúró wọ́n yí padà', 'rain stops and they turn back'],
      ['de', 'Sie wenden sich von Sünde ab', 'they turn away from sin'],
      ['he', 'beheatzar shamayim velo yihyeh matar', 'when heaven is shut and there is no rain'],
      ['jam', 'Dem turn back from sin', 'they turn back from sin'],
    ],
  },
  {
    text: `“Hear in heaven. Forgive your servants and Israel, show them the good road to walk, then send rain over the land you gave them as inheritance—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, teach them and water the land. {{ha}}.`,
    sw: [
      ['pcm', 'Teach dem right road send rain', 'teach them the right path and send rain'],
      ['yo', 'Kọ́ wọn ọ̀nà rere fún wọn', 'teach them the good path'],
      ['de', 'Gib deinem Land wieder Regen', 'give your land rain again'],
      ['he', 'ten matar al artzekha', 'give rain upon your land'],
      ['ha', 'Ka ba ƙasar ruwan sama', 'give the land rain'],
    ],
  },
  {
    text: `“Suppose famine hits the land, or plague, blight, mildew, locusts, or caterpillars. Suppose an enemy traps a town, or any sickness strikes—{{he}}.” {{pcm}}; {{yo}}; {{de}}. Hold up, every kind of trouble belongs in this prayer.`,
    sw: [
      ['pcm', 'Hunger sickness bugs trouble land', 'hunger, sickness, and insects afflict the land'],
      ['yo', 'Ìyàn àjàkálẹ̀ àrùn àti eṣú', 'famine, plague, disease, and locusts'],
      ['de', 'Hunger Krankheit Heuschrecken und Belagerung', 'famine, sickness, locusts, and siege'],
      ['he', 'raav dever shidafon yerakon arbeh chasil', 'famine, pestilence, blight, mildew, locust, caterpillar'],
    ],
  },
  {
    text: `“Whenever one person or all Israel feels the wound in their own heart and spreads hands toward this house in prayer—{{he}}—hear them.” {{pcm}}; {{yo}}; {{de}}. For real, no one needs to hide the hurt. {{ig}}.`,
    sw: [
      ['pcm', 'Dem know hurt for own heart', 'they know the hurt in their own heart'],
      ['yo', 'Wọ́n mọ ìrora ọkàn wọn', 'they know the pain of their heart'],
      ['de', 'Jeder kennt die eigene Not', 'each person knows their own distress'],
      ['he', 'nega levavo ufaras kapav el habayit', 'the wound of his heart and hands spread toward the house'],
      ['ig', 'Ha maara ihe mgbu obi ha', 'they know the pain in their hearts'],
    ],
  },
  {
    text: `“Hear in heaven, your dwelling place. Forgive and act, giving each person what their ways call for, because you alone know every human heart—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, nothing in a heart is hidden from you.`,
    sw: [
      ['pcm', 'Only you know everybody heart', 'only you know everyone’s heart'],
      ['yo', 'Ìwọ nìkan mọ gbogbo ọkàn', 'you alone know every heart'],
      ['de', 'Du allein kennst jedes Herz', 'you alone know every heart'],
      ['he', 'ata levadekha yadata et levav', 'you alone know the heart'],
    ],
  },
  {
    text: `“Let them revere you for every day they live in the land you gave our ancestors—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, may their whole life carry that reverence.`,
    sw: [
      ['pcm', 'Make dem fear you all days', 'may they revere you all their days'],
      ['yo', 'Kí wọ́n bẹ̀rù rẹ gbogbo ọjọ́', 'may they revere you every day'],
      ['de', 'Sie ehren dich alle Tage', 'they revere you all their days'],
      ['he', 'yiraukha kol hayamim al haadamah', 'they revere you all days on the land'],
    ],
  },
  {
    text: `“And think of the foreigner, not part of Israel, coming from far away because of your name—{{he}}.” {{pcm}}; {{yo}}; {{de}}. Hold up, this prayer reaches beyond Israel too.`,
    sw: [
      ['pcm', 'Stranger come far for your name', 'a foreigner comes from afar for your name'],
      ['yo', 'Àlejò wá láti ilẹ̀ jíjìn', 'a foreigner comes from a distant land'],
      ['de', 'Ein Fremder kommt von fern', 'a foreigner comes from far away'],
      ['he', 'vegam el hanokhri asher lo meamkha', 'also concerning the foreigner who is not of your people'],
    ],
  },
  {
    text: `“They will hear about your great name, your strong hand, and your outstretched arm. When that foreigner comes to pray toward this house—{{he}}—listen.” {{pcm}}; {{yo}}; {{de}}. For real, your name draws them from afar. {{jam}}.`,
    sw: [
      ['pcm', 'Dem hear your strong hand', 'they hear about your strong hand'],
      ['yo', 'Wọ́n gbọ́ nípa orúkọ ńlá rẹ', 'they hear about your great name'],
      ['de', 'Dein ausgestreckter Arm ist stark', 'your outstretched arm is strong'],
      ['he', 'shimu et shimkha hagadol veyadekha hachazakah', 'they hear your great name and strong hand'],
      ['jam', 'Dem hear bout yuh great name', 'they hear about your great name'],
    ],
  },
  {
    text: `“Hear in heaven and answer the foreigner's request, so every people on earth may know and revere your name like Israel does, and know this house bears your name—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, this call is for the whole world. {{es}}.`,
    sw: [
      ['pcm', 'All nations know your name', 'all nations know your name'],
      ['yo', 'Gbogbo ènìyàn mọ orúkọ rẹ', 'all people know your name'],
      ['de', 'Alle Völker erkennen deinen Namen', 'all peoples recognize your name'],
      ['he', 'shma hashamayim veasita kekhol asher yikra', 'hear in heaven and do all that he calls for'],
      ['es', 'todos los pueblos conozcan tu nombre', 'may all peoples know your name'],
    ],
  },
  {
    text: `“When your people go to battle wherever you send them, and pray to the LORD facing your chosen city and the house built for your name—{{he}}—hear them.” {{pcm}}; {{yo}}; {{de}}. For real, they are going where you sent them.`,
    sw: [
      ['pcm', 'Dem fight where God send', 'they fight where God sends them'],
      ['yo', 'Wọ́n lọ sí ogun tí o rán', 'they go to the battle you send them to'],
      ['de', 'Sie beten zur erwählten Stadt', 'they pray toward the chosen city'],
      ['he', 'ki yetze amekha lamilchamah el oyevo', 'when your people go to battle against their enemy'],
    ],
  },
  {
    text: `“Then hear their prayer and plea from heaven, and uphold their cause—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, stand with them in what is right. {{fr}}.`,
    sw: [
      ['pcm', 'Hear dem and back dem cause', 'hear them and uphold their cause'],
      ['yo', 'Gbọ́ àdúrà wọn kí o ràn wọ́n', 'hear their prayer and help them'],
      ['de', 'Höre ihre Bitte im Himmel', 'hear their plea in heaven'],
      ['he', 'shamata hashamayim et tefillatam', 'hear in heaven their prayer'],
      ['fr', 'soutiens leur juste cause', 'uphold their just cause'],
    ],
  },
  {
    text: `“If they sin against you—and, let's be real, no human is without sin—and your anger gives them over to enemies who take them captive far away or nearby—{{he}}—remember them.” {{pcm}}; {{yo}}; {{de}}. No cap, exile can reach any distance.`,
    sw: [
      ['pcm', 'Enemy carry dem far or near', 'the enemy carries them captive far or near'],
      ['yo', 'Ọ̀tá kó wọn lọ sí ìgbèkùn', 'the enemy carries them into captivity'],
      ['de', 'Kein Mensch bleibt ohne Sünde', 'no human remains without sin'],
      ['he', 'ein adam asher lo yecheta', 'there is no human who does not sin'],
    ],
  },
  {
    text: `“If, in the land of their captors, they come to their senses and turn back, praying, ‘We have sinned. We have acted perversely. We have done wrong’—{{he}}—hear that confession.” {{pcm}}; {{yo}}; {{de}}. For real, they name the wrong plainly.`,
    sw: [
      ['pcm', 'We sin we do wrong', 'we sinned and did wrong'],
      ['yo', 'A ṣẹ̀ a hùwà búburú', 'we sinned and acted wickedly'],
      ['de', 'Wir sündigten und handelten böse', 'we sinned and acted wickedly'],
      ['he', 'amaru chatanu veheevinu rashanu', 'they said: we sinned, acted perversely, and acted wickedly'],
    ],
  },
  {
    text: `“If they return to you with all their heart and soul right there in enemy land, and pray facing their ancestral land, your chosen city, and this house for your name—{{he}}—hear.” {{pcm}}; {{yo}}; {{de}}. No cap, their hearts turn home before their feet can.`,
    sw: [
      ['pcm', 'Dem turn with whole heart', 'they return with their whole heart'],
      ['yo', 'Wọ́n padà pẹ̀lú gbogbo ọkàn', 'they return with all their heart'],
      ['de', 'Sie beten zum erwählten Ort', 'they pray toward the chosen place'],
      ['he', 'veshavu elekha bekhol levavam uvekhol nafsham', 'they return to you with all their heart and soul'],
    ],
  },
  {
    text: `“Hear their prayer and plea in heaven, your dwelling place, and uphold their cause—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, distance cannot silence their prayer.`,
    sw: [
      ['pcm', 'Hear dem even from far', 'hear them even from far away'],
      ['yo', 'Gbọ́ àdúrà wọn láti ọ̀run', 'hear their prayer from heaven'],
      ['de', 'Höre ihr Flehen vom Himmel', 'hear their plea from heaven'],
      ['he', 'shamata hashamayim et tefillatam', 'hear in heaven their prayer'],
    ],
  },
  {
    text: `“Forgive all the sins your people committed against you. Then move their captors to show them compassion—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, they need mercy from you and pity from those holding them. {{ig}}.`,
    sw: [
      ['pcm', 'Forgive dem make captors show pity', 'forgive them and make their captors show pity'],
      ['yo', 'Dárí ẹ̀ṣẹ̀ wọn jì wọ́n', 'forgive them their sin'],
      ['de', 'Lass ihre Entführer Mitleid haben', 'let their captors have compassion'],
      ['he', 'vesalachta leamekha asher chatu lakh', 'forgive your people who sinned against you'],
      ['ig', 'Mee ka ndị dọọrọ ha n’agha nwee obi ebere', 'make their captors show compassion'],
    ],
  },
  {
    text: `“They are your own people, your inheritance—the ones you brought out of Egypt, out of that iron furnace—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, remember whose people they are.`,
    sw: [
      ['pcm', 'Na your people your inheritance', 'they are your people and your inheritance'],
      ['yo', 'Àwọn ni ènìyàn rẹ ogún rẹ', 'they are your people and inheritance'],
      ['de', 'Du führtest sie aus Ägypten', 'you led them out of Egypt'],
      ['he', 'ki amekha venachalatekha hem', 'for they are your people and your inheritance'],
    ],
  },
  {
    text: `“Keep your eyes open to your servant's plea and to Israel's pleas. Hear them whenever they call to you—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, every call matters.`,
    sw: [
      ['pcm', 'Hear dem whenever dem call', 'hear them whenever they call'],
      ['yo', 'Gbọ́ wọn nígbà gbogbo tí wọ́n ké', 'hear them whenever they call'],
      ['de', 'Deine Augen bleiben offen dafür', 'your eyes remain open to it'],
      ['he', 'lihyot eineikha petuchot el techinat avdekha', 'let your eyes be open to your servant’s plea'],
    ],
  },
  {
    text: `“You set them apart from every nation as your inheritance, just as you spoke through Moses when you led our ancestors out of Egypt, LORD God—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, this people belongs to you. {{fr}}.`,
    sw: [
      ['pcm', 'You set dem apart for yourself', 'you set them apart for yourself'],
      ['yo', 'O yà wọ́n sọ́tọ̀ fún ara rẹ', 'you set them apart for yourself'],
      ['de', 'Du erwähltest sie als Erbteil', 'you chose them as an inheritance'],
      ['he', 'atah hivdalta lekha lenachalah', 'you separated them for yourself as an inheritance'],
      ['fr', 'tu les as choisis pour héritage', 'you chose them as an inheritance'],
    ],
  },
  {
    text: `Solomon finished his whole prayer. He had been kneeling before the LORD's altar, hands stretched toward heaven; now he rose—{{he}}. {{pcm}}; {{yo}}; {{de}}. Hold up, the prayer ended but the blessing was coming.`,
    sw: [
      ['pcm', 'Solomon stand after long prayer', 'Solomon stood after the long prayer'],
      ['yo', 'Ó dìde níwájú pẹpẹ Olúwa', 'he rose before the LORD’s altar'],
      ['de', 'Seine Hände waren zum Himmel erhoben', 'his hands were raised toward heaven'],
      ['he', 'vayakam milifnei mizbach Adonai', 'he arose from before the LORD’s altar'],
    ],
  },
  {
    text: `He stood and blessed Israel's entire assembly in a loud voice—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, every voice in the gathering could hear the king.`,
    sw: [
      ['pcm', 'King bless everybody loud loud', 'the king blessed everyone loudly'],
      ['yo', 'Ó súre fún gbogbo ìjọ', 'he blessed the whole assembly'],
      ['de', 'Er segnete die ganze Versammlung', 'he blessed the whole assembly'],
      ['he', 'vayevarekh et kol kehal Yisrael', 'he blessed the whole assembly of Israel'],
    ],
  },
  {
    text: `“Blessed be the LORD, who gave Israel rest just as he promised. Not one word of the good promise he gave through Moses failed—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, every promised word held. {{ha}}.`,
    sw: [
      ['pcm', 'God give rest promise hold', 'God gave rest; the promise held'],
      ['yo', 'Kò sí ọ̀rọ̀ kan tó ṣubú', 'not one word failed'],
      ['de', 'Kein Wort seiner Zusage scheiterte', 'not one word of his promise failed'],
      ['he', 'lo nafal davar echad mikol devaro', 'not one word of all his promise failed'],
      ['ha', 'Babu ko kalma ɗaya ta faɗi', 'not one word failed'],
    ],
  },
  {
    text: `“May the LORD our God stay with us as he stayed with our ancestors. May he never leave or abandon us—{{he}}.” {{pcm}}; {{yo}}; {{de}}. Stay strong, Israel: his presence is the plea.`,
    sw: [
      ['pcm', 'God stay with us always', 'may God remain with us always'],
      ['yo', 'Kí Olúwa má fi wa sílẹ̀', 'may the LORD not abandon us'],
      ['de', 'Er verlasse uns niemals', 'may he never leave us'],
      ['he', 'yehi Adonai Eloheinu imanu', 'may the LORD our God be with us'],
    ],
  },
  {
    text: `“May he bend our hearts toward himself so we walk all his ways and keep the commands, statutes, and judgments he gave our ancestors—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, let the heart and the steps line up.`,
    sw: [
      ['pcm', 'Make our hearts follow God way', 'may our hearts follow God’s way'],
      ['yo', 'Kí ọkàn wa tẹ̀lé Olúwa', 'may our hearts follow the LORD'],
      ['de', 'Führe unsere Herzen auf deinen Wegen', 'lead our hearts along your ways'],
      ['he', 'lehatot levaveinu elav lalekhet bidrakhav', 'incline our hearts to him to walk in his ways'],
    ],
  },
  {
    text: `“Let these words I prayed stay near the LORD our God day and night. May he uphold my cause and Israel's cause as each day requires—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No cap, the need changes but the prayer stays close.`,
    sw: [
      ['pcm', 'Keep dis prayer near God', 'keep this prayer near God'],
      ['yo', 'Kí àdúrà yìí sún mọ́ Olúwa', 'may this prayer remain near the LORD'],
      ['de', 'Trage unser Recht jeden Tag', 'uphold our cause every day'],
      ['he', 'yihyu devarai eleh kerovim el Adonai', 'let these words of mine be near the LORD'],
    ],
  },
  {
    text: `“Then every people on earth can know: the LORD is God, and there is no other—{{he}}.” {{pcm}}; {{yo}}; {{de}}. For real, his name reaches the whole earth. {{sw}}.`,
    sw: [
      ['pcm', 'Everybody know only God na God', 'everyone knows that only the LORD is God'],
      ['yo', 'Olúwa ni Ọlọ́run kò sí ẹlòmíràn', 'the LORD is God; there is no other'],
      ['de', 'Der HERR allein ist Gott', 'the LORD alone is God'],
      ['he', 'Adonai hu haElohim ein od', 'the LORD is God; there is no other'],
      ['sw', 'Bwana ndiye Mungu peke yake', 'the LORD alone is God'],
    ],
  },
  {
    text: `“So give the LORD our God your whole hearts. Walk in his statutes and keep his commands, as you are doing today—{{he}}.” {{pcm}}; {{yo}}; {{de}}. No half-hearted vibe: stay faithful, for real.`,
    sw: [
      ['pcm', 'Give God your whole heart', 'give God your whole heart'],
      ['yo', 'Fún Olúwa ní gbogbo ọkàn', 'give the LORD your whole heart'],
      ['de', 'Haltet seine Gebote weiterhin', 'continue keeping his commands'],
      ['he', 'levavkhem shalem im Adonai Eloheinu', 'let your hearts be whole with the LORD our God'],
    ],
  },
  {
    text: `Then the king and all Israel with him offered sacrifices before the LORD—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the people joined their king in worship.`,
    sw: [
      ['pcm', 'King and people sacrifice together', 'king and people sacrificed together'],
      ['yo', 'Ọba àti gbogbo Ísírẹ́lì rúbọ', 'the king and all Israel offered sacrifices'],
      ['de', 'König und Volk opferten gemeinsam', 'king and people sacrificed together'],
      ['he', 'hamelekh vekhol Yisrael imo zovchim', 'the king and all Israel with him sacrificed'],
    ],
  },
  {
    text: `Solomon's peace offerings to the LORD were huge: twenty-two thousand cattle and one hundred twenty thousand sheep—{{he}}. With the king, all Israel dedicated the LORD's house. {{pcm}}; {{yo}}; {{de}}. No cap, those numbers mark the scale. {{ig}}.`,
    sw: [
      ['pcm', 'Twenty two thousand cattle sacrifice', 'twenty-two thousand cattle were sacrificed'],
      ['yo', 'Wọ́n ya ilé Olúwa sí mímọ́', 'they dedicated the LORD’s house'],
      ['de', 'Hundertzwanzigtausend Schafe kamen dazu', 'one hundred twenty thousand sheep were added'],
      ['he', 'esrim ushnayim elef bakar', 'twenty-two thousand cattle'],
      ['ig', 'Ha doro ụlọ Onyenweanyị nsọ', 'they dedicated the LORD’s house'],
    ],
  },
  {
    text: `That same day Solomon consecrated the middle of the courtyard before the LORD's house. Why there? The bronze altar was too small for all the burnt offerings, grain offerings, and fat from the peace offerings—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the court had to carry the overflow.`,
    sw: [
      ['pcm', 'Bronze altar too small today', 'the bronze altar was too small that day'],
      ['yo', 'Pẹpẹ idẹ kò tóbi tó', 'the bronze altar was not large enough'],
      ['de', 'Der König weihte den Hof', 'the king consecrated the courtyard'],
      ['he', 'mizbach hanechoshet katan midai', 'the bronze altar was too small'],
    ],
  },
  {
    text: `Solomon and a vast Israelite crowd, from the entrance of Hamath down to Egypt's river, held a feast before the LORD. Seven days, then seven more—{{he}}—fourteen in all. {{pcm}}; {{yo}}; {{de}}. For real, the celebration filled two weeks. {{fr}}.`,
    sw: [
      ['pcm', 'Seven days plus seven more', 'seven days plus seven more'],
      ['yo', 'Ọjọ́ méje lẹ́yìn ọjọ́ méje', 'seven days after seven days'],
      ['de', 'Vierzehn Tage lang feierten sie', 'they celebrated for fourteen days'],
      ['he', 'shivat yamim veshivat yamim', 'seven days and seven days'],
      ['fr', 'quatorze jours de fête', 'fourteen days of celebration'],
    ],
  },
  {
    text: `On the eighth day Solomon sent the people away. They blessed the king, then headed to their homes glad at heart for all the LORD's goodness to David his servant and to Israel his people—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, they went home rejoicing.`,
    sw: [
      ['pcm', 'Dem go home happy heart', 'they went home with joyful hearts'],
      ['yo', 'Wọ́n padà sí ilé pẹ̀lú ayọ̀', 'they returned home with joy'],
      ['de', 'Sie gingen froh nach Hause', 'they went home gladly'],
      ['he', 'vayelekhu leoholeihem semechim vetovei lev', 'they went to their homes joyful and glad of heart'],
    ],
  },
];

const word = /[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['’\-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu;
const emojiFor = (token) => {
  if (/^(?:God|LORD|Adonai|Olúwa|HERR|Chineke)$/iu.test(token)) return '🙏';
  if (/(?:ark|aron|àpótí|Lade|covenant|berit|májẹ̀mú)/iu.test(token)) return '🕊️';
  if (/(?:bless|segnet|barukh|bù|promise|fulfilled|mú)/iu.test(token)) return '💯';
  if (/(?:cloud|ìkùùkuu|Wolke|heanan|dark|òkùnkùn|Dunkel)/iu.test(token)) return '👀';
  if (/(?:wing|Ìyẹ́|Flügel|kenafayim|cover|bo|kpuchiri)/iu.test(token)) return '🫶';
  if (/(?:priest|kohanim|àlùfáà|Priester|holy|kodesh|mímọ́)/iu.test(token)) return '🙏';
  if (/(?:house|bayit|ilé|Haus|temple|sanctuary)/iu.test(token)) return '🏠';
  if (/(?:seven|month|oṣù|Monat|year|olamim|Ethanim)/iu.test(token)) return '🌍';
  if (/(?:Israel|Yisrael|Ísírẹ́lì|people|assembly|leaders|elders|àgbà)/iu.test(token)) return '🫶';
  if (/(?:sheep|cattle|àgùntàn|màlúù|Rinder|tzon|uvakar)/iu.test(token)) return '🔥';
  return '✨';
};
const palette = new Set(['❤️', '🙏', '✨', '🔥', '🫶', '🌍', '😭', '👀', '💯', '🕊️']);
const decorate = (phrase) => phrase.replace(word, (token) => {
  const choice = emojiFor(token);
  return `${token}${palette.has(choice) ? choice : '✨'}`;
});
const lines = rows.map(({ text, sw }, index) => {
  const switches = Object.fromEntries(sw.map((entry) => [entry[0], entry]));
  for (const language of ['pcm', 'yo', 'de', 'he']) {
    if (!switches[language] || !text.includes(`{{${language}}}`)) throw new Error(`Verse ${index + 1}: missing ${language}`);
  }
  return `${index + 1}|${text.split(/(\{\{[a-z]+\}\})/gu).map((part) => {
    const language = /^\{\{([a-z]+)\}\}$/u.exec(part)?.[1];
    if (!language) return decorate(part);
    if (!switches[language]) throw new Error(`Verse ${index + 1}: no ${language} switch`);
    const [, phrase, meaning] = switches[language];
    return `[[${language}|${decorate(phrase)}|${meaning}]]`;
  }).join('')}`;
});
writeFileSync('1 Kings/Chapter 8 - Working Draft.md',
  `# 1 Kings 8 — local editorial draft\n\nSource: bible.zip/bible/1 Kings/Chapter 8.txt. ${rows.length}/66 verses drafted; editorial and reader review pending; no release or merge.\n\n${lines.join('\n')}\n`);
console.log(`Drafted ${rows.length}/66 verses`);
