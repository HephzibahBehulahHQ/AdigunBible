import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, I have no defense here: {{pcm}}. {{he}}; {{yo}}. {{de}}, {{fr}}—this rebellion needs erasing, all of it.`, sw: [
    ['pcm','abeg show me your mercy','please show me your mercy'], ['yo','àánú rẹ pọ̀ gidigidi','your mercy is abundant'], ['de','tilg meine Übertretungen aus','blot out my transgressions'], ['he','chaneni Elohim kechasdekha kerov rachamekha','be gracious to me God according to your mercy and compassion'], ['fr','efface mes fautes par ta bonté','erase my faults through your kindness'],
  ] },
  { text: `I can't scrub this off myself—{{pcm}}. {{yo}}; {{de}}. {{he}}—wash the wrong right out of me, God. {{ig}}.`, sw: [
    ['pcm','wash all dis wrong clean comot from me','wash all this wrongdoing completely away from me'], ['yo','wẹ̀ mí mọ́ kúrò nínú ẹ̀ṣẹ̀','wash me clean of sin'], ['de','reinige mich von meiner Schuld','cleanse me from my guilt'], ['he','harbeh kabbeseni meavoni umichatati tahareni','wash me much from my iniquity and cleanse me from my sin'], ['ig','sachapụ m mmehie m niile','wash away all my sin'],
  ] },
  { text: `I know what I did; it isn't leaving my mind: {{pcm}}. {{yo}}; {{de}}, {{he}}. Every time I look up, that sin is still there. {{ha}}.`, sw: [
    ['pcm','I know wetin I do','I know what I did'], ['yo','ẹ̀ṣẹ̀ mi wà níwájú mi títí','my sin stays before me always'], ['de','meine Schuld steht mir ständig vor Augen','my guilt is always before my eyes'], ['he','ki feshaai ani eda vechatati negdi tamid','for I know my transgressions and my sin is always before me'], ['ha','na san laifina sosai','I know my wrongs well'],
  ] },
  { text: `God, I did this evil right in front of you—against you, you alone: {{pcm}}. {{yo}}; {{de}}. {{he}}—so when you speak your verdict, you're right; when you judge, you're clear. {{jam}}.`, sw: [
    ['pcm','na you I sin against','against you I have sinned'], ['yo','mo ṣe ibi ní ojú rẹ','I did evil in your sight'], ['de','du bist gerecht in deinem Urteil','you are righteous in your judgment'], ['he','lekha levadekha chatati vehara beeneikha asiti','against you alone I sinned and did evil in your sight'], ['jam','Yuh judgement stand right God','your judgment stands right God'],
  ] },
  { text: `This didn't begin yesterday: {{pcm}}. Even when my mother conceived me, sin was already in the picture—{{yo}}, {{de}}, {{he}}. {{fr}}.`, sw: [
    ['pcm','I born inside sin already','I was born in sin already'], ['yo','nínú ẹ̀ṣẹ̀ ni ìyá mi lóyún mi','in sin my mother conceived me'], ['de','in Schuld wurde ich geboren','I was born in guilt'], ['he','hen beavon cholalti uvchet yechematni imi','behold I was formed in wrong and in sin my mother conceived me'], ['fr','le péché marque mon origine','sin marks my origin'],
  ] },
  { text: `You see the inside of me, God, and you want truth there—{{pcm}}. {{yo}}; {{de}}. {{he}}—teach me wisdom in the place I can't hide. {{ig}}.`, sw: [
    ['pcm','truth for inside my heart','truth within my heart'], ['yo','ìwọ fẹ́ òtítọ́ nínú mi','you desire truth within me'], ['de','lehre mich Weisheit im Verborgenen','teach me wisdom in the hidden place'], ['he','hen emet chafatzta vatuchot uvesatum chokhmah todieni','behold you desire truth inwardly and make me know wisdom secretly'], ['ig','kuziri m amamihe n’ime','teach me wisdom within'],
  ] },
  { text: `God, cleanse me with hyssop and I'll come out clean: {{pcm}}; {{yo}}. Wash me till I'm whiter than snow—{{de}}, {{he}}; {{ha}}.`, sw: [
    ['pcm','use hyssop clean me make I pure','purify me with hyssop so I am clean'], ['yo','wẹ̀ mí kí n funfun ju yìnyín lọ','wash me so I am whiter than snow'], ['de','wasch mich weißer als Schnee','wash me whiter than snow'], ['he','techataeni beezov veetahar techabbeseni umisheleg albin','purge me with hyssop and I will be clean; wash me whiter than snow'], ['ha','ka tsarkake ni da hizzob','purify me with hyssop'],
  ] },
  { text: `God, let joy and gladness reach my ears again—{{pcm}}. Let the bones you crushed rejoice: {{yo}}; {{de}}. {{he}}. {{jam}}.`, sw: [
    ['pcm','make I hear joy an gladness again','let me hear joy and gladness again'], ['yo','egungun tí o fọ́ yọ̀','the bones you broke rejoice'], ['de','lass meine zerschlagenen Knochen jubeln','let my crushed bones rejoice'], ['he','tashmieni sason vesimchah tagelnah atzamot dikhita','make me hear joy and gladness; let the bones you crushed rejoice'], ['jam','Mek mi hear joy again','make me hear joy again'],
  ] },
  { text: `God, don't keep your eyes on my sins: {{pcm}}. {{yo}}; {{de}}, {{he}}—wipe every last wrong off the page. {{fr}}.`, sw: [
    ['pcm','abeg turn your face comot from my sins','please hide your face from my sins'], ['yo','pa gbogbo ẹ̀ṣẹ̀ mi rẹ́','blot out all my sins'], ['de','lösche alle meine Schuld aus','erase all my guilt'], ['he','haster panekha mechatay vechol avonotai mecheh','hide your face from my sins and blot out all my iniquities'], ['fr','efface toute ma faute','erase all my guilt'],
  ] },
  { text: `God, a quick fix won't reach this deep: {{pcm}}. {{yo}}; {{de}}. {{he}}—give me a clean heart and a spirit that stands firm. {{ig}}.`, sw: [
    ['pcm','God create clean heart for inside me','God create a clean heart within me'], ['yo','tún ẹ̀mí tó dúró ṣinṣin ṣe','renew a steadfast spirit'], ['de','schaffe mir ein reines Herz','create a pure heart in me'], ['he','lev tahor bera li Elohim veruach nakhon chadesh bekirbi','create in me a clean heart God and renew a steadfast spirit within me'], ['ig','mee mmụọ m guzosie ike','make my spirit stand firm'],
  ] },
  { text: `God, don't push me out of your presence: {{pcm}}. {{yo}}; {{de}}. {{he}}—and please don't take your Holy Spirit away. {{ha}}.`, sw: [
    ['pcm','abeg no throw me away','please do not cast me away'], ['yo','má gba Ẹ̀mí Mímọ́ rẹ lọ́wọ́ mi','do not take your Holy Spirit from me'], ['de','nimm deinen heiligen Geist nicht fort','do not take your Holy Spirit away'], ['he','al tashlicheni milfanekha veruach kodshekha al tikach mimeni','do not cast me from your presence or take your holy spirit from me'], ['ha','kada ka ƙwace Ruhunka daga gare ni','do not take your Spirit from me'],
  ] },
  { text: `God, bring back the joy that comes with your rescue—{{pcm}}. {{yo}}; {{de}}. {{he}}—hold me steady with a willing spirit. {{jam}}.`, sw: [
    ['pcm','bring back di joy wey your salvation give me','restore the joy of your salvation'], ['yo','ẹ̀mí ìfẹ́gbọràn gbé mi ró','let a willing spirit uphold me'], ['de','gib mir die Freude über dein Heil zurück','restore to me the joy of your salvation'], ['he','hashivah li seson yishecha veruach nedivah tismekheni','restore to me the joy of your salvation and uphold me with a willing spirit'], ['jam','Keep mi steady wid willing spirit','keep me steady with a willing spirit'],
  ] },
  { text: `Then I'll teach rebels your ways, and sinners will turn back to you: {{pcm}}. {{yo}}; {{de}}, {{he}}. {{fr}}.`, sw: [
    ['pcm','I go teach wrongdoers your way','I will teach wrongdoers your ways'], ['yo','ẹlẹ́ṣẹ̀ yóò padà sí ọ','sinners will return to you'], ['de','Sünder kehren zu dir zurück','sinners return to you'], ['he','alamedah poshim derakhekha vechataim eleikha yashuvu','I will teach transgressors your ways and sinners will return to you'], ['fr','les pécheurs reviendront vers toi','sinners will return to you'],
  ] },
  { text: `God who saves me, pull me free from the guilt of bloodshed: {{pcm}}. Then I'll sing your righteousness out loud—{{yo}}, {{de}}. {{he}}; {{ig}}.`, sw: [
    ['pcm','God save me from dis bloodguilt wey dey my hand','God deliver me from the bloodguilt on my hands'], ['yo','ahọ́n mi yóò kọrin òdodo rẹ','my tongue will sing your righteousness'], ['de','meine Zunge besingt deine Gerechtigkeit','my tongue sings your righteousness'], ['he','hatzileni midamim Elohim elohei teshuati teranen leshoni tzidkatekha','deliver me from bloodguilt God of my salvation; my tongue sings your righteousness'], ['ig','zọpụta m n’ikpe ọbara','rescue me from bloodguilt'],
  ] },
  { text: `Lord, open my lips—{{pcm}}. {{yo}}; {{de}}. {{he}}—then my mouth will let your praise ring out. {{ha}}.`, sw: [
    ['pcm','open my lips make praise fit come out','open my lips so praise can come out'], ['yo','ẹnu mi yóò kéde ìyìn rẹ','my mouth will declare your praise'], ['de','mein Mund verkündet dein Lob','my mouth proclaims your praise'], ['he','Adonai sefatai tiftach ufi yagid tehilatekha','Lord open my lips and my mouth will declare your praise'], ['ha','bakina zai bayyana yabonka','my mouth will declare your praise'],
  ] },
  { text: `God, if a sacrifice were what you wanted, I'd bring it: {{pcm}}. But {{yo}}; {{de}}. {{he}}—a burnt offering doesn't make you glad. {{jam}}.`, sw: [
    ['pcm','I for bring am','I would bring it'], ['yo','ìwọ kò fẹ́ ẹbọ sísun','you do not desire burnt offerings'], ['de','an Brandopfern hast du keine Freude','you take no delight in burnt offerings'], ['he','ki lo tachpotz zevach veetenah olah lo tirtzeh','for you do not desire sacrifice or I would give; burnt offering you do not delight in'], ['jam','Yuh nuh want burnt offering','you do not want burnt offering'],
  ] },
  { text: `God, what reaches you is a spirit broken open: {{pcm}}. This heart is crushed and sorry—{{yo}}, {{de}}, {{he}}—and you won't turn it away. {{es}}.`, sw: [
    ['pcm','na my broken spirit be di offering','my broken spirit is the offering'], ['yo','ọkàn tí ó ronú pìwàdà','a heart that repents deeply'], ['de','ein zerbrochenes reumütiges Herz','a broken repentant heart'], ['he','zivchei Elohim ruach nishbarah lev nishbar venidkeh','God’s sacrifices are a broken spirit and a broken contrite heart'], ['es','no desprecias un corazón arrepentido','you do not despise a repentant heart'],
  ] },
  { text: `God, be good to Zion because you delight to: {{pcm}}. Build Jerusalem's walls—{{yo}}, {{de}}. {{he}}; {{sw}}.`, sw: [
    ['pcm','make your favor reach Zion do am good','show Zion your favor and do good to her'], ['yo','kọ́ àwọn odi Jerúsálẹ́mù','build the walls of Jerusalem'], ['de','baue Jerusalems Mauern auf','build Jerusalem’s walls'], ['he','heitivah birtzonekha et Tziyon tivneh chomot Yerushalayim','do good in your favor to Zion; build the walls of Jerusalem'], ['sw','jenga kuta za Yerusalemu','build the walls of Jerusalem'],
  ] },
  { text: `Then you'll welcome the right sacrifices: {{pcm}}. Burnt offerings, whole offerings—{{yo}}; {{de}}. {{he}}. Then bulls will be brought to your altar.`, sw: [
    ['pcm','di sacrifices wey dey right go make you glad','righteous sacrifices will please you'], ['yo','ẹbọ sísun pẹ̀lú ẹbọ pípé','burnt offering and whole offering'], ['de','Stiere werden auf deinem Altar geopfert','bulls are offered on your altar'], ['he','az tachpotz zivchei tzedek olah vechalil az yaalu farim','then you delight in righteous sacrifices, burnt and whole offerings; then bulls are offered'],
  ] },
];

if (rows.length !== 19) throw new Error(`Psalm 51 draft incomplete: ${rows.length}/19 verses`);
writePsalmsDraft(51, rows, 'saved local Psalm 51 (19 verses)');
