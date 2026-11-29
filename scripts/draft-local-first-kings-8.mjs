import { writeFileSync } from 'node:fs';

// Scripture reference: the owner's bible.zip, bible/1 Kings/Chapter 8.txt.
// Each switch belongs inside the single AdigunBible verse and carries a gloss.
const rows = [
  {
    text: `Solomon called {{pcm}}, {{yo}}, and {{de}} to meet him {{fr}}, so they could bring {{he}}—the LORD's covenant ark from David's city, Zion—up to the king. For real, every tier of Israel's leadership got summoned.`,
    sw: [
      ['pcm', 'all di Israel elder dem', 'all the elders of Israel'],
      ['yo', 'àwọn olórí ẹ̀yà Ísírẹ́lì', 'the heads of Israel’s tribes'],
      ['de', 'die Oberhäupter der Familien', 'the heads of the families'],
      ['he', 'aron berit Adonai miTziyon', 'the ark of the LORD’s covenant from Zion'],
      ['fr', 'dans la ville de Jérusalem', 'in the city of Jerusalem'],
    ],
  },
  {
    text: `{{pcm}} gathered {{de}} {{yo}}, {{he}}—the festival in Ethanim, month seven. For real, the whole nation showed up before Solomon.`,
    sw: [
      ['pcm', 'all di Israel people dem', 'all the people of Israel'],
      ['yo', 'ní àjọyọ̀ oṣù keje', 'at the seventh-month festival'],
      ['de', 'bei König Salomo in Jerusalem', 'with King Solomon in Jerusalem'],
      ['he', 'bechodesh haEtanim hachodesh hashvii', 'in the month Ethanim, the seventh month'],
    ],
  },
  {
    text: `{{yo}} arrived, and {{pcm}}: they lifted {{he}}, so the ark moved {{de}}. Straight up, the priests carried it.`,
    sw: [
      ['pcm', 'na di priests carry am', 'it was the priests who carried it'],
      ['yo', 'gbogbo àwọn àgbà Ísírẹ́lì', 'all the elders of Israel'],
      ['de', 'in den Händen der Priester', 'in the hands of the priests'],
      ['he', 'et aron berit Adonai', 'the ark of the LORD’s covenant'],
    ],
  },
  {
    text: `{{yo}} carried the LORD's ark and meeting tent, {{he}}, with {{pcm}} {{de}}. For real, every sacred vessel came along in priestly and Levite hands.`,
    sw: [
      ['pcm', 'all di holy things dem', 'all the holy things'],
      ['yo', 'àwọn àlùfáà àti ọmọ Léfì', 'the priests and Levites'],
      ['de', 'zum Haus des HERRN hinauf', 'up to the house of the LORD'],
      ['he', 'aron Adonai ohel moed vekelei hakodesh', 'the LORD’s ark, meeting tent, and holy vessels'],
    ],
  },
  {
    text: `Solomon and the gathered Israelites offered {{pcm}} {{yo}}—{{de}}—and the animals, {{he}}, were way beyond counting. For real, the sacrifices crowded the moment before the ark. {{jam}}.`,
    sw: [
      ['pcm', 'plenty sheep an cattle dem', 'many sheep and cattle'],
      ['yo', 'níwájú àpótí májẹ̀mú Olúwa', 'before the LORD’s covenant ark'],
      ['de', 'von Salomo und ganz Israel', 'by Solomon and all Israel'],
      ['he', 'asher lo yisafru velo yimanu', 'which could not be counted or numbered'],
      ['jam', 'Too much fi count dem', 'too many to count'],
    ],
  },
  {
    text: `{{pcm}} lifted {{he}} {{de}}, {{yo}}—the covenant ark into the Most Holy Place beneath the cherubim's wings. No cap, it reached its appointed spot.`,
    sw: [
      ['pcm', 'di priests wey carry am', 'the priests who carried it'],
      ['yo', 'ní abẹ́ ìyẹ́ àwọn kérúbù', 'beneath the wings of the cherubim'],
      ['de', 'in das Allerheiligste des Hauses', 'into the Most Holy Place of the house'],
      ['he', 'et aron berit Adonai', 'the ark of the LORD’s covenant'],
    ],
  },
  {
    text: `{{he}}: {{pcm}} lay {{yo}}, {{de}}, and {{ig}}. For real, the cherubim sheltered both ark and carrying poles.`,
    sw: [
      ['pcm', 'di ark an pole dem', 'the ark and its poles'],
      ['yo', 'lábẹ́ ìyẹ́ àwọn kérúbù', 'beneath the cherubim’s wings'],
      ['de', 'von oben ganz bedeckt', 'fully covered from above'],
      ['he', 'hakruvim porsim kenafayim mimaalah', 'the cherubim spread their wings above'],
      ['ig', 'Nku ha kpuchiri igbe ahụ', 'their wings covered that chest'],
    ],
  },
  {
    text: `The carrying poles were visible from the Holy Place {{yo}}—{{pcm}}—but {{de}}. They stayed in place—{{he}}—for real, inside could see what outside could not.`,
    sw: [
      ['pcm', 'di poles show inside only', 'the poles were visible only inside'],
      ['yo', 'níwájú ibi mímọ́ jùlọ', 'before the Most Holy Place'],
      ['de', 'von draußen nicht zu sehen', 'not visible from outside'],
      ['he', 'vayihyu sham ad hayom hazeh', 'they remained there until this day'],
    ],
  },
  {
    text: `{{yo}}, {{pcm}}: {{he}}, {{de}}, and nothing else. Those stones held the LORD's covenant with Israel from the day he brought them out of Egypt, no cap; {{ha}}.`,
    sw: [
      ['pcm', 'only two stone tablets dey', 'only two stone tablets were there'],
      ['yo', 'nínú àpótí májẹ̀mú náà', 'inside that covenant ark'],
      ['de', 'von Mose am Horeb hineingelegt', 'placed there by Moses at Horeb'],
      ['he', 'shnei luchot haavanim bilvad', 'only the two stone tablets'],
      ['ha', 'Alluna biyu kawai a ciki', 'only two tablets inside'],
    ],
  },
  {
    text: `{{yo}} from the Holy Place, {{he}}—the sanctuary clouded over as {{pcm}} rolled {{de}}. Hold up, the LORD's cloud took the whole house as the priests stepped out.`,
    sw: [
      ['pcm', 'di cloud wey fill house', 'the cloud that filled the house'],
      ['yo', 'nígbà tí àlùfáà jáde', 'when the priests went out'],
      ['de', 'durch das ganze Haus', 'through the whole house'],
      ['he', 'heanan male et beit Adonai', 'the cloud filled the LORD’s house'],
    ],
  },
  {
    text: `{{he}}—the LORD's glory filled the house {{fr}}—and {{pcm}} could not stay on their feet {{de}}, {{yo}}. For real, that cloud stopped the service in its tracks.`,
    sw: [
      ['pcm', 'di priests wey come serve', 'the priests who came to minister'],
      ['yo', 'nínú ìkùukùu tó kún ilé', 'inside the cloud that filled the house'],
      ['de', 'zum Dienst im Heiligtum', 'to minister in the sanctuary'],
      ['he', 'kevod Adonai male et habayit', 'the LORD’s glory filled the house'],
      ['fr', 'au milieu de la nuée', 'amid the cloud'],
    ],
  },
  {
    text: `Solomon recalled {{he}}—the LORD's word that he would dwell {{yo}}, {{de}}, {{pcm}}. No cap, God's dwelling was the thick darkness he had named.`,
    sw: [
      ['pcm', 'for di thick darkness', 'in the thick darkness'],
      ['yo', 'nínú òkùnkùn tó jinlẹ̀', 'in the deep darkness'],
      ['de', 'in dichtem tiefem Dunkel', 'in thick deep darkness'],
      ['he', 'Adonai amar lishkon baarafel', 'the LORD said he would dwell in thick darkness'],
    ],
  },
  {
    text: `Solomon continued, “I built {{pcm}}—{{he}}—{{de}}, {{yo}}.” For real, he dedicated a settled house for the LORD to dwell forever.`,
    sw: [
      ['pcm', 'dis house for You forever', 'this house for you forever'],
      ['yo', 'fún ibùgbé rẹ títí láé', 'for your dwelling forever'],
      ['de', 'als festen Ort zum Wohnen', 'as a settled place to dwell'],
      ['he', 'beit zevul lakh leshivtekha olamim', 'a lofty house for you to dwell in forever'],
    ],
  },
  {
    text: `Solomon turned {{de}}, {{yo}}, and {{he}}: the king blessed {{pcm}} as everyone stood. For real, the whole assembly heard him.`,
    sw: [
      ['pcm', 'di whole Israel crowd', 'the whole Israelite assembly'],
      ['yo', 'níwájú gbogbo ìjọ Ísírẹ́lì', 'before the whole assembly of Israel'],
      ['de', 'vor der stehenden Versammlung', 'before the standing assembly'],
      ['he', 'vayevarekh et kol kehal Yisrael', 'he blessed the whole assembly of Israel'],
    ],
  },
  {
    text: `Solomon said, “{{he}}! What he promised {{yo}} was {{de}}: {{pcm}}.” {{ig}}—for real, the spoken promise became deed.`,
    sw: [
      ['pcm', 'God talk am and do am', 'God said it and did it'],
      ['yo', 'fún Dáfídì bàbá mi', 'to David my father'],
      ['de', 'mit eigener Hand erfüllt', 'fulfilled with his own hand'],
      ['he', 'barukh Adonai Elohei Yisrael', 'blessed be the LORD God of Israel'],
      ['ig', 'Chineke kwuru ya meekwa ya', 'God said it and did it'],
    ],
  },
  {
    text: `Solomon recalled the LORD's word: “Since I brought Israel out of Egypt, {{he}}—no city {{yo}} to bear my name; instead, {{de}}. {{pcm}}.” {{fr}}—for real, David was the chosen leader.`,
    sw: [
      ['pcm', 'God choose David lead Israel', 'God chose David to lead Israel'],
      ['yo', 'láti gbogbo ẹ̀yà Ísírẹ́lì', 'from all the tribes of Israel'],
      ['de', 'David als Führer meines Volkes', 'David as leader of my people'],
      ['he', 'lo vacharti beir mikol shivtei Yisrael', 'I chose no city from all the tribes of Israel'],
      ['fr', 'David conduira mon peuple Israël', 'David will lead my people Israel'],
    ],
  },
  {
    text: `“{{he}}—my father David carried {{pcm}} {{yo}}, {{de}},” Solomon said. Highkey, he wanted to build a house for the LORD's name.`,
    sw: [
      ['pcm', 'di plan to build God house', 'the plan to build God’s house'],
      ['yo', 'ní ọkàn Dáfídì bàbá mi', 'in the heart of David my father'],
      ['de', 'für den Namen des HERRN', 'for the name of the LORD'],
      ['he', 'vayehi im levav David avi', 'it was in the heart of David my father'],
    ],
  },
  {
    text: `“The LORD told David, ‘{{pcm}} {{de}}—{{he}}; you did well to carry that desire in your heart, {{yo}}.’” {{ig}}—for real, God approved the intention to build for his name.`,
    sw: [
      ['pcm', 'di plan wey dey heart', 'the plan in your heart'],
      ['yo', 'Ìfẹ́ inú rẹ dára gan', 'the desire in your heart was good'],
      ['de', 'für meinen Namen zu bauen', 'to build for my name'],
      ['he', 'tov ki haya im levavekha', 'it was good that it was in your heart'],
      ['ig', 'Ọ dị mma n’obi gị', 'it was good in your heart'],
    ],
  },
  {
    text: `“The LORD told David, ‘You will not build this house, {{yo}}. {{pcm}}—{{he}}—{{de}}.’” No cap, his own son would build it for God's name.`,
    sw: [
      ['pcm', 'Your son go build am', 'your son will build it'],
      ['yo', 'kì í ṣe ìwọ', 'it is not you'],
      ['de', 'nach dir auf dem Thron', 'after you on the throne'],
      ['he', 'binkha hu yivneh habayit lishmi', 'your son will build the house for my name'],
    ],
  },
  {
    text: `“{{he}}—the LORD kept his word. I took Israel's throne {{yo}}, {{pcm}}, and built {{de}} for his name.” For real, the promise became a house.`,
    sw: [
      ['pcm', 'na me sit for throne', 'I am seated on the throne'],
      ['yo', 'ní ipò Dáfídì bàbá mi', 'in the place of David my father'],
      ['de', 'das Haus für den HERRN', 'the house for the LORD'],
      ['he', 'vayakem Adonai et devaro', 'the LORD fulfilled his word'],
    ],
  },
  {
    text: `“I made {{de}} for {{pcm}}—{{he}}—holding the LORD's covenant {{yo}} when he brought them out of Egypt,” Solomon said; {{ha}}. For real, the covenant ark had its place.`,
    sw: [
      ['pcm', 'di ark wey hold covenant', 'the ark that holds the covenant'],
      ['yo', 'pẹ̀lú àwọn baba wa', 'with our ancestors'],
      ['de', 'einen Platz im Haus', 'a place in the house'],
      ['he', 'haaron asher sham berit Adonai', 'the ark where the LORD’s covenant is'],
      ['ha', 'Akwatin alkawari yana wurin', 'the covenant ark is in that place'],
    ],
  },
  {
    text: `Solomon stood {{de}} {{yo}} and lifted {{pcm}} to pray—{{he}}. Hold up, the whole assembly watched his hands turn heavenward.`,
    sw: [
      ['pcm', 'both hand dem face heaven', 'both hands toward heaven'],
      ['yo', 'níwájú gbogbo ìjọ Ísírẹ́lì', 'before the whole assembly of Israel'],
      ['de', 'vor dem Altar des HERRN', 'before the LORD’s altar'],
      ['he', 'vayifros kapav el hashamayim lifnei Adonai', 'he spread his hands toward heaven before the LORD'],
    ],
  },
  {
    text: `He prayed, “LORD, Israel's God, {{pcm}} {{yo}}—{{he}}. {{de}} with servants who walk before you with their whole heart, {{fr}}.” For real, your covenant love stands alone.`,
    sw: [
      ['pcm', 'No god dey like you', 'no god is like you'],
      ['yo', 'lórí ọ̀run àti ilẹ̀', 'in heaven and on earth'],
      ['de', 'Du hältst deinen Bund', 'you keep your covenant'],
      ['he', 'ein kamokha Elohim bashamayim uvaaretz', 'no God is like you in heaven or on earth'],
      ['fr', 'tu gardes ton alliance fidèle', 'you keep your covenant faithfully'],
    ],
  },
  {
    text: `“You kept the promise to David my father—{{pcm}}. {{yo}} carried it from speech to deed, {{he}}, {{de}}.” No cap, today he saw it fulfilled.`,
    sw: [
      ['pcm', 'You talk am you do am', 'you said it and you did it'],
      ['yo', 'ẹnu rẹ àti ọwọ́ rẹ', 'your mouth and your hand'],
      ['de', 'heute vor unseren Augen', 'today before our eyes'],
      ['he', 'dibarta befikha uveyadekha mileta', 'you spoke with your mouth and fulfilled with your hand'],
    ],
  },
  {
    text: `“LORD God of Israel, keep your promise to David: let {{pcm}}, {{yo}}, remain {{de}} if {{he}}.” {{ig}}—for real, the throne promise carried a condition.`,
    sw: [
      ['pcm', 'David children wey follow God', 'David’s children who follow God'],
      ['yo', 'tí ń ṣọ́ ọ̀nà wọn', 'who watch their way'],
      ['de', 'vor dir auf Israels Thron', 'before you on Israel’s throne'],
      ['he', 'banekha yishmeru et darkam lefanai', 'your children shall keep their way before me'],
      ['ig', 'Ụmụ ya ga eje ije ziri ezi', 'his children will walk rightly'],
    ],
  },
  {
    text: `“{{pcm}}—{{he}}—{{de}}, the word you spoke {{yo}},” Solomon prayed. For real, he asked Israel's God to confirm that promise.`,
    sw: [
      ['pcm', 'Make your word stand true', 'let your word prove true'],
      ['yo', 'fún Dáfídì ìránṣẹ́ rẹ', 'to David your servant'],
      ['de', 'heute in Israel bestätigt', 'confirmed today in Israel'],
      ['he', 'yeamen na devarekha Elohei Yisrael', 'let your word be confirmed, God of Israel'],
    ],
  },
  {
    text: `“Hold up, will God live on earth? {{yo}}—{{pcm}}—{{he}}; so how could {{de}} contain you?” {{ha}}; no cap, your greatness outruns these walls.`,
    sw: [
      ['pcm', 'Heaven no fit contain you', 'heaven cannot contain you'],
      ['yo', 'àní ọ̀run tó ga jù', 'even the highest heaven'],
      ['de', 'das Haus das ich baute', 'the house that I built'],
      ['he', 'hashamayim ushmei hashamayim lo yekhalkelukha', 'heaven and the highest heavens cannot contain you'],
      ['ha', 'Sama ba ta iya ɗaukar ka', 'heaven cannot contain you'],
    ],
  },
  {
    text: `“Still, LORD my God, {{he}}—turn toward {{yo}} {{de}}. {{pcm}}.” {{sw}}; for real, Solomon pleaded to be heard.`,
    sw: [
      ['pcm', 'Abeg hear my prayer today', 'please hear my prayer today'],
      ['yo', 'ìrawọ̀ àti àdúrà mi', 'my cry and prayer'],
      ['de', 'vor dir an diesem Tag', 'before you on this day'],
      ['he', 'peneh el tefillat avdekha Adonai', 'turn to the prayer of your servant, LORD'],
      ['sw', 'usikie sala yangu leo', 'hear my prayer today'],
    ],
  },
  {
    text: `“Keep {{he}}—your eyes on {{pcm}}, {{de}}—{{yo}}; hear your servant's prayers toward it, {{jam}}.” No cap, day and night his plea stayed pointed there.`,
    sw: [
      ['pcm', 'dis house day an night', 'this house by day and night'],
      ['yo', 'ibi tí orúkọ rẹ wà', 'the place where your name is'],
      ['de', 'mit offenen Augen darauf', 'with open eyes upon it'],
      ['he', 'eineikha petuchot el habayit hazeh', 'your eyes open toward this house'],
      ['jam', 'Hear di prayer day an night', 'hear the prayer day and night'],
    ],
  },
  {
    text: `“When your servant and {{pcm}} pray {{yo}}, hear {{de}}—{{he}}—and forgive.” For real, mercy was the plea.`,
    sw: [
      ['pcm', 'your people from Israel', 'your people of Israel'],
      ['yo', 'níwájú ilé rẹ yìí', 'toward this house of yours'],
      ['de', 'im Himmel deiner Wohnung', 'in heaven, your dwelling place'],
      ['he', 'shma hashamayim vesalachta laam Yisrael', 'hear from heaven and forgive the people Israel'],
    ],
  },
  {
    text: `“If {{pcm}} must swear {{yo}}, let the oath come {{de}}—{{he}}.” Hold up, the neighbor's case came before the LORD.`,
    sw: [
      ['pcm', 'di person wey wrong neighbor', 'the person who wronged a neighbor'],
      ['yo', 'pẹ̀lú ìbúra ní ẹnu', 'with an oath on the lips'],
      ['de', 'vor deinen Altar im Haus', 'before your altar in the house'],
      ['he', 'asher yecheta ish lereehu', 'when a man sins against his neighbor'],
    ],
  },
  {
    text: `“{{he}}—hear and judge {{de}}: {{yo}} while you vindicate {{pcm}} according to their deeds.” {{fr}}; for real, Solomon asked for a just verdict.`,
    sw: [
      ['pcm', 'di righteous wey do right', 'the righteous who do right'],
      ['yo', 'dá ẹlẹ́ṣẹ̀ lẹ́bi níbẹ̀', 'condemn the wicked there'],
      ['de', 'zwischen deinen beiden Dienern', 'between your two servants'],
      ['he', 'shamata hashamayim veasita veshafatta avadekha', 'hear in heaven, act, and judge your servants'],
      ['fr', 'juge avec justice tes serviteurs', 'judge your servants with justice'],
    ],
  },
  {
    text: `“When {{pcm}} because they sinned—{{he}}—and {{yo}}, let them {{de}}; hear their plea.” No cap, turning back was the point.`,
    sw: [
      ['pcm', 'Israel fall before enemy dem', 'Israel is defeated before the enemy'],
      ['yo', 'Wọ́n yí padà wọ́n gbàdúrà', 'they turn back and pray'],
      ['de', 'im Haus deinen Namen bekennen', 'confess your name in the house'],
      ['he', 'behinagef amekha Yisrael lifnei oyev', 'when your people Israel are defeated before an enemy'],
    ],
  },
  {
    text: `“{{he}}—hear your people in heaven and {{yo}}—then bring {{pcm}} {{de}} you gave their ancestors.” For real, mercy would bring Israel home.`,
    sw: [
      ['pcm', 'your people wey turn back', 'your people who turn back'],
      ['yo', 'dárí ẹ̀ṣẹ̀ wọn jì', 'forgive their sin'],
      ['de', 'zurück in das Land', 'back into the land'],
      ['he', 'shamata hashamayim vesalachta lechatat amekha', 'hear in heaven and forgive the sin of your people'],
    ],
  },
  {
    text: `“{{he}}—{{pcm}} {{yo}}—and your humbled people pray toward this house, confess your name, and {{de}}, hear them, {{jam}}.” No cap, they must turn back.`,
    sw: [
      ['pcm', 'di rain wey stop', 'the rain that stopped'],
      ['yo', 'nítorí ẹ̀ṣẹ̀ àwọn ènìyàn', 'because of the people’s sin'],
      ['de', 'sich von Sünde abwenden', 'turn away from sin'],
      ['he', 'beheatzar shamayim velo yihyeh matar', 'when heaven is shut and there is no rain'],
      ['jam', 'Dem turn back from sin', 'they turn back from sin'],
    ],
  },
  {
    text: `“Hear from heaven, forgive your servants and Israel, teach them {{pcm}}, then send {{de}} {{yo}}—{{he}}. For real, give the land rain, {{ha}}.”`,
    sw: [
      ['pcm', 'di right road for dem', 'the right road for them'],
      ['yo', 'fún ilẹ̀ ìní wọn', 'for the land of their inheritance'],
      ['de', 'wieder Regen auf das Land', 'rain again upon the land'],
      ['he', 'ten matar al artzekha', 'give rain upon your land'],
      ['ha', 'Ka ba ƙasar ruwan sama', 'give the land rain'],
    ],
  },
  {
    text: `“If {{pcm}}, {{yo}}, or {{de}} hit, if an enemy besieges a town or any sickness strikes—{{he}}—bring every kind of trouble before you.” Hold up, the prayer covered all of it.`,
    sw: [
      ['pcm', 'famine for di whole land', 'famine across the whole land'],
      ['yo', 'àjàkálẹ̀ àrùn àti ìbàjẹ́ oko', 'plague, disease, and crop blight'],
      ['de', 'Mehltau Heuschrecken und Raupen', 'mildew, locusts, and caterpillars'],
      ['he', 'raav dever shidafon yerakon arbeh chasil', 'famine, pestilence, blight, mildew, locust, caterpillar'],
    ],
  },
  {
    text: `“When one person or all Israel knows {{pcm}}—{{he}}—and turns {{yo}} to {{de}}, hear them.” {{ig}}; for real, every heart can bring its wound.`,
    sw: [
      ['pcm', 'di hurt for own heart', 'the hurt in one’s own heart'],
      ['yo', 'níwájú ilé rẹ yìí', 'toward this house of yours'],
      ['de', 'mit ausgebreiteten Händen beten', 'pray with outstretched hands'],
      ['he', 'nega levavo ufaras kapav el habayit', 'the wound of his heart and hands spread toward the house'],
      ['ig', 'Ha maara ihe mgbu obi ha', 'they know the pain in their hearts'],
    ],
  },
  {
    text: `“Hear {{de}}, forgive, act, and judge {{pcm}} as their deeds deserve, for {{yo}}—{{he}}.” No cap, no heart is hidden from you.`,
    sw: [
      ['pcm', 'everybody road wey dem choose', 'the path each person chooses'],
      ['yo', 'Ìwọ nìkan mọ gbogbo ọkàn', 'you alone know every heart'],
      ['de', 'im Himmel deinem Wohnort', 'in heaven, your dwelling place'],
      ['he', 'ata levadekha yadata et levav', 'you alone know the heart'],
    ],
  },
  {
    text: `“May {{yo}} last {{pcm}} {{de}}—{{he}}.” For real, may their whole life on the land you gave our ancestors carry that reverence.`,
    sw: [
      ['pcm', 'all dem days for land', 'all their days in the land'],
      ['yo', 'ìbẹ̀rù Ọlọ́run nínú ọkàn wọn', 'reverence for God in their hearts'],
      ['de', 'auf dem Erbe ihrer Väter', 'on their ancestors’ inheritance'],
      ['he', 'yiraukha kol hayamim al haadamah', 'they revere you all days on the land'],
    ],
  },
  {
    text: `“And {{he}}—think of {{pcm}}, {{de}}, who comes {{yo}}.” Hold up, this prayer reaches beyond Israel too.`,
    sw: [
      ['pcm', 'di stranger from far country', 'the foreigner from a distant country'],
      ['yo', 'nítorí orúkọ rẹ tí ń tàn', 'because of your renowned name'],
      ['de', 'nicht aus deinem Volk Israel', 'not from your people Israel'],
      ['he', 'vegam el hanokhri asher lo meamkha', 'also concerning the foreigner who is not of your people'],
    ],
  },
  {
    text: `“When {{he}}—they hear of {{yo}}, {{pcm}}, and {{de}}—the foreigner comes to pray toward this house. Hear that plea, {{jam}}.” For real, your name draws people from afar.`,
    sw: [
      ['pcm', 'di strong hand of yours', 'your strong hand'],
      ['yo', 'orúkọ ńlá rẹ jákèjádò ayé', 'your great name across the earth'],
      ['de', 'deinen weit ausgestreckten Arm', 'your far outstretched arm'],
      ['he', 'shimu et shimkha hagadol veyadekha hachazakah', 'they hear your great name and strong hand'],
      ['jam', 'Dem hear bout yuh great name', 'they hear about your great name'],
    ],
  },
  {
    text: `“{{he}}—hear in heaven and answer the foreigner's request—so {{pcm}} learn {{yo}} and revere you {{de}}, knowing this house bears your name as Israel does. {{es}}.” No cap, the whole world is in view.`,
    sw: [
      ['pcm', 'all di nations for earth', 'all nations on earth'],
      ['yo', 'nípa orúkọ rẹ tó tóbi', 'of your great name'],
      ['de', 'mit Ehrfurcht vor dir', 'with reverence before you'],
      ['he', 'shma hashamayim veasita kekhol asher yikra', 'hear in heaven and do all that he calls for'],
      ['es', 'todos los pueblos conozcan tu nombre', 'may all peoples know your name'],
    ],
  },
  {
    text: `“When {{he}}—{{pcm}} go {{yo}}—and face {{de}} and the house built for your name to pray, hear them.” For real, they march where you send.`,
    sw: [
      ['pcm', 'di people wey You send', 'the people whom you send'],
      ['yo', 'sí ogun lòdì sí ọ̀tá', 'to battle against the enemy'],
      ['de', 'zur erwählten Stadt hin', 'toward the chosen city'],
      ['he', 'ki yetze amekha lamilchamah el oyevo', 'when your people go to battle against their enemy'],
    ],
  },
  {
    text: `“{{he}}—hear {{yo}} {{de}}—and uphold {{pcm}}, {{fr}}.” For real, stand with their right cause.`,
    sw: [
      ['pcm', 'di cause wey dem carry', 'the cause they bring'],
      ['yo', 'àdúrà àti ẹ̀bẹ̀ wọn', 'their prayer and plea'],
      ['de', 'aus dem Himmel deiner Wohnung', 'from heaven, your dwelling'],
      ['he', 'shamata hashamayim et tefillatam', 'hear in heaven their prayer'],
      ['fr', 'soutiens leur juste cause', 'uphold their just cause'],
    ],
  },
  {
    text: `“If your people sin—{{he}}, {{de}}—and your anger lets an enemy take {{pcm}} {{yo}}.” No cap, captivity can be far or near.`,
    sw: [
      ['pcm', 'di Israel people wey sin', 'the people of Israel who sinned'],
      ['yo', 'sí ilẹ̀ jíjìn tàbí tó súnmọ́', 'to a distant or nearby land'],
      ['de', 'Kein Mensch bleibt ohne Sünde', 'no human remains without sin'],
      ['he', 'ein adam asher lo yecheta', 'there is no human who does not sin'],
    ],
  },
  {
    text: `“If they come to their senses {{de}} and turn back, praying, ‘{{pcm}}; we acted perversely, {{yo}}—{{he}},’ hear that confession.” For real, they name the wrong plainly.`,
    sw: [
      ['pcm', 'we don sin do wrong', 'we have sinned and done wrong'],
      ['yo', 'a hùwà búburú gan', 'we acted very wickedly'],
      ['de', 'im Land ihrer Entführer', 'in the land of their captors'],
      ['he', 'chatanu veheevinu rashanu lefaneikha', 'we sinned, acted perversely, and acted wickedly before you'],
    ],
  },
  {
    text: `“If {{he}}—they return to you with {{pcm}} {{yo}}—and pray facing their ancestral land, {{de}}, and the house for your name, hear.” No cap, their hearts turn home before their feet can.`,
    sw: [
      ['pcm', 'all di heart and soul', 'all their heart and soul'],
      ['yo', 'ní ilẹ̀ àwọn ọ̀tá wọn', 'in the land of their enemies'],
      ['de', 'zur Stadt deiner Wahl', 'toward the city of your choosing'],
      ['he', 'veshavu elekha bekhol levavam uvekhol nafsham', 'they return to you with all their heart and soul'],
    ],
  },
  {
    text: `“{{he}}—hear {{pcm}} {{yo}}—and uphold their cause {{de}}.” For real, distance cannot silence their prayer.`,
    sw: [
      ['pcm', 'di prayer from far away', 'the prayer from far away'],
      ['yo', 'ní ọ̀run ibùgbé rẹ', 'in heaven, your dwelling place'],
      ['de', 'für ihre gerechte Sache', 'for their just cause'],
      ['he', 'shamata hashamayim et tefillatam', 'hear in heaven their prayer'],
    ],
  },
  {
    text: `“{{he}}—forgive {{pcm}}, {{yo}}—and move their captors {{de}}, {{ig}}.” No cap, they needed God's pardon and their captors' pity.`,
    sw: [
      ['pcm', 'di people wey sin', 'the people who sinned'],
      ['yo', 'dárí ẹ̀ṣẹ̀ wọn jì', 'forgive their sin'],
      ['de', 'mit Mitleid für Gefangene', 'with compassion for captives'],
      ['he', 'vesalachta leamekha asher chatu lakh', 'forgive your people who sinned against you'],
      ['ig', 'Mee ka ndị dọọrọ ha n’agha nwee obi ebere', 'make their captors show compassion'],
    ],
  },
  {
    text: `“{{he}}—they are {{pcm}}, {{yo}}, whom you brought {{de}}.” For real, remember whose people they are.`,
    sw: [
      ['pcm', 'your own Israel people dem', 'your own people of Israel'],
      ['yo', 'gẹ́gẹ́ bí ogún rẹ', 'as your inheritance'],
      ['de', 'aus Ägyptens eisernem Schmelzofen', 'out of Egypt’s iron furnace'],
      ['he', 'ki amekha venachalatekha hem', 'for they are your people and your inheritance'],
    ],
  },
  {
    text: `“{{he}}—keep your eyes on your servant's plea and {{yo}}, {{de}}; hear them {{pcm}}.” No cap, every call matters.`,
    sw: [
      ['pcm', 'every time we call You', 'whenever we call you'],
      ['yo', 'àdúrà àwọn ènìyàn Ísírẹ́lì', 'the prayers of the people of Israel'],
      ['de', 'für jedes Gebet offen', 'open to every prayer'],
      ['he', 'lihyot eineikha petuchot el techinat avdekha', 'let your eyes be open to your servant’s plea'],
    ],
  },
  {
    text: `“{{he}}—you set {{pcm}} apart {{yo}} {{de}}—just as you said through Moses when you led our ancestors from Egypt, LORD God.” {{fr}}; for real, this people belongs to you.`,
    sw: [
      ['pcm', 'di people wey You choose', 'the people whom you chose'],
      ['yo', 'láti gbogbo orílẹ̀-èdè ayé', 'from all the nations of the earth'],
      ['de', 'als dein eigenes Erbteil', 'as your own inheritance'],
      ['he', 'atah hivdalta lekha lenachalah', 'you separated them for yourself as an inheritance'],
      ['fr', 'tu les as choisis pour héritage', 'you chose them as an inheritance'],
    ],
  },
  {
    text: `{{pcm}} rose {{yo}}, {{de}}—{{he}}. Hold up, the prayer ended, and the blessing was coming.`,
    sw: [
      ['pcm', 'Solomon wey kneel pray', 'Solomon who knelt in prayer'],
      ['yo', 'níwájú pẹpẹ Olúwa náà', 'before that altar of the LORD'],
      ['de', 'mit Händen zum Himmel erhoben', 'with hands raised toward heaven'],
      ['he', 'vayakam milifnei mizbach Adonai', 'he arose from before the LORD’s altar'],
    ],
  },
  {
    text: `He stood {{de}} and blessed {{pcm}} {{yo}}—{{he}}. For real, the whole assembly heard the king's raised voice.`,
    sw: [
      ['pcm', 'di whole Israel crowd', 'the whole assembly of Israel'],
      ['yo', 'pẹ̀lú ohùn ńlá gan', 'with a very loud voice'],
      ['de', 'vor der ganzen Versammlung', 'before the whole assembly'],
      ['he', 'vayevarekh et kol kehal Yisrael', 'he blessed the whole assembly of Israel'],
    ],
  },
  {
    text: `“Blessed be the LORD who gave {{pcm}} just as {{de}}. {{yo}}—{{he}}—not one word of his good promise failed.” {{ha}}; no cap, every promised word held.`,
    sw: [
      ['pcm', 'rest for all Israel people', 'rest for all Israel’s people'],
      ['yo', 'Kò sí ọ̀rọ̀ kan tó ṣubú', 'not one word failed'],
      ['de', 'durch Mose einst versprochen', 'once promised through Moses'],
      ['he', 'lo nafal davar echad mikol devaro', 'not one word of all his promise failed'],
      ['ha', 'Babu ko kalma ɗaya ta faɗi', 'not one word failed'],
    ],
  },
  {
    text: `“{{he}}—may the LORD our God stay {{pcm}} {{yo}}, {{de}}.” Stay strong, Israel: his presence is the plea.`,
    sw: [
      ['pcm', 'with us all di time', 'with us all the time'],
      ['yo', 'gẹ́gẹ́ bí ó wà pẹ̀lú àwọn baba wa', 'as he was with our ancestors'],
      ['de', 'ohne uns je zu verlassen', 'without ever leaving us'],
      ['he', 'yehi Adonai Eloheinu imanu', 'may the LORD our God be with us'],
    ],
  },
  {
    text: `“{{he}}—bend {{pcm}} so we walk {{yo}} and {{de}}, including the judgments he gave our ancestors.” For real, heart and steps must line up.`,
    sw: [
      ['pcm', 'our heart dem toward God', 'our hearts toward God'],
      ['yo', 'ní gbogbo ọ̀nà rẹ', 'in all your ways'],
      ['de', 'alle Gebote und Satzungen bewahren', 'keep all commands and statutes'],
      ['he', 'lehatot levaveinu elav lalekhet bidrakhav', 'incline our hearts to him to walk in his ways'],
    ],
  },
  {
    text: `“{{he}}—keep {{pcm}} {{yo}}—so he may uphold my cause and Israel's cause {{de}}.” No cap, each day has its need, but the prayer stays near.`,
    sw: [
      ['pcm', 'dis prayer day an night', 'this prayer day and night'],
      ['yo', 'níwájú Olúwa Ọlọ́run wa', 'before the LORD our God'],
      ['de', 'für jeden Tag neu', 'anew for each day'],
      ['he', 'yihyu devarai eleh kerovim el Adonai', 'let these words of mine be near the LORD'],
    ],
  },
  {
    text: `“Let {{pcm}} {{yo}}—{{he}}—{{de}}; {{sw}}.” For real, the whole earth can know his name.`,
    sw: [
      ['pcm', 'all di people for earth', 'all the people on earth'],
      ['yo', 'mọ̀ pé Olúwa ni Ọlọ́run', 'know that the LORD is God'],
      ['de', 'ohne einen anderen Gott', 'with no other God'],
      ['he', 'Adonai hu haElohim ein od', 'the LORD is God; there is no other'],
      ['sw', 'Bwana ndiye Mungu peke yake', 'the LORD alone is God'],
    ],
  },
  {
    text: `“Give {{pcm}}—{{he}}—walk {{yo}}, and {{de}}, just as you are doing today.” No half-hearted vibe: stay faithful, for real.`,
    sw: [
      ['pcm', 'your whole heart for God', 'your whole heart to God'],
      ['yo', 'ní gbogbo òfin Olúwa', 'in all the LORD’s statutes'],
      ['de', 'seine Gebote auch heute halten', 'keep his commands today too'],
      ['he', 'levavkhem shalem im Adonai Eloheinu', 'let your hearts be whole with the LORD our God'],
    ],
  },
  {
    text: `{{pcm}} gathered {{de}} and offered sacrifices {{yo}}—{{he}}. For real, king and people worshiped together before the LORD.`,
    sw: [
      ['pcm', 'di king an people dem', 'the king and the people'],
      ['yo', 'níwájú Olúwa pẹ̀lú ìrúbọ', 'before the LORD with sacrifices'],
      ['de', 'aus ganz Israel zusammen', 'together from all Israel'],
      ['he', 'hamelekh vekhol Yisrael imo zovchim', 'the king and all Israel with him sacrificed'],
    ],
  },
  {
    text: `Solomon offered {{pcm}}—{{he}}—{{de}}; with all Israel, he dedicated the LORD's house {{yo}}, {{ig}}. No cap, twenty-two thousand cattle and one hundred twenty thousand sheep marked the scale.`,
    sw: [
      ['pcm', 'peace offering cattle for God', 'cattle as peace offerings to God'],
      ['yo', 'fún ìyàsímímọ́ ilé Olúwa', 'for the dedication of the LORD’s house'],
      ['de', 'und hundertzwanzigtausend Schafe dazu', 'and one hundred twenty thousand sheep in addition'],
      ['he', 'esrim ushnayim elef bakar', 'twenty-two thousand cattle'],
      ['ig', 'Ha doro ụlọ Onyenweanyị nsọ', 'they dedicated the LORD’s house'],
    ],
  },
  {
    text: `Solomon consecrated {{yo}} that day because {{pcm}}—{{he}}—to hold {{de}}. For real, the courtyard before the LORD's house took the overflow.`,
    sw: [
      ['pcm', 'di bronze altar too small', 'the bronze altar was too small'],
      ['yo', 'àárín àgbàlá ilé Olúwa', 'the middle of the LORD’s house courtyard'],
      ['de', 'Brandopfer Speisopfer und Friedensfett', 'burnt offerings, grain offerings, and fat of peace offerings'],
      ['he', 'mizbach hanechoshet katan midai', 'the bronze altar was too small'],
    ],
  },
  {
    text: `Solomon and a vast Israelite crowd from the entrance of Hamath down to Egypt's river—{{yo}}—held a feast before the LORD: {{pcm}}—{{he}}—to {{de}}, {{fr}}. For real, the celebration filled two weeks.`,
    sw: [
      ['pcm', 'seven days an seven more', 'seven days and seven more'],
      ['yo', 'láti Hámátì dé odò Íjíbítì', 'from Hamath to the river of Egypt'],
      ['de', 'vierzehn Tage lang feiern', 'celebrate for fourteen days'],
      ['he', 'shivat yamim veshivat yamim', 'seven days and seven days'],
      ['fr', 'quatorze jours de fête', 'fourteen days of celebration'],
    ],
  },
  {
    text: `On the eighth day Solomon sent the people away. They blessed the king, then {{pcm}} {{yo}}—{{he}}—{{de}} and to all Israel. For real, the LORD's goodness made their hearts glad.`,
    sw: [
      ['pcm', 'di people go home happy', 'the people went home joyful'],
      ['yo', 'pẹ̀lú ayọ̀ nínú ọkàn', 'with joy in their hearts'],
      ['de', 'für Gottes Güte an David', 'for God’s goodness to David'],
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
