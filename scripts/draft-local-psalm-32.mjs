import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{de}}—{{pcm}}; {{yo}}. {{he}}. For real, what a weight lifted for the forgiven one. {{fr}}.`, sw: [
    ['pcm','God forgive person wrong now','God forgives a person’s wrongdoing'],
    ['yo','ẹ̀ṣẹ̀ rẹ ti bo','his sin is covered'],
    ['de','glücklich ist der Vergebene','blessed is the forgiven one'],
    ['he','ashrei nesui fesha kesui chataah','blessed is one whose transgression is forgiven and sin covered'],
    ['fr','heureux celui dont le péché est pardonné','happy is one whose sin is forgiven'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}—{{he}}. No cap, no deceit is hiding inside that spirit. {{ig}}; {{jam}}.`, sw: [
    ['pcm','God no count guilt for am','God does not count guilt against him'],
    ['yo','ọkàn rẹ kò ní ẹ̀tàn','his spirit has no deceit'],
    ['de','der HERR rechnet keine Schuld an','the LORD counts no guilt'],
    ['he','veein berucho remiyah Adonai','in his spirit there is no deceit, LORD'],
    ['ig','Onyenweanyị anaghị agụ onye eziokwu ikpe','the LORD does not count guilt against an honest one'],
    ['jam','God nah count guilt when spirit honest','God does not count guilt when the spirit is honest'],
  ] },
  { text: `When {{pcm}}, {{he}}. {{yo}}, {{de}}—seriously, silence wore me down. {{ha}}.`, sw: [
    ['pcm','I keep quiet about sin','I kept silent about sin'],
    ['yo','egungun mi ń rẹ̀','my bones wear away'],
    ['de','mein Stöhnen dauerte den ganzen Tag','my groaning lasted all day'],
    ['he','ki hecherashti balu atzamai','when I kept silent my bones wore away'],
    ['ha','na yi shiru ƙasusuwana suka gaji','I was silent; my bones grew weary'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}} {{de}}—Selah, for real, I felt dried out like summer ground. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God hand heavy day night','God’s hand weighed on me day and night'],
    ['yo','agbára mi gbẹ bí ooru','my strength dried like heat'],
    ['de','wie in sommerlicher Dürre','as in a summer drought'],
    ['he','yomam valaylah tikhbad yadekha','day and night your hand weighed heavily'],
    ['fr','ma force séchait comme en été','my strength dried like in summer'],
    ['jam','Mi strength dry up like summer ground','my strength dried like summer ground'],
  ] },
  { text: `{{pcm}}; {{he}}. I said I would confess my rebellion to the LORD; {{yo}}. Then {{de}}—Selah, no cap, you forgave. {{ig}}; {{es}}.`, sw: [
    ['pcm','I confess sin no hide am','I confess my sin and do not hide it'],
    ['yo','mo jẹ́wọ́ ẹ̀ṣẹ̀ mi','I acknowledge my sin'],
    ['de','du vergabst meine Schuld','you forgave my guilt'],
    ['he','chatati odiekha vaavoni lo khisiti','I acknowledged my sin and did not hide my guilt'],
    ['ig','ekwupụtara m mmehie m ị gbaghaara m','I confessed my sin; you forgave me'],
    ['es','confesé mi pecado y me perdonaste','I confessed my sin and you forgave me'],
  ] },
  { text: `{{pcm}}; {{de}}. {{he}}; {{yo}}—for real, even a surge of great waters won't reach them. {{ha}}.`, sw: [
    ['pcm','faithful people pray God while found','faithful people pray to God while he may be found'],
    ['yo','omi púpọ̀ kò dé wọn','great waters do not reach them'],
    ['de','solange du zu finden bist','while you may be found'],
    ['he','yitpalel kol chasid elekha','every faithful one prays to you'],
    ['ha','masu aminci su yi addu’a ruwa ba zai kai su ba','the faithful pray; water will not reach them'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—Selah, no cap, songs of rescue wrap round me. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God na my hiding place','God is my hiding place'],
    ['yo','o pa mí mọ́ lọ́wọ́ ìpọ́njú','you preserve me from trouble'],
    ['de','Lieder der Rettung umgeben mich','songs of deliverance surround me'],
    ['he','atah seter li titzreni','you are my hiding place; you preserve me'],
    ['fr','tu es mon refuge dans la détresse','you are my refuge in distress'],
    ['jam','Yuh hide mi surround mi wid rescue song','you hide me and surround me with rescue songs'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the guidance stays close and watchful. {{ig}}.`, sw: [
    ['pcm','I go teach you road','I will teach you the road'],
    ['yo','mo ń tọ́ ọ lọ','I guide you along'],
    ['de','mein Auge bleibt auf dir','my eye stays on you'],
    ['he','askilekha veorekha bederekh zu telekh','I will instruct and teach you the way to go'],
    ['ig','aga m akụziri gị ụzọ ị ga eso','I will teach you the way to follow'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—don't make guidance a wrestling match, let's be real. {{ha}}.`, sw: [
    ['pcm','no be stubborn like mule','do not be stubborn like a mule'],
    ['yo','ẹṣin kò ní òye','the horse has no understanding'],
    ['de','Zaum und Zügel halten sie','bit and bridle restrain them'],
    ['he','al tihyu kesus kefered','do not be like horse or mule'],
    ['ha','kar ku zama kamar alfadari marar fahimta','do not be like a mule without understanding'],
  ] },
  { text: `{{pcm}}; {{he}}. But {{de}}, {{yo}}—mercy wraps the one who trusts the LORD, no cap. {{fr}}; {{jam}}.`, sw: [
    ['pcm','bad people get plenty sorrow','the wicked receive many sorrows'],
    ['yo','àánú yí olùgbàgbọ́ ká','mercy surrounds the one who trusts'],
    ['de','wer dem HERRN vertraut','whoever trusts the LORD'],
    ['he','rabim makhovim larasha chesed yesovevenu','many sorrows belong to the wicked; mercy surrounds him'],
    ['fr','la bonté entoure celui qui espère','mercy surrounds one who hopes'],
    ['jam','Mercy surround dem weh trust di LORD','mercy surrounds those who trust the LORD'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, every upright heart, let joy out. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','righteous people shout joy loud','righteous people shout joy aloud'],
    ['yo','ẹ yọ̀ nínú Olúwa','rejoice in the LORD'],
    ['de','ihr Aufrichtigen jubelt laut','you upright ones, shout aloud'],
    ['he','simchu vAdonai vegilu tzadikim','be glad in the LORD, righteous ones'],
    ['ig','ndị ezi omume ṅụrịanụ n’ime Onyenweanyị','righteous ones, rejoice in the LORD'],
    ['ha','masu adalci ku yi murna cikin Ubangiji','righteous ones, rejoice in the LORD'],
    ['sw','wenye haki furahini katika Bwana','righteous ones, rejoice in the LORD'],
  ] },
];

if (rows.length !== 11) throw new Error(`Psalm 32 draft incomplete: ${rows.length}/11 verses`);
writePsalmsDraft(32, rows, 'saved bible.zip Psalm 32 (11 verses)');
