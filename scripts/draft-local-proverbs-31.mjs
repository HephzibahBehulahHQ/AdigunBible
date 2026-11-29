import { writeWisdomDraft } from './draft-local-wisdom-common.mjs';

const row = (text, meaning, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', pcm, meaning], ['yo', yo, meaning], ['de', de, meaning], ['he', he, meaning], ...extra] });
const rows = [
  row(`These are King Lemuel's words, the weighty teaching his mother gave him. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, her voice sets this chapter's tone. {{fr}}.`, 'King Lemuel received this weighty teaching from his mother',
    'King Lemuel mama teach am these weighty words', 'Ìyá ọba Lemuel kọ́ ọ ní àwọn ọ̀rọ̀ pàtàkì wọ̀nyí', 'König Lemuel erhielt diese ernste Lehre von seiner Mutter', 'Divrei Lemuel melekh masa asher yisratu imo',
    [['fr', 'la mère du roi Lemuel lui enseigna ces paroles', 'King Lemuel’s mother taught him these words']]),
  row(`My son—child of my own body, son bound up with my vows—listen. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, she calls him close before she warns him. {{ig}}.`, 'my son, born of my womb and tied to my vows',
    'my son wey I born son of my vows hear me', 'Ọmọ mi tí mo bí ọmọ ẹ̀jẹ́ mi gbọ́ mi', 'Mein Sohn aus meinem Leib Sohn meiner Gelübde höre', 'Mah beri umah bar bitni umah bar nedarai',
    [['ig', 'nwa m nwa afọ m nwa nkwa m gee ntị', 'my son of my womb and vows, listen']]),
  row(`Do not hand your strength over to women or your path to what ruins kings. {{pcm}}, {{yo}}, {{de}}, {{he}}. Hold up, this is her warning to a ruler about reckless desire. {{ha}}.`, 'do not give your strength to women or follow ways destructive to kings',
    'no give your strength to women or road wey ruin kings', 'Má fi agbára rẹ fún àwọn obìnrin tàbí ọ̀nà tó ń pa ọba run', 'Gib deine Kraft nicht Frauen oder Wegen die Könige ruinieren', 'Al titen lanashim cheilekha udrach ekha lamechot melakhim',
    [['ha', 'kada ka ba mata ƙarfinka ko bin hanyar da ke lalata sarakuna', 'do not give your strength to women or follow a path that ruins kings']]),
  row(`Lemuel, kings should not be chasing wine, and princes should not be leaning on strong drink. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, the throne needs a clear head. {{jam}}.`, 'kings and princes should avoid intoxicating drink',
    'king no suppose chase wine prince no lean on strong drink', 'Ọba kò yẹ kí ó máa mu wáìnì ọmọ ọba kò yẹ kí ó mu ọtí líle', 'Könige sollen Wein meiden Fürsten starken Trank', 'Al lamelakhim Lemuel al lamelakhim sheto yayin uleroznim ei shekhar',
    [['jam', 'king fi stay clear a wine an prince a strong drink', 'kings should avoid wine and princes strong drink']]),
  row(`Drink could make them forget the law and twist the judgment owed to people in distress. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, the vulnerable pay for a ruler's foggy mind. {{fr}}.`, 'intoxication can make rulers forget law and deny justice to the afflicted',
    'drink make ruler forget law bend judgment for suffering people', 'Ọtí lè mú kí olórí gbàgbé òfin kí ó sì yí ìdájọ́ talákà padà', 'Trinken lässt Herrscher das Gesetz vergessen und das Recht der Bedrängten verdrehen', 'Pen yishteh veyishkach mechukak veyeshaneh din kol benei oni',
    [['fr', 'la boisson ferait oublier la loi et fausser le jugement des affligés', 'drink would make one forget law and distort judgment of the afflicted']]),
  row(`Her counsel turns to those near death: give strong drink to the one perishing, and wine to a heart weighed down. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, she is contrasting their anguish with a ruler's duty. {{ig}}.`, 'give strong drink to one perishing and wine to the deeply distressed',
    'give strong drink person wey dey perish wine heavy heart', 'Fún ẹni tó fẹ́ kú ní ọtí líle fún ẹni tó ní ìbànújẹ́ ní wáìnì', 'Gib starkes Getränk dem Sterbenden Wein dem schwer Bedrückten', 'Tenu shekhar leoved veyayin lemarei nafesh',
    [['ig', 'nye onye na-ala n’iyi ihe ọṅụṅụ siri ike na onye obi dị arọ mmanya', 'give strong drink to one perishing and wine to the heavy-hearted']]),
  row(`Let that suffering person drink, forget their poverty for a moment, and stop remembering their misery. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, the text names pain; it does not erase it. {{ha}}.`, 'the afflicted drink and forget poverty and misery',
    'make suffering person drink forget poverty and misery', 'Kí ẹni tó ń jìyà mu kí ó gbàgbé òṣì àti ìrora', 'Der Leidende trinke und vergesse Armut und Elend', 'Yishteh veyishkach risho vaamalo lo yizkor od',
    [['ha', 'mai wahala ya sha ya manta talauci da baƙin ciki', 'the afflicted may drink and forget poverty and sorrow']]),
  row(`Speak for the ones whose voices are shut out, for everyone facing destruction. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, use the platform for people who cannot plead their own case. {{jam}}.`, 'speak for the voiceless and those facing destruction',
    'speak for people wey no fit speak wey danger dey face', 'Sọ̀rọ̀ fún àwọn tí kò lè sọ̀rọ̀ tí ìparun ń dojú kọ', 'Sprich für die Stimmlosen und die vom Untergang Bedrohten', 'Petach pikha leilem el din kol benei chalof',
    [['jam', 'talk fi di voiceless an dem facing ruin', 'speak for the voiceless and those facing ruin']]),
  row(`Open your mouth, judge with fairness, and fight for the poor and needy. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, justice is the king's assignment. {{fr}}.`, 'judge righteously and defend the poor and needy',
    'judge well defend poor people and needy', 'Ṣe ìdájọ́ òdodo kí o sì gbèjà talákà àti aláìní', 'Richte gerecht und verteidige Arme und Bedürftige', 'Petach pikha shefot tzedek vedin ani veevyon',
    [['fr', 'juge avec justice et défends les pauvres', 'judge justly and defend the poor']]),
  row(`Who can find a woman of strong character? Her worth runs far beyond rubies. {{pcm}}, {{yo}}, {{de}}, {{he}}. Highkey, the poem starts with value no price tag can capture. {{ig}}.`, 'a woman of noble strength is worth more than rubies',
    'strong good woman value pass rubies', 'Obìnrin alágbára rere ní iye ju òkúta iyebíye lọ', 'Eine tüchtige Frau ist kostbarer als Rubine', 'Eshet chayil mi yimtza verachok mipeninim mikhrah',
    [['ig', 'nwanyị dị ike na ezi omume dị oke ọnụ karịa rubi', 'a strong virtuous woman is worth more than rubies']]),
  row(`Her husband trusts her from the heart, and he lacks no gain through her. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, trust is part of this portrait. {{ha}}.`, 'her husband trusts her and lacks no gain',
    'her husband trust her well e no lack gain', 'Ọkọ rẹ gbẹ́kẹ̀ lé e tọkàntọkàn kò sì ṣe aláìní èrè', 'Ihr Mann vertraut ihr von Herzen und entbehrt keinen Gewinn', 'Batach bah lev baalah veshalal lo yechsar',
    [['ha', 'mijinta yana amincewa da ita ba ya rasa riba', 'her husband trusts her and lacks no gain']]),
  row(`She brings him good, not harm, through all the days of her life. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, the care is steady, not a one-day show. {{jam}}.`, 'she does her husband good, not harm, throughout life',
    'she do husband good no harm all her days', 'Ó ń ṣe rere fún ọkọ rẹ kì í ṣe ibi ní gbogbo ọjọ́ rẹ', 'Sie tut ihrem Mann Gutes und kein Leid all ihre Tage', 'Gemalathu tov velo ra kol yemei chayeha',
    [['jam', 'she do him good an nuh harm all har life', 'she does him good and no harm all her life']]),
  row(`She looks for wool and flax and works them with willing hands. {{pcm}}, {{yo}}, {{de}}, {{he}}. Lowkey, her skill is hands-on. {{fr}}.`, 'she obtains wool and flax and works willingly',
    'she find wool flax work am with willing hand', 'Ó ń wá irun àgùntàn àti ọ̀gbọ̀ ó sì ń ṣiṣẹ́ tayọ̀tayọ̀', 'Sie sucht Wolle und Flachs und arbeitet gern mit den Händen', 'Darshah tzemer ufishtim vataas bechefetz kapeha',
    [['fr', 'elle cherche laine et lin et travaille volontiers', 'she seeks wool and flax and works willingly']]),
  row(`She is like a merchant ship, bringing food in from far away. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, her planning reaches beyond the neighborhood. {{ig}}.`, 'she brings food from afar like trading ships',
    'she bring food from far like merchant ship', 'Ó ń mú oúnjẹ láti òkèèrè bí ọkọ̀ ojú omi oníṣòwò', 'Wie ein Handelsschiff bringt sie Nahrung aus der Ferne', 'Hayetah kaoniyot socher mimerchak tavi lachmah',
    [['ig', 'ọ na-ebute nri site n’ebe dị anya dịka ụgbọ ahịa', 'she brings food from afar like a trading ship']]),
  row(`She gets up before dawn, feeds her household, and gives her servant women their portions. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, everyone under her care is accounted for. {{ha}}.`, 'she rises before dawn and provides food and portions for household and servants',
    'she wake before dawn feed house give maid portion', 'Ó jí kí ilẹ̀ tó mọ́ ó fún ilé ní oúnjẹ àti àwọn ìránṣẹ́ ní ìpín', 'Sie steht vor Tagesanbruch auf und versorgt Haus und Mägde', 'Vatakam beod laylah vatiten teref leveitah vechok lenaaroteha',
    [['ha', 'ta tashi kafin asuba ta ba iyalinta abinci da bayinta rabo', 'she rises before dawn and gives household food and servants portions']]),
  row(`She checks out a field and buys it; from what her hands earn, she plants a vineyard. {{pcm}}, {{yo}}, {{de}}, {{he}}. Highkey, she is making business decisions herself. {{jam}}.`, 'she evaluates and buys a field and plants a vineyard from her earnings',
    'she check land buy am use her profit plant vineyard', 'Ó wo pápá ó rà á ó fi èrè ọwọ́ rẹ gbìn ọgbà àjàrà', 'Sie prüft ein Feld kauft es und pflanzt vom Ertrag einen Weinberg', 'Zamemah sadeh vatikachehu mipheri kapeha natah karem',
    [['jam', 'she check field buy it an plant vineyard from har earnings', 'she evaluates and buys a field, planting a vineyard from earnings']]),
  row(`She straps on strength for the work and makes her arms ready. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, the poem pictures her as capable and strong. {{fr}}.`, 'she clothes herself with strength and strengthens her arms',
    'she hold strength ready her arms for work', 'Ó fi agbára dì ara rẹ ó sì mú apá rẹ lágbára', 'Sie gürtet sich mit Kraft und stärkt ihre Arme', 'Chagerah veoz motneha vateametz zerooteha',
    [['fr', 'elle se ceint de force et fortifie ses bras', 'she girds herself with strength and strengthens her arms']]),
  row(`She can tell her trade is profitable, and her lamp stays lit into the night. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, the work has momentum. {{ig}}.`, 'her business is profitable and her lamp remains lit at night',
    'she know trade good lamp still light for night', 'Ó mọ̀ pé òwò rẹ dára fìtílà rẹ ń jó ní òru', 'Sie merkt dass ihr Handel gut ist ihre Lampe brennt nachts', 'Taamah ki tov sachrah lo yikhbeh balaylah nerah',
    [['ig', 'ọ matara na ahịa ya bara uru oriọna ya na-enwu n’abalị', 'she knows her trade profits and her lamp shines at night']]),
  row(`Her fingers work the spindle, and her hands hold the distaff. {{pcm}}, {{yo}}, {{de}}, {{he}}. Lowkey, this craft is part of her daily grind. {{ha}}.`, 'she works spindle and distaff with her hands',
    'her hands work spindle and hold distaff', 'Ọwọ́ rẹ ń ṣiṣẹ́ lórí ọ̀pá fífi aṣọ yí ó sì di ọ̀pá irun mú', 'Ihre Hände arbeiten an Spindel und Spinnrocken', 'Yadeha shilchah vakishor vekapeha tamechu falech',
    [['ha', 'hannunta suna aiki da sandar kaɗi da mazurari', 'her hands work the spinning tools']]),
  row(`She opens her hand to the poor and stretches her arms toward those in need. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, her strength moves outward. {{jam}}.`, 'she gives generously to poor and needy people',
    'she open hand help poor and needy people', 'Ó ṣí ọwọ́ sí talákà ó sì nà á sí aláìní', 'Sie öffnet ihre Hand für Arme und Bedürftige', 'Kapa parsah leani veyadeha shilchah laevyon',
    [['jam', 'she stretch har hand to poor an needy', 'she reaches her hand to the poor and needy']]),
  row(`Snow does not scare her for her household, because everyone under her roof has warm scarlet clothing. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, she prepared ahead. {{fr}}.`, 'her household is clothed in scarlet so she does not fear snow',
    'snow no frighten her house all dem get scarlet clothes', 'Yìnyín kò dẹ́rù ba á gbogbo ilé rẹ wọ aṣọ pupa', 'Schnee schreckt sie nicht ihr Haus ist in Scharlach gekleidet', 'Lo tira leveitah mishaleg ki kol beitah lavush shanim',
    [['fr', 'sa maison vêtue d’écarlate ne craint pas la neige', 'her household in scarlet does not fear snow']]),
  row(`She makes woven coverings for herself; her own clothes are fine linen and purple. {{pcm}}, {{yo}}, {{de}}, {{he}}. Highkey, her craftsmanship shows on her too. {{ig}}.`, 'she makes coverings and wears fine linen and purple',
    'she make cover wear fine linen and purple', 'Ó ṣe ìbòrí ó sì wọ aṣọ ọ̀gbọ̀ dídára àti àlùkò', 'Sie fertigt Decken und trägt feines Leinen und Purpur', 'Marvadim asitah lah shesh veargaman levushah',
    [['ig', 'ọ na-eme ihe mkpuchi ma yikwa ákwà ọcha na pọpụl', 'she makes coverings and wears fine linen and purple']]),
  row(`Her husband is known at the city gates, seated among the land's elders. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, the poem lets us see his public place too. {{ha}}.`, 'her husband is known among elders at the city gates',
    'her husband known for gate sit with elders', 'A mọ ọkọ rẹ ní ẹnubodè ó jókòó pẹ̀lú àwọn àgbà', 'Ihr Mann ist am Stadttor unter den Ältesten bekannt', 'Noda bashearim baalah beshivto im ziknei aretz',
    [['ha', 'an san mijinta a ƙofar gari yana zaune da dattawa', 'her husband is known at the gate among elders']]),
  row(`She makes fine linen garments, sells them, and supplies belts to the merchants. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, her work moves in the market. {{jam}}.`, 'she makes and sells linen and supplies belts to merchants',
    'she make fine cloth sell am give belt merchants', 'Ó ṣe aṣọ ọ̀gbọ̀ dídára tà á ó sì fún oníṣòwò ní àmùrè', 'Sie fertigt feines Leinen verkauft es und liefert Gürtel an Händler', 'Sadin asetah vatimkor vachagor natenah lakena ani',
    [['jam', 'she sew fine linen sell it an supply belt to trader', 'she makes and sells fine linen and supplies belts to traders']]),
  row(`Strength and dignity are what she wears, and she can face the coming days with a smile. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, her confidence has roots. {{es}}.`, 'she is clothed with strength and dignity and rejoices at the future',
    'strength honor be her cloth she smile for days ahead', 'Agbára àti ọlá ni aṣọ rẹ ó ń yọ̀ sí ọjọ́ iwájú', 'Stärke und Würde kleiden sie sie lacht dem kommenden Tag entgegen', 'Oz vehadar levushah vatischak leyom acharon',
    [['es', 'fuerza y dignidad la visten y sonríe al futuro', 'strength and dignity clothe her and she smiles at the future']]),
  row(`When she speaks, wisdom comes out, and kindness guides what she teaches. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, her words are strong without losing gentleness. {{sw}}.`, 'she speaks wisdom and teaches kindness',
    'she talk wisdom teach kindness with tongue', 'Ó ń sọ ọgbọ́n ó sì ń kọ́ni ní inú rere', 'Sie spricht Weisheit und lehrt Güte', 'Piha patchah vechokhmah vetor at chesed al leshonah',
    [['sw', 'hunena kwa hekima na kufundisha wema', 'she speaks with wisdom and teaches kindness']]),
  row(`She keeps an eye on her household's ways and does not sit around eating the bread of idleness. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, she stays engaged.`, 'she watches her household and avoids idleness',
    'she watch house well no sit idle', 'Ó ń ṣọ́ ilé rẹ dáadáa kì í ṣe ọ̀lẹ', 'Sie achtet auf ihr Haus und lebt nicht müßig', 'Tzofiyah halichot beitah velechem atzlut lo tochel',
  ),
  row(`Her children rise and call her blessed; her husband stands up and praises her too. {{pcm}}, {{yo}}, {{de}}, {{he}}. Seriously, the gratitude is spoken aloud.`, 'her children and husband praise her',
    'her children rise bless her husband praise her', 'Àwọn ọmọ rẹ dìde wọ́n yin ín ọkọ rẹ náà yìn ín', 'Ihre Kinder stehen auf und preisen sie auch ihr Mann lobt sie', 'Kamu vaneha vayeashreha baalah vayhalelah',
  ),
  row(`Many women have shown strength and excellence, he says, but you surpass them all. {{pcm}}, {{yo}}, {{de}}, {{he}}. No cap, this is direct praise, not a competition she asked for.`, 'many women have done well, but she is praised above them',
    'many women do well but you pass dem all', 'Ọ̀pọ̀ obìnrin ṣe rere ṣùgbọ́n ìwọ sàn ju gbogbo wọn lọ', 'Viele Frauen leisteten Gutes doch du übertriffst sie alle', 'Rabot banot asu chayil veat alit al kulan',
  ),
  row(`Charm can fool you and beauty fades, but the woman who fears the LORD deserves praise. {{pcm}}, {{yo}}, {{de}}, {{he}}. For real, reverence is the lasting center.`, 'charm deceives and beauty fades; the woman who fears the LORD is praised',
    'charm fit deceive beauty fade woman wey fear Lord get praise', 'Ẹwà ọ̀rọ̀ lè tàn ẹwà ara ń kọjá obìnrin tó bẹ̀rù OLUWA yẹ ìyìn', 'Anmut täuscht Schönheit vergeht eine Frau die den HERRN fürchtet wird gepriesen', 'Sheker hachen vehevel hayofi ishah yirat Adonai hi tithalal',
  ),
  row(`Give her the fruit her own hands earned, and let her work praise her right at the city gates. {{pcm}}, {{yo}}, {{de}}, {{he}}. Highkey, make the recognition public.`, 'give her the fruit of her work and let her deeds praise her publicly',
    'give her reward of hand work make her work praise her for gate', 'Fún un ní èrè iṣẹ́ ọwọ́ rẹ kí iṣẹ́ rẹ yìn ín ní ẹnubodè', 'Gebt ihr den Ertrag ihrer Hände ihre Werke loben sie am Tor', 'Tenu lah mipheri yadeha vihaleluha vashearim maaseha',
  ),
];

// Keep the four core switches inside the verse's own argument, with narrower hover meanings.
const reframe = (verse, text, pcm, yo, de) => {
  const item = rows[verse - 1];
  item.text = text;
  for (const [language, phrase, gloss] of [['pcm', ...pcm], ['yo', ...yo], ['de', ...de]]) {
    const switchItem = item.sw.find(([key]) => key === language);
    switchItem[1] = phrase;
    switchItem[2] = gloss;
  }
};
reframe(1, `{{he}}—these are King Lemuel's words, for real. {{pcm}} came through {{yo}} as {{de}}. His mother handed him weighty counsel. {{fr}}.`,
  ['this teaching na for king', 'this teaching is for a king'], ['ìyá rẹ ló sọ ọ́', 'his mother spoke it'], ['eine ernste mütterliche Lehre', 'a serious teaching from his mother']);
reframe(2, `“{{he}}”—my son, {{pcm}}; {{yo}}. {{de}}? Seriously, my son of my own womb and vows, hear me. {{ig}}.`,
  ['my pikin wey I born', 'my child whom I bore'], ['ọmọ ìbúra mi ni ọ', 'you are the child of my vow'], ['was soll ich dir sagen', 'what shall I say to you']);
reframe(3, `“{{he}}”—{{pcm}}; {{yo}}. {{de}}. Hold up, Lemuel's mother warns him about a path that ruins rulers. {{ha}}.`,
  ['no give women your strength', 'do not give your strength to women'], ['ọ̀nà tó ń pa ọba run', 'the path that ruins kings'], ['Könige können daran zugrunde gehen', 'kings can perish through it']);
reframe(4, `“{{he}}”—Lemuel, {{pcm}}; {{yo}}. {{de}}. No cap, a ruler needs clear judgment. {{jam}}.`,
  ['king no suppose chase wine', 'a king should not pursue wine'], ['ọmọ ọba má mu ọtí líle', 'prince, do not drink strong liquor'], ['es steht Königen nicht zu', 'it is not fitting for kings']);
reframe(5, `{{he}}—{{pcm}}, then {{yo}} for {{de}}. Seriously, the vulnerable pay when a ruler's judgment goes foggy. {{fr}}.`,
  ['drink fit make ruler forget law', 'drink can make a ruler forget the law'], ['yí ìdájọ́ talákà padà', 'distort judgment for the poor'], ['das Recht der Bedrängten', 'the rights of the afflicted']);
reframe(6, `{{he}}—{{pcm}}; {{yo}} for {{de}}. For real, give the strong drink to the perishing and wine to the bitter-hearted. {{ig}}.`,
  ['strong drink for person wey perish', 'strong drink for one who is perishing'], ['wáìnì fún ẹni tí ọkàn rẹ korò', 'wine for someone whose heart is bitter'], ['Menschen mit bitterer Seele', 'people with a bitter soul']);
reframe(7, `{{he}}—{{pcm}}, {{yo}}, and {{de}}. Seriously, let his poverty and misery leave his memory. {{ha}}.`,
  ['make suffering person drink am', 'let the suffering person drink it'], ['kí ó gbàgbé òṣì rẹ', 'so that he forgets his poverty'], ['an sein Elend nicht mehr denken', 'no longer think about his misery']);
reframe(8, `{{he}}—{{pcm}} for {{yo}}, and stand up for {{de}}. No cap, use a ruler's platform for people who cannot plead their own case. {{jam}}.`,
  ['open your mouth speak up', 'open your mouth and speak'], ['àwọn tí kò lè sọ̀rọ̀', 'those who cannot speak'], ['alle vom Untergang Bedrohten', 'all who face destruction']);
reframe(9, `{{he}}—{{pcm}}. {{yo}} need {{de}}. For real, fair judgment is the king's assignment. {{fr}}.`,
  ['judge with fairness for real', 'judge with genuine fairness'], ['talákà àti aláìní náà', 'the poor and needy too'], ['Schutz vor ungerechtem Urteil', 'protection from unjust judgment']);
reframe(10, `{{he}}—{{pcm}}? {{yo}} carries worth {{de}}. Highkey, no pile of rubies can match her value. {{ig}}.`,
  ['who fit find this woman', 'who can find this woman'], ['obìnrin alágbára àti oníwà', 'a strong and virtuous woman'], ['weit über kostbaren Rubinen', 'far above precious rubies']);
reframe(11, `{{he}}—{{pcm}}. {{yo}} through {{de}}. For real, her husband trusts her deeply, and he lacks no gain through her. {{ha}}.`,
  ['her husband trust her heart', 'her husband trusts her with his heart'], ['kò ṣe aláìní èrè', 'he does not lack gain'], ['ihm fehlt kein Gewinn', 'he lacks no gain']);
reframe(12, `{{he}}—{{pcm}}, {{yo}}, {{de}}. No cap, she brings him good without harm throughout her life. {{jam}}.`,
  ['she do husband good always', 'she always does good to her husband'], ['kì í ṣe ibi fún un', 'she does not do harm to him'], ['alle Tage ihres Lebens', 'all the days of her life']);
reframe(13, `{{he}}—{{pcm}}, {{yo}}, then {{de}}. Lowkey, she seeks wool and flax and works them with willing hands. {{fr}}.`,
  ['she dey look for wool', 'she seeks wool'], ['ọ̀gbọ̀ náà wà lọ́wọ́ rẹ', 'the flax too is in her hands'], ['ihre Hände arbeiten mit Freude', 'her hands work with pleasure']);
reframe(14, `{{he}}—{{pcm}}, bringing {{yo}} from {{de}}. For real, her planning reaches beyond the neighborhood. {{ig}}.`,
  ['she be like merchant ship', 'she is like a merchant ship'], ['ó ń mú oúnjẹ wá', 'she brings food'], ['aus der weiten Ferne', 'from far away']);
reframe(15, `{{he}}—{{pcm}}, {{yo}}, and {{de}}. Seriously, everyone under her care gets a portion. {{ha}}.`,
  ['she wake before dawn break', 'she rises before daybreak'], ['ó fún ilé ní oúnjẹ', 'she gives food to the household'], ['den Dienerinnen ihre Portionen', 'their portions to the servant women']);
reframe(16, `{{he}}—{{pcm}}, {{yo}}, then {{de}}. Highkey, she evaluates land, buys it, and plants a vineyard from what her hands earned. {{jam}}.`,
  ['she check that field well', 'she evaluates that field carefully'], ['ó rà á fúnra rẹ', 'she buys it herself'], ['vom Ertrag ihrer Hände ein Weinberg', 'a vineyard from the fruit of her hands']);
reframe(17, `{{he}}—{{pcm}}. {{yo}} for {{de}}. No cap, she puts real strength into the work before her. {{fr}}.`,
  ['she put strength for waist', 'she girds her waist with strength'], ['ó mú apá rẹ lágbára', 'she strengthens her arms'], ['die Arbeit mit ihren Händen', 'the work with her hands']);
reframe(18, `{{he}}—{{pcm}}, and {{yo}} stays bright {{de}}. For real, she sees that her trade is profitable and her lamp keeps burning at night. {{ig}}.`,
  ['her trade dey bring profit', 'her trade brings profit'], ['fìtílà rẹ ń jó', 'her lamp is burning'], ['bis tief in die Nacht', 'until deep into the night']);
reframe(19, `{{he}}—{{pcm}}. {{yo}} grips it while {{de}}. Lowkey, her craft has practiced hands. {{ha}}.`,
  ['her fingers work the spindle', 'her fingers work the spindle'], ['ọwọ́ rẹ di ọ̀pá irun mú', 'her hand grips the distaff'], ['beide Hände bleiben beschäftigt', 'both hands stay occupied']);
reframe(20, `{{he}}—{{pcm}} to {{yo}}; {{de}}. No cap, her strength moves outward toward people in need. {{jam}}.`,
  ['she open her hand wide', 'she opens her hand wide'], ['àwọn talákà àti aláìní', 'the poor and needy'], ['sie reicht ihnen Hilfe', 'she extends help to them']);
reframe(21, `{{he}}—{{pcm}}. {{yo}} wear {{de}}. For real, snow does not frighten her for her household because everyone is clothed in scarlet. {{fr}}.`,
  ['snow no frighten her house', 'snow does not frighten her household'], ['gbogbo ilé rẹ wọ aṣọ', 'her whole household wears clothing'], ['ein warmes scharlachrotes Gewand', 'a warm scarlet garment']);
reframe(22, `{{he}}—{{pcm}}. {{yo}} meets {{de}} in her own clothing. Highkey, her craft shows in the coverings she makes and the linen and purple she wears. {{ig}}.`,
  ['she make covers for herself', 'she makes coverings for herself'], ['aṣọ ọ̀gbọ̀ dídára ni ó wọ', 'she wears fine linen'], ['Purpur in ihrer Kleidung', 'purple in her clothing']);
reframe(23, `{{he}}—{{pcm}}. {{yo}} among {{de}}. For real, her husband is known at the city gates, seated with the land's elders. {{ha}}.`,
  ['her husband known for gate', 'her husband is known at the gate'], ['ó jókòó níbẹ̀ pẹ̀lú wọn', 'he sits there with them'], ['den Ältesten des Landes', 'the elders of the land']);
reframe(24, `{{he}}—{{pcm}}, {{yo}}, and {{de}}. No cap, her work reaches the market. {{jam}}.`,
  ['she make fine linen cloth', 'she makes fine linen garments'], ['ó ń tà á fún wọn', 'she sells it to them'], ['Gürtel an die Händler', 'belts to the merchants']);
reframe(25, `{{he}}—{{pcm}} and {{yo}} clothe her; {{de}}. For real, her strength and dignity let her meet the days ahead with joy. {{es}}.`,
  ['strength dey her like cloth', 'strength clothes her'], ['ọlá ń bo ara rẹ', 'dignity covers her'], ['sie lacht dem kommenden Tag entgegen', 'she laughs at the coming day']);
reframe(26, `{{he}}—{{pcm}}; {{yo}} sits {{de}}. No cap, her speech joins wisdom with kind instruction. {{sw}}.`,
  ['she open mouth with wisdom', 'she opens her mouth with wisdom'], ['ẹ̀kọ́ inú rere wà', 'kind teaching is present'], ['auf ihrer eigenen Zunge', 'on her own tongue']);
reframe(27, `{{he}}—{{pcm}}; {{yo}} does not {{de}}. For real, she watches her household's ways and refuses the bread of idleness.`,
  ['she watch how house move', 'she watches how her household goes'], ['oúnjẹ ọ̀lẹ kì í jẹ', 'she does not eat the bread of idleness'], ['vom Brot der Untätigkeit leben', 'live on the bread of idleness']);
reframe(28, `{{he}}—{{pcm}}. {{yo}}, and {{de}}. Seriously, her household speaks gratitude aloud.`,
  ['her children stand bless am', 'her children rise and call her blessed'], ['ọkọ rẹ náà dìde', 'her husband also rises'], ['auch er lobt sie', 'he too praises her']);
reframe(29, `“{{he}}”—{{pcm}}, yet {{yo}}. {{de}}. No cap, he tells her she rises above them all.`,
  ['many women do strong work', 'many women act with strength'], ['ìwọ sàn ju gbogbo wọn lọ', 'you surpass them all'], ['du übertriffst sie alle', 'you surpass them all']);
reframe(30, `{{he}}—{{pcm}}, {{yo}}, but {{de}}. For real, the woman who fears the LORD is the one to praise.`,
  ['charm fit deceive person well', 'charm can deceive a person'], ['ẹwà ara ń kọjá lọ', 'physical beauty passes away'], ['die Gottesfürchtige verdient Lob', 'the God-fearing woman deserves praise']);
reframe(31, `{{he}}—{{pcm}}. {{yo}} shall praise her {{de}}. Highkey, let the work of her own hands be recognized in public.`,
  ['give her fruit of work', 'give her the fruit of her labor'], ['iṣẹ́ ọwọ́ rẹ yìn ín', 'the work of her hands praises her'], ['an den Toren der Stadt', 'at the city gates']);

for (const [verse, meaning] of [
  [3, 'do not give your strength to women or your ways to what destroys kings'],
  [4, 'it is not for kings to drink wine or for princes strong drink'],
  [5, 'lest they drink, forget the law, and change judgment of the afflicted'],
  [7, 'let the sufferer drink, forget poverty, and remember misery no more'],
  [8, 'speak for the voiceless and all who face destruction'],
  [10, 'who can find a woman of strength; her value is beyond rubies'],
  [11, 'her husband’s heart trusts her and he lacks no gain'],
  [15, 'she rises at night and provides food for her house and portions for servants'],
  [16, 'she considers and buys a field and plants a vineyard from her earnings'],
  [20, 'she opens her hand to the poor and reaches toward the needy'],
  [25, 'strength and dignity clothe her and she laughs at a future day'],
  [26, 'her mouth opens with wisdom and kind teaching is on her tongue'],
  [28, 'her children rise and bless her; her husband praises her'],
  [30, 'charm deceives and beauty fades, but the woman who fears the LORD is praised'],
  [31, 'give her the fruit of her hands and let her works praise her at the gates'],
]) rows[verse - 1].sw.find((item) => item[0] === 'he')[2] = meaning;

writeWisdomDraft('Proverbs', 31, rows);
