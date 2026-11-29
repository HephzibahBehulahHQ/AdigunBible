import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `My God, {{pcm}}; {{yo}} when they rise against me. {{de}}—hold me beyond their reach, {{he}}. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','abeg rescue me from enemies','please rescue me from enemies'], ['yo','gbé mi ga ju wọn lọ','lift me above them'], ['de','beschütze mich vor Angreifern','protect me from attackers'], ['he','hatzileni meoyvai Elohai mimkomemai tesagveni','deliver me from my enemies God; defend me from those rising against me'], ['fr','délivre-moi de mes ennemis','deliver me from my enemies'], ['ig','zọpụta m n’aka ndị iro','save me from enemies'], ['ha','ka kare ni daga maƙiya','protect me from enemies'],
  ] },
  { text: `{{pcm}} from wrongdoers; {{yo}}. {{de}}—bloodthirsty men are after me, {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','save me from wicked workers','save me from evildoers'], ['yo','gbà mí lọ́wọ́ àwọn apànìyàn','save me from violent killers'], ['de','rette mich vor Blutschuldigen','save me from bloodthirsty men'], ['he','hatzileni mipoalei aven umeanshei damim hoshi-eni','deliver me from workers of evil and save me from men of blood'], ['fr','sauve-moi des hommes violents','save me from violent men'], ['ig','napụta m n’aka ndị ọbara','deliver me from men of blood'], ['jam','Save mi from bloodthirsty men','save me from bloodthirsty men'],
  ] },
  { text: `Look, they {{pcm}}; strong men {{yo}}. Lord, {{de}}—I didn't provoke this by sin, {{he}}. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','dey wait for my life','lie in wait for my life'], ['yo','péjọ lòdì sí mi','gather against me'], ['de','nicht wegen meiner Sünde','not because of my sin'], ['he','ki hinneh arvu lenafshi yaguru alai azim','for look, they lie in wait for my soul; mighty ones gather against me'], ['ig','ọ bụghị n’ihi mmehie m','it is not because of my sin'], ['ha','ba domin laifina ba','not because of my fault'], ['es','acechan contra mi vida','they lie in wait for my life'],
  ] },
  { text: `Without my fault they {{pcm}} and get ready. Lord, {{yo}}; {{de}}. {{he}}—see this and help. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','run go prepare attack','rush to prepare an attack'], ['yo','jí dìde láti ràn mí lọ́wọ́','rise to help me'], ['de','wach auf und sieh','wake and see'], ['he','bli avon yerutzun veyikonanu urah likrati ure-eh','without fault they run and prepare; awake to meet me and see'], ['fr','réveille-toi pour m’aider','awake to help me'], ['ha','ka farka ka taimake ni','awake and help me'], ['jam','Dem run ready fi attack','they rush ready to attack'],
  ] },
  { text: `Lord of hosts, God of Israel, {{pcm}}; {{yo}}. {{de}} to wicked transgressors, {{he}}. Selah. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','wake up judge di nations','awake to judge the nations'], ['yo','ṣe àyẹ̀wò gbogbo àwọn orílẹ̀','visit all the nations'], ['de','kein Erbarmen für böse Verräter','no mercy for wicked transgressors'], ['he','ve-attah Adonai Elohim tzevaot Elohei Yisrael hakitzah lifkod kol hagoyim','you, Lord God of hosts, God of Israel, awake to visit all nations'], ['ig','enweghị ebere nye ndị ajọ','no mercy for the wicked'], ['ha','kar ka ji tausayin mugaye','do not have mercy on the wicked'], ['sw','waadhibu mataifa yote','punish all the nations'],
  ] },
  { text: `At evening they {{pcm}}, {{yo}} like dogs. {{de}}—they circle the city, {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','dey come back every evening','return every evening'], ['yo','ń pariwo bí ajá','make noise like dogs'], ['de','streifen durch die Stadt','roam around the city'], ['he','yashuvu laerev yehemu khakalev visovevu ir','they return at evening, growl like dogs, and circle the city'], ['fr','tournent autour de la ville','circle around the city'], ['ig','ha na-agagharị n’obodo','they roam around the city'], ['jam','Dem growl like street dog','they growl like street dogs'],
  ] },
  { text: `Look, their mouths {{pcm}}; {{yo}} on their lips. They say, “{{de}}?” {{he}}—they think nobody hears. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','dey spit out fierce words','spit out fierce words'], ['yo','idà wà lórí ètè wọn','swords are on their lips'], ['de','wer hört uns denn','who hears us anyway'], ['he','hinneh yabbiun befihem charavot besiftoteihem ki mi shomea','behold they pour out with their mouths, swords in their lips, for who hears'], ['ig','mma agha dị n’egbugbere ọnụ ha','swords are on their lips'], ['ha','takubba suna a leɓunansu','swords are on their lips'], ['es','quién puede oírnos','who can hear us'],
  ] },
  { text: `But Lord, you {{pcm}} at them; {{yo}}. {{de}}—all those nations meet your derision, {{he}}. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','go laugh at dem','will laugh at them'], ['yo','ń fi àwọn orílẹ̀ ṣẹ̀sín','mock the nations'], ['de','verspottest alle diese Völker','deride all those nations'], ['he','ve-attah Adonai tischak lamo tilag lekhol goyim','but you Lord laugh at them; you deride all nations'], ['fr','tu te moques des nations','you mock the nations'], ['ha','kana yi musu ba’a','you mock them'], ['jam','Lord laugh at dem all','Lord laughs at them all'],
  ] },
  { text: `Because of his strength, {{pcm}}; God {{yo}}. {{de}}; {{he}}—you're the defence I wait on. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','I go wait upon you','I will wait upon you'], ['yo','ni ibi ààbò mi','is my place of refuge'], ['de','Gott ist meine Festung','God is my fortress'], ['he','uzzo eilekha eshmorah ki Elohim misgabi','because of his strength I wait for you, for God is my defence'], ['ig','Chineke bụ ebe mgbaba m','God is my refuge'], ['ha','Allah shi ne mafakata','God is my refuge'], ['sw','Mungu ndiye ngome yangu','God is my fortress'],
  ] },
  { text: `God of mercy {{pcm}}; he'll {{yo}} upon my enemies. {{de}}—he comes before me with help, {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','go meet me with mercy','will meet me with mercy'], ['yo','jẹ́ kí n rí ìṣẹ́gun','let me see victory'], ['de','lässt mich Feinde überblicken','lets me see my enemies’ outcome'], ['he','Elohei chasdi yekadmeni Elohim yareni veshorerai','God of my mercy comes to meet me; God lets me see my enemies'], ['fr','Dieu vient à ma rencontre','God comes to meet me'], ['ig','Chineke ga-ezute m n’ebere','God will meet me in mercy'], ['jam','God show mi enemy outcome','God shows me my enemies’ outcome'],
  ] },
  { text: `{{pcm}}, or my people might forget. {{yo}}; {{de}}, Lord our shield. {{he}}—let judgment remain visible. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','No kill dem Lord','do not kill them, Lord'], ['yo','tú wọn ká pẹ̀lú agbára rẹ','scatter them with your power'], ['de','wirf sie tief hinunter','bring them low'], ['he','al tahargeim pen yishkechu ammi hanieimo vecheilekha vehoridemo','do not kill them lest my people forget; scatter them by your strength and bring them down'], ['ig','ka ndị m ghara ichefu','so my people will not forget'], ['ha','kada jama’ata su manta','lest my people forget'], ['es','dispérsalos con tu poder','scatter them with your power'],
  ] },
  { text: `For the sin of their mouths, {{pcm}}; their pride {{yo}}. {{de}}—curses and lies come from their lips, {{he}}. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','make dem own words trap dem','let their own words trap them'], ['yo','jẹ́ kí ó mú wọn','let it seize them'], ['de','Flüche und Lügen sprechen sie','they speak curses and lies'], ['he','chatat pimo devar sefateimo veyilachdu bigonam','for the sin of their mouth and words of their lips let them be caught in pride'], ['fr','pris dans leur orgueil','caught in their pride'], ['ha','suna faɗin la’ana da ƙarya','they speak curses and lies'], ['jam','Dem lies trap dem pride','their lies trap their pride'],
  ] },
  { text: `God, {{pcm}} in wrath; {{yo}}. {{de}}—make it known you rule Jacob to the ends of earth, {{he}}. Selah. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','consume dem until dem vanish','consume them until they vanish'], ['yo','jẹ́ kí gbogbo ayé mọ̀','let all the earth know'], ['de','Gott herrscht in Jakob','God rules in Jacob'], ['he','kaleh vechemah kaleh ve-einemo veyedu ki Elohim moshel beYaakov','consume them in wrath until they are gone, so they know God rules in Jacob'], ['ig','Chineke na-achị ruo nsọtụ ụwa','God rules to the ends of the earth'], ['ha','Allah yana mulki a Yakubu','God rules in Jacob'], ['sw','Mungu anatawala duniani kote','God rules throughout the earth'],
  ] },
  { text: `At evening, let them {{pcm}}; {{yo}} like dogs. {{de}}—round the city again, {{he}}. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','come back around evening','return again at evening'], ['yo','pariwo bí àwọn ajá','make noise like dogs'], ['de','ziehen um die Stadt','go around the city'], ['he','veyashuvu laerev yehemu khakalev visovevu ir','let them return in the evening, growl like dogs, and circle the city'], ['fr','reviennent au soir','return in the evening'], ['ig','ha na-agagharị n’obodo','they roam around the city'], ['jam','Dem bark round di city','they bark around the city'],
  ] },
  { text: `Let them {{pcm}}; {{yo}}. {{de}}—if they're not satisfied, they keep grumbling, {{he}}. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','wander round seek food','wander around seeking food'], ['yo','máa ròyìn tí kò bá tó','complain if it is not enough'], ['de','finden sie keine Sättigung','they find no satisfaction'], ['he','hemah yenun le-ekhol im lo yisbeu vayalinu','they wander for food; if they are not satisfied, they complain'], ['ig','ha na-achọ nri n’ebe niile','they search for food everywhere'], ['ha','su yi gunaguni in ba su ƙoshi ba','they grumble if not satisfied'], ['es','vagan buscando comida','they wander looking for food'],
  ] },
  { text: `But {{pcm}}; {{yo}}. {{de}}—you were my defence and refuge on my day of trouble, {{he}}. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','I go sing your strength loud','I will sing your strength aloud'], ['yo','èmi ń kọrin àánú rẹ ní kùtùkùtù','I sing your mercy early'], ['de','meine Zuflucht in Not','my refuge in trouble'], ['he','vaani ashir uzekha vaaranen laboker chasdekha','but I will sing your strength and praise your mercy in the morning'], ['fr','mon refuge au jour d’angoisse','my refuge on the day of trouble'], ['ha','mafakata a ranar wahala','my refuge on the day of trouble'], ['jam','Mi sing yuh mercy morning','I sing your mercy in the morning'],
  ] },
  { text: `My strength, {{pcm}}; God {{yo}}. {{de}}—you're the God of mercy, {{he}}. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','I go sing to you','I will sing to you'], ['yo','ni ibi ààbò mi','is my place of refuge'], ['de','Gott ist meine Festung','God is my fortress'], ['he','uzzi eilekha azamerah ki Elohim misgabi Elohei chasdi','my strength, to you I sing, for God is my defence and God of my mercy'], ['ig','Chineke bụ ebe mgbaba m','God is my refuge'], ['ha','Allah mai jinƙaina ne','God is merciful to me'], ['sw','Mungu ndiye ngome yangu','God is my fortress'],
  ] },
];

if (rows.length !== 17) throw new Error(`Psalm 59 draft incomplete: ${rows.length}/17 verses`);
writePsalmsDraft(59, rows, 'saved local Psalm 59 (17 verses)');
