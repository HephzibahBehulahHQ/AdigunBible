import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Y'all, {{pcm}}; {{yo}}; {{de}}. {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['make una thank di Lord','give thanks to the LORD'], ['pe orúkọ rẹ̀ nínú àdúrà','call upon his name in prayer'], ['erzählt den Völkern seine Taten','tell the peoples his deeds'], ['hodu lAdonai qireu vishmo hodiu vaammim alilotav','give thanks to the LORD, call his name, tell peoples his deeds'], [['fr','racontez ses œuvres aux peuples','tell his works to the peoples'],['ig','kpọkuo aha ya mgbe niile','call upon his name always'],['ha','ku faɗi ayyukansa ga al’ummai','tell his deeds to the peoples'],['jam','Mek di people dem know','make the peoples know']]),
  row(`{{pcm}}; {{yo}}; {{de}}—keep every wonder in the conversation, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['sing song give am','sing a song to him'], ['kọrin ìyìn sí i','sing praise to him'], ['redet von all seinen Wundern','speak of all his wonders'], ['shiru lo zammeru lo sichu bekhol niflotav','sing to him, praise him, speak of all his wonders'], [['fr','chantez ses hauts faits','sing his great works'],['ig','kwuo ọrụ ebube ya niile','speak of all his wonders'],['ha','ku rera masa waƙoƙi','sing songs to him'],['jam','Sing fi him again an again','sing to him again and again']]),
  row(`{{pcm}} in his holy name; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['make una glory well','take pride and glory'], ['ọkàn àwọn tó ń wá Olúwa yọ̀','hearts of those seeking the LORD rejoice'], ['freut euch über seinen heiligen Namen','rejoice in his holy name'], ['hithalelu beshem qodsho yismach lev mevaqshei Adonai','glory in his holy name; let seekers of the LORD rejoice'], [['fr','que leur cœur se réjouisse','let their hearts rejoice'],['ig','ndị na-achọ Onyenwe anyị ṅụrịa','those seeking the LORD rejoice'],['ha','zukatan masu nemansa su yi farin ciki','let the hearts of seekers rejoice'],['jam','Seek him an rejoice inside','seek him and rejoice within']]),
  row(`{{pcm}}—{{yo}}; {{de}}. {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['seek di Lord steady','seek the LORD continually'], ['wá agbára rẹ̀ nígbà gbogbo','seek his strength always'], ['sucht sein Angesicht immerfort','seek his face continually'], ['dirshu Adonai veuzzo baqshu fanav tamid','seek the LORD and his strength, seek his face always'], [['fr','cherchez toujours sa face','always seek his face'],['ig','chọọnụ ike ya mgbe niile','seek his strength always'],['ha','ku nemi fuskarsa kullum','seek his face always'],['jam','Keep seeking him every day','keep seeking him every day']]),
  row(`{{pcm}}: {{yo}}; {{de}}—even the judgments he spoke, {{he}}.`,
    ['remember wetin he do','remember what he did'], ['iṣẹ́ ìyanu rẹ̀ kò yẹ kó ṣègbé','his wonders should not be forgotten'], ['denkt an seine Wunderwerke','remember his wondrous works'], ['zikhru niflotav asher asah moftav umishpetei fiv','remember his wonders, miracles, and spoken judgments']),
  row(`{{pcm}}, {{yo}}—you children of Jacob, {{de}}. {{he}}.`,
    ['Abraham servant descendants listen','descendants of Abraham his servant, listen'], ['ẹ̀yin ọmọ Jékọ́bù tí ó yàn','you children of Jacob whom he chose'], ['Nachkommen Abrahams seines Dieners','descendants of Abraham his servant'], ['zera Avraham avdo benei Yaaqov bechirav','offspring of Abraham his servant, children of Jacob his chosen']),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['he be our God','he is our God'], ['ìdájọ́ rẹ̀ ká gbogbo ayé','his judgments cover all the earth'], ['seine Gerichte gelten überall','his judgments apply everywhere'], ['hu Adonai Eloheinu bekhol haarets mishpatav','he is the LORD our God; his judgments are in all the earth']),
  row(`{{pcm}}—he never forgot the covenant; {{yo}}. {{de}}—{{he}}.`,
    ['for all time still','still for all time'], ['ọ̀rọ̀ rẹ̀ dé ẹgbẹ̀rún ìran','his word reaches a thousand generations'], ['er gedenkt seines Bundes ewig','he remembers his covenant forever'], ['zakhar leolam berito davar tsivvah leelef dor','he remembers forever his covenant, word commanded to a thousand generations']),
  row(`That covenant {{pcm}} with Abraham; {{yo}}. {{de}}—{{he}}.`,
    ['he make with Abraham','he made with Abraham'], ['ìbúra fún Ísákì náà','also the oath to Isaac'], ['seinen Eid gab er Isaak','he gave his oath to Isaac'], ['asher karat et Avraham ushvuato leYitschaq','which he made with Abraham and swore to Isaac']),
  row(`He {{pcm}} with Jacob as a binding law; {{yo}}. {{de}}—{{he}}.`,
    ['confirm di same promise','confirmed the same promise'], ['májẹ̀mú ayérayé fún Ísírẹ́lì','an everlasting covenant for Israel'], ['für Israel ein ewiger Bund','for Israel an everlasting covenant'], ['vayaamideha leYaaqov lechoq leYisrael berit olam','he confirmed it to Jacob as law, to Israel as everlasting covenant']),
  row(`He said, “{{pcm}}; {{yo}}.” {{de}}—{{he}}.`,
    ['I go give Canaan','I will give Canaan'], ['ilẹ̀ ogún yín ni','it is your inherited land'], ['das Land Kanaan gebe ich euch','I give you the land of Canaan'], ['lekha etten et erets Kenaan chevel nachalatkhem','to you I give the land of Canaan, the portion of your inheritance']),
  row(`Back then {{pcm}}—{{yo}}. {{de}}; {{he}}.`,
    ['dem few no be joke','they were truly few'], ['àjèjì ni wọ́n níbẹ̀','they were strangers there'], ['nur wenige Menschen waren sie','they were only a few people'], ['bihyotam metei mispar kimat vegarim bah','when they were few in number, very few and strangers there']),
  row(`{{pcm}} from nation to nation; {{yo}}. {{de}}—{{he}}.`,
    ['dem move go everywhere','they moved from place to place'], ['láti ìjọba kan sí òmíràn','from one kingdom to another'], ['von einem Volk zum anderen','from one people to another'], ['vayithaleku migoy el goy mimamlakhah el am achen','they went from nation to nation and kingdom to another people']),
  row(`God {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['no let people harm dem','did not let people harm them'], ['ó bá àwọn ọba wí nítorí wọn','he rebuked kings for their sake'], ['er wies Könige ihretwegen zurecht','he rebuked kings for their sake'], ['lo hiniach adam leosheqam vayokhach aleihem melakhim','he allowed no one to oppress them and rebuked kings for them']),
  row(`He warned, “{{pcm}}; {{yo}}.” {{de}}—{{he}}.`,
    ['make una no touch','you must not touch'], ['ẹ má pa àwọn wòlíì mi lára','do not harm my prophets'], ['rührt meine Gesalbten nicht an','do not touch my anointed'], ['al tiggeu vimshichai velinviai al tareu','do not touch my anointed or harm my prophets']),
  row(`Then he {{pcm}} across the land; {{yo}}. {{de}}—{{he}}.`,
    ['call famine come down','called famine to come'], ['oúnjẹ kò sí mọ́','food was no longer available'], ['er zerbrach die Brotstütze','he broke the staff of bread'], ['vayiqra raav al haarets kol matteh lechem shavar','he called famine on the land and broke every staff of bread']),
  row(`Yet {{pcm}} ahead of them: Joseph, {{yo}}. {{de}}—{{he}}.`,
    ['he send one man','he sent one man'], ['a tà á sí ẹrú','he was sold into slavery'], ['Josef ging vor ihnen her','Joseph went ahead of them'], ['shalach lifneihem ish leaved nimkar Yosef','he sent a man before them, Joseph sold as a servant']),
  row(`Joseph's feet {{pcm}} in chains; {{yo}}. {{de}}—{{he}}.`,
    ['dey pain inside shackles','were hurt in shackles'], ['irin dì mọ́ ọn','iron bound him'], ['seine Füße litten in Fesseln','his feet suffered in fetters'], ['innu vakhevel raglo barzel baah nafsho','they afflicted his feet with shackles; iron entered his soul']),
  row(`Until {{pcm}}, the Lord's word {{yo}}. {{de}}—{{he}}.`,
    ['his time finally come','his time finally came'], ['ọ̀rọ̀ Olúwa dán an wò','the LORD’s word tested him'], ['das Wort des Herrn prüfte ihn','the LORD’s word tested him'], ['ad et bo devaro imrat Adonai tserafathu','until his word came, the LORD’s saying tested him']),
  row(`Then the king {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['send go free Joseph','sent to free Joseph'], ['ọba tú u sílẹ̀','the king released him'], ['der Herrscher ließ ihn frei','the ruler set him free'], ['shalach melekh vayattirehu moshel ammim vayfattechehu','the king sent and released him; the ruler of peoples freed him']),
  row(`He {{pcm}} over his household, {{yo}}. {{de}}—{{he}}.`,
    ['put Joseph in charge','put Joseph in charge'], ['alákòóso gbogbo ohun ìní rẹ̀','ruler over all his possessions'], ['Herr über sein Haus','lord over his house'], ['samo adon leveito umoshel bekhol qinyano','he made him lord of his house and ruler of all he owned']),
  row(`Joseph could {{pcm}} at his discretion and {{yo}}. {{de}}—{{he}}.`,
    ['restrain princes as needed','restrain princes at his discretion'], ['kọ́ àwọn àgbà ní ọgbọ́n','teach the elders wisdom'], ['seine Fürsten nach Belieben binden','bind his princes as he wished'], ['lesor sarav benafsho uzqenav yechakkem','to bind his princes at his will and teach his elders wisdom']),
  row(`Then Israel {{pcm}} into Egypt; {{yo}}. {{de}}—{{he}}.`,
    ['go settle as stranger','went to live as a stranger'], ['Jékọ́bù gbé ní ilẹ̀ Hámù','Jacob lived in the land of Ham'], ['Israel kam nach Ägypten','Israel came to Egypt'], ['vayavo Yisrael Mitsrayim veYaaqov gar beerets Cham','Israel came into Egypt and Jacob sojourned in Ham’s land']),
  row(`God {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['make his people plenty','made his people numerous'], ['wọ́n lágbára ju ọ̀tá wọn lọ','they grew stronger than their enemies'], ['er vermehrte sein Volk sehr','he greatly multiplied his people'], ['vayefer et ammo meod vaya atsimehu mitsarav','he made his people very fruitful and stronger than their foes']),
  row(`He {{pcm}} against his people; {{yo}}. {{de}}—{{he}}.`,
    ['turn their hearts to hate','turned their hearts to hatred'], ['wọ́n fi ẹ̀tàn bá ìránṣẹ́ rẹ̀ lò','they dealt treacherously with his servants'], ['sie handelten listig gegen seine Diener','they acted slyly against his servants'], ['hafakh libbam lisno ammo lehitnakkel baavadav','he turned their hearts to hate his people and deal craftily with his servants']),
  row(`So he {{pcm}}—Moses his servant and Aaron, {{yo}}. {{de}}—{{he}}.`,
    ['send Moses go there','sent Moses there'], ['Áárónì tí ó ti yàn','Aaron whom he had chosen'], ['Mose war sein Diener','Moses was his servant'], ['shalach Moshe avdo Aharon asher bachar bo','he sent Moses his servant and Aaron whom he had chosen']),
  row(`They {{pcm}} among them; {{yo}}. {{de}}—{{he}}.`,
    ['show God’s signs there','showed God’s signs there'], ['iṣẹ́ ìyanu ní ilẹ̀ Hámù','wonders in the land of Ham'], ['sie zeigten seine Zeichen','they displayed his signs'], ['samu vam divrei ototav umoftim beerets Cham','they showed his signs among them and wonders in Ham’s land']),
  row(`He {{pcm}}—darkness fell; {{yo}}. {{de}}—{{he}}.`,
    ['send thick darkness down','sent deep darkness'], ['wọn kò ṣọ̀tẹ̀ sí ọ̀rọ̀ rẹ̀','they did not rebel against his word'], ['es wurde völlig dunkel','it became completely dark'], ['shalach choshekh vayachshikh velo maru et devaro','he sent darkness and it darkened; they did not rebel against his word']),
  row(`He {{pcm}} into blood; {{yo}}. {{de}}—{{he}}.`,
    ['turn their water red','turned their water red'], ['ẹja wọn sì kú','and their fish died'], ['ihr Wasser wurde zu Blut','their water became blood'], ['hafakh et meimeihem ledam vayamet et degatam','he turned their waters to blood and killed their fish']),
  row(`The land {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['full up with frogs','filled up with frogs'], ['wọ́n wọ yàrá àwọn ọba','they entered the kings’ chambers'], ['Frösche drangen in Königszimmer','frogs entered kings’ rooms'], ['sharats artsam tsefardeim bechadrei malkheihem','their land swarmed with frogs in their kings’ chambers']),
  row(`He spoke, and {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['flies swarm all over','flies swarmed all over'], ['àwọn kòkòrò kékeré kún gbogbo agbègbè wọn','small insects filled all their regions'], ['Stechmücken kamen überall hin','gnats came everywhere'], ['amar vayavo arov kinnim bekhol gevulam','he spoke and swarms of flies and gnats came throughout their borders']),
  row(`Instead of rain, {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['hail dey fall hard','hail fell hard'], ['iná ń jó ní ilẹ̀ wọn','fire burned in their land'], ['Hagel fiel statt Regen','hail fell instead of rain'], ['natan gishmeihem barad esh lehavot beartsam','he gave them hail for rain, flaming fire in their land']),
  row(`He {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['strike vines and figs','struck vines and figs'], ['fọ́ igi gbogbo agbègbè wọn','broke trees across their borders'], ['er zerschlug ihre Feigenbäume','he shattered their fig trees'], ['vayakh gafnam ute enatam vayishabber ets gevulam','he struck their vines and fig trees and broke trees across their borders']),
  row(`He spoke, and {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['locusts arrive without count','locusts arrived beyond counting'], ['àwọn kòkòrò dé láìlónà','the insects came without number'], ['Heuschrecken kamen ohne Zahl','locusts came without number'], ['amar vayavo arbeh veyeleq veein mispar','he spoke and locusts and caterpillars came without number']),
  row(`They {{pcm}} across the land; {{yo}}. {{de}}—{{he}}.`,
    ['chop all green plants','ate every green plant'], ['jẹ gbogbo èso ilẹ̀ wọn','ate all the fruit of their land'], ['sie fraßen alle Feldfrüchte','they devoured all field produce'], ['vayokhal kol esev beartsam vayokhal peri admatam','they ate every plant in their land and devoured its fruit']),
  row(`Then he {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['strike every firstborn down','struck down every firstborn'], ['àkọ́so agbára wọn gbogbo','the first of all their strength'], ['er schlug alle Erstgeborenen','he struck all the firstborn'], ['vayakh kol bekhor beartsam reshit lekhol onam','he struck every firstborn in their land, the first of all their strength']),
  row(`He {{pcm}} with silver and gold; {{yo}}. {{de}}—{{he}}.`,
    ['bring his people out','brought his people out'], ['kò sí aláìlágbára nínú ẹ̀yà wọn','none was feeble among their tribes'], ['sie zogen mit Silber und Gold','they left with silver and gold'], ['vayotsiem bekhesef vezahav veein bishvatav koshel','he brought them out with silver and gold; no one stumbled among their tribes']),
  row(`Egypt {{pcm}} when they left; {{yo}}. {{de}}—{{he}}.`,
    ['glad say dem don go','was glad they had gone'], ['ìbẹ̀rù wọn bo àwọn ará Íjíbítì','fear of them covered the Egyptians'], ['Ägypten fürchtete sie sehr','Egypt greatly feared them'], ['samach Mitsrayim betsetam ki nafal pachdam aleihem','Egypt rejoiced at their departure because fear of them had fallen on them']),
  row(`He {{pcm}} by day; {{yo}}. {{de}}—{{he}}.`,
    ['spread cloud as cover','spread a cloud for covering'], ['iná tàn ní òru','fire lit the night'], ['Feuer leuchtete in der Nacht','fire shone in the night'], ['paras anan lemasakh veesh leha ir laylah','he spread a cloud as covering and fire to light the night']),
  row(`The people asked; {{pcm}}. {{yo}}; {{de}}—{{he}}.`,
    ['he bring quail come','he brought quail'], ['ó fi oúnjẹ ọ̀run tẹ́ wọn lọ́rùn','he satisfied them with bread from heaven'], ['er gab ihnen Himmelsbrot','he gave them heavenly bread'], ['shaalu vayave slav velechem shamayim yasbiem','they asked and he brought quail and satisfied them with heaven’s bread']),
  row(`He {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['open rock water gush','opened the rock and water gushed'], ['ó ṣàn bí odò ní aginjù','it flowed like a river in dry places'], ['Wasser strömte aus dem Felsen','water poured from the rock'], ['patach tsur vayazuvu mayim halekhu batsiyyot nahar','he opened the rock, waters gushed and flowed as a river in dry places']),
  row(`Because he {{pcm}}, {{yo}}. {{de}}—{{he}}.`,
    ['remember holy promise still','still remembered his holy promise'], ['Ábúráhámù ìránṣẹ́ rẹ̀ náà','Abraham his servant also'], ['er gedachte seines heiligen Wortes','he remembered his holy word'], ['ki zakhar et devar qodsho et Avraham avdo','for he remembered his holy word and Abraham his servant']),
  row(`He {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['bring his people out rejoicing','brought his people out rejoicing'], ['àwọn àyànfẹ́ rẹ̀ kún fún ayọ̀','his chosen ones were full of gladness'], ['seine Erwählten jubelten laut','his chosen ones rejoiced aloud'], ['vayotsi ammo vesason berinnah et bechirav','he brought out his people with joy and his chosen with gladness']),
  row(`He {{pcm}}; {{yo}}. {{de}}—{{he}}.`,
    ['give dem other nations lands','gave them other nations’ lands'], ['wọ́n jogún iṣẹ́ àwọn ènìyàn','they inherited the peoples’ labor'], ['sie erbten die Arbeit anderer Völker','they inherited the work of other peoples'], ['vayitten lahem artsot goyim vaamal leummim yirashu','he gave them the nations’ lands and they inherited peoples’ labor']),
  row(`All this so they {{pcm}}; {{yo}}. {{de}}—{{he}}. Praise the Lord! {{es}}; {{sw}}.`,
    ['keep his statutes well','keep his statutes faithfully'], ['pa òfin rẹ̀ mọ́ nígbà gbogbo','keep his laws at all times'], ['seine Gebote sollten sie bewahren','they should keep his commands'], ['baavur yishmeru chuqqav vetorotav yintsoru halelu Yah','so they would keep his statutes and observe his laws; praise the LORD'], [['es','guarden sus leyes siempre','may they keep his laws always'],['sw','sifa kwa Bwana milele','praise the LORD forever']]),
];

// Rework the main prose across every verse; the switches remain embedded in the story.
const voice = [
  `Y'all, gratitude first: {{pcm}}; call on his name, {{yo}}. Tell the people what he has done, {{de}}—{{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
  `Let the song keep moving: {{pcm}}; {{yo}}. Talk through every wonder, {{de}}—{{he}}. Keep the story alive, for real. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
  `His holy name is where the joy starts: {{pcm}}. If you seek the LORD, let your heart celebrate; {{yo}}—{{de}}, {{he}}. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
  `Stay looking for the LORD and the strength he gives: {{pcm}}; {{yo}}. Keep turning toward his face, {{de}}—{{he}}. Don't clock out on that search. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
  `Bring his wonders back to mind, fam: {{pcm}}. Remember what he did, {{yo}}; even the judgments spoken by his mouth, {{de}}—{{he}}.`,
  `Children of Jacob, this call is for you: {{pcm}}. Abraham served him; you are the chosen line, {{yo}}—{{de}}, {{he}}.`,
  `The LORD is our God, no cap: {{pcm}}. His judgments reach the whole earth, {{yo}}; {{de}}—{{he}}.`,
  `That covenant has not fallen out of his memory: {{pcm}}. His commanded word keeps reaching generation after generation, {{yo}}—{{de}}, {{he}}.`,
  `Trace that promise back, fam: it was made with Abraham, {{pcm}}. It came with an oath to Isaac, {{yo}}—{{de}}, {{he}}.`,
  `Then he set it before Jacob as binding law: {{pcm}}. For Israel it became an everlasting covenant, {{yo}}—{{de}}, {{he}}.`,
  `God's own promise said it plainly: “{{pcm}}; {{yo}}.” The land of Canaan was to be their inheritance, {{de}}—{{he}}.`,
  `Picture them then: just a tiny number, {{pcm}}. They lived as strangers in that land, {{yo}}—{{de}}, {{he}}.`,
  `They kept moving, fam, from one nation into another: {{pcm}}. Kingdom after kingdom, {{yo}}—{{de}}, {{he}}.`,
  `God did not let people crush them: {{pcm}}. He even confronted kings for their sake, {{yo}}—{{de}}, {{he}}.`,
  `To those kings his warning was clear: “{{pcm}}; {{yo}}.” His anointed and his prophets were not theirs to harm, {{de}}—{{he}}.`,
  `Then a famine hit the land at his call: {{pcm}}. The food supply broke down, {{yo}}—{{de}}, {{he}}.`,
  `Before that shortage, he had sent someone ahead: {{pcm}}. It was Joseph, sold into slavery, {{yo}}—{{de}}, {{he}}.`,
  `Joseph's feet felt the fetters bite: {{pcm}}. Iron held him fast, {{yo}}—{{de}}, {{he}}. His body carried that pain.`,
  `Until his appointed word came, the LORD's word kept testing him: {{pcm}}. Waiting was part of the ordeal, {{yo}}—{{de}}, {{he}}.`,
  `Then the king sent for him and the chains came off: {{pcm}}. The ruler let Joseph go free, {{yo}}—{{de}}, {{he}}.`,
  `Suddenly Joseph oversaw the royal house, fam: {{pcm}}. Its possessions came under his charge, {{yo}}—{{de}}, {{he}}.`,
  `He could bind the princes as he chose: {{pcm}}. The elders could learn wisdom from him too, {{yo}}—{{de}}, {{he}}.`,
  `Israel then entered Egypt; Jacob made a temporary home in the land of Ham: {{pcm}}. {{yo}}—{{de}}, {{he}}.`,
  `God grew his people until their numbers surged: {{pcm}}. They became stronger than their enemies, {{yo}}—{{de}}, {{he}}.`,
  `Then hearts turned against them: {{pcm}}. Their enemies hated God's people and plotted against his servants, {{yo}}—{{de}}, {{he}}.`,
  `So God sent Moses, his servant, and Aaron, his chosen one: {{pcm}}. {{yo}}—{{de}}, {{he}}. The rescue story moves again.`,
  `They showed his signs among the people: {{pcm}}. The land of Ham saw his wonders, {{yo}}—{{de}}, {{he}}.`,
  `He sent darkness, and the whole scene went black: {{pcm}}. His word was obeyed, {{yo}}—{{de}}, {{he}}.`,
  `Their waters turned to blood at his word: {{pcm}}. The fish died too, {{yo}}—{{de}}, {{he}}.`,
  `Frogs flooded the land, fam: {{pcm}}. They reached even the rooms of kings, {{yo}}—{{de}}, {{he}}.`,
  `He spoke; swarms of flies arrived: {{pcm}}. Lice spread across their borders, {{yo}}—{{de}}, {{he}}.`,
  `Rain gave way to hail, and fire flashed across their land: {{pcm}}. {{yo}}—{{de}}, {{he}}.`,
  `Their vines and fig trees took the blow: {{pcm}}. Trees across the land broke under it, {{yo}}—{{de}}, {{he}}.`,
  `He spoke again; locusts came without number: {{pcm}}. Caterpillars filled the land too, {{yo}}—{{de}}, {{he}}.`,
  `They ate the plants across the land: {{pcm}}. Even the fruit of the ground was devoured, {{yo}}—{{de}}, {{he}}.`,
  `Then the firstborn died—the first strength of every household: {{pcm}}. {{yo}}—{{de}}, {{he}}. The judgment is grave.`,
  `God brought his people out carrying silver and gold: {{pcm}}. Across their tribes not one was feeble, {{yo}}—{{de}}, {{he}}.`,
  `Egypt was relieved to see them leave: {{pcm}}. Fear of them had settled over the Egyptians, {{yo}}—{{de}}, {{he}}.`,
  `For their journey he spread a cloud as cover: {{pcm}}. At night, fire gave light, {{yo}}—{{de}}, {{he}}.`,
  `They asked for food, and quail arrived: {{pcm}}. Bread from heaven satisfied them, {{yo}}—{{de}}, {{he}}.`,
  `He opened the rock and water burst out: {{pcm}}. It flowed through dry places like a river, {{yo}}—{{de}}, {{he}}.`,
  `Why all that care? God remembered his holy promise: {{pcm}}. Abraham his servant remained in that promise, {{yo}}—{{de}}, {{he}}.`,
  `He led his people out with joy: {{pcm}}. His chosen ones came out singing gladness, {{yo}}—{{de}}, {{he}}.`,
  `He gave them the lands of other nations: {{pcm}}. They inherited the work those peoples had done, {{yo}}—{{de}}, {{he}}.`,
  `Here is the purpose, fam: keep his statutes and actually do his laws, {{pcm}}; {{yo}}. {{de}}—{{he}}. Praise the LORD! {{es}}; {{sw}}.`,
];
// Keep the historical actors and sequence explicit; avoid detached slang tags.
voice[0] = `Thank the Lord and call on his name—{{pcm}}. Tell every people what he has done, {{yo}}; {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`;
voice[1] = `Sing to him, then sing again, {{pcm}}, {{yo}}; tell the story of every wonder he worked, {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`;
voice[3] = `Keep seeking the Lord, his strength, and his face—{{pcm}}, {{yo}}. {{de}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}. {{he}}.`;
voice[6] = `He is the Lord our God, {{pcm}}; his judgments reach across the whole earth, {{yo}}. {{de}}; {{he}}.`;
voice[7] = `He remembers his covenant forever, {{pcm}}; his commanded word holds through a thousand generations, {{yo}}. {{de}}; {{he}}.`;
voice[10] = `He said, “To you I will give Canaan as your allotted inheritance—{{pcm}}, {{yo}}.” {{de}}; {{he}}.`;
voice[14] = `He warned the kings, “Do not touch my anointed, {{pcm}}; do no harm to my prophets, {{yo}}.” {{de}}; {{he}}.`;
voice[17] = `Joseph's feet were bruised by fetters, {{pcm}}; iron held him fast, {{yo}}. {{de}}; {{he}}.`;
voice[18] = `Until the appointed word came, the Lord's word tested Joseph, {{pcm}}, {{yo}}. {{de}}; {{he}}.`;
voice[24] = `God turned their hearts to hate his people, {{pcm}}; they dealt craftily with his servants, {{yo}}. {{de}}; {{he}}.`;
voice[25] = `God sent Moses his servant and Aaron the one he had chosen, {{pcm}}, {{yo}}. {{de}}; {{he}}.`;
voice[27] = `He sent darkness, and it became dark, {{pcm}}; they did not rebel against his word, {{yo}}. {{de}}; {{he}}.`;
voice[30] = `At his word flies came in swarms and lice filled their borders, {{pcm}}, {{yo}}. {{de}}; {{he}}.`;
voice[35] = `Then he struck every firstborn in their land, the first of all their strength, {{pcm}}, {{yo}}. {{de}}; {{he}}.`;
voice[41] = `He did this because he remembered his holy promise and Abraham his servant, {{pcm}}, {{yo}}. {{de}}; {{he}}.`;
voice[44] = `He gave them that land so they would keep his statutes and guard his laws, {{pcm}}, {{yo}}. {{de}}; {{he}}. Praise the Lord! {{es}}; {{sw}}.`;
for (let index = 0; index < voice.length; index++) {
  voice[index] = voice[index].replace(/, (?:fam|for real|no cap)(?=[:.!?;])/g, '');
}
if (voice.length !== rows.length) throw new Error(`Psalm 105 voice array has ${voice.length} verses, expected ${rows.length}`);
rows.forEach((entry, index) => { entry.text = voice[index]; });
if (rows.length !== 45) throw new Error(`Psalm 105 draft incomplete: ${rows.length}/45 verses`);
writePsalmsDraft(105, rows, 'saved local Psalm 105 (45 verses)');

