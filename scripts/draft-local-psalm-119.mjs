import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

// Psalm 119 is drafted by eight-verse Hebrew letter stanzas. Keep source order.
const rows = [
  // Aleph — verses 1–8
  { text: `Fam, {{pcm}}; {{yo}}. {{he}}—{{de}}. The LORD's teaching keeps their steps clean, for real. {{fr}}.`, sw: [
    ['pcm','person wey walk clean dey blessed','the person who walks blamelessly is blessed'], ['yo','alábùkún ni ẹni tó ń rìn ní òfin Olúwa','blessed is the one walking in the LORD’s law'], ['he','ashrei temimei derekh haholkhim betorat Adonai','blessed are the blameless in the way who walk in the LORD’s law'], ['de','sie gehen im Gesetz des HERRN','they walk in the LORD’s law'], ['fr','heureux ceux qui suivent sa loi','blessed are those who follow his law'],
  ] },
  { text: `Checking boxes alone? That's not the vibe. {{pcm}}; {{yo}}. {{he}}, {{de}}—God gets a real whole-heart search, and that path is blessed. {{ig}}.`, sw: [
    ['pcm','dem hold im words search God full heart','they keep his testimonies and seek God wholeheartedly'], ['yo','wọn ń pa ẹ̀rí rẹ mọ́ tọkàntọkàn','they keep his testimonies wholeheartedly'], ['he','ashrei notzrei edotav bekhol lev yidreshuhu','blessed are those keeping his testimonies and seeking him with all the heart'], ['de','sie suchen ihn mit ganzem Herzen','they seek him with their whole heart'], ['ig','ha na-achọ ya n’obi ha niile','they seek him with all their heart'],
  ] },
  { text: `No crooked side quest: {{pcm}}; {{yo}}. {{he}}—{{de}}. Their feet stay on his road, no cap. {{ha}}.`, sw: [
    ['pcm','dem no dey do wicked thing','they do no wicked thing'], ['yo','wọn kò ṣe ohun búburú rárá','they do no evil at all'], ['he','af lo faalu avlah bidrakhav halakhu','they do no iniquity and walk in his ways'], ['de','sie gehen auf seinen Wegen','they walk in his ways'], ['ha','ba sa aikata mugunta ba','they do not commit evil'],
  ] },
  { text: `God, you made this assignment clear: {{he}}; {{pcm}}. {{yo}}—{{de}}. Keep your precepts with serious care, no cap; a half-hearted skim will not carry them. {{jam}}.`, sw: [
    ['he','atah tzivita pikkudeikha lishmor meod','you commanded your precepts to be kept diligently'], ['pcm','you order us make we keep am well','you ordered us to keep them carefully'], ['yo','o pàṣẹ kí a pa ìlànà rẹ mọ́','you commanded us to keep your precepts'], ['de','deine Gebote sollen wir sorgfältig bewahren','we must carefully keep your commands'], ['jam','Keep di instruction dem good an proper','keep the instructions well and properly'],
  ] },
  { text: `Lowkey, I need my own steps lined up: {{pcm}}. {{yo}}; {{he}}—{{de}}. Let me actually keep your statutes, God. {{fr}}.`, sw: [
    ['pcm','make my road straight to your law','set my path straight toward your law'], ['yo','kí ọ̀nà mi lè dúró ṣinṣin','may my way stand firm'], ['he','achlai yikkonu derakhai lishmor chukkeikha','oh that my ways were established to keep your statutes'], ['de','meine Wege sollen deine Satzungen bewahren','my ways should keep your statutes'], ['fr','guide mes pas vers tes règles','guide my steps toward your rules'],
  ] },
  { text: `When every command stays in my sight, shame has nowhere to hold on. {{pcm}}; {{yo}}. {{he}}, {{de}}—for real, I want the whole set in view. {{ig}}.`, sw: [
    ['pcm','I no go shame when I look all','I will not be ashamed when I look at all'], ['yo','mi ò ní tìjú mọ́ rárá','I will not be ashamed at all'], ['he','az lo evosh behabiti el kol mitzvoteikha','then I will not be ashamed when looking at all your commandments'], ['de','ich achte auf alle deine Gebote','I regard all your commands'], ['ig','agaghị m enwe ihere ọzọ','I will no longer be ashamed'],
  ] },
  { text: `As I learn your right judgments, {{pcm}}; {{yo}}. {{he}}—{{de}}. My whole heart will give you praise, for real. {{ha}}.`, sw: [
    ['pcm','I go praise you with honest heart','I will praise you with an honest heart'], ['yo','ọkàn mi yóò yìn ọ ní òtítọ́','my heart will praise you sincerely'], ['he','odekha beyoser levav belomdi mishpetei tzidkekha','I will praise you with upright heart as I learn your righteous judgments'], ['de','ich lerne deine gerechten Urteile','I learn your righteous judgments'], ['ha','zan yabe ka da zuciya ɗaya','I will praise you with a whole heart'],
  ] },
  { text: `God, {{pcm}}; {{yo}}. {{he}}—{{de}}. I will keep your statutes; please do not leave me stranded, fr. {{jam}}.`, sw: [
    ['pcm','I go keep your word no leave me','I will keep your word; do not leave me'], ['yo','màá pa òfin rẹ mọ́ má fi mí sílẹ̀','I will keep your law; do not abandon me'], ['he','et chukkeikha eshmor al taazveni ad meod','I will keep your statutes; do not forsake me utterly'], ['de','verlass mich bitte nicht völlig','please do not forsake me completely'], ['jam','Mi keep yuh rule nuh lef mi','I keep your rule; do not leave me'],
  ] },
  // Beth — verses 9–16
  { text: `Hold up, how does a young person keep their road clean? {{pcm}}. {{yo}}; {{he}}—{{de}}. Your word gives the route and calls for walking it. {{fr}}.`, sw: [
    ['pcm','na your word dey clean di road','your word makes the path clean'], ['yo','ọ̀dọ́ yóò fi ọ̀rọ̀ rẹ sọ ọ̀nà di mímọ́','the young person makes a way pure by your word'], ['he','bameh yezakkeh naar et orcho lishmor kidvarekha','how can a young person purify a path by guarding it according to your word'], ['de','dein Wort hält seinen Weg rein','your word keeps his way pure'], ['fr','ta parole garde sa route pure','your word keeps his path pure'],
  ] },
  { text: `God, my whole heart is locked in on seeking you: {{pcm}}; {{yo}}. {{he}}—{{de}}. Please keep my steps close to your commands, for real. {{ig}}.`, sw: [
    ['pcm','I dey seek you with my whole heart','I seek you with my whole heart'], ['yo','gbogbo ọkàn mi ń wá ọ','my whole heart seeks you'], ['he','bekhol libi derashtikha al tashgeni mimitvoteikha','with my whole heart I sought you; do not let me stray from your commands'], ['de','lass mich nicht von Geboten abirren','do not let me stray from commandments'], ['ig','ekwela ka m kpafuo n iwu gi','do not let me stray from your commands'],
  ] },
  { text: `I tuck your word deep inside: {{pcm}}; {{yo}}. {{he}}—{{de}}. Sin does not get an easy doorway through this heart, for real. {{ha}}.`, sw: [
    ['pcm','I hide your word for my heart','I hide your word in my heart'], ['yo','mo fi ọ̀rọ̀ rẹ pamọ́ sínú ọkàn','I store your word in my heart'], ['he','belibi tzafanti imratekha lemaan lo echeta lakh','in my heart I store your word so I may not sin against you'], ['de','damit ich nicht gegen dich sündige','so I do not sin against you'], ['ha','na ɓoye maganarka cikin zuciyata','I hid your word in my heart'],
  ] },
  { text: `LORD, you deserve the blessing: {{he}}. {{pcm}}; {{yo}}—{{de}}. Teach me your statutes; I am listening, no cap. {{jam}}.`, sw: [
    ['he','barukh atah Adonai lamdeni chukkeikha','blessed are you LORD; teach me your statutes'], ['pcm','Lord you blessed teach me your law','LORD, you are blessed; teach me your law'], ['yo','Olúwa alábùkún ni ọ kọ́ mi ní òfin','LORD, blessed are you; teach me the law'], ['de','lehre mich deine Satzungen HERR','teach me your statutes, LORD'], ['jam','Teach mi yuh rule Lord mi listen','teach me your rule, LORD; I listen'],
  ] },
  { text: `Your own mouth gave the judgments; {{pcm}}. {{yo}}—{{he}}; {{de}}. I am saying them aloud with my lips, for real. {{es}}.`, sw: [
    ['pcm','I dey speak every judgment you talk','I declare every judgment you speak'], ['yo','ẹnu mi ń kéde gbogbo ìdájọ́ rẹ','my mouth declares all your judgments'], ['he','bisfatai siparti kol mishpetei fikha','with my lips I declare every judgment of your mouth'], ['de','meine Lippen erzählen alle deine Urteile','my lips recount all your judgments'], ['es','mis labios cuentan tus juicios','my lips recount your judgments'],
  ] },
  { text: `Your testimonies make me happier than a vault full of riches, no cap. {{pcm}}. {{yo}}; {{he}}—{{de}}. That path is the one I celebrate. {{sw}}.`, sw: [
    ['pcm','I dey rejoice for your testimony road','I rejoice in the way of your testimonies'], ['yo','mo yọ̀ nínú ọ̀nà ẹ̀rí rẹ','I rejoice in the way of your testimonies'], ['he','bederekh edotekha sasti keal kol hon','I rejoice in your testimonies as over all riches'], ['de','mehr Freude als aller Reichtum','more joy than all riches'], ['sw','ninashangilia njia ya ushuhuda wako','I rejoice in the way of your testimonies'],
  ] },
  { text: `I'm not speed-reading your precepts: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I pause over them and keep your road in sight. {{fr}}.`, sw: [
    ['pcm','I go think deep about your rules','I will meditate deeply on your rules'], ['yo','màá ronú jinlẹ̀ lórí ìlànà rẹ','I will meditate deeply on your precepts'], ['he','befikkudeikha asichah veabitah orchoteikha','I meditate on your precepts and regard your ways'], ['de','ich beachte deine Wege genau','I carefully regard your ways'], ['fr','je médite tes préceptes avec soin','I meditate carefully on your precepts'],
  ] },
  { text: `Your statutes bring real delight: {{pcm}}. {{yo}}; {{he}}—{{de}}. Your word stays with me; I will not let it slip, fr. {{ig}}.`, sw: [
    ['pcm','I dey enjoy your law no forget','I delight in your law and will not forget'], ['yo','màá yọ̀ nínú òfin rẹ kò ní gbàgbé','I will delight in your law and not forget'], ['he','bechukkoteikha eshtaasha lo eshkach devarekha','I delight in your statutes and will not forget your word'], ['de','ich vergesse dein Wort nicht','I do not forget your word'], ['ig','agaghị m echefu okwu gị','I will not forget your word'],
  ] },
  // Gimel — verses 17–24
  { text: `God, I'm asking for life, not a vague boost: {{pcm}}; {{yo}}. {{he}}—{{de}}. Let me breathe and keep your word, for real. {{ha}}.`, sw: [
    ['pcm','treat your servant well make I live','deal generously with your servant so I may live'], ['yo','ṣe rere fún ìránṣẹ́ rẹ kí n lè wà láàyè','do good to your servant so I may live'], ['he','gemol al avdekha echyeh veeshmerah devarekha','deal generously with your servant so I may live and keep your word'], ['de','ich will leben und dein Wort bewahren','I want to live and keep your word'], ['ha','ka yi wa bawanka alheri','show goodness to your servant'],
  ] },
  { text: `Open my eyes, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. Let me catch the wonders hiding in your law, for real. {{jam}}.`, sw: [
    ['pcm','open my eyes make I see wonders','open my eyes so I see wonders'], ['yo','ṣí ojú mi kí n rí ohun ìyanu','open my eyes that I may see wonders'], ['he','gal einai veabita niflaot mitoratekha','open my eyes so I see wonders from your law'], ['de','lass mich Wunder in deinem Gesetz sehen','let me see wonders in your law'], ['jam','Open mi eye fi see yuh wonders','open my eyes to see your wonders'],
  ] },
  { text: `This earth feels like unfamiliar ground to me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Don't hide your commands; they're the map I need, no cap. {{fr}}.`, sw: [
    ['pcm','I be stranger for dis earth','I am a stranger on this earth'], ['yo','àlejò ni mí lórí ilẹ̀ ayé','I am a stranger on the earth'], ['he','ger anokhi vaaretz al taster mimeni mitzvoteikha','I am a stranger on earth; do not hide your commands from me'], ['de','verbirg deine Gebote nicht vor mir','do not hide your commands from me'], ['fr','ne cache pas tes commandements','do not hide your commands'],
  ] },
  { text: `My soul is stretched thin with longing: {{pcm}}. {{yo}}—{{he}}; {{de}}. For real, your judgments stay on my mind all day. {{ig}}. {{es}}.`, sw: [
    ['pcm','my soul dey break from longing','my soul breaks from longing'], ['yo','ọkàn mi ń fọ́ nítorí ìfẹ́ sí ìdájọ́ rẹ','my soul breaks with longing for your judgments'], ['he','garsah nafshi letaavah el mishpateikha','my soul is crushed with longing for your judgments'], ['de','ich sehne mich ständig nach deinen Urteilen','I long constantly for your judgments'], ['ig','mkpụrụ obi m na-achọ ikpe gị','my soul longs for your judgments'], ['es','anhelo tus juicios todo el tiempo','I long for your judgments all the time'],
  ] },
  { text: `The proud wander off your commands, and {{pcm}}. {{yo}}; {{he}}—{{de}}. Your rebuke lands on their arrogance, no cap. {{ha}}.`, sw: [
    ['pcm','you don rebuke proud people wey stray','you rebuked proud people who stray'], ['yo','o bá àwọn agbéraga tó ṣìnà wí','you rebuke the proud who stray'], ['he','gaarta zedim arurim hashogim mimitzvoteikha','you rebuked the cursed proud who stray from your commands'], ['de','du tadelst die stolzen Verirrten','you rebuke the proud who have strayed'], ['ha','ka tsawata wa masu girman kai','you rebuke the proud'],
  ] },
  { text: `God, I've held on to your testimonies while shame keeps reaching for me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Please lift that contempt off me, for real. {{jam}}.`, sw: [
    ['pcm','take shame and scorn comot from me','take shame and scorn away from me'], ['yo','mú ẹ̀gàn àti àbùkù kúrò lọ́dọ̀ mi','remove reproach and contempt from me'], ['he','gal mealai cherpah vavuz ki edotekha natzarti','remove reproach and contempt from me for I kept your testimonies'], ['de','ich habe deine Zeugnisse bewahrt','I have kept your testimonies'], ['jam','Tek di shame an scorn offa mi','take the shame and scorn off me'],
  ] },
  { text: `Princes can sit in a circle and talk against me all they want; {{pcm}}. {{yo}}. {{he}}—{{de}}. No cap, I keep turning my mind toward your statutes. {{fr}}.`, sw: [
    ['pcm','dem sit dey talk against me','they sit and speak against me'], ['yo','àwọn olórí jókòó ń sọ̀rọ̀ lòdì sí mi','the leaders sit and speak against me'], ['he','gam yashvu sarim bi nidbaru avdekha yasiach bechukkeikha','princes sat and spoke against me; your servant meditates on your statutes'], ['de','ich sinne über deine Satzungen nach','I meditate on your statutes'], ['fr','les princes parlent contre moi','the princes speak against me'],
  ] },
  { text: `Your testimonies are my go-to counsel, and I actually enjoy listening: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, their guidance is a delight. {{ig}}. {{sw}}.`, sw: [
    ['pcm','na your words dey give me joy','your words give me joy'], ['yo','ẹ̀rí rẹ ni ayọ̀ àti ìmọ̀ràn mi','your testimonies are my joy and counsel'], ['he','gam edotekha shaashuai anshei atzati','your testimonies are my delight and counselors'], ['de','deine Zeugnisse beraten mich gut','your testimonies counsel me well'], ['ig','ihe àmà gị bụ ndụmọdụ m','your testimonies are my counsel'], ['sw','ushuhuda zako ni furaha yangu','your testimonies are my delight'],
  ] },
  // Daleth — verses 25–32
  { text: `God, I'm down so low my soul clings to dust: {{pcm}}. {{yo}}; {{he}}—{{de}}. Bring me alive through your word, for real. {{ha}}.`, sw: [
    ['pcm','my soul dey cling to dust','my soul clings to the dust'], ['yo','ọkàn mi lẹ mọ́ erùpẹ̀','my soul clings to dust'], ['he','davekah leafar nafshi chayeni kidvarekha','my soul clings to dust; give me life by your word'], ['de','belebe mich nach deinem Wort','revive me according to your word'], ['ha','raina ta manne da ƙura','my soul clings to dust'],
  ] },
  { text: `I put my whole route on the table before you: {{pcm}}; {{yo}}. {{he}}—{{de}}. You answered; now teach me your statutes, no cap. {{jam}}.`, sw: [
    ['pcm','I tell you my way you answer','I told you my ways and you answered'], ['yo','mo sọ ọ̀nà mi o sì gbọ́ mi','I told my ways and you heard me'], ['he','derakhai siparti vataaneni lamdeni chukkeikha','I declared my ways and you answered; teach me your statutes'], ['de','lehre mich jetzt deine Satzungen','teach me your statutes now'], ['jam','Mi tell yuh mi way teach mi','I told you my way; teach me'],
  ] },
  { text: `A quick glance at your precepts won't cut it: {{pcm}}. {{yo}}; {{he}}—{{de}}. Give me understanding, and I'll talk through your wonders for real. {{fr}}.`, sw: [
    ['pcm','make I understand how your rules work','let me understand the way of your rules'], ['yo','jẹ́ kí n lóye ọ̀nà ìlànà rẹ','let me understand the way of your precepts'], ['he','derekh pikkudeikha havineni veasichah benifleotekha','make me understand your precepts; I will speak of your wonders'], ['de','dann erzähle ich deine Wunder','then I will tell of your wonders'], ['fr','je parlerai de tes merveilles','I will speak of your wonders'],
  ] },
  { text: `Grief has my soul sliding toward the floor: {{pcm}}. {{yo}}; {{he}}—{{de}}. God, let your word lift me back up, for real. {{ig}}.`, sw: [
    ['pcm','sorrow don make my soul weak','sorrow has weakened my soul'], ['yo','ọkàn mi ń rẹ̀ nítorí ìbànújẹ́','my soul weakens because of grief'], ['he','dalefah nafshi mitugah kayemeni kidvarekha','my soul melts from grief; strengthen me by your word'], ['de','stärke mich durch dein Wort','strengthen me by your word'], ['ig','mwute na-eme ka mkpụrụ obi m daa','sorrow makes my soul sink'],
  ] },
  { text: `That lying road? That's not it for me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Please pull me away and grant your law as grace. {{ha}}.`, sw: [
    ['pcm','carry me comot from lying road','take me away from the path of lies'], ['yo','mú ọ̀nà irọ́ kúrò lọ́dọ̀ mi','remove the path of lies from me'], ['he','derekh sheker haser mimeni vetoratekha choneni','remove the way of falsehood and graciously grant me your law'], ['de','schenke mir gnädig dein Gesetz','graciously grant me your law'], ['ha','ka kawar da hanyar ƙarya','remove the path of lies'],
  ] },
  { text: `I chose the truth road with my eyes open: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, your judgments are right in front of me, and that's where I'm heading. {{jam}}.`, sw: [
    ['pcm','I choose truth road for myself','I chose the path of truth'], ['yo','mo yan ọ̀nà òtítọ́ fún ara mi','I chose the path of truth for myself'], ['he','derekh emunah vacharti mishpateikha shiviti','I chose the way of faithfulness; I set your judgments before me'], ['de','deine Urteile liegen vor mir','your judgments are set before me'], ['jam','Mi choose di true road fi walk','I chose the true path to walk'],
  ] },
  { text: `LORD, my grip on your testimonies is tight: {{pcm}}; {{yo}}. {{he}}—{{de}}. No cap, don't let shame pull me loose. {{fr}}.`, sw: [
    ['pcm','I hold your testimony no let shame win','I cling to your testimony; do not let shame win'], ['yo','mo di ẹ̀rí rẹ mú má jẹ́ kí n tìjú','I hold your testimonies; do not let me be ashamed'], ['he','davakti veedotekha Adonai al tevisheni','I cling to your testimonies, LORD; do not shame me'], ['de','lass mich bitte nicht beschämt werden','please do not let me be ashamed'], ['fr','ne me laisse pas dans la honte','do not leave me in shame'],
  ] },
  { text: `When you open my heart wide, {{pcm}}. {{yo}}; {{he}}—{{de}}. I will run, not crawl, along your commands' route, for real. {{ig}}.`, sw: [
    ['pcm','I go run for your command road','I will run along your command path'], ['yo','màá sáré ní ọ̀nà àṣẹ rẹ','I will run in the way of your commands'], ['he','derekh mitzvoteikha arutz ki tarchiv libi','I will run the way of your commands when you enlarge my heart'], ['de','du machst mein Herz weit','you make my heart spacious'], ['ig','aga m agba n ụzọ iwu gị','I will run in the way of your commands'],
  ] },
  // He — verses 33–40
  { text: `LORD, show me the route through your statutes: {{pcm}}; {{yo}}. {{he}}—{{de}}. For real, I want to follow it all the way through. {{ha}}.`, sw: [
    ['pcm','show me your law road till end','show me the way of your law to the end'], ['yo','kọ́ mi ní ọ̀nà òfin rẹ títí dé òpin','teach me the path of your law to the end'], ['he','horeni Adonai derekh chukkeikha veetzrenah ekev','teach me LORD the way of your statutes; I will keep it to the end'], ['de','ich bewahre ihn bis zum Ende','I will keep it to the end'], ['ha','ka koya mini hanyar dokokinka','teach me the way of your statutes'],
  ] },
  { text: `God, let this click deep inside me: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I want to keep your law with my whole heart. {{jam}}.`, sw: [
    ['pcm','give me sense make I keep your law','give me understanding so I keep your law'], ['yo','fún mi ní òye kí n pa òfin rẹ mọ́','give me understanding to keep your law'], ['he','havineni veetzrah toratekha veeshmerenah bekhol lev','give me understanding to keep your law with my whole heart'], ['de','mit ganzem Herzen halte ich sie','I keep it with my whole heart'], ['jam','Gimme understanding fi keep yuh law','give me understanding to keep your law'],
  ] },
  { text: `Lead my feet into the command path: {{pcm}}. {{yo}}; {{he}}—{{de}}. I actually delight in walking there, for real. {{fr}}.`, sw: [
    ['pcm','make I walk for your command road','make me walk in your command path'], ['yo','darí mi sí ọ̀nà àwọn àṣẹ rẹ','lead me into the path of your commands'], ['he','hadrikheni bintiv mitzvoteikha ki vo chafatzti','lead me in your command path for I delight in it'], ['de','denn dieser Weg macht mir Freude','for this way brings me joy'], ['fr','conduis moi sur ta voie','lead me on your way'],
  ] },
  { text: `God, turn my heart toward your testimonies: {{pcm}}. {{yo}}; {{he}}—{{de}}. Profit can stay off the throne of my desire, for real. {{ig}}.`, sw: [
    ['pcm','turn my heart from money to you','turn my heart from money toward you'], ['yo','yí ọkàn mi sí ẹ̀rí rẹ kì í ṣe owó','turn my heart to your testimonies, not money'], ['he','hat libi el edotekha veal el batza','incline my heart to your testimonies and not to gain'], ['de','nicht zu gierigem Gewinn','not toward greedy gain'], ['ig','tụgharịa obi m n okwu gị','turn my heart toward your word'],
  ] },
  { text: `God, pull my gaze away from empty things: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, bring me alive on your road instead. {{ha}}.`, sw: [
    ['pcm','turn my eyes from useless things','turn my eyes from worthless things'], ['yo','yí ojú mi kúrò ní asán','turn my eyes from vanity'], ['he','haaver einai mereot shav bidrakekha chayeni','turn my eyes from vanity and revive me in your way'], ['de','belebe mich auf deinem Weg','revive me in your way'], ['ha','ka kawar da idanuna daga banza','turn my eyes from vanity'],
  ] },
  { text: `God, lock your promise in place for your servant: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I want to live among those who revere you. {{jam}}.`, sw: [
    ['pcm','make your word stand firm for me','make your word stand firm for me'], ['yo','mú ọ̀rọ̀ rẹ dúró ṣinṣin fún mi','establish your word firmly for me'], ['he','hakem leavdekha imratekha asher leyiratekha','establish your word for your servant devoted to fearing you'], ['de','dein Diener lebt in Ehrfurcht','your servant lives in reverence'], ['jam','Mek yuh promise stand fi mi','make your promise stand for me'],
  ] },
  { text: `That shame hanging over me? {{pcm}}. {{yo}}; {{he}}—{{de}}. Please take it off me; your judgments are good, no cap. {{fr}}.`, sw: [
    ['pcm','take that shame wey I fear','take away the shame I fear'], ['yo','mú ẹ̀gàn tí mo ń bẹ̀rù kúrò','remove the reproach I fear'], ['he','haaver cherpati asher yagorti ki mishpateikha tovim','remove my feared reproach for your judgments are good'], ['de','deine Urteile sind wirklich gut','your judgments are truly good'], ['fr','éloigne cette honte que je crains','remove this shame that I fear'],
  ] },
  { text: `Look at how I long for your precepts, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. Bring me alive through your righteousness, for real. {{ig}}.`, sw: [
    ['pcm','I dey long for your rules','I long for your precepts'], ['yo','mo ń fẹ́ ìlànà rẹ gidigidi','I long deeply for your precepts'], ['he','hinneh taavti lefikkudeikha betzidkatekha chayeni','look, I long for your precepts; revive me in your righteousness'], ['de','belebe mich durch deine Gerechtigkeit','revive me through your righteousness'], ['ig','agụụ iwu gị na-agụ m','I hunger for your commandments'],
  ] },
  // Vav — verses 41–48
  { text: `LORD, send your mercy all the way to me: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I am gripping the promise of your rescue. {{ha}}.`, sw: [
    ['pcm','make your mercy and rescue reach me','let your mercy and rescue reach me'], ['yo','jẹ́ kí àánú àti ìgbàlà rẹ dé bá mi','let your mercy and salvation come to me'], ['he','vivouni chasadekha Adonai teshuatekha keimratekha','let your mercies and salvation come to me according to your word'], ['de','deine Rettung komme nach deinem Wort','let your salvation come according to your word'], ['ha','ka kawo mini cetonka da jinƙai','bring me your salvation and mercy'],
  ] },
  { text: `When somebody throws shame my way, your word gives me an answer: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I won't fold under their words. {{jam}}.`, sw: [
    ['pcm','I fit answer because I trust your word','I can answer because I trust your word'], ['yo','mo lè dá ẹlẹ́gàn lóhùn ní ọ̀rọ̀ rẹ','I can answer my mocker by your word'], ['he','veeneh chorfi davar ki batachti bidvarekha','I will answer my reproacher for I trust your word'], ['de','ich vertraue fest auf dein Wort','I trust firmly in your word'], ['jam','Mi trust yuh word fi answer dem','I trust your word to answer them'],
  ] },
  { text: `God, keep truth on my tongue: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, my hope is anchored in your judgments. {{fr}}.`, sw: [
    ['pcm','no take true word from my mouth','do not take the word of truth from my mouth'], ['yo','má gba ọ̀rọ̀ òtítọ́ kúrò lẹ́nu mi','do not remove the word of truth from my mouth'], ['he','veal tatzel mipi devar emet ad meod','do not take the word of truth utterly from my mouth'], ['de','ich hoffe auf deine Urteile','I hope in your judgments'], ['fr','je compte sur tes jugements','I rely on your judgments'],
  ] },
  { text: `I'm staying with your law for the long haul: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, this goes past today into every tomorrow. {{ig}}.`, sw: [
    ['pcm','I go keep your law every time','I will keep your law at all times'], ['yo','màá pa òfin rẹ mọ́ nígbà gbogbo','I will keep your law always'], ['he','veeshmerah toratekha tamid leolam vaed','I will keep your law continually forever and ever'], ['de','für immer und ewig bewahre ich sie','I will keep it forever and ever'], ['ig','aga m edebe iwu gị mgbe niile','I will keep your law always'],
  ] },
  { text: `I'm seeking your precepts, and that road gives me room to move: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, my steps can go wide in your way. {{ha}}.`, sw: [
    ['pcm','I dey seek your rules walk free','I seek your precepts and walk freely'], ['yo','mo ń wá ìlànà rẹ mo sì ń rìn ní òmìnira','I seek your precepts and walk freely'], ['he','veethalkah varchavah ki pikkudeikha darashti','I walk at liberty because I seek your precepts'], ['de','ich gehe auf weitem Weg','I walk in a spacious way'], ['ha','ina neman dokokinka ina tafiya da yanci','I seek your precepts and walk freely'],
  ] },
  { text: `Even with kings in the room, I won't shrink my voice: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, your testimonies deserve to be spoken without shame. {{jam}}.`, sw: [
    ['pcm','I go speak your truth before kings','I will speak your truth before kings'], ['yo','màá sọ ẹ̀rí rẹ níwájú àwọn ọba','I will speak your testimonies before kings'], ['he','vaadabberah veedotekha neged melakhim velo evosh','I will speak of your testimonies before kings and not be ashamed'], ['de','ich schäme mich dabei nicht','I will not be ashamed in doing so'], ['jam','Mi speak yuh testimony before kings','I speak your testimony before kings'],
  ] },
  { text: `I love your commands, and {{pcm}}. {{yo}}; {{he}}—{{de}}. Keeping them brings real delight, for real. {{fr}}.`, sw: [
    ['pcm','I dey find joy for your commands','I find joy in your commands'], ['yo','mo ní ayọ̀ nínú àwọn àṣẹ rẹ','I have joy in your commands'], ['he','veeshtaasha bemitzvoteikha asher ahavti','I delight in your commands which I love'], ['de','ich liebe deine Gebote sehr','I deeply love your commands'], ['fr','tes commandements sont ma joie','your commands are my joy'],
  ] },
  { text: `Your commands have my heart and my lifted hands: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I keep returning to your statutes in my thoughts. {{ig}}.`, sw: [
    ['pcm','I lift my hands to your commands','I lift my hands toward your commands'], ['yo','mo gbé ọwọ́ mi sí àṣẹ rẹ','I raise my hands to your commands'], ['he','veessa kapai el mitzvoteikha asher ahavti veasichah bechukkeikha','I lift my hands to your loved commands and meditate on your statutes'], ['de','ich denke über deine Satzungen nach','I meditate on your statutes'], ['ig','ana m atụgharị uche n iwu gị','I meditate on your law'],
  ] },
  // Zayin — verses 49–56
  { text: `God, bring back the promise you gave your servant: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, that is the word you taught me to hope in. {{ha}}.`, sw: [
    ['pcm','remember di word wey you give me','remember the word you gave me'], ['yo','rántí ọ̀rọ̀ tí o fún ìránṣẹ́ rẹ','remember the word you gave your servant'], ['he','zekhor davar leavdekha al asher yichaltani','remember your word to your servant on which you made me hope'], ['de','darauf hast du mich hoffen lassen','you made me hope in it'], ['ha','ka tuna maganarka ga bawanka','remember your word to your servant'],
  ] },
  { text: `Affliction is pressing hard, but your word keeps breathing life into me: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, that is where comfort found me. {{jam}}.`, sw: [
    ['pcm','your word dey give me life again','your word gives me life again'], ['yo','ọ̀rọ̀ rẹ ń sọ mí di alààyè','your word makes me live'], ['he','zot nechamati veonyi ki imratekha chiyatani','this is my comfort in affliction: your word gives me life'], ['de','dein Wort tröstet mich im Leid','your word comforts me in suffering'], ['jam','Yuh word keep mi alive in trouble','your word keeps me alive in trouble'],
  ] },
  { text: `The proud can mock all they want: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, their laughter won't pull me off your law. {{fr}}.`, sw: [
    ['pcm','proud people dey mock me plenty','proud people mock me greatly'], ['yo','àwọn agbéraga ń fi mí ṣe ẹlẹ́yà','the proud make me a laughingstock'], ['he','zedim helitzuni ad meod mitoratekha lo natiti','the proud mock me greatly, but I do not turn from your law'], ['de','ich weiche von deinem Gesetz nicht','I do not turn from your law'], ['fr','je ne quitte pas ta loi','I do not leave your law'],
  ] },
  { text: `I reach back to your old judgments and find my footing: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, your justice still steadies me now. {{ig}}.`, sw: [
    ['pcm','I remember your old judgments find comfort','I recall your old judgments and find comfort'], ['yo','mo rántí ìdájọ́ rẹ látọjọ́ pípẹ́','I remember your judgments of old'], ['he','zakharti mishpateikha meolam Adonai vaetnecham','I remember your judgments of old, LORD, and comfort myself'], ['de','sie geben mir heute Trost','they give me comfort today'], ['ig','ana m echeta ikpe gị gara aga','I remember your judgments of old'],
  ] },
  { text: `Watching the wicked walk off from your law shakes me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Seriously, their rejection fills me with horror. {{ha}}.`, sw: [
    ['pcm','fear dey seize me for their wickedness','horror seizes me over their wickedness'], ['yo','ẹ̀rù mú mi nítorí àwọn tó kọ òfin rẹ','horror grips me because they reject your law'], ['he','zalafah achazatni mereshaim ozvei toratekha','horror seized me over the wicked who forsake your law'], ['de','die Gottlosen verlassen dein Gesetz','the wicked abandon your law'], ['ha','tsoro ya kama ni saboda miyagu','horror grips me because of the wicked'],
  ] },
  { text: `Wherever this journey puts me up for the night, your statutes become my song: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I keep singing them as I pass through. {{jam}}.`, sw: [
    ['pcm','your laws turn song for my journey','your laws become songs for my journey'], ['yo','òfin rẹ di orin ilé ìrìnàjò mi','your laws become songs in my pilgrim dwelling'], ['he','zemirot hayu li chukkeikha beveit megurai','your statutes have been my songs in my dwelling of pilgrimage'], ['de','in meiner Fremde singe ich sie','in my sojourn I sing them'], ['jam','Yuh rules a mi song pon journey','your rules are my song on the journey'],
  ] },
  { text: `At night your name is still on my mind, LORD: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, darkness does not cancel my hold on your law. {{fr}}.`, sw: [
    ['pcm','I remember your name for night','I remember your name at night'], ['yo','mo rántí orúkọ rẹ ní òru','I remember your name in the night'], ['he','zakharti balaylah shimkha Adonai vaeshmerah toratekha','I remember your name at night, LORD, and keep your law'], ['de','auch nachts bewahre ich dein Gesetz','even at night I keep your law'], ['fr','la nuit je garde ta loi','at night I keep your law'],
  ] },
  { text: `This is the portion I have, and I keep walking it: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I have held on to your precepts. {{ig}}.`, sw: [
    ['pcm','dis one come because I keep your rules','this came because I kept your precepts'], ['yo','èyí jẹ́ tèmi nítorí mo pa ìlànà mọ́','this is mine because I kept the precepts'], ['he','zot haytah li ki pikkudeikha natzarti','this became mine because I kept your precepts'], ['de','weil ich deine Vorschriften bewahrt habe','because I kept your precepts'], ['ig','ọ bụ nke m nihi iwu gị','it is mine because of your command'],
  ] },
  // Heth — verses 57–64
  { text: `LORD, you are the share I choose: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I said I would keep your words, and I mean it. {{ha}}.`, sw: [
    ['pcm','na you be my own portion Lord','you are my portion, LORD'], ['yo','ìwọ ni ìpín mi Olúwa','you are my portion, LORD'], ['he','chelki Adonai amarti lishmor devarekha','you are my portion, LORD; I said I will keep your words'], ['de','ich halte mich an deine Worte','I hold to your words'], ['ha','kai ne rabona ya Ubangiji','you are my portion, LORD'],
  ] },
  { text: `My whole heart is asking for your favor: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, meet me with the mercy your word promised. {{jam}}.`, sw: [
    ['pcm','I beg your favor with whole heart','I seek your favor wholeheartedly'], ['yo','gbogbo ọkàn mi ń bẹ̀bẹ̀ ojú rere rẹ','my whole heart seeks your favor'], ['he','chilliti fanekha bekhol lev choneni keimratekha','I seek your favor with all my heart; be merciful by your word'], ['de','sei mir gnädig nach deinem Wort','be merciful to me according to your word'], ['jam','Mi beg yuh mercy wid whole heart','I seek your mercy with all my heart'],
  ] },
  { text: `I checked where my steps were headed and made the turn: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, my feet went straight toward your testimonies. {{fr}}.`, sw: [
    ['pcm','I think on my road turn back','I considered my ways and turned'], ['yo','mo ronú lórí ọ̀nà mi mo yípadà','I considered my path and turned'], ['he','chishavti derakhai vaashivah raglai el edotekha','I considered my ways and turned my feet toward your testimonies'], ['de','meine Füße kehren zu deinen Zeugnissen','my feet turn to your testimonies'], ['fr','mes pas reviennent vers tes témoignages','my steps return to your testimonies'],
  ] },
  { text: `No delay, God; my feet answered your commands right away: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, I moved before excuses could start. {{ig}}.`, sw: [
    ['pcm','I hurry no delay to obey','I hurry and do not delay obeying'], ['yo','mo yára mi ò sì pẹ́ láti gbọ́ràn','I hurried and did not delay obeying'], ['he','chashti velo hitmahmahti lishmor mitzvoteikha','I hurried and did not delay keeping your commands'], ['de','ich zögere keinen Augenblick beim Gehorsam','I do not delay a moment in obedience'], ['ig','agaghị m egbu oge irube isi','I will not delay obedience'],
  ] },
  { text: `The wicked wrapped their ropes around me, but they cannot take your law out of my mind: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I still remember. {{ha}}.`, sw: [
    ['pcm','wicked people rob me I remember law','wicked people rob me but I remember the law'], ['yo','àwọn aṣebi ja mí lólè mi ò gbàgbé òfin','the wicked robbed me but I did not forget the law'], ['he','chevlei reshaim ivduni toratekha lo shakhachti','the bands of the wicked robbed me; I did not forget your law'], ['de','dein Gesetz vergesse ich trotzdem nicht','I still do not forget your law'], ['ha','miyagu sun kwace ni amma na tuna','the wicked robbed me but I remember'],
  ] },
  { text: `Even at midnight I get up to thank you: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, your righteous judgments are worth waking for. {{jam}}.`, sw: [
    ['pcm','I go rise midnight thank you','I will rise at midnight to thank you'], ['yo','ní ọ̀gànjọ́ òru màá dìde kí n dúpẹ́','at midnight I will rise to give thanks'], ['he','chatzot laylah akum lehodot lakh al mishpetei tzidkekha','at midnight I rise to thank you for righteous judgments'], ['de','für deine gerechten Urteile danke ich','I thank you for your righteous judgments'], ['jam','Midnight mi rise fi thank yuh','at midnight I rise to thank you'],
  ] },
  { text: `I have a squad that reveres you and keeps your precepts: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I am not walking this path alone. {{fr}}.`, sw: [
    ['pcm','I dey friend with people wey fear you','I am friends with people who fear you'], ['yo','ọ̀rẹ́ àwọn tó bẹ̀rù rẹ ni mí','I am a friend of those who fear you'], ['he','chaver ani lekhol asher yereukha uleshomrei pikkudeikha','I am a companion of all who fear you and keep your precepts'], ['de','sie bewahren deine Vorschriften treu','they keep your precepts faithfully'], ['fr','je marche avec ceux qui te craignent','I walk with those who fear you'],
  ] },
  { text: `LORD, your mercy reaches across the whole earth: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, keep teaching me your statutes inside that wide kindness. {{ig}}.`, sw: [
    ['pcm','your mercy full di whole earth','your mercy fills the whole earth'], ['yo','àánú rẹ kún gbogbo ilẹ̀ ayé','your mercy fills all the earth'], ['he','chasdekha Adonai maleah haaretz chukkeikha lamdeni','your mercy, LORD, fills earth; teach me your statutes'], ['de','lehre mich jetzt deine Satzungen','teach me your statutes now'], ['ig','ebere gị jupụtara n ụwa','your mercy fills the earth'],
  ] },
  // Teth — verses 65–72
  { text: `LORD, your word set the measure and you treated your servant well: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, your goodness met me there. {{ha}}.`, sw: [
    ['pcm','you treat your servant well for real','you treated your servant well'], ['yo','o ṣe rere sí ìránṣẹ́ rẹ','you did good to your servant'], ['he','tov asita im avdekha Adonai kidvarekha','you dealt well with your servant, LORD, according to your word'], ['de','ganz nach deinem Wort gehandelt','acted fully according to your word'], ['ha','ka yi wa bawanka alheri','you did good to your servant'],
  ] },
  { text: `God, I trust your commands and need the wisdom to live them: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, teach me good judgment and knowledge. {{jam}}.`, sw: [
    ['pcm','teach me good sense and true knowledge','teach me good judgment and knowledge'], ['yo','kọ́ mi ní ìdájọ́ rere àti ìmọ̀','teach me good judgment and knowledge'], ['he','tuv taam vadaat lamdeni ki vemitzvoteikha heemanti','teach me good judgment and knowledge, for I believe your commands'], ['de','ich vertraue auf deine Gebote','I trust your commandments'], ['jam','Teach mi good judgement an knowledge','teach me good judgment and knowledge'],
  ] },
  { text: `Before pain caught up with me, my feet wandered: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, now I cling to your word. {{fr}}.`, sw: [
    ['pcm','before trouble I dey wander away','before trouble I wandered away'], ['yo','kí ìpọ́njú tó dé mo ṣìnà','before affliction came I strayed'], ['he','terem euneh ani shogeg veatah imratekha shamarti','before affliction I strayed, but now I keep your word'], ['de','jetzt bewahre ich dein Wort','now I keep your word'], ['fr','maintenant je garde ta parole','now I keep your word'],
  ] },
  { text: `God, goodness is what you are and what you do: {{pcm}}. {{yo}}; {{he}}—{{de}}. For real, keep teaching me your statutes. {{ig}}.`, sw: [
    ['pcm','you good and you dey do good','you are good and do good'], ['yo','o dára o sì ń ṣe rere','you are good and do good'], ['he','tov atah umetiv lamdeni chukkeikha','you are good and do good; teach me your statutes'], ['de','lehre mich deine guten Satzungen','teach me your good statutes'], ['ig','ị dị mma na-eme ezi ihe','you are good and do good'],
  ] },
  { text: `The proud keep inventing lies about me, but my heart is still set on your precepts: {{pcm}}. {{yo}}; {{he}}—{{de}}. No cap, I am staying with them. {{ha}}.`, sw: [
    ['pcm','proud people forge lies against me','proud people forge lies against me'], ['yo','àwọn agbéraga dá irọ́ sí mi','the proud invent lies against me'], ['he','tafelu alai sheker zedim ani bekhol lev etzor pikkudeikha','the proud forge lies against me; I keep your precepts wholeheartedly'], ['de','ich halte deine Regeln von Herzen','I keep your precepts wholeheartedly'], ['ha','masu girman kai sun ƙirƙiri ƙarya','the proud fabricated lies'],
  ] },
  { text: `Their hearts are thick as grease: {{pcm}}. {{yo}}; {{he}}—{{de}}. Mine still finds delight in your law, for real. {{jam}}.`, sw: [
    ['pcm','their heart thick like fat grease','their hearts are thick like fat'], ['yo','ọkàn wọn sanra bí ọ̀rá','their hearts are fat like grease'], ['he','taflash kachelev libam ani toratekha shiaashti','their hearts are fat as grease, but I delight in your law'], ['de','ich freue mich an deinem Gesetz','I delight in your law'], ['jam','Dem heart thick like grease still','their hearts are thick like grease'],
  ] },
  { text: `Affliction hurt, no cap, but {{pcm}}. {{yo}}; {{he}}—{{de}}. In that hard stretch I learned your statutes for real. {{fr}}.`, sw: [
    ['pcm','trouble teach me your law well','affliction taught me your law well'], ['yo','ìpọ́njú kọ́ mi ní òfin rẹ','affliction taught me your statutes'], ['he','tov li ki uneti lemaan elmad chukkeikha','it was good that I was afflicted so I might learn your statutes'], ['de','so lernte ich deine Satzungen','so I learned your statutes'], ['fr','la souffrance m a instruit','suffering taught me'],
  ] },
  { text: `Pile up thousands in gold and silver if you like; {{pcm}}. {{yo}}; {{he}}—{{de}}. Your spoken law still wins my heart, no cap. {{ig}}.`, sw: [
    ['pcm','your word worth pass plenty gold','your word is worth more than much gold'], ['yo','òfin ẹnu rẹ ju wúrà lọ','the law of your mouth exceeds gold'], ['he','tov li torat pikha mealfei zahav vachesef','the law of your mouth is better to me than thousands of gold and silver'], ['de','besser als tausendmal Gold und Silber','better than thousands of gold and silver'], ['ig','iwu ọnụ gị karịrị ọlaedo','the law of your mouth surpasses gold'],
  ] },
  // Yod — verses 73–80
  { text: `God, these hands of yours made and shaped me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Now help my mind catch what your commands mean, for real. {{ha}}.`, sw: [
    ['pcm','your hands make me shape me well','your hands made and shaped me'], ['yo','ọwọ́ rẹ dá mí ó sì mọ mí','your hands made and fashioned me'], ['he','yadekha asuni vayekhonenuni havineni veelmedah mitzvoteikha','your hands made and formed me; give understanding to learn your commands'], ['de','gib mir Einsicht für deine Gebote','give me insight for your commands'], ['ha','hannuwanka sun halicce ni','your hands created me'],
  ] },
  { text: `When the people who revere you see me, let them light up: {{pcm}}. {{yo}}; {{he}}—{{de}}. They'll see I kept my hope locked on your word, for real. {{jam}}.`, sw: [
    ['pcm','people wey fear you go rejoice seeing me','those who fear you will rejoice seeing me'], ['yo','àwọn tó bẹ̀rù rẹ yóò yọ̀ rí mi','those who fear you will rejoice seeing me'], ['he','yereekha yirauni veyismachu ki lidvarekha yichalti','those who fear you see me and rejoice because I hoped in your word'], ['de','ich hoffe fest auf dein Wort','I firmly hope in your word'], ['jam','Dem who fear yuh smile seeing mi','those who fear you rejoice seeing me'],
  ] },
  { text: `LORD, your judgments are right; I know that deep down: {{pcm}}. {{yo}}; {{he}}—{{de}}. Even the pain you allowed came with faithfulness, no cap. {{fr}}.`, sw: [
    ['pcm','your judgment right even when I suffer','your judgments are right even in my suffering'], ['yo','ìdájọ́ rẹ tọ́ ọ sì fi òtítọ́ dá mi lóró','your judgments are right and you afflicted me faithfully'], ['he','yadati Adonai ki tzedek mishpateikha veemunah inanitani','I know, LORD, your judgments are right and you afflicted me faithfully'], ['de','du hast mich in Treue gedemütigt','you afflicted me in faithfulness'], ['fr','tes jugements sont justes Seigneur','your judgments are right, LORD'],
  ] },
  { text: `Please let your loyal love come close and steady me: {{pcm}}. {{yo}}; {{he}}—{{de}}. I'm leaning on the promise you gave your servant, for real. {{ig}}.`, sw: [
    ['pcm','make your mercy comfort me now','let your mercy comfort me now'], ['yo','jẹ́ kí àánú rẹ tù mí nínú','let your mercy comfort me'], ['he','yehi na chasdekha lenachameni keimratekha leavdekha','let your loyal love comfort me according to your word to your servant'], ['de','tröste deinen Diener nach deinem Wort','comfort your servant according to your word'], ['ig','ka ebere gị kasie m obi','let your mercy comfort me'],
  ] },
  { text: `God, send your tender mercies my way so I can keep living: {{pcm}}. {{yo}}; {{he}}—{{de}}. Your law still gives me joy, no cap. {{ha}}.`, sw: [
    ['pcm','let your mercy reach me make I live','let your mercy reach me so I live'], ['yo','jẹ́ kí àánú rẹ dé kí n lè wà láàyè','let your mercy come so I may live'], ['he','yevooni rachameikha veechyeh ki toratekha shaashuai','let your mercies come and I live; your law is my delight'], ['de','dein Gesetz ist meine Freude','your law is my delight'], ['ha','jinƙanka ya zo in rayu','let your mercy come so I may live'],
  ] },
  { text: `Those proud people did me wrong with zero cause: {{pcm}}. {{yo}}; {{he}}—{{de}}. Let the shame be theirs; my mind stays on your precepts, for real. {{jam}}.`, sw: [
    ['pcm','proud people wrong me for nothing','proud people wrong me without cause'], ['yo','àwọn agbéraga ṣe mí ní ibi láìní ìdí','the proud harmed me without cause'], ['he','yevshu zedim ki sheker ivtuni ani asiach befikkudeikha','let the proud be ashamed for wronging me falsely; I meditate on your precepts'], ['de','ich denke über deine Vorschriften nach','I meditate on your precepts'], ['jam','Dem proud wrong mi without reason','the proud wronged me without cause'],
  ] },
  { text: `Bring your reverent people back around me, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. Let the ones who know your testimonies find their way here, for real. {{fr}}.`, sw: [
    ['pcm','make people wey fear you turn to me','let those who fear you turn to me'], ['yo','jẹ́ kí àwọn tó bẹ̀rù rẹ yí padà sí mi','let those who fear you turn to me'], ['he','yashuvu li yereekha veyodei edotekha','let those who fear you and know your testimonies turn to me'], ['de','sie kennen deine Zeugnisse gut','they know your testimonies well'], ['fr','que tes fidèles reviennent vers moi','let your faithful ones return to me'],
  ] },
  { text: `Set my heart straight in your statutes, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. Let me walk them through without shame catching up, no cap. {{ig}}.`, sw: [
    ['pcm','make my heart whole for your law','make my heart whole in your law'], ['yo','jẹ́ kí ọkàn mi pé nínú òfin rẹ','let my heart be whole in your law'], ['he','yehi libi tamim bechukkeikha lemaan lo evosh','let my heart be blameless in your statutes so I am not ashamed'], ['de','damit ich nicht beschämt werde','so I will not be ashamed'], ['ig','ka obi m bụrụ nke zuru oke','let my heart be whole'],
  ] },
  // Kaph — verses 81–88
  { text: `My soul is worn thin waiting for your rescue: {{pcm}}. {{yo}}; {{he}}—{{de}}. Still, your word is where my hope stays, for real. {{ha}}.`, sw: [
    ['pcm','my soul dey faint waiting for rescue','my soul faints waiting for salvation'], ['yo','ọkàn mi ń rẹ̀ de ìgbàlà rẹ','my soul weakens waiting for your salvation'], ['he','kalfetah lishuatekha nafshi lidvarekha yichalti','my soul faints for your salvation; I hope in your word'], ['de','ich hoffe weiter auf dein Wort','I continue hoping in your word'], ['ha','raina ta gaji jiran cetonka','my soul is tired waiting for your salvation'],
  ] },
  { text: `My eyes have watched for your promised word till they ache: {{pcm}}. {{yo}}; {{he}}—{{de}}. God, when is your comfort coming? Seriously. {{jam}}.`, sw: [
    ['pcm','my eyes tire waiting for your word','my eyes grow tired waiting for your word'], ['yo','ojú mi rẹ̀ ní dídúró de ọ̀rọ̀ rẹ','my eyes grow weary waiting for your word'], ['he','kalu einai leimratekha lemor matai tenachameni','my eyes fail for your word, asking when you will comfort me'], ['de','wann wirst du mich trösten','when will you comfort me'], ['jam','When yuh comfort reach mi Lord','when will your comfort reach me, LORD'],
  ] },
  { text: `I feel dried out like a wineskin hanging in smoke: {{pcm}}. {{yo}}; {{he}}—{{de}}. Yet your statutes haven't slipped my mind, no cap. {{fr}}.`, sw: [
    ['pcm','I be like leather bottle for smoke','I am like a leather bottle in smoke'], ['yo','mo dà bí àpò awọ inú èéfín','I am like a leather skin in smoke'], ['he','ki hayiti kenaod bekitore chukkeikha lo shakhachti','I became like a wineskin in smoke, yet did not forget your statutes'], ['de','ich vergesse deine Satzungen trotzdem nicht','I still do not forget your statutes'], ['fr','comme une outre dans la fumée','like a wineskin in the smoke'],
  ] },
  { text: `How many days does your servant have left, Lord? {{pcm}}. {{yo}}; {{he}}—{{de}}. When will you judge those chasing me down? Seriously. {{ig}}.`, sw: [
    ['pcm','how many days your servant get left','how many days does your servant have left'], ['yo','ọjọ́ mélòó ni ìránṣẹ́ rẹ ní','how many days does your servant have'], ['he','kamah yemei avdekha matai taaseh verodfai mishpat','how many days has your servant; when will you judge my persecutors'], ['de','wann richtest du meine Verfolger','when will you judge my persecutors'], ['ig','kedu mgbe ị ga-ekpe ndị na-achụ m ikpe','when will you judge my persecutors'],
  ] },
  { text: `The proud dug pits right in my path: {{pcm}}. {{yo}}; {{he}}—{{de}}. Your law never told them to set that trap, no cap. {{ha}}.`, sw: [
    ['pcm','proud people dig trap pit for me','proud people dug a trap pit for me'], ['yo','àwọn agbéraga gbẹ́ kòtò fún mi','the proud dug a pit for me'], ['he','karu li zedim shichot asher lo khatoratekha','the proud dug pits for me, contrary to your law'], ['de','das entspricht nicht deinem Gesetz','that does not accord with your law'], ['ha','masu girman kai sun haƙa rami','the proud dug a pit'],
  ] },
  { text: `Your commands stay faithful, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. These people are chasing me with lies; help me right now, seriously. {{jam}}.`, sw: [
    ['pcm','your commands true dem chase me falsely','your commands are faithful; they pursue me falsely'], ['yo','gbogbo àṣẹ rẹ jẹ́ olóòótọ́ wọ́n ń lé mi','all your commands are faithful; they pursue me'], ['he','kol mitzvoteikha emunah sheker redafuni ozreni','all your commands are faithful; they pursue me falsely; help me'], ['de','sie verfolgen mich mit Lügen','they persecute me with lies'], ['jam','Help mi while dem chase wid lie','help me while they pursue with lies'],
  ] },
  { text: `They came so close to wiping me off the earth: {{pcm}}. {{yo}}; {{he}}—{{de}}. I still would not drop your precepts, no cap. {{fr}}.`, sw: [
    ['pcm','dem almost finish me for dis earth','they nearly destroyed me on earth'], ['yo','wọ́n fẹ́rẹ̀ pa mí run lórí ayé','they almost destroyed me on earth'], ['he','kimat kiluni vaaretz va ani lo azavti pikkudeikha','they nearly consumed me on earth, but I did not forsake your precepts'], ['de','ich verließ deine Vorschriften nicht','I did not abandon your precepts'], ['fr','je ne quitte pas tes préceptes','I do not leave your precepts'],
  ] },
  { text: `Let your loyal love breathe life into me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Then I'll keep the testimony spoken from your mouth, for real. {{ig}}.`, sw: [
    ['pcm','your mercy give me life again','your mercy gives me life again'], ['yo','àánú rẹ yóò sọ mí di alààyè','your mercy will give me life'], ['he','kechasdekha chayeni veeshmerah edut pikha','give me life by your loyal love and I will keep your mouth’s testimony'], ['de','ich bewahre dein gesprochenes Zeugnis','I keep your spoken testimony'], ['ig','ebere gị ga-enye m ndụ','your mercy will give me life'],
  ] },
  // Lamed — verses 89–96
  { text: `LORD, your word isn't going anywhere: {{pcm}}. {{yo}}; {{he}}—{{de}}. Heaven has held it firm forever, no cap. {{ha}}.`, sw: [
    ['pcm','your word stand firm for heaven forever','your word stands firm in heaven forever'], ['yo','ọ̀rọ̀ rẹ dúró ṣinṣin ní ọ̀run títí láé','your word stands firm in heaven forever'], ['he','leolam Adonai devarekha nitzav bashamayim','forever, LORD, your word stands in heaven'], ['de','dein Wort steht ewig im Himmel','your word stands forever in heaven'], ['ha','maganarka tana nan daram a sama','your word stands forever in heaven'],
  ] },
  { text: `Generation after generation, your faithfulness still shows up: {{pcm}}. {{yo}}; {{he}}—{{de}}. You planted the earth, and look, it still stands. For real. {{jam}}.`, sw: [
    ['pcm','your faithfulness reach every generation still','your faithfulness reaches every generation'], ['yo','òtítọ́ rẹ dé gbogbo ìran ènìyàn','your faithfulness reaches every generation'], ['he','ledor vador emunatekha konanta eretz vataamod','your faithfulness is for every generation; you established earth and it stands'], ['de','die Erde bleibt fest gegründet','the earth remains firmly founded'], ['jam','Yuh faithfulness last through every generation','your faithfulness lasts through every generation'],
  ] },
  { text: `Even today creation keeps its place by your ordinances: {{pcm}}. {{yo}}; {{he}}—{{de}}. Everything serves you, God, no cap. {{fr}}.`, sw: [
    ['pcm','all things dey stand by your rules','all things continue by your ordinances'], ['yo','gbogbo ohun dúró nípa ìdájọ́ rẹ','all things endure by your ordinances'], ['he','lemishpateikha amdu hayom ki hakol avadekha','they stand today by your ordinances, for all are your servants'], ['de','alles dient dir noch heute','everything still serves you today'], ['fr','tout te sert encore aujourd hui','everything still serves you today'],
  ] },
  { text: `When affliction hit hard, your law gave me joy to hold: {{pcm}}. {{yo}}; {{he}}—{{de}}. Without it, I would have gone under, for real. {{ig}}.`, sw: [
    ['pcm','your law joy keep me from perishing','delight in your law kept me from perishing'], ['yo','ayọ̀ òfin rẹ dá mi sí láàyè','delight in your law kept me alive'], ['he','lulei toratekha shaashuai az avadti veonyi','unless your law had been my delight I would have perished in affliction'], ['de','sonst wäre ich im Leid vergangen','otherwise I would have perished in suffering'], ['ig','iwu gị bụ ọṅụ m n nsogbu','your law was my delight in trouble'],
  ] },
  { text: `Your precepts are staying in my memory, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. You gave me life through them, no cap. {{ha}}.`, sw: [
    ['pcm','I no go forget your rules forever','I will never forget your precepts'], ['yo','mi ò ní gbàgbé ìlànà rẹ láéláé','I will never forget your precepts'], ['he','leolam lo eshkach pikkudeikha ki vam chiyitani','I never forget your precepts, for by them you gave me life'], ['de','durch sie hast du mich belebt','through them you gave me life'], ['ha','ba zan manta dokokinka ba','I will not forget your precepts'],
  ] },
  { text: `God, I'm yours: {{pcm}}. {{yo}}; {{he}}—{{de}}. Come rescue me; I've kept seeking your precepts, for real. {{jam}}.`, sw: [
    ['pcm','na your own I be save me','I am yours; save me'], ['yo','tirẹ ni mí gbà mí là','I am yours; save me'], ['he','lekha ani hoshieni ki pikkudeikha darashti','I am yours; save me, for I sought your precepts'], ['de','ich suche deine Vorschriften aufrichtig','I sincerely seek your precepts'], ['jam','Mi belong to yuh save mi','I belong to you; save me'],
  ] },
  { text: `The wicked are lying in wait to take me out: {{pcm}}. {{yo}}; {{he}}—{{de}}. Meanwhile, my mind stays on your testimonies, no cap. {{fr}}.`, sw: [
    ['pcm','wicked people wait to destroy me','wicked people wait to destroy me'], ['yo','àwọn aṣebi ń dúró láti pa mí run','the wicked wait to destroy me'], ['he','li kivu reshaim leabdeni edotekha etbonan','the wicked wait to destroy me; I consider your testimonies'], ['de','ich denke über deine Zeugnisse nach','I ponder your testimonies'], ['fr','je médite encore tes témoignages','I still meditate on your testimonies'],
  ] },
  { text: `Even the most perfect thing has an edge somewhere: {{pcm}}. {{yo}}; {{he}}—{{de}}. Your commandment has no such limit, for real. {{ig}}.`, sw: [
    ['pcm','every perfect thing get ending I see','I see an end to every perfect thing'], ['yo','mo rí òpin gbogbo ohun pípé','I see the limit of every perfect thing'], ['he','lekhol tikhlah raiti ketz rechavah mitzvotekha meod','I see an end to all perfection, but your commandment is very broad'], ['de','dein Gebot reicht unglaublich weit','your command reaches exceedingly far'], ['ig','iwu gị sara mbara nke ukwuu','your command is exceedingly broad'],
  ] },
  // Mem — verses 97–104
  { text: `God, I love your law so much: {{pcm}}. {{yo}}; {{he}}—{{de}}. My thoughts keep coming back to it all day, no cap. {{ha}}.`, sw: [
    ['pcm','I love your law think am all day','I love your law and ponder it all day'], ['yo','mo fẹ́ òfin rẹ mo ń ronú rẹ lọ́jọ́','I love your law and meditate on it all day'], ['he','mah ahavti toratekha kol hayom hi sichati','how I love your law; it is my meditation all day'], ['de','den ganzen Tag denke ich darüber nach','I think about it all day'], ['ha','ina ƙaunar dokarka kullum ina tunani','I love your law and ponder it all day'],
  ] },
  { text: `Your commands stay with me, {{pcm}}. {{yo}}; {{he}}—{{de}}. That is how you make me wiser than my enemies, no cap. {{jam}}.`, sw: [
    ['pcm','your commands stay with me make me wise','your commands remain with me and make me wise'], ['yo','àwọn àṣẹ rẹ wà pẹ̀lú mi nígbà gbogbo','your commands are always with me'], ['he','meoyvai techakemeni mitzvoteikha ki leolam hi li','your commands make me wiser than my enemies, for they are always mine'], ['de','sie machen mich klüger als Feinde','they make me wiser than enemies'], ['jam','Yuh commands stay wid mi mek mi wise','your commands stay with me and make me wise'],
  ] },
  { text: `My teachers taught me, yet your testimonies keep giving me deeper understanding: {{pcm}}. {{yo}}; {{he}}—{{de}}. I sit with them and learn, for real. {{fr}}.`, sw: [
    ['pcm','your testimonies teach me past my teachers','your testimonies teach me beyond my teachers'], ['yo','ẹ̀rí rẹ ń fún mi ní òye ju olùkọ́ mi lọ','your testimonies give me more insight than my teachers'], ['he','mikol melamdai hiskalti ki edotekha sichah li','I understand more than my teachers because your testimonies are my meditation'], ['de','ich denke über deine Zeugnisse nach','I meditate on your testimonies'], ['fr','tes témoignages nourrissent ma pensée','your testimonies nourish my thinking'],
  ] },
  { text: `Even the elders don't have this understanding by age alone: {{pcm}}. {{yo}}; {{he}}—{{de}}. Keeping your precepts taught me, no cap. {{ig}}.`, sw: [
    ['pcm','I understand past elders by keeping rules','I understand beyond elders by keeping the rules'], ['yo','mo lóye ju àwọn àgbà lọ nítorí ìlànà rẹ','I understand more than elders because of your precepts'], ['he','mizekenim etbonan ki pikkudeikha natzarti','I understand more than the elders because I keep your precepts'], ['de','ich bewahre deine Vorschriften treu','I keep your precepts faithfully'], ['ig','aghọtara m karịa ndị okenye','I understand more than the elders'],
  ] },
  { text: `Every evil road calls, but I pull my feet back: {{pcm}}. {{yo}}; {{he}}—{{de}}. I want to keep your word, God, for real. {{ha}}.`, sw: [
    ['pcm','I hold my feet from bad road','I restrain my feet from evil paths'], ['yo','mo dá ẹsẹ̀ mi dúró kúrò ní ọ̀nà ibi','I keep my feet off evil paths'], ['he','mikol orach ra kaliti raglai lemaan eshmor devarekha','I hold my feet from every evil path to keep your word'], ['de','ich halte mich von bösen Wegen fern','I keep away from evil ways'], ['ha','na hana ƙafafuna hanyar mugunta','I keep my feet from evil ways'],
  ] },
  { text: `I haven't stepped away from your judgments, Lord: {{pcm}}. {{yo}}; {{he}}—{{de}}. You taught me yourself; I'm staying with that, no cap. {{jam}}.`, sw: [
    ['pcm','I no turn from your judgment road','I do not turn from your judgments'], ['yo','mi ò yà kúrò nínú ìdájọ́ rẹ','I do not depart from your judgments'], ['he','mimishpateikha lo sarti ki atah horetani','I have not departed from your judgments because you taught me'], ['de','du selbst hast mich gelehrt','you yourself taught me'], ['jam','Mi nuh turn from yuh judgement','I do not turn from your judgments'],
  ] },
  { text: `Your words taste sweet, God: {{pcm}}. {{yo}}; {{he}}—{{de}}. Sweeter than honey on my tongue, for real. {{fr}}.`, sw: [
    ['pcm','your word sweet pass honey for mouth','your word is sweeter than honey in my mouth'], ['yo','ọ̀rọ̀ rẹ dùn ju oyin lọ lẹ́nu mi','your word is sweeter than honey in my mouth'], ['he','mah nimletzu lechikki imratekha midevash lefi','your words are sweet to my taste, sweeter than honey to my mouth'], ['de','süßer als Honig in meinem Mund','sweeter than honey in my mouth'], ['fr','plus doux que le miel','sweeter than honey'],
  ] },
  { text: `Your precepts make things clear to me: {{pcm}}. {{yo}}; {{he}}—{{de}}. Every false road gets a hard no from me now, for real. {{ig}}.`, sw: [
    ['pcm','your rules give sense I hate lies','your precepts give understanding; I hate falsehood'], ['yo','ìlànà rẹ fún mi ní òye mo kórìíra irọ́','your precepts give understanding; I hate lies'], ['he','mipikkudeikha etbonan al ken saneti kol orach sheker','from your precepts I gain understanding; therefore I hate every false way'], ['de','ich hasse jeden falschen Weg','I hate every false way'], ['ig','iwu gị nyere m nghọta','your precepts gave me understanding'],
  ] },
  // Nun — verses 105–112
  { text: `When the road goes dark, your word is my foot-level glow, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. I can see the next step now, no cap. {{fr}}.`, sw: [
    ['pcm','your word dey show my foot road','your word shows the path for my feet'], ['yo','ọ̀rọ̀ rẹ jẹ́ ìmọ́lẹ̀ fún ẹsẹ̀ mi','your word is light for my feet'], ['he','ner leragli devarekha veor lintivati','your word is a lamp to my feet and a light to my path'], ['de','dein Wort leuchtet auf meinem Weg','your word shines on my path'], ['fr','ta parole éclaire mon chemin','your word lights my path'],
  ] },
  { text: `I made the vow and I mean it, Lord: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your right judgments get my actual obedience, for real. {{ig}}.`, sw: [
    ['pcm','I swear say I go obey','I swear I will obey'], ['yo','mo búra pé èmi yóò pa á mọ́','I swore I would keep it'], ['he','nishbati vaakayem lishmor mishpetei tzidkekha','I swore and will keep your righteous judgments'], ['de','ich halte deine gerechten Urteile','I keep your righteous judgments'], ['ig','aga m edebe ikpe gị ziri ezi','I will keep your righteous judgments'],
  ] },
  { text: `This pain is doing the most, God; {{pcm}}. {{yo}}; {{he}}—{{de}}. Breathe life back into me as you promised, please, for real. {{ha}}.`, sw: [
    ['pcm','suffer don too much give me life','the suffering is great; give me life'], ['yo','ìpọ́njú mi pọ̀ fún mi ní ìyè','my affliction is great; give me life'], ['he','naaniti ad meod Adonai chayeni khidvarekha','I am greatly afflicted; LORD revive me according to your word'], ['de','belebe mich nach deinem Wort','revive me according to your word'], ['ha','ka rayar da ni bisa maganarka','revive me according to your word'],
  ] },
  { text: `Lord, this praise from my mouth is freely yours: {{pcm}}; {{yo}}. {{he}}—{{de}}. Receive it, then teach me your judgments, for real. {{jam}}.`, sw: [
    ['pcm','accept praise wey my mouth give free','accept the praise my mouth freely gives'], ['yo','gba ẹbọ ìyìn ẹnu mi','accept the praise offering of my mouth'], ['he','nidvot pi retze na Adonai umishpatekha lamdeni','please accept the freewill offerings of my mouth, LORD, and teach me your judgments'], ['de','lehre mich deine gerechten Urteile','teach me your righteous judgments'], ['jam','Tek mi praise an teach mi','accept my praise and teach me'],
  ] },
  { text: `My life stays on the line, fam: {{pcm}}; {{yo}}. {{he}}—{{de}}. Still, your law has not slipped out of my mind. {{fr}}.`, sw: [
    ['pcm','my life dey my hand every time','my life is in my hand continually'], ['yo','ẹ̀mí mi wà lọ́wọ́ mi nígbà gbogbo','my life is in my hand continually'], ['he','nafshi vekhapi tamid vetoratekha lo shakhakhti','my life is in my hand continually, yet I do not forget your law'], ['de','dein Gesetz vergesse ich nicht','I do not forget your law'], ['fr','je n’oublie pas ta loi','I do not forget your law'],
  ] },
  { text: `The wicked set a trap right across my route, but I did not drift from your instructions: {{pcm}}; {{yo}}. {{he}}—{{de}}. Their setup cannot steer me, no cap. {{ig}}.`, sw: [
    ['pcm','bad people set trap I no stray','the wicked set a trap; I did not stray'], ['yo','àwọn búburú dẹ pàkúté mi ò ṣìnà','the wicked set a trap; I did not stray'], ['he','natnu reshaim pach li umipikkudeikha lo taati','the wicked set a snare for me; I did not stray from your precepts'], ['de','ich weiche von deinen Geboten nicht ab','I do not depart from your commands'], ['ig','agaghị m ahapụ iwu gị','I will not leave your commands'],
  ] },
  { text: `Your testimonies are the inheritance I claim forever, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. They put real joy in my heart, for real. {{ha}}.`, sw: [
    ['pcm','your witness na my forever inheritance','your testimonies are my inheritance forever'], ['yo','ẹ̀rí rẹ ni ogún mi títí láé','your testimonies are my inheritance forever'], ['he','nachalti edoteikha leolam ki seson libi hemah','I inherit your testimonies forever because they are my heart’s joy'], ['de','sie erfreuen mein Herz für immer','they delight my heart forever'], ['ha','shaidunka gādon zuciyata ne','your testimonies are my heart’s inheritance'],
  ] },
  { text: `My heart is all in on doing what you set down: {{pcm}}; {{yo}}. {{he}}—{{de}}. I mean all the way to the end, no cap. {{jam}}.`, sw: [
    ['pcm','my heart go do your law till end','my heart will keep your statutes to the end'], ['yo','mo fi ọkàn mi sí pípa òfin rẹ mọ́','I set my heart on keeping your statutes'], ['he','natiti libi laasot chukkeikha leolam ekev','I incline my heart to perform your statutes forever to the end'], ['de','ich halte deine Satzungen bis ans Ende','I keep your statutes to the end'], ['jam','Mi heart set fi obey till di end','my heart is set to obey until the end'],
  ] },
  // Samekh — verses 113–120
  { text: `Those double-minded thoughts? That's not the vibe; your law has my love: {{pcm}}; {{yo}}. {{he}}—{{de}}. My heart picks a side, God. {{fr}}.`, sw: [
    ['pcm','I hate two face mind love your law','I hate a divided mind and love your law'], ['yo','mo kórìíra ọkàn méjì mo fẹ́ òfin rẹ','I hate a divided heart and love your law'], ['he','seafim saneti vetoratekha ahavti','I hate double-mindedness but love your law'], ['de','ich liebe dein Gesetz von Herzen','I love your law wholeheartedly'], ['fr','j’aime ta loi de tout cœur','I love your law with all my heart'],
  ] },
  { text: `You are where I hide and the shield I stand behind: {{pcm}}; {{yo}}. {{he}}—{{de}}. My hope keeps landing on your word, no cap. {{ig}}.`, sw: [
    ['pcm','you be my hiding place and shield','you are my hiding place and shield'], ['yo','ìwọ ni ibi ìfarapamọ́ àti ààbò mi','you are my hiding place and shield'], ['he','sitri umagini atah lidvarekha yichalti','you are my hiding place and shield; I hope in your word'], ['de','auf dein Wort setze ich Hoffnung','I place hope in your word'], ['ig','okwu gị bụ olileanya m','your word is my hope'],
  ] },
  { text: `Wicked crew, step away from me: {{pcm}}; {{yo}}. {{he}}—{{de}}. I am keeping my God's commands, for real. {{ha}}.`, sw: [
    ['pcm','bad people move I go obey God','evildoers leave; I will obey God'], ['yo','ẹ kúrò lọ́dọ̀ mi èmi yóò pa àṣẹ Ọlọ́run mọ́','depart from me; I will keep God’s commands'], ['he','suru mimeni mereim veetzra mitzvot Elohai','depart from me, evildoers; I will keep my God’s commandments'], ['de','ich halte die Gebote meines Gottes','I keep the commands of my God'], ['ha','zan kiyaye dokokin Allahna','I will keep my God’s laws'],
  ] },
  { text: `Hold me up the way your word says, so I can live: {{pcm}}; {{yo}}. {{he}}—{{de}}. God, don't let this hope turn into shame; I mean that, for real. {{jam}}.`, sw: [
    ['pcm','hold me by your word make I live','uphold me by your word so I may live'], ['yo','fi ọ̀rọ̀ rẹ gbé mi dúró kí n lè wà láàyè','uphold me by your word so I may live'], ['he','samekheni khimratekha veechyeh veal tevisheni misivri','uphold me by your word so I may live; do not shame my hope'], ['de','lass meine Hoffnung nicht beschämt werden','do not let my hope be shamed'], ['jam','Nuh mek mi hope turn shame','do not let my hope become shame'],
  ] },
  { text: `Lord, keep your grip on me and I will be safe: {{pcm}}; {{yo}}. {{he}}—{{de}}. My eyes will stay on your statutes, for real. {{fr}}.`, sw: [
    ['pcm','hold me firm make I safe','hold me firm so I am safe'], ['yo','dì mí mú kí n lè wà ní ààbò','hold me so I may be safe'], ['he','seadeni veivvashea veesha bechukkeikha tamid','uphold me and I will be safe; I will regard your statutes continually'], ['de','ich achte stets auf deine Satzungen','I always attend to your statutes'], ['fr','je suivrai toujours tes règles','I will always follow your statutes'],
  ] },
  { text: `You reject the ones who wander from your statutes: {{pcm}}; {{yo}}. {{he}}—{{de}}. Their deceit is a whole lie; it cannot stand before you, no cap. {{ig}}.`, sw: [
    ['pcm','you reject people wey leave your rules','you reject people who depart from your statutes'], ['yo','o kọ àwọn tí wọ́n ṣìnà kúrò nínú òfin rẹ','you reject those who stray from your statutes'], ['he','salita kol shogim mechukkeikha ki sheker tarmitam','you reject all who stray from your statutes; their deceit is falsehood'], ['de','ihre Täuschung ist nichts als Lüge','their deception is nothing but a lie'], ['ig','aghụghọ ha bụ ụgha','their deceit is falsehood'],
  ] },
  { text: `You sweep earth's wicked away like dross from metal: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your testimonies have my heart because of that, for real. {{ha}}.`, sw: [
    ['pcm','you throw wicked people like metal dirt','you cast away the wicked like metal dross'], ['yo','o yọ àwọn búburú kúrò bí ìdọ̀tí irin','you remove the wicked like metal dross'], ['he','sigim hishbata kol rishei aretz lakhen ahavti edoteikha','you remove all earth’s wicked as dross; therefore I love your testimonies'], ['de','darum liebe ich deine Zeugnisse','therefore I love your testimonies'], ['ha','ina ƙaunar shaidunka saboda haka','therefore I love your testimonies'],
  ] },
  { text: `My whole body shakes in reverent fear of you, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your judgments leave me in awe, seriously. {{jam}}.`, sw: [
    ['pcm','my body dey shake before you','my body trembles before you'], ['yo','ara mi ń wárìrì nítorí ìbẹ̀rù rẹ','my body trembles for fear of you'], ['he','samar mipachdekha vesod mimumishpatekha yareti','my flesh trembles for fear of you; I fear your judgments'], ['de','ich fürchte deine gerechten Urteile','I fear your righteous judgments'], ['jam','Mi tremble before yuh judgement','I tremble before your judgment'],
  ] },
  // Ayin — verses 121–128
  { text: `I have done what is right and just, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. Please don't leave me in my oppressors' grip, for real. {{fr}}.`, sw: [
    ['pcm','I do wetin right and fair','I have done what is right and fair'], ['yo','mo ṣe òdodo àti ìdájọ́ tó tọ́','I have done justice and righteousness'], ['he','asiti mishpat vatze dek bal tanicheni leoshkai','I have done justice and righteousness; do not leave me to my oppressors'], ['de','lass mich meinen Bedrückern nicht aus','do not abandon me to my oppressors'], ['fr','ne me livre pas à mes oppresseurs','do not hand me to my oppressors'],
  ] },
  { text: `Lord, stand as the pledge that things will go well for your servant: {{pcm}}; {{yo}}. {{he}}—{{de}}. Don't let the proud crush me, seriously. {{ig}}.`, sw: [
    ['pcm','stand for your servant make good come','stand surety for your servant for good'], ['yo','dúró fún ìránṣẹ́ rẹ fún rere','stand for your servant for good'], ['he','arov avdekha letov al yaashkuni zedim','be surety for your servant for good; let not the proud oppress me'], ['de','lass die Stolzen mich nicht bedrücken','do not let the proud oppress me'], ['ig','ekwela ka ndị nganga megbuo m','do not let the proud oppress me'],
  ] },
  { text: `My eyes are worn out waiting for you to save me: {{pcm}}; {{yo}}. {{he}}—{{de}}. I keep watching for your righteous promise, fr. {{ha}}.`, sw: [
    ['pcm','my eyes tire to wait your rescue','my eyes grow tired waiting for your salvation'], ['yo','ojú mi rẹ̀ ní dídúró de ìgbàlà rẹ','my eyes tire waiting for your salvation'], ['he','kalu einai lishuatekha uleimrat tzidkekha','my eyes fail for your salvation and your righteous word'], ['de','ich warte auf dein gerechtes Wort','I wait for your righteous word'], ['ha','ina jiran maganarka ta adalci','I wait for your righteous word'],
  ] },
  { text: `God, meet this servant with your loyal mercy: {{pcm}}; {{yo}}. {{he}}—{{de}}. Then teach me your statutes, please, for real. {{jam}}.`, sw: [
    ['pcm','show your servant mercy teach me law','show your servant mercy and teach me the law'], ['yo','ṣe ìránṣẹ́ rẹ ní àánú kọ́ mi ní òfin','treat your servant with mercy and teach me statutes'], ['he','aseh im avdekha khechasedekha vechukkeikha lamdeni','deal with your servant according to your mercy and teach me your statutes'], ['de','lehre mich deine Satzungen','teach me your statutes'], ['jam','Show mi mercy an teach mi','show me mercy and teach me'],
  ] },
  { text: `I'm your servant, Lord: {{pcm}}; {{yo}}. {{he}}—{{de}}. Give me understanding that really gets your testimonies, for real. {{fr}}.`, sw: [
    ['pcm','I be your servant give me sense','I am your servant; give me understanding'], ['yo','ìránṣẹ́ rẹ ni mí fún mi ní òye','I am your servant; give me understanding'], ['he','avdekha ani havineni veedeah edoteikha','I am your servant; give me understanding so I may know your testimonies'], ['de','ich will deine Zeugnisse verstehen','I want to understand your testimonies'], ['fr','fais-moi comprendre tes témoignages','make me understand your testimonies'],
  ] },
  { text: `Lord, this is the moment to act: {{pcm}}; {{yo}}. {{he}}—{{de}}. They are tearing up your law like it means nothing; seriously. {{ig}}.`, sw: [
    ['pcm','God time don reach make you act','God, the time has come for you to act'], ['yo','àkókò ti tó fún Ọ láti ṣiṣẹ́','the time has come for you to act'], ['he','et laasot laAdonai heferu toratekha','it is time for the LORD to act; they have broken your law'], ['de','sie haben dein Gesetz gebrochen','they have broken your law'], ['ig','ha emebiela iwu gị','they have broken your law'],
  ] },
  { text: `That is why your commands outrank gold for me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Even the finest gold cannot compete, no cap. {{ha}}.`, sw: [
    ['pcm','your commands pass gold for my eye','your commands are worth more than gold to me'], ['yo','àṣẹ rẹ ṣeyebíye ju wúrà lọ','your commands are more precious than gold'], ['he','al ken ahavti mitzvotekha mizzahav umipaz','therefore I love your commands more than gold and fine gold'], ['de','mehr als feines Gold liebe ich sie','I love them more than fine gold'], ['ha','ina son umarninka fiye da zinariya','I love your commands more than gold'],
  ] },
  { text: `Every one of your precepts gets my yes as right: {{pcm}}; {{yo}}. {{he}}—{{de}}. Every crooked way gets my no, for real. {{jam}}.`, sw: [
    ['pcm','all your rules right every lie road bad','all your precepts are right; every false way is bad'], ['yo','gbogbo ìlànà rẹ tọ́ mo kórìíra ọ̀nà èké','all your precepts are right; I hate every false way'], ['he','al ken kol pikkudei khol yisharti kol orach sheker saneti','therefore I esteem all your precepts right; I hate every false way'], ['de','jeden falschen Weg hasse ich','I hate every false way'], ['jam','Every false road mi reject','I reject every false way'],
  ] },
  // Pe — verses 129–136
  { text: `Your testimonies leave me in awe, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. My soul holds on to them, fr. {{fr}}.`, sw: [
    ['pcm','your witness wonderful my soul keep am','your testimonies are wonderful; my soul keeps them'], ['yo','ẹ̀rí rẹ yanilẹ́nu ọkàn mi ń pa wọ́n mọ́','your testimonies are wonderful; my soul keeps them'], ['he','pelaot edoteikha al ken netzaratam nafshi','your testimonies are wonderful; therefore my soul keeps them'], ['de','meine Seele bewahrt deine wunderbaren Zeugnisse','my soul keeps your wonderful testimonies'], ['fr','mon âme garde tes témoignages','my soul keeps your testimonies'],
  ] },
  { text: `As your words open up, light enters the room: {{pcm}}; {{yo}}. {{he}}—{{de}}. Even the simple get understanding, no cap. {{ig}}.`, sw: [
    ['pcm','your word open light give simple sense','your opened word gives light and understanding to the simple'], ['yo','ọ̀rọ̀ rẹ ń tan ìmọ́lẹ̀ fún aláìmọ̀','your word shines light for the simple'], ['he','petach devarekha yair mevin petayim','the opening of your words gives light and understanding to the simple'], ['de','dein Wort gibt den Einfachen Einsicht','your word gives understanding to the simple'], ['ig','okwu gị na-enye ndị dị mfe nghọta','your word gives understanding to the simple'],
  ] },
  { text: `I am so hungry for your commands I can barely catch my breath: {{pcm}}; {{yo}}. {{he}}—{{de}}. God, this longing is so real, for real. {{ha}}.`, sw: [
    ['pcm','I open mouth dey pant for your rules','I open my mouth panting for your commands'], ['yo','mo ya ẹnu mi mo ń halẹ̀ fún àṣẹ rẹ','I open my mouth and pant for your commands'], ['he','pi faarti vaeshaafah ki lemitzvotekha yaavti','I open my mouth and pant because I long for your commands'], ['de','ich sehne mich nach deinen Geboten','I long for your commands'], ['ha','ina marmarin umarninka ƙwarai','I greatly long for your commands'],
  ] },
  { text: `Lord, look my way and show mercy: {{pcm}}; {{yo}}. {{he}}—{{de}}. You do that for people who love your name; please remember me too, for real. {{jam}}.`, sw: [
    ['pcm','look me show mercy like your lovers','look on me with the mercy you show those who love you'], ['yo','wo mí ṣàánú bí o ti ń ṣe fún olùfẹ́ orúkọ rẹ','look on me mercifully as for those who love your name'], ['he','peneh elai vechoneni khmishpat leohavei shemekha','turn toward me and have mercy as is your custom for those who love your name'], ['de','erweise mir deine gewohnte Gnade','show me your customary grace'], ['jam','Show mi mercy like yuh show yuh lovers','show me mercy as you show those who love you'],
  ] },
  { text: `Set my steps to the beat of your word: {{pcm}}; {{yo}}. {{he}}—{{de}}. Sin in the driver's seat over me? That's not the vibe, God. {{fr}}.`, sw: [
    ['pcm','make my steps follow your word no sin rule','guide my steps by your word and let no sin rule'], ['yo','fi ọ̀rọ̀ rẹ tọ́ ìgbésẹ̀ mi má jẹ́ kí ẹ̀ṣẹ̀ jọba','guide my steps by your word; let no sin reign'], ['he','peamai hachen beimratekha veal tashlet bi kol aven','establish my steps in your word; let no iniquity rule over me'], ['de','lass keine Schuld über mich herrschen','let no sin rule over me'], ['fr','qu’aucun mal ne me domine','let no evil dominate me'],
  ] },
  { text: `God, break the grip of people who oppress me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Free me to keep your precepts, please, for real. {{ig}}.`, sw: [
    ['pcm','save me from people wey dey oppress','rescue me from people who oppress'], ['yo','gbà mí kúrò lọ́wọ́ ìnilára ènìyàn','deliver me from human oppression'], ['he','pedeni meoshek adam veeshmerah pikkudeikha','redeem me from human oppression and I will keep your precepts'], ['de','ich werde deine Gebote bewahren','I will keep your commands'], ['ig','zọpụta m n’aka mmegbu mmadụ','deliver me from human oppression'],
  ] },
  { text: `Let your face shine on your servant, Lord: {{pcm}}; {{yo}}. {{he}}—{{de}}. And keep teaching me your statutes, for real. {{ha}}.`, sw: [
    ['pcm','make your face shine on your servant','let your face shine on your servant'], ['yo','jẹ́ kí ojú rẹ tàn sórí ìránṣẹ́ rẹ','let your face shine on your servant'], ['he','paneikha haer beavdekha vechukkeikha lamdeni','make your face shine on your servant and teach me your statutes'], ['de','lehre mich deine Satzungen','teach me your statutes'], ['ha','ka koya mini dokokinka','teach me your statutes'],
  ] },
  { text: `My eyes are pouring rivers of tears: {{pcm}}; {{yo}}. {{he}}—{{de}}. People keep breaking your law, and it cuts deep, seriously. {{jam}}.`, sw: [
    ['pcm','tears dey flow cause dem no keep your law','tears flow because they do not keep your law'], ['yo','omijé ń ṣàn nítorí wọn kò pa òfin rẹ mọ́','tears flow because they do not keep your law'], ['he','palgei mayim yardu einai al lo shamru toratekha','streams of water run from my eyes because they do not keep your law'], ['de','sie halten dein Gesetz nicht','they do not keep your law'], ['jam','Tears run cause dem break yuh law','tears flow because they break your law'],
  ] },
  // Tsadi — verses 137–144
  { text: `You are righteous all the way, Lord: {{pcm}}; {{yo}}. {{he}}—{{de}}. Every judgment you hand down stands straight, no cap. {{fr}}.`, sw: [
    ['pcm','God you righteous your judgments straight','God, you are righteous and your judgments are upright'], ['yo','Olúwa ìwọ jẹ́ olódodo ìdájọ́ rẹ tọ́','LORD, you are righteous and your judgments are upright'], ['he','tzaddik atah Adonai veyashar mishpatekha','you are righteous, LORD, and your judgments are upright'], ['de','deine Urteile sind völlig gerecht','your judgments are entirely righteous'], ['fr','tes jugements sont justes','your judgments are right'],
  ] },
  { text: `The testimonies you commanded are right and deeply dependable: {{pcm}}; {{yo}}. {{he}}—{{de}}. God, you gave us truth we can lean on, no cap. {{ig}}.`, sw: [
    ['pcm','your witness dey right and faithful well','your testimonies are righteous and very faithful'], ['yo','ẹ̀rí rẹ jẹ́ òdodo ó sì ṣeé gbẹ́kẹ̀lé','your testimonies are righteous and trustworthy'], ['he','tzivita tzedek edoteikha veemunah meod','you commanded your testimonies in righteousness and great faithfulness'], ['de','deine Zeugnisse sind sehr zuverlässig','your testimonies are very reliable'], ['ig','ama gị ziri ezi ma bụrụ eziokwu','your testimonies are right and true'],
  ] },
  { text: `My zeal burns me up because my enemies act like your words never existed: {{pcm}}; {{yo}}. {{he}}—{{de}}. Their forgetting hurts, for real. {{ha}}.`, sw: [
    ['pcm','my passion burn me cause enemies forget word','my zeal consumes me because enemies forget your word'], ['yo','ìtara mi ń jó mi nítorí ọ̀tá gbàgbé ọ̀rọ̀ rẹ','my zeal burns because enemies forget your word'], ['he','tzimetatni kinati ki shachechu devarekha tzarai','my zeal consumes me because my enemies forget your words'], ['de','meine Feinde vergessen deine Worte','my enemies forget your words'], ['ha','maƙiyana sun manta da maganarka','my enemies have forgotten your word'],
  ] },
  { text: `Your word is pure, through and through: {{pcm}}; {{yo}}. {{he}}—{{de}}. That is why I, your servant, love it, no cap. {{jam}}.`, sw: [
    ['pcm','your word pure well I love am','your word is very pure; I love it'], ['yo','ọ̀rọ̀ rẹ mọ́ gan-an mo fẹ́ràn rẹ','your word is very pure; I love it'], ['he','tzerufah imratekha meod veavdekha ahevah','your word is very pure and your servant loves it'], ['de','dein Wort ist ganz rein','your word is completely pure'], ['jam','Mi love yuh pure word','I love your pure word'],
  ] },
  { text: `They see me as small and treat me with contempt: {{pcm}}; {{yo}}. {{he}}—{{de}}. Still, your precepts have my memory and my heart, for real. {{fr}}.`, sw: [
    ['pcm','dem look me small but I remember rules','they despise me as small but I remember your precepts'], ['yo','mo kéré a sì ń kẹ́gàn mi ṣùgbọ́n mo rántí ìlànà rẹ','I am small and despised but remember your precepts'], ['he','tzaair anokhi venivzeh pikkudeikha lo shachakhti','I am small and despised yet do not forget your precepts'], ['de','deine Gebote vergesse ich nicht','I do not forget your commands'], ['fr','je n’oublie pas tes règles','I do not forget your rules'],
  ] },
  { text: `God, your righteousness never expires: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your law stays true all the way, no cap. {{ig}}.`, sw: [
    ['pcm','your righteousness forever your law true','your righteousness lasts forever and your law is true'], ['yo','òdodo rẹ wà títí láé òfin rẹ jẹ́ òtítọ́','your righteousness lasts forever and your law is truth'], ['he','tzidkatekha tzedek leolam vetoratekha emet','your righteousness is everlasting and your law is truth'], ['de','dein Gesetz ist die Wahrheit','your law is truth'], ['ig','ezi omume gị na-adị ruo mgbe ebighị ebi','your righteousness lasts forever'],
  ] },
  { text: `Trouble and anguish caught up and cornered me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Even here, God, your commands still bring me joy, for real. {{ha}}.`, sw: [
    ['pcm','trouble and pain catch me but your rules sweet','trouble and anguish catch me but your commands delight me'], ['yo','ìpọ́njú àti ìrora dé bá mi ṣùgbọ́n àṣẹ rẹ dùn mọ́ mi','trouble and anguish came on me but your commands delight me'], ['he','tzar umatzok metzauni mitzvotekha shaashuai','trouble and anguish find me; your commands are my delights'], ['de','deine Gebote bleiben meine Freude','your commands remain my joy'], ['ha','umarninka ne farin cikina','your commands are my delight'],
  ] },
  { text: `Your testimonies stay righteous forever: {{pcm}}; {{yo}}. {{he}}—{{de}}. Lord, help me understand them and live, for real. {{jam}}.`, sw: [
    ['pcm','your witness right forever give me sense life','your testimonies are righteous forever; give understanding and life'], ['yo','ẹ̀rí rẹ jẹ́ òdodo títí láé fún mi ní òye kí n lè wà láàyè','your testimonies are righteous forever; give me understanding to live'], ['he','tzedek edoteikha leolam havineni veechyeh','your testimonies are righteous forever; give me understanding and I shall live'], ['de','gib mir Einsicht und Leben','give me understanding and life'], ['jam','Gimme sense so mi can live','give me understanding so I can live'],
  ] },
  // Qoph — verses 145–152
  { text: `LORD, I called out with my whole heart: {{pcm}}; {{yo}}. {{he}}—{{de}}. Hear me; I'm ready to keep your statutes, for real. {{fr}}.`, sw: [
    ['pcm','I cry full heart hear me I obey','I cry with my whole heart; hear me and I will obey'], ['yo','mo fi gbogbo ọkàn mi ké pè ọ gbọ́ mi','I cry to you with my whole heart; hear me'], ['he','karati vekhol lev aneni Adonai chukkeikha etzora','I cry with all my heart; answer me, LORD, and I will keep your statutes'], ['de','deine Satzungen will ich bewahren','I will keep your statutes'], ['fr','écoute-moi et je garderai tes règles','hear me and I will keep your statutes'],
  ] },
  { text: `Again I cried to you, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. Save me; I'll hold tight to your testimonies, no cap. {{ig}}.`, sw: [
    ['pcm','I call you save me I keep witness','I call you to save me; I will keep your testimonies'], ['yo','mo ké pè ọ gbà mí kí n pa ẹ̀rí rẹ mọ́','I cry to you; save me so I may keep your testimonies'], ['he','karatikha hoshieni veeshmerah edoteikha','I cry to you; save me and I will keep your testimonies'], ['de','ich bewahre deine Zeugnisse','I keep your testimonies'], ['ig','zọpụta m ka m debe ama gị','save me so I may keep your testimonies'],
  ] },
  { text: `Before dawn even showed up, my cry was already out: {{pcm}}; {{yo}}. {{he}}—{{de}}. My hope stayed anchored in your word, for real. {{ha}}.`, sw: [
    ['pcm','before day break I cry trust your word','before daybreak I cry and trust your word'], ['yo','kí òwúrọ̀ tó mọ́ mo ké pè ọ mo gbẹ́kẹ̀lé ọ̀rọ̀ rẹ','before dawn I cry to you and trust your word'], ['he','kiddamti vaneshef vaashaveah lidvarekha yichalti','I rise before dawn and cry; I hope in your word'], ['de','auf dein Wort hoffe ich','I hope in your word'], ['ha','ina dogara ga maganarka','I hope in your word'],
  ] },
  { text: `My eyes stayed awake before the night watches: {{pcm}}; {{yo}}. {{he}}—{{de}}. I wanted that time to sit with your word, for real. {{jam}}.`, sw: [
    ['pcm','my eyes wake early for night watch word','my eyes wake before the night watches to ponder your word'], ['yo','ojú mi ṣí ṣáájú ìṣọ́ alẹ́ kí n ronú ọ̀rọ̀ rẹ','my eyes open before the night watch to ponder your word'], ['he','kiddemu einai ashmurot lasuach beimratekha','my eyes anticipate the watches to meditate on your word'], ['de','ich denke nachts über dein Wort nach','I meditate on your word at night'], ['jam','Mi stay wake fi ponder yuh word','I stay awake to ponder your word'],
  ] },
  { text: `Lord, hear my voice through your loyal love: {{pcm}}; {{yo}}. {{he}}—{{de}}. By your just judgment, breathe life into me, seriously. {{fr}}.`, sw: [
    ['pcm','hear my voice for your love give life','hear my voice in your love and give me life'], ['yo','gbọ́ ohùn mi nínú ìfẹ́ rẹ fún mi ní ìyè','hear my voice in your love; give me life'], ['he','koli shima khechasdekha Adonai khmishpatekha chayeni','hear my voice according to your lovingkindness; LORD revive me according to your judgment'], ['de','belebe mich nach deinem Urteil','revive me according to your judgment'], ['fr','entends ma voix par ta bonté','hear my voice through your goodness'],
  ] },
  { text: `People chasing evil are getting close to me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your law stays miles from them, no cap. {{ig}}.`, sw: [
    ['pcm','evil chasers dey near but far from law','those pursuing evil draw near but are far from the law'], ['yo','àwọn tó ń lépa ibi súnmọ́ ṣùgbọ́n wọ́n jìnnà sí òfin rẹ','those pursuing evil draw near but are far from your law'], ['he','karvu rodfei zimah mitoratekha rachaku','pursuers of mischief draw near; they are far from your law'], ['de','sie sind fern von deinem Gesetz','they are far from your law'], ['ig','ha nọ ebe dị anya n’iwu gị','they are far from your law'],
  ] },
  { text: `But you are close to me, Lord: {{pcm}}; {{yo}}. {{he}}—{{de}}. And every command you give is truth, no cap. {{ha}}.`, sw: [
    ['pcm','God you dey near all your rules true','God, you are near and all your commands are true'], ['yo','Olúwa ìwọ súnmọ́ gbogbo àṣẹ rẹ jẹ́ òtítọ́','LORD, you are near and all your commands are true'], ['he','karov atah Adonai vekhol mitzvotekha emet','you are near, LORD, and all your commands are truth'], ['de','alle deine Gebote sind Wahrheit','all your commands are truth'], ['ha','duk umarninka gaskiya ne','all your commands are true'],
  ] },
  { text: `Long ago I learned the foundation under your testimonies: {{pcm}}; {{yo}}. {{he}}—{{de}}. You set them there forever, no cap. {{jam}}.`, sw: [
    ['pcm','long time I know your witness last forever','I have long known your testimonies last forever'], ['yo','láti ìgbà pípẹ́ ni mo ti mọ̀ pé ẹ̀rí rẹ dúró títí láé','I have known for long that your testimonies endure forever'], ['he','kedem yadati meedoteikha ki leolam yesadtam','long ago I knew your testimonies were founded forever'], ['de','du hast sie für immer gegründet','you established them forever'], ['jam','Long time mi know dem last forever','I have long known they last forever'],
  ] },
  // Resh — verses 153–160
  { text: `Lord, see this affliction and pull me out: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your law has not left my memory, for real. {{fr}}.`, sw: [
    ['pcm','see my trouble rescue me I remember law','see my trouble, rescue me; I remember your law'], ['yo','wo ìpọ́njú mi gbà mí mo rántí òfin rẹ','see my affliction, deliver me; I remember your law'], ['he','reeh onyi vechaltzeni ki toratekha lo shachakhti','see my affliction and deliver me, for I do not forget your law'], ['de','ich vergesse dein Gesetz nicht','I do not forget your law'], ['fr','délivre-moi de ma détresse','deliver me from my trouble'],
  ] },
  { text: `God, take up my case and fight for me: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your promise can rescue and revive me, for real. {{ig}}.`, sw: [
    ['pcm','fight my case save me give life','plead my cause, save me, give life'], ['yo','gbèjà mí gbà mí fún mi ní ìyè','defend me, deliver me, give me life'], ['he','rivah rivi ugealeni leimratekha chayeni','plead my cause and redeem me; revive me by your word'], ['de','belebe mich nach deinem Wort','revive me according to your word'], ['ig','gbaa m ikpe zọpụta m','plead my case and save me'],
  ] },
  { text: `Salvation stays far from the wicked: {{pcm}}; {{yo}}. {{he}}—{{de}}. They won't even seek your statutes; that's why, no cap. {{ha}}.`, sw: [
    ['pcm','rescue far from bad people dem no seek law','salvation is far from the wicked; they do not seek the law'], ['yo','ìgbàlà jìnnà sí àwọn búburú wọn kò wá òfin rẹ','salvation is far from the wicked who do not seek your statutes'], ['he','rachok mereshaim yeshuah ki chukkeikha lo darashu','salvation is far from the wicked because they do not seek your statutes'], ['de','sie suchen deine Satzungen nicht','they do not seek your statutes'], ['ha','ba sa neman dokokinka','they do not seek your statutes'],
  ] },
  { text: `Lord, your tender mercies go so far: {{pcm}}; {{yo}}. {{he}}—{{de}}. Let your judgments bring me back to life, for real. {{jam}}.`, sw: [
    ['pcm','your mercy plenty God give me life','your mercies are abundant; God, give me life'], ['yo','àánú rẹ pọ̀ Olúwa fún mi ní ìyè','your mercy is great, LORD; give me life'], ['he','rachameikha rabim Adonai khmishpatekha chayeni','your mercies are many, LORD; revive me according to your judgments'], ['de','belebe mich nach deinen Urteilen','revive me according to your judgments'], ['jam','Yuh mercy nuff gimme life','your mercy is abundant; give me life'],
  ] },
  { text: `So many people are hunting me, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. Still, I won't turn away from your testimonies, no cap. {{fr}}.`, sw: [
    ['pcm','many enemies chase me I no turn','many enemies pursue me; I do not turn'], ['yo','ọ̀pọ̀ ọ̀tá ń lé mi ṣùgbọ́n mi ò yà','many enemies pursue me, but I do not depart'], ['he','rabim rodfai vetzarai meedoteikha lo natiti','my persecutors and enemies are many; I do not turn from your testimonies'], ['de','von deinen Zeugnissen weiche ich nicht','I do not depart from your testimonies'], ['fr','je garde toujours tes témoignages','I still keep your testimonies'],
  ] },
  { text: `I saw the faithless break your word, and it turned my stomach: {{pcm}}; {{yo}}. {{he}}—{{de}}. Their betrayal grieves me, seriously. {{ig}}.`, sw: [
    ['pcm','I see traitors break word I feel pain','I see the treacherous breaking your word and grieve'], ['yo','mo rí àwọn aláìgbọ́ràn inú mi bàjẹ́','I saw the disobedient and was grieved'], ['he','raiti vogdim vaetkotata asher imratekha lo shamaru','I saw the treacherous and was grieved because they did not keep your word'], ['de','sie haben dein Wort nicht bewahrt','they have not kept your word'], ['ig','ha edebeghị okwu gị','they have not kept your word'],
  ] },
  { text: `Lord, look at how deeply I love your precepts: {{pcm}}; {{yo}}. {{he}}—{{de}}. Let your loyal love bring me back to life, for real. {{ha}}.`, sw: [
    ['pcm','see how I love your rules give me life','see how I love your precepts; give me life'], ['yo','wo bí mo ṣe fẹ́ ìlànà rẹ fún mi ní ìyè','see how I love your precepts; give me life'], ['he','reeh ki pikkudeikha ahavti Adonai khechasdekha chayeni','see that I love your precepts; LORD revive me according to your lovingkindness'], ['de','belebe mich nach deiner Güte','revive me according to your kindness'], ['ha','ka rayar da ni saboda ƙaunarka','revive me because of your love'],
  ] },
  { text: `Your word has been truth from its first breath: {{pcm}}; {{yo}}. {{he}}—{{de}}. Every righteous judgment you make lasts forever, no cap. {{jam}}.`, sw: [
    ['pcm','your word true from start right judgments forever','your word is true from the beginning; right judgments last forever'], ['yo','ọ̀rọ̀ rẹ jẹ́ òtítọ́ láti ìbẹ̀rẹ̀ ìdájọ́ rẹ dúró títí láé','your word is true from the start; your judgments last forever'], ['he','rosh devarekha emet uleolam kol mishpat tzidkekha','the beginning of your word is truth and every righteous judgment endures forever'], ['de','deine gerechten Urteile gelten für immer','your righteous judgments last forever'], ['jam','Yuh true word an judgement last forever','your true word and judgments last forever'],
  ] },
  // Shin — verses 161–168
  { text: `Princes came after me for no reason: {{pcm}}; {{yo}}. {{he}}—{{de}}. Yet your word, not their power, makes my heart tremble, seriously. {{fr}}.`, sw: [
    ['pcm','big rulers chase me for nothing','powerful rulers persecute me without cause'], ['yo','àwọn ọmọ aládé ń lé mi láìní ẹ̀sùn','princes persecute me without cause'], ['he','sarim redafuni chinnam umidvarekha pachad libi','princes persecute me without cause, but my heart fears your word'], ['de','mein Herz achtet dein Wort','my heart reveres your word'], ['fr','mon cœur respecte ta parole','my heart reveres your word'],
  ] },
  { text: `Your word gives me the joy of somebody who just found a huge treasure: {{pcm}}; {{yo}}. {{he}}—{{de}}. I am celebrating this find, for real. {{ig}}.`, sw: [
    ['pcm','your word make me happy like big treasure','your word delights me like finding great treasure'], ['yo','ọ̀rọ̀ rẹ dùn mọ́ mi bí ohun ìṣúra ńlá','your word delights me like a great treasure'], ['he','sas anokhi al imratekha kemotzei shalal rav','I rejoice over your word like one finding great spoil'], ['de','ich freue mich wie über reiche Beute','I rejoice as over great spoil'], ['ig','okwu gị na-enye m nnukwu ọṅụ','your word gives me great joy'],
  ] },
  { text: `Lies? I hate them down to my bones: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your law has my love instead, no cap. {{ha}}.`, sw: [
    ['pcm','lies dey vex me your law I love','I hate lies and love your law'], ['yo','mo kórìíra irọ́ mo fẹ́ òfin rẹ','I hate lies and love your law'], ['he','sheker saneti vaataevah toratekha ahavti','I hate and abhor falsehood; I love your law'], ['de','dein Gesetz liebe ich sehr','I love your law dearly'], ['ha','ina ƙin ƙarya ina son dokarka','I hate lies and love your law'],
  ] },
  { text: `Seven times a day I praise you, God: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your righteous judgments keep drawing it out, for real. {{jam}}.`, sw: [
    ['pcm','seven times each day I praise you','I praise you seven times a day'], ['yo','ìgbà méje lójúmọ́ ni mo yin ọ','I praise you seven times daily'], ['he','sheva bayom hillaltikha al mishpetei tzidkekha','seven times a day I praise you for your righteous judgments'], ['de','wegen deiner gerechten Urteile lobe ich dich','I praise you for your righteous judgments'], ['jam','Seven time a day mi praise yuh','seven times a day I praise you'],
  ] },
  { text: `Those who love your law get deep peace: {{pcm}}; {{yo}}. {{he}}—{{de}}. Nothing makes them stumble off the road, no cap. {{fr}}.`, sw: [
    ['pcm','people wey love law get big peace','those who love the law have great peace'], ['yo','àwọn olùfẹ́ òfin rẹ ní àlàáfíà púpọ̀','lovers of your law have great peace'], ['he','shalom rav leohavei toratekha veein lamo mikhshol','great peace belongs to those who love your law; nothing causes them to stumble'], ['de','nichts bringt sie zu Fall','nothing causes them to stumble'], ['fr','rien ne les fera tomber','nothing will make them fall'],
  ] },
  { text: `Lord, I'm still waiting for your rescue: {{pcm}}; {{yo}}. {{he}}—{{de}}. I'm doing what your commands say while I wait, for real. {{ig}}.`, sw: [
    ['pcm','God I hope your rescue and obey rules','God, I hope for your salvation and obey your commands'], ['yo','Olúwa mo dúró de ìgbàlà rẹ mo pa àṣẹ rẹ mọ́','LORD, I await your salvation and keep your commands'], ['he','sibarti lishuatekha Adonai umitzvotekha asiti','I hope for your salvation, LORD, and do your commands'], ['de','deine Gebote habe ich befolgt','I have obeyed your commands'], ['ig','emewo m ihe iwu gị kwuru','I have done what your commands say'],
  ] },
  { text: `My soul guards your testimonies close: {{pcm}}; {{yo}}. {{he}}—{{de}}. I love them so much, God, for real. {{ha}}.`, sw: [
    ['pcm','my soul keep witness I love am plenty','my soul keeps the testimonies and loves them greatly'], ['yo','ọkàn mi pa ẹ̀rí rẹ mọ́ mo fẹ́ràn wọn púpọ̀','my soul keeps your testimonies and loves them deeply'], ['he','shamrah nafshi edoteikha vaohavem meod','my soul keeps your testimonies and loves them exceedingly'], ['de','ich liebe sie von ganzem Herzen','I love them wholeheartedly'], ['ha','ina ƙaunar shaidunka ƙwarai','I love your testimonies greatly'],
  ] },
  { text: `I have kept your precepts and your testimonies: {{pcm}}; {{yo}}. {{he}}—{{de}}. Every step I take is already in your sight, no cap. {{jam}}.`, sw: [
    ['pcm','I keep your rules all my road before you','I keep your rules; all my ways are before you'], ['yo','mo pa ìlànà rẹ mọ́ gbogbo ọ̀nà mi wà níwájú rẹ','I keep your precepts; all my ways are before you'], ['he','shamarti pikkudeikha veedoteikha ki kol derakhai negdekha','I keep your precepts and testimonies; all my ways are before you'], ['de','alle meine Wege liegen vor dir','all my ways lie before you'], ['jam','All mi road deh before yuh','all my ways are before you'],
  ] },
  // Tav — verses 169–176
  { text: `Lord, let this cry get all the way to you: {{pcm}}; {{yo}}. {{he}}—{{de}}. Give me understanding like your word promises, for real. {{fr}}.`, sw: [
    ['pcm','make my cry reach you give me sense','let my cry reach you; give me understanding'], ['yo','jẹ́ kí igbe mi dé ọ̀dọ̀ rẹ fún mi ní òye','let my cry come to you; give me understanding'], ['he','tikrav rinati lefaneikha Adonai kidvarekha havineni','let my cry come before you, LORD; give me understanding according to your word'], ['de','gib mir Einsicht nach deinem Wort','give me understanding according to your word'], ['fr','entends mon cri et instruis-moi','hear my cry and teach me'],
  ] },
  { text: `God, my plea is at your door: {{pcm}}; {{yo}}. {{he}}—{{de}}. Please deliver me the way your word says, for real. {{ig}}.`, sw: [
    ['pcm','make my plea reach you rescue me','let my plea reach you; rescue me'], ['yo','jẹ́ kí ẹ̀bẹ̀ mi dé ọ̀dọ̀ rẹ gbà mí','let my plea come to you; deliver me'], ['he','tavo techinati lefaneikha keimratekha hatzileni','let my supplication come before you; deliver me according to your word'], ['de','rette mich nach deinem Wort','rescue me according to your word'], ['ig','nụ arịrịọ m ma zọpụta m','hear my plea and save me'],
  ] },
  { text: `Lord, praise is spilling from my lips: {{pcm}}; {{yo}}. {{he}}—{{de}}. You're teaching me your statutes, and I mean this praise, for real. {{ha}}.`, sw: [
    ['pcm','my mouth go praise when you teach law','my mouth will praise when you teach me statutes'], ['yo','ète mi yóò yin ọ nígbà tí o kọ́ mi ní òfin','my lips will praise when you teach me statutes'], ['he','tabana sefatai tehilah ki telamdeni chukkeikha','my lips will pour out praise when you teach me your statutes'], ['de','du lehrst mich deine Satzungen','you teach me your statutes'], ['ha','ka koya mini dokokinka','teach me your statutes'],
  ] },
  { text: `My tongue will sing your word out loud: {{pcm}}; {{yo}}. {{he}}—{{de}}. Every command you give is righteous, no cap. {{jam}}.`, sw: [
    ['pcm','my tongue go sing your word all rules right','my tongue sings your word; every command is right'], ['yo','ahọ́n mi yóò kọ ọ̀rọ̀ rẹ gbogbo àṣẹ rẹ jẹ́ òdodo','my tongue sings your word; all your commands are righteous'], ['he','taan leshoni imratekha ki kol mitzvotekha tzedek','my tongue speaks your word because all your commands are righteous'], ['de','alle deine Gebote sind gerecht','all your commands are righteous'], ['jam','Mi tongue sing yuh righteous word','my tongue sings your righteous word'],
  ] },
  { text: `God, reach out your hand and help me: {{pcm}}; {{yo}}. {{he}}—{{de}}. I chose your precepts as my road, for real. {{fr}}.`, sw: [
    ['pcm','your hand help me I choose your rules','your hand helps me; I choose your precepts'], ['yo','jẹ́ kí ọwọ́ rẹ ràn mí lọ́wọ́ mo yan ìlànà rẹ','let your hand help me; I chose your precepts'], ['he','tehi yadekha leezreni ki pikkudeikha bacharti','let your hand help me for I chose your precepts'], ['de','ich habe deine Gebote erwählt','I have chosen your commands'], ['fr','j’ai choisi tes règles','I have chosen your precepts'],
  ] },
  { text: `Lord, I long for your rescue: {{pcm}}; {{yo}}. {{he}}—{{de}}. Your law still brings me delight, for real. {{ig}}.`, sw: [
    ['pcm','I long for your rescue your law sweet','I long for your salvation; your law delights me'], ['yo','mo ń fẹ́ ìgbàlà rẹ òfin rẹ sì dùn mọ́ mi','I long for your salvation and delight in your law'], ['he','taavti lishuatekha Adonai vetoratekha shaashuai','I long for your salvation, LORD; your law is my delight'], ['de','dein Gesetz ist meine Freude','your law is my joy'], ['ig','iwu gị bụ ọṅụ m','your law is my delight'],
  ] },
  { text: `God, let my soul live and keep praising you: {{pcm}}; {{yo}}. {{he}}—{{de}}. Send your judgments to help me, for real. {{ha}}.`, sw: [
    ['pcm','make my soul live praise you judgments help','let my soul live and praise you; let your judgments help'], ['yo','jẹ́ kí ọkàn mi wà láàyè kí ó yin ọ','let my soul live so it may praise you'], ['he','techi nafshi utehalelleka umishpatekha yaazruni','let my soul live and praise you; let your judgments help me'], ['de','deine Urteile sollen mir helfen','let your judgments help me'], ['ha','hukunce-hukuncenka su taimake ni','let your judgments help me'],
  ] },
  { text: `I wandered like a sheep gone missing: {{pcm}}; {{yo}}. {{he}}—{{de}}. Lord, come find your servant; your commands are still in my heart, seriously. {{jam}}.`, sw: [
    ['pcm','I stray like lost sheep come find me','I strayed like a lost sheep; come find me'], ['yo','mo ṣìnà bí àgùntàn tó sọnù wá mi','I strayed like a lost sheep; seek me'], ['he','taaiti keseh oved bakesh avdekha ki mitzvotekha lo shachakhti','I strayed like a lost sheep; seek your servant, for I do not forget your commands'], ['de','deine Gebote habe ich nicht vergessen','I have not forgotten your commands'], ['jam','Find yuh servant mi nuh forget yuh rules','find your servant; I do not forget your commands'],
  ] },
];

if (rows.length !== 176) throw new Error(`Psalm 119 remains incomplete: ${rows.length}/176 verses`);
writePsalmsDraft(119, rows, 'saved bible.zip Psalm 119 (176 verses)');
