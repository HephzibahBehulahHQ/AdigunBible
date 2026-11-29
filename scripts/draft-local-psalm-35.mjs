import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, {{pcm}}; {{he}}. {{yo}}, {{de}}—for real, stand with me against the ones fighting me. {{fr}}.`, sw: [
    ['pcm','God fight those wey fight me','God, fight those who fight me'], ['yo','jà fún mi Olúwa','fight for me, LORD'], ['de','streite mit meinen Gegnern','contend with my opponents'], ['he','rivah Adonai et yerivai','contend, LORD, with those who contend with me'], ['fr','combats ceux qui me combattent','fight those who fight me'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, take shield and buckler and rise to help. {{ig}}.`, sw: [
    ['pcm','God carry shield stand for me','God, take a shield and stand for me'], ['yo','mú ààbò àti asà rẹ','take your shield and buckler'], ['de','steh auf und hilf mir','rise up and help me'], ['he','hachazek magen vetzinnah vekumah beezrati','take shield and buckler; rise to help me'], ['ig','buru ọta bilie nyere m aka','take a shield; rise and help me'],
  ] },
  { text: `{{pcm}}; {{yo}}. {{he}}; {{de}}—say to my soul, “I am your salvation,” for real. {{ha}}.`, sw: [
    ['pcm','God block people wey chase me','God, block those who pursue me'], ['yo','fa ọ̀kọ̀ síta Olúwa','draw your spear, LORD'], ['de','sag meiner Seele ich rette dich','say to my soul I save you'], ['he','emor lenafshi yeshuatekh ani','say to my soul: I am your salvation'], ['ha','ka tare masu binsa da mashi','stop the pursuers with a spear'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, turn back their plans to hurt me. {{jam}}.`, sw: [
    ['pcm','shame those wey hunt my life','shame those who hunt my life'], ['yo','kí wọ́n yí padà','let them turn back'], ['de','lass ihre Pläne scheitern','let their plans fail'], ['he','yevoshu veyikalmu mevakshei nafshi','let those who seek my soul be ashamed and confounded'], ['jam','Mek dem turn back in shame','make them turn back in shame'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}, {{yo}}—for real, let the LORD's angel drive them away like chaff. {{fr}}.`, sw: [
    ['pcm','make dem blow like dry chaff','let them blow away like dry chaff'], ['yo','angẹli Olúwa lé wọn','the LORD’s angel pursues them'], ['de','vor dem starken Wind','before the strong wind'], ['he','yihyu kemotz lifnei ruach','let them be like chaff before wind'], ['fr','que son ange les chasse','let his angel chase them'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}, {{yo}}—seriously, let the angel pursue on that dark, slippery road. {{ig}}.`, sw: [
    ['pcm','make their road dark slippery','let their road be dark and slippery'], ['yo','angẹli Olúwa lépa wọn','the LORD’s angel pursues them'], ['de','finster und glatt sei ihr Weg','dark and slippery be their way'], ['he','yehi darkam choshekh vachalaklakot','let their way be dark and slippery'], ['ig','ka ụzọ ha gbaa ọchịchịrị','let their path become dark'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, I did them no wrong, yet they dug for my life. {{ha}}.`, sw: [
    ['pcm','dem hide trap without reason','they hide a trap without cause'], ['yo','wọ́n gbẹ́ ihò fún mi','they dug a pit for me'], ['de','ohne Grund lauern sie','they lie in wait without cause'], ['he','ki chinam tamnu li','for without cause they hid for me'], ['ha','sun ɓoye tarkon ba dalili','they hid a trap without cause'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, let the hidden net catch its maker by surprise. {{jam}}.`, sw: [
    ['pcm','make him own net catch am','let his own net catch him'], ['yo','ìparun dé bá a lojijì','destruction comes on him suddenly'], ['de','in seine Falle falle er','let him fall in his own trap'], ['he','tevoehu shoah lo yeda','let destruction come upon him unawares'], ['jam','Mek him own net trap him','let his own net trap him'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, my whole soul rejoices in the LORD's rescue. {{fr}}.`, sw: [
    ['pcm','my soul go rejoice for God','my soul will rejoice in God'], ['yo','nínú ìgbàlà rẹ ni mo yọ̀','I rejoice in his salvation'], ['de','über seine Rettung jubeln','rejoice over his salvation'], ['he','venafshi tagil bAdonai tasis biyeshuato','my soul rejoices in the LORD and his salvation'], ['fr','mon âme se réjouit du salut','my soul rejoices in salvation'],
  ] },
  { text: `{{pcm}}? {{he}}? {{yo}}, {{de}}—for real, who rescues the poor from those too strong for them like you do? {{ig}}.`, sw: [
    ['pcm','my bones cry who like you','my bones cry: who is like you'], ['yo','o gba aláìní lọ́wọ́ alágbára','you rescue the poor from the strong'], ['de','den Bedürftigen vor Räubern retten','rescue the needy from plunderers'], ['he','kol atzmotai tomarna Adonai mi khamokha','all my bones say: LORD, who is like you'], ['ig','ị na azọpụta ndị ogbenye n’aka ndị ike','you save the poor from the strong'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, they charged me with things I knew nothing about. {{ha}}.`, sw: [
    ['pcm','false witnesses rise accuse me','false witnesses rose to accuse me'], ['yo','wọ́n bi mí ní ohun tí mi ò mọ̀','they asked me about things I did not know'], ['de','Zeugen erheben falsche Anklagen','witnesses make false accusations'], ['he','yakumun edei chamas asher lo yadati','violent witnesses rise about what I did not know'], ['ha','shaidu na ƙarya sun taso','false witnesses have risen'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}, {{yo}}—for real, they paid back my good with evil and left my soul bereft. {{jam}}.`, sw: [
    ['pcm','dem pay my good with evil','they repay my good with evil'], ['yo','ọkàn mi sì di aláìní','my soul became bereft'], ['de','Gutes erwidern sie mit Bösem','they repay good with evil'], ['he','yeshalmuni raah tachat tov','they repay evil for good'], ['jam','Dem pay good back wid evil','they repay good with evil'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, I fasted and prayed for them. {{fr}}.`, sw: [
    ['pcm','when dem sick I wear sackcloth','when they were sick I wore sackcloth'], ['yo','mo rẹ ara mi pẹ̀lú àwẹ̀','I humbled myself by fasting'], ['de','mein Gebet kehrte zu mir zurück','my prayer returned to me'], ['he','vaani vachalotam levushi sak','when they were ill my clothing was sackcloth'], ['fr','je jeûnais et priais pour eux','I fasted and prayed for them'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, I bowed in grief as if mourning my own mother. {{ig}}.`, sw: [
    ['pcm','I mourn like for my mama','I mourned as for my mother'], ['yo','bí ọ̀rẹ́ tàbí arákùnrin','like a friend or brother'], ['de','ich beugte mich in Trauer','I bowed in grief'], ['he','kereach keav li hithalakhti','as a friend and brother I went about'], ['ig','m bere ákwá ka nne m nwụrụ','I mourned as if my mother died'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, when I fell, they gathered to tear at me without stopping. {{ha}}.`, sw: [
    ['pcm','when I fall dem celebrate','when I stumbled they celebrated'], ['yo','wọ́n péjọ sí mi láìmọ̀ mi','they gathered against me without my knowing'], ['de','sie zerreißen mich ohne Ende','they tear at me without stopping'], ['he','uveshalii samechu veneesafu alai','at my stumbling they rejoiced and gathered against me'], ['ha','sun taru suna murna da faɗuwata','they gathered and rejoiced at my fall'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, the feast mockers gnashed their teeth at me. {{jam}}.`, sw: [
    ['pcm','hypocrite mock me for feast','hypocrites mocked me at feasts'], ['yo','wọ́n ń pa eyín pọ̀ sí mi','they gnash their teeth at me'], ['de','Spötter höhnen beim Festmahl','mockers sneer at the feast'], ['he','charok alai shineihem Adonai','they gnash their teeth at me, LORD'], ['jam','Mockers grind dem teeth at mi','mockers gnash their teeth at me'],
  ] },
  { text: `{{pcm}}? {{he}}. {{yo}}, {{de}}—seriously, rescue my precious life from the lions. {{es}}.`, sw: [
    ['pcm','God how long you go watch','God, how long will you watch'], ['yo','gba ẹ̀mí mi lọ́wọ́ kìnnìún','save my life from lions'], ['de','rette mein Leben vor Zerstörung','save my life from destruction'], ['he','hatzilah nafshi mikefirim yechidati','save my soul from lions, my precious life'], ['es','rescata mi vida de los leones','rescue my life from the lions'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, I will praise you among the great congregation. {{sw}}.`, sw: [
    ['pcm','I go thank you for big gathering','I will thank you in a large gathering'], ['yo','ní ìjọ ńlá mo yin ọ','in a great assembly I praise you'], ['de','unter vielen Menschen preise ich dich','among many people I praise you'], ['he','odekha bekahal rav beam atzum','I thank you in the great congregation, among many people'], ['sw','nitakushukuru mbele ya umati mkubwa','I will thank you before a great crowd'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, do not let wrongful enemies rejoice or wink at my pain.`, sw: [
    ['pcm','no let enemies laugh at me','do not let enemies rejoice over me'], ['yo','wọ́n kórìíra mi láìnídìí','they hate me without cause'], ['de','kein heimliches Augenzwinkern über mich','no secret wink over me'], ['he','al yismechu li oyvai sheker','let not my false enemies rejoice over me'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, they plot deceit against quiet people in the land.`, sw: [
    ['pcm','dem no speak peace at all','they do not speak peace at all'], ['yo','wọ́n pète ètò èké','they devise deceitful plans'], ['de','gegen die Stillen im Land','against the quiet people in the land'], ['he','ki lo shalom yedaberu','for they do not speak peace'],
  ] },
  { text: `{{pcm}}; {{he}}. {{de}}; {{yo}}—for real, they opened wide and bragged, “Aha, aha! Our eyes saw it.”`, sw: [
    ['pcm','dem open mouth shout aha','they open their mouths and shout aha'], ['yo','ojú wa ti rí i','our eyes have seen it'], ['de','sie sperren ihre Münder weit auf','they open their mouths wide'], ['he','vayarchivu alai pihem amru','they opened their mouths wide against me and said'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, you have seen this; stay near me.`, sw: [
    ['pcm','God you see am no quiet','God, you see it; do not stay silent'], ['yo','má ṣe jìnnà sí mi','do not be far from me'], ['de','schweige nicht zu mir Herr','do not be silent to me, LORD'], ['he','raita Adonai al techerash','you have seen, LORD; do not be silent'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, rise up for my judgment and my cause, my God.`, sw: [
    ['pcm','God wake come judge my case','God, wake and judge my case'], ['yo','dìde fún ìdájọ́ mi','rise for my judgment'], ['de','tritt für meine Sache ein','stand up for my cause'], ['he','haeirah vehakitzah lemishpati Elohai Adonai','awake and rise for my judgment, my God and LORD'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, judge me by your righteousness and let my foes have no win.`, sw: [
    ['pcm','God judge me with your rightness','God, judge me according to your righteousness'], ['yo','ọ̀tá má yọ̀ lórí mi','let enemies not rejoice over me'], ['de','nach deiner Gerechtigkeit richte mich','judge me according to your righteousness'], ['he','shofteni ketzidkekha Adonai Elohai','judge me according to your righteousness, LORD my God'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, do not let them say, “Aha, just what we wanted. We swallowed him up.”`, sw: [
    ['pcm','no make dem say dem win','do not let them say they won'], ['yo','wọ́n fẹ́ kí n parun','they want me destroyed'], ['de','wir haben ihn verschlungen sagen sie','they say, we have swallowed him'], ['he','al yomru belibam balaanuhu','let them not say in their hearts we swallowed him'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—seriously, clothe those boasting over my hurt with shame and dishonor.`, sw: [
    ['pcm','shame those wey laugh at my pain','shame those who rejoice at my pain'], ['yo','kí wọ́n wọ aṣọ ìtìjú','let them wear the clothing of shame'], ['de','sie erheben sich gegen mich','they exalt themselves against me'], ['he','yevoshu veyachperu yachdav samechei raati','let those rejoicing in my hurt be ashamed and confounded together'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, let those who favor my righteous cause celebrate his care for his servant.`, sw: [
    ['pcm','make supporters shout joy for God','let supporters shout joy for God'], ['yo','Olúwa fẹ́ ire ọmọ iṣẹ́ rẹ','the LORD delights in his servant’s well-being'], ['de','der HERR sei groß gepriesen','let the LORD be greatly praised'], ['he','yaronu veyismechu chafetsei tzidki','let those who favor my righteous cause shout and rejoice'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—for real, all day my tongue will speak your righteousness and praise.`, sw: [
    ['pcm','my tongue go praise God all day','my tongue will praise God all day'], ['yo','mo ń sọ òdodo rẹ','I speak your righteousness'], ['de','dein Lob den ganzen Tag','your praise all day'], ['he','uleshoni tehgeh tzidkekha kol hayom','and my tongue speaks of your righteousness all day'],
  ] },
];

if (rows.length !== 28) throw new Error(`Psalm 35 draft incomplete: ${rows.length}/28 verses`);
writePsalmsDraft(35, rows, 'saved bible.zip Psalm 35 (28 verses)');
