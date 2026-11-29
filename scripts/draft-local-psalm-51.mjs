import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, I'm here with no cover story: {{pcm}}. {{yo}}; {{de}}. {{he}}—please wipe my rebellion clean, for real. {{fr}}.`, sw: [
    ['pcm','abeg show me your mercy','please show me your mercy'], ['yo','àánú rẹ pọ̀ ju ẹ̀ṣẹ̀ mi lọ','your compassion exceeds my sin'], ['de','tilg meine Übertretungen aus','blot out my transgressions'], ['he','chaneni Elohim kechasdekha kerov rachamekha','be gracious to me God according to your mercy and compassion'], ['fr','efface mes fautes par ta bonté','erase my faults through your kindness'],
  ] },
  { text: `Don't just rinse the surface—{{pcm}}. {{yo}}; {{de}}. {{he}}—God, wash the wrong right out of me. {{ig}}.`, sw: [
    ['pcm','wash me well from wrong','wash me thoroughly from wrongdoing'], ['yo','wẹ̀ mí mọ́ kúrò nínú ẹ̀ṣẹ̀','wash me clean of sin'], ['de','reinige mich von meiner Schuld','cleanse me from my guilt'], ['he','harbeh kabbeseni meavoni umichatati tahareni','wash me much from my iniquity and cleanse me from my sin'], ['ig','sachapụ m mmehie m niile','wash away all my sin'],
  ] },
  { text: `I won't pretend I forgot: {{pcm}}. {{yo}} all the time; {{de}}, {{he}}. My sin keeps staring back at me. {{ha}}.`, sw: [
    ['pcm','I know wetin I do','I know what I did'], ['yo','ẹ̀ṣẹ̀ mi wà níwájú mi títí','my sin stays before me always'], ['de','meine Schuld steht mir ständig vor Augen','my guilt is always before my eyes'], ['he','ki feshaai ani eda vechatati negdi tamid','for I know my transgressions and my sin is always before me'], ['ha','na san laifina sosai','I know my wrongs well'],
  ] },
  { text: `God, {{pcm}}. {{yo}}; {{de}}. {{he}}—against you alone I have sinned, so your words and judgment stand right. {{jam}}.`, sw: [
    ['pcm','na you I sin against','against you I have sinned'], ['yo','mo ṣe ibi ní ojú rẹ','I did evil in your sight'], ['de','du bist gerecht in deinem Urteil','you are righteous in your judgment'], ['he','lekha levadekha chatati vehara beeneikha asiti','against you alone I sinned and did evil in your sight'], ['jam','Yuh judgement stand right God','your judgment stands right God'],
  ] },
  { text: `This runs deep: {{pcm}}. {{yo}}; {{de}}, {{he}}. The sin story started before my first breath. {{fr}}.`, sw: [
    ['pcm','I born inside sin already','I was born in sin already'], ['yo','nínú ẹ̀ṣẹ̀ ni ìyá mi lóyún mi','in sin my mother conceived me'], ['de','in Schuld wurde ich geboren','I was born in guilt'], ['he','hen beavon cholalti uvchet yechematni imi','behold I was formed in wrong and in sin my mother conceived me'], ['fr','le péché marque mon origine','sin marks my origin'],
  ] },
  { text: `You want truth where nobody else can see—{{pcm}}. {{yo}}; {{de}}. {{he}}—teach wisdom in that hidden place, God. {{ig}}.`, sw: [
    ['pcm','truth for inside my heart','truth within my heart'], ['yo','ìwọ fẹ́ òtítọ́ nínú mi','you desire truth within me'], ['de','lehre mich Weisheit im Verborgenen','teach me wisdom in the hidden place'], ['he','hen emet chafatzta vatuchot uvesatum chokhmah todieni','behold you desire truth inwardly and make me know wisdom secretly'], ['ig','kuziri m amamihe n’ime','teach me wisdom within'],
  ] },
  { text: `God, {{pcm}}; {{yo}}. {{de}}—wash me until even snow looks dim beside me, {{he}}. {{ha}}.`, sw: [
    ['pcm','clean me with hyssop now','clean me with hyssop now'], ['yo','wẹ̀ mí kí n funfun ju yìnyín lọ','wash me so I am whiter than snow'], ['de','wasch mich weißer als Schnee','wash me whiter than snow'], ['he','techataeni beezov veetahar techabbeseni umisheleg albin','purge me with hyssop and I will be clean; wash me whiter than snow'], ['ha','ka tsarkake ni da hizzob','purify me with hyssop'],
  ] },
  { text: `Let me hear joy again—{{pcm}}. {{yo}}; {{de}}. {{he}}—let even the crushed parts celebrate, for real. {{jam}}.`, sw: [
    ['pcm','make me hear happy sound','make me hear joyful sounds'], ['yo','egungun tí o fọ́ yọ̀','the bones you broke rejoice'], ['de','lass meine zerschlagenen Knochen jubeln','let my crushed bones rejoice'], ['he','tashmieni sason vesimchah tagelnah atzamot dikhita','make me hear joy and gladness; let the bones you crushed rejoice'], ['jam','Mek mi hear joy again','make me hear joy again'],
  ] },
  { text: `God, please turn away from the record of my sin: {{pcm}}. {{yo}}; {{de}}, {{he}}—erase every wrong I brought here. {{fr}}.`, sw: [
    ['pcm','turn your face from my sin','hide your face from my sin'], ['yo','pa gbogbo ẹ̀ṣẹ̀ mi rẹ́','blot out all my sins'], ['de','lösche alle meine Schuld aus','erase all my guilt'], ['he','haster panekha mechatay vechol avonotai mecheh','hide your face from my sins and blot out all my iniquities'], ['fr','efface toute ma faute','erase all my guilt'],
  ] },
  { text: `God, I need more than a patch: {{pcm}}. {{yo}}; {{de}}. {{he}}—make my heart clean and my spirit steady from the inside. {{ig}}.`, sw: [
    ['pcm','create clean heart inside me','create a clean heart within me'], ['yo','tún ẹ̀mí tó dúró ṣinṣin ṣe','renew a steadfast spirit'], ['de','schaffe mir ein reines Herz','create a pure heart in me'], ['he','lev tahor bera li Elohim veruach nakhon chadesh bekirbi','create in me a clean heart God and renew a steadfast spirit within me'], ['ig','mee mmụọ m guzosie ike','make my spirit stand firm'],
  ] },
  { text: `God, {{pcm}}. {{yo}}; {{de}}. {{he}}—let your Holy Spirit stay with me. {{ha}}.`, sw: [
    ['pcm','abeg no throw me away','please do not cast me away'], ['yo','má gba Ẹ̀mí Mímọ́ rẹ lọ́wọ́ mi','do not take your Holy Spirit from me'], ['de','nimm deinen heiligen Geist nicht fort','do not take your Holy Spirit away'], ['he','al tashlicheni milfanekha veruach kodshekha al tikach mimeni','do not cast me from your presence or take your holy spirit from me'], ['ha','kada ka ƙwace Ruhunka daga gare ni','do not take your Spirit from me'],
  ] },
  { text: `Bring back the joy I lost—{{pcm}}. {{yo}}; {{de}}. {{he}}—hold me up with the willing spirit you give. {{jam}}.`, sw: [
    ['pcm','bring back di joy wey your salvation give me','restore the joy of your salvation'], ['yo','ẹ̀mí ìfẹ́gbọràn gbé mi ró','let a willing spirit uphold me'], ['de','gib mir die Freude über dein Heil zurück','restore to me the joy of your salvation'], ['he','hashivah li seson yishecha veruach nedivah tismekheni','restore to me the joy of your salvation and uphold me with a willing spirit'], ['jam','Keep mi steady wid willing spirit','keep me steady with a willing spirit'],
  ] },
  { text: `Then I'll pass on what you teach: {{pcm}}. {{yo}}; {{de}}—sinners turn back to you, {{he}}. {{fr}}.`, sw: [
    ['pcm','I go teach wrongdoers your way','I will teach wrongdoers your ways'], ['yo','ẹlẹ́ṣẹ̀ yóò padà sí ọ','sinners will return to you'], ['de','Sünder kehren zu dir zurück','sinners return to you'], ['he','alamedah poshim derakhekha vechataim eleikha yashuvu','I will teach transgressors your ways and sinners will return to you'], ['fr','les pécheurs reviendront vers toi','sinners will return to you'],
  ] },
  { text: `God of my rescue, {{pcm}}. {{yo}}; {{de}}. {{he}}—free me from bloodguilt, then my tongue will sing your righteousness out loud. {{ig}}.`, sw: [
    ['pcm','save me from blood guilt','deliver me from bloodguilt'], ['yo','ahọ́n mi yóò kọrin òdodo rẹ','my tongue will sing your righteousness'], ['de','meine Zunge besingt deine Gerechtigkeit','my tongue sings your righteousness'], ['he','hatzileni midamim Elohim elohei teshuati teranen leshoni tzidkatekha','deliver me from bloodguilt God of my salvation; my tongue sings your righteousness'], ['ig','zọpụta m n’ikpe ọbara','rescue me from bloodguilt'],
  ] },
  { text: `Lord, my lips are stuck until you {{pcm}}. {{yo}}; {{de}}. {{he}}—open this mouth and let praise come out. {{ha}}.`, sw: [
    ['pcm','open my lips for me','open my lips for me'], ['yo','ẹnu mi yóò kéde ìyìn rẹ','my mouth will declare your praise'], ['de','mein Mund verkündet dein Lob','my mouth proclaims your praise'], ['he','Adonai sefatai tiftach ufi yagid tehilatekha','Lord open my lips and my mouth will declare your praise'], ['ha','bakina zai bayyana yabonka','my mouth will declare your praise'],
  ] },
  { text: `If sacrifice was what you wanted, {{pcm}}. But {{yo}}; {{de}}. {{he}}—you take no delight in burnt offerings. {{jam}}.`, sw: [
    ['pcm','I for bring am quick','I would bring it readily'], ['yo','ìwọ kò fẹ́ ẹbọ sísun','you do not desire burnt offerings'], ['de','an Brandopfern hast du keine Freude','you take no delight in burnt offerings'], ['he','ki lo tachpotz zevach veetenah olah lo tirtzeh','for you do not desire sacrifice or I would give; burnt offering you do not delight in'], ['jam','Yuh nuh want burnt offering','you do not want burnt offering'],
  ] },
  { text: `What reaches you, God, is {{pcm}}—a spirit broken open, {{yo}}. {{de}}; {{he}}. You won't reject a heart crushed by repentance. {{es}}.`, sw: [
    ['pcm','na my broken spirit be di offering','my broken spirit is the offering'], ['yo','ọkàn tí ó ronú pìwàdà','a heart that repents deeply'], ['de','ein zerbrochenes reumütiges Herz','a broken repentant heart'], ['he','zivchei Elohim ruach nishbarah lev nishbar venidkeh','God’s sacrifices are a broken spirit and a broken contrite heart'], ['es','no desprecias un corazón arrepentido','you do not despise a repentant heart'],
  ] },
  { text: `Turn your good pleasure toward Zion—{{pcm}}. {{yo}}; {{de}}. {{he}}—build Jerusalem's walls again, God. {{sw}}.`, sw: [
    ['pcm','do good for Zion now','do good for Zion now'], ['yo','kọ́ odi Jerúsálẹ́mù padà','rebuild the walls of Jerusalem'], ['de','baue Jerusalems Mauern wieder auf','rebuild Jerusalem’s walls'], ['he','heitivah birtzonekha et Tziyon tivneh chomot Yerushalayim','do good in your favor to Zion; build the walls of Jerusalem'], ['sw','jenga kuta za Yerusalemu','build the walls of Jerusalem'],
  ] },
  { text: `Then righteous sacrifices will please you—{{pcm}}. The burnt offering and the whole burnt offering: {{yo}}; {{de}}. {{he}}. Bulls will be offered on your altar.`, sw: [
    ['pcm','right sacrifices go please you','righteous sacrifices will please you'], ['yo','ẹbọ sísun pẹ̀lú ẹbọ pípé','burnt offering and whole offering'], ['de','Stiere werden auf deinem Altar geopfert','bulls are offered on your altar'], ['he','az tachpotz zivchei tzedek olah vechalil yaalu farim','then you delight in righteous sacrifices, burnt and whole offerings; bulls are offered'],
  ] },
];

if (rows.length !== 19) throw new Error(`Psalm 51 draft incomplete: ${rows.length}/19 verses`);
writePsalmsDraft(51, rows, 'saved local Psalm 51 (19 verses)');
