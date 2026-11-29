import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `Mighty man, why flex over evil? {{pcm}}. {{yo}}; {{de}}—God's goodness keeps showing up while your boasting burns out. {{he}}. {{fr}}; {{ha}}.`, sw: [
    ['pcm','why you dey boast for bad','why do you boast about evil'], ['yo','oore Ọlọ́run dúró ní gbogbo ọjọ́','God’s goodness endures all day'], ['de','Gottes Güte bleibt jeden Tag','God’s goodness remains every day'], ['he','mah tithallel beraah hagibor chesed El','why boast in evil mighty man; the mercy of God'], ['fr','la bonté de Dieu demeure','God’s goodness endures'], ['ha','alherin Allah yana nan kullum','God’s goodness endures continually'],
  ] },
  { text: `That tongue of yours? It {{pcm}}—a razor with a plan. {{yo}}; {{de}}. {{he}}—it cuts by deceit, not truth. {{ig}}; {{jam}}.`, sw: [
    ['pcm','dey plan harm with mouth','plans harm with the mouth'], ['yo','ahọ́n rẹ dà bí abẹ́fẹ́lẹ́ mímú','your tongue is like a sharp razor'], ['de','deine Zunge plant zerstörerische Taten','your tongue plans destructive acts'], ['he','havvot tachshov leshonekha ketaar melutash oseh remiyah','your tongue devises ruin like a sharp razor working deceit'], ['ig','ire gị na-eche aghụghọ','your tongue devises deceit'], ['jam','Yuh tongue sharp like razor','your tongue is sharp like a razor'],
  ] },
  { text: `Let's be real: {{pcm}}. {{yo}}; {{de}}—you choose lies over speaking right. {{he}}. Selah. {{fr}}; {{es}}.`, sw: [
    ['pcm','you love bad pass good','you love evil more than good'], ['yo','o fẹ́ irọ́ ju òtítọ́ lọ','you prefer lies to truth'], ['de','du liebst Lügen mehr als Recht','you love lies more than righteousness'], ['he','ahavta ra mitov sheker midabber tzedek','you loved evil more than good, lying more than speaking righteousness'], ['fr','tu préfères le mal au bien','you prefer evil to good'], ['es','amas la mentira más que la justicia','you love lies more than righteousness'],
  ] },
  { text: `You don't just slip up: {{pcm}}. {{yo}}; {{de}}—you love words that swallow people whole. {{he}}. {{ig}}; {{ha}}.`, sw: [
    ['pcm','you love words wey destroy','you love words that destroy'], ['yo','ahọ́n ẹ̀tàn ń jẹ ènìyàn run','a deceitful tongue ruins people'], ['de','du liebst alle vernichtenden Worte','you love all devouring words'], ['he','ahavta kol divrei vala leshon mirmat','you love all devouring words, a deceitful tongue'], ['ig','ị hụrụ okwu mbibi n’anya','you love destructive words'], ['ha','kana son kalmomi masu hallaka','you love destructive words'],
  ] },
  { text: `And God's answer is severe: {{pcm}}. {{yo}}; {{de}}—he pulls you from your home and roots you from the living land. {{he}}. Selah. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God go break you forever','God will destroy you forever'], ['yo','yóò fa ọ kúrò ní ilé rẹ','he will pull you from your dwelling'], ['de','er reißt dich aus dem Land','he uproots you from the land'], ['he','gam El yitatztzekha lanetzach yishachakha meohel','God will destroy you forever and pluck you from your tent'], ['fr','il te déracine des vivants','he uproots you from the living'], ['jam','Him pull yuh from yuh tent','he pulls you from your tent'],
  ] },
  { text: `The righteous {{pcm}}, then {{yo}}. {{de}}—they laugh at the fall, {{he}}. That response is written here, even if it stings. {{ig}}; {{sw}}.`, sw: [
    ['pcm','go see and fear well','will see and fear'], ['yo','wọ́n yóò rẹ́rìn-ín sí i','they will laugh at him'], ['de','die Gerechten sehen und erschrecken','the righteous see and fear'], ['he','veyiru tzadikim veyirau vealav yischaku','the righteous see, fear, and laugh at him'], ['ig','ndị ezi omume ga-ahụ ya','the righteous will see it'], ['sw','wenye haki watamcheka','the righteous will laugh at him'],
  ] },
  { text: `They say, “Look at that man: {{pcm}}. {{yo}}; {{de}}—wealth was his whole plan, and wickedness his strength. {{he}}.” {{fr}}; {{ha}}.`, sw: [
    ['pcm','im no make God im strength','he did not make God his strength'], ['yo','ó gbẹ́kẹ̀lé ọ̀pọ̀ ọrọ̀ rẹ','he trusted his abundant wealth'], ['de','er stärkte sich durch Bosheit','he strengthened himself through wickedness'], ['he','hineh hagever lo yasim Elohim mauzo','behold the man who did not make God his stronghold'], ['fr','il comptait sur ses richesses','he relied on his riches'], ['ha','ya dogara ga yawan dukiyarsa','he trusted his abundant wealth'],
  ] },
  { text: `Me? I stand {{pcm}} in God's house, green and alive. {{yo}}; {{de}}—my roots are in his mercy forever, {{he}}. {{ig}}; {{jam}}.`, sw: [
    ['pcm','like green olive tree there','like a green olive tree there'], ['yo','ní ilé Ọlọ́run ni mo wà','I am in the house of God'], ['de','ich vertraue ewig seiner Güte','I trust his goodness forever'], ['he','vaani kezayit raanan beveit Elohim batachti bechesed Elohim','but I am like a green olive tree in God’s house and trust his mercy'], ['ig','atụkwasịrị m obi n’ebere Chineke','I trust in God’s mercy'], ['jam','Mi trust God mercy fi eva','I trust God’s mercy forever'],
  ] },
  { text: `God, {{pcm}} for what you did; {{yo}}. {{de}}—your name is good before your faithful people, {{he}}. I'm waiting on that name, for real. {{ha}}; {{jam}}.`, sw: [
    ['pcm','I go praise you forever','I will praise you forever'], ['yo','mo ń dúró de orúkọ rẹ','I wait for your name'], ['de','dein Name ist vor Treuen gut','your name is good before the faithful'], ['he','odekha leolam ki asita vaakaveh shimkha ki tov','I will thank you forever for what you have done and wait for your good name'], ['ha','sunanka mai kyau ne a gabansu','your name is good before them'], ['jam','Mi wait pon yuh good name','I wait upon your good name'],
  ] },
];

if (rows.length !== 9) throw new Error(`Psalm 52 draft incomplete: ${rows.length}/9 verses`);
writePsalmsDraft(52, rows, 'saved local Psalm 52 (9 verses)');
