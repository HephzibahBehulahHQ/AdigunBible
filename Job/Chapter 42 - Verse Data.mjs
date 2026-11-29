// Job's answer, God's rebuke of the friends, intercession, restoration.
const glosses=[
 ['Job answered God at last','Job answered God then','Job finally replied to God','Job answered the LORD'],
 ['Nothing can stop your plan','Nothing can obstruct your purpose','No one can prevent your plan','No plan of yours is impossible'],
 ['I spoke without knowing','I said what I did not know','I spoke without understanding','I spoke of wonders beyond me'],
 ['Please hear me now','Please listen to me now','Please listen while I speak','Hear me now as I speak'],
 ['I had only heard about you before','Earlier I had only heard of you','Before I only heard of you','I knew you by hearing before'],
 ['I repent in dust and ashes','I turn back in the dust','I repent amid dust and ashes','I repent on dust and ashes'],
 ['You did not speak rightly about me','You did not tell the truth about me','You have not spoken rightly of me','You did not speak correctly of me'],
 ['Job will pray for you','Job will intercede for you','Job will pray on your behalf','Job will pray for all of you'],
 ['They did what God commanded','They acted as God instructed','They obeyed God’s command','They did what the LORD ordered'],
 ['God restored Job again','God restored Job’s life','God restored Job’s fortunes','The LORD restored Job’s fortunes'],
 ['The family came to comfort Job','His family came to console Job','The family comforted Job together','His siblings comforted him'],
 ['God richly blessed Job later','God blessed Job afterward','God blessed Job’s later years','The LORD blessed Job’s latter days'],
 ['Job had seven sons and three daughters','Job had seven boys and three girls','Hiob had seven sons and three daughters','Job had seven sons plus three daughters'],
 ['First Jemima, second Kezia, third Kerenhappuch','The daughters were Jemima, Kezia, and Kerenhappuch','The first two were Jemima and Kezia','The first was Jemima and second Kezia','First Jemima, second Kezia, third Kerenhappuch'],
 ['Daughters received shares with brothers','The daughters inherited alongside their brothers','Daughters inherited beside their brothers','His daughters inherited with their brothers'],
 ['Job lived 140 more years','Job lived another 140 years','Hiob lived 140 further years','Job lived 140 years afterward'],
 ['Job died old and full of days','Job died after many years','Job died aged and content','Job passed away old and full of days'],
];
let row=0;
const r=(text,pcm,yo,de,he,...extra)=>{
 const meaning=glosses[row++];
 return [text,...[['pcm',pcm],['yo',yo],['de',de],['he',he],...extra].map(([lang,phrase],i)=>[lang,phrase,Array.isArray(meaning)?meaning[i]??meaning[0]:meaning])];
};
const fr=x=>['fr',x,x],ig=x=>['ig',x,x],ha=x=>['ha',x,x],jam=x=>['jam',x,x];
export default [
 r(`Job answers the LORD at last: {{pcm}}; {{yo}}; {{de}}; {{he}}. {{fr}}`,'Job answer God at last','Jóòbù dá Ọlọ́run lóhùn nígbà náà','Hiob antwortete Gott schließlich','Iyov anah et Adonai',fr('Job répondit enfin à Dieu')),
 r(`“I know you can do anything, LORD—{{pcm}}. No plan of yours can be blocked: {{yo}}, {{de}}, {{he}}.” {{fr}}`,'nothing fit block your plan','kò sí ohun tó lè dí ètò rẹ','niemand kann deinen Plan verhindern','lo yibatzar mimecha kol mezimah',fr('nul ne peut arrêter ton projet')),
 r(`“You asked who hides wisdom with clueless talk. It was me: I spoke about wonders beyond what I understood—{{pcm}}. {{yo}}; {{de}}; {{he}}.” {{fr}}`,'I talk wetin I no know','mo sọ ohun tí mi ò mọ̀','ich sprach ohne zu verstehen','dibarti velo hevanti devarim niflaim',fr('j’ai parlé sans comprendre')),
 r(`“Please listen while I speak, LORD. I will ask, and you teach me: {{pcm}}, {{yo}}, {{de}}, {{he}}.” {{fr}}`,'make you hear me now','jọ̀wọ́ gbọ́ tèmi ní báyìí','höre mich bitte jetzt an','shma na veanochi adaber',fr('écoute-moi je te prie')),
 r(`“Before, I only heard about you—{{pcm}}. Now my own eyes see you: {{yo}}, {{de}}, {{he}}.” {{ig}}`,'before na only hearsay I get','tẹ́lẹ̀ mo gbọ́ nípa rẹ nìkan','früher hörte ich nur von dir','leshema ozen shematikha lefanim',ig('mbụ a nụrụ m naanị banyere gị')),
 r(`“So I despise myself and repent here in dust and ashes—{{pcm}}; {{yo}}; {{de}}; {{he}}.” {{ig}}`,'I repent inside dust and ashes','mo ronú pìwà dà nínú erùpẹ̀','ich bereue in Staub und Asche','nichamti al afar vaefer',ig('e chegharịrị m n’ájá na ntụ')),
 r(`After the LORD finishes speaking to Job, he addresses Eliphaz the Temanite: “My anger burns against you and your two friends. {{pcm}} You haven't spoken rightly about me as my servant Job has—{{yo}}, {{de}}, {{he}}.” {{ig}}`,'una no talk right about me','ẹ kò sọ òtítọ́ nípa mi','ihr habt nicht recht von mir gesprochen','lo dibartem elai nechonah',ig('unu ekwughị eziokwu banyere m')),
 r(`“Take seven bulls and seven rams to my servant Job and offer a burnt offering for yourselves. {{pcm}} Job will pray for you; I will accept him, or I will deal with your folly. Unlike him, you have not spoken rightly about me—{{yo}}, {{de}}, {{he}}.” {{ig}}`,'Job go pray for una','Jóòbù yóò gbàdúrà fún yín','Hiob wird für euch beten','Iyov yitpallel baad kolchem',ig('Job ga-ekpe ekpere maka unu')),
 r(`Eliphaz, Bildad the Shuhite, and Zophar the Naamathite do exactly as the LORD commands. {{pcm}} The LORD accepts Job—{{yo}}, {{de}}, {{he}}. {{ha}}`,'dem do wetin God command','wọ́n ṣe bí Ọlọ́run ti pàṣẹ','sie taten was Gott befahl','asu kaasher tzivah Adonai',ha('sun yi abin da Allah ya umurta')),
 r(`When Job prays for his friends, the LORD restores his fortunes—{{pcm}}. He gives Job twice what he had before: {{yo}}, {{de}}, {{he}}. {{ha}}`,'God restore Job life again','Ọlọ́run tún ìgbésí ayé Jóòbù ṣe','Gott stellte Hiobs Glück wieder her','Adonai shav et shevut Iyov',ha('Allah ya maido arzikin Ayuba')),
 r(`Job's brothers, sisters, and old acquaintances come eat in his house. They grieve with him and comfort him over all the calamity the LORD had brought upon him—{{pcm}}. Each gives him a piece of money and a gold earring: {{yo}}, {{de}}, {{he}}. {{ha}}`,'family come comfort Job together','ẹbí wá tù Jóòbù nínú','die Familie tröstete Hiob gemeinsam','achav veachyotav nichamu oto',ha('iyalinsa sun zo sun ta’azantar')),
 r(`The LORD blesses Job's later life beyond his beginning: {{pcm}}. His flocks reach fourteen thousand sheep, six thousand camels, a thousand pairs of oxen, and a thousand female donkeys—{{yo}}, {{de}}, {{he}}. {{ha}}`,'God bless Job later plenty','Ọlọ́run súre fún Jóòbù lẹ́yìn','Gott segnete Hiobs spätere Jahre','Adonai berach et acharit Iyov',ha('Allah ya albarkaci Ayuba daga baya')),
 r(`Job also has seven sons and three daughters—{{pcm}}, {{yo}}, {{de}}, {{he}}. {{jam}}`,'Job get seven sons three daughters','Jóòbù ní ọmọkùnrin méje ọmọbìnrin mẹ́ta','Hiob hatte sieben Söhne drei Töchter','Iyov lo shivah banim ushlosh banot',jam('Job have seven son three daughter')),
 r(`He names his first daughter Jemima, the second Kezia, and the third Kerenhappuch—{{pcm}}, {{yo}}, {{de}}, {{he}}. {{jam}}`,'first Jemima second Kezia third Kerenhappuch','àkọ́kọ́ Jèmímà kejì Késíà kẹta Kérénhápúkì','die erste Jemima zweite Kezia','harishonah Yemimah hashenit Ketziah',jam('first Jemima second Kezia third Kerenhappuch')),
 r(`Across the land, no women are praised for beauty like Job's daughters. {{pcm}} Their father gives them an inheritance alongside their brothers—{{yo}}, {{de}}, {{he}}. {{jam}}`,'daughters get share with brothers','àwọn ọmọbìnrin gba ogún pẹ̀lú arákùnrin','Töchter erbten neben ihren Brüdern','banotav nachalu im acheihem',jam('di daughter dem inherit wid brother')),
 r(`After this, Job lives another 140 years. {{pcm}} He sees children, grandchildren, and four generations of descendants—{{yo}}, {{de}}, {{he}}. {{jam}}`,'Job live one hundred forty more years','Jóòbù tún gbé ọdún 140','Hiob lebte noch hundertvierzig Jahre','Iyov chai od meah vearbaim',jam('Job live one hundred forty more year')),
 r(`Then Job dies, old and full of days—{{pcm}}, {{yo}}, {{de}}, {{he}}. {{es}} {{sw}}`,'Job die old full of days','Jóòbù kú ní ọjọ́ pípẹ́','Hiob starb alt lebenssatt','Iyov met zaken usva yamim',['es','Job murió anciano y satisfecho','Job died old and satisfied'],['sw','Ayubu alikufa akiwa mzee sana','Job died very old'])
];
