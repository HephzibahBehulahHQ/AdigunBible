import { writePsalmsDraft } from './draft-local-psalms-common.mjs';
const row = (text, pcm, yo, de, he, extra) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Y'all, bring the joy loud to the LORD: {{pcm}}. {{yo}}; {{de}}—{{he}}. Our saving rock deserves the whole song, fr. {{fr}}; {{es}}.`,
    ['make we sing for our rescue rock','let us sing for the rock of our salvation'], ['ẹ jẹ́ ká kọrin sí Olúwa','let us sing to the LORD'], ['jauchzt dem Fels unseres Heils','shout to the rock of our salvation'], ['nerannenah laAdonai nariah letzur yisheinu','let us sing to the LORD and shout to the rock of our salvation'], [['fr','chantons avec joie au Seigneur','let us sing joyfully to the LORD'], ['es','cantemos al Señor con gozo','let us sing to the LORD with joy']]),
  row(`Let's show up before him grateful, not quiet: {{pcm}}; {{yo}}. {{de}}; {{he}}. Bring psalms and let joy ring, for real. {{ig}}; {{ha}}.`,
    ['make we come with thanks and song','let us come with thanks and song'], ['ẹ jẹ́ ká dúpẹ́ níwájú rẹ̀','let us thank him in his presence'], ['mit Psalmen vor ihm jubeln','rejoice before him with psalms'], ['nekaddemah fanav betodah bizmirot naria lo','let us come before him with thanksgiving and shout with psalms'], [['ig','ka anyị bịa na ekele','let us come with thanksgiving'], ['ha','mu zo da godiya','let us come with thanksgiving']]),
  row(`Because the LORD is great, no cap: {{pcm}}. {{yo}}; {{de}}—{{he}}. Above every so-called god, this King reigns. {{ha}}; {{ig}}.`,
    ['God big pass every other god','God is greater than all other gods'], ['Olúwa ni Ọlọ́run ńlá','the LORD is a great God'], ['ein großer König über alle Götter','a great King above all gods'], ['ki el gadol Adonai umelekh gadol al kol elohim','the LORD is a great God and a great King above all gods'], [['ha','shi babban sarki ne','he is a great king'], ['ig','nnukwu eze karịa chi niile','great king above all gods']]),
  row(`Go down to earth's deepest cut or up its highest ridge: {{pcm}}; {{yo}}. {{de}}; {{he}}. Both are in his hand, fam. {{jam}}.`,
    ['deep earth and high hills na im own','the deep earth and high hills belong to him'], ['ìsàlẹ̀ ayé wà lọ́wọ́ rẹ̀','the depths of the earth are in his hand'], ['die Gipfel der Berge gehören ihm','the mountain summits belong to him'], ['asher beyado mechkre aretz vetoeafot harim lo','in his hand are earth’s depths and the mountain heights are his'], [['jam','Di deep an high hills belong fi him','the depths and high hills belong to him']]),
  row(`Look at that sea, fam: it is his, because he made it. {{pcm}}; {{yo}}. {{de}}—{{he}}. Even the dry ground took shape in his own hands. {{fr}}; {{jam}}.`,
    ['sea na im own im make am','the sea is his; he made it'], ['ọwọ́ rẹ̀ ni ó dá ilẹ̀ gbígbẹ','his hands formed the dry land'], ['das Meer gehört ihm','the sea belongs to him'], ['asher lo hayam vehu asahu veyabbeshet yadav yatzaru','the sea is his, he made it, and his hands formed the dry land'], [['fr','ses mains ont formé la terre','his hands formed the land'], ['jam','Him mek di sea an land','he made the sea and land']]),
  row(`Come closer, fam; bend the knees and bow low: {{pcm}}. {{yo}}; {{de}}—{{he}}. Our Maker is worthy of worship. {{ig}}.`,
    ['make we kneel worship God','let us kneel and worship God'], ['ẹ jẹ́ ká kúnlẹ̀ níwájú Olúwa','let us kneel before the LORD'], ['knien vor unserem Schöpfer','kneel before our Maker'], ['bohu nishtachaveh venikhraah nivrekhah lifnei Adonai oseinu','come worship, bow, and kneel before the LORD our Maker'], [['ig','ka anyị kpọọ isiala n’ihu Chineke','let us bow before God']]),
  row(`See who we belong to, fam: he's our God; {{pcm}}. {{yo}}—{{de}}. His hand gathers this whole pasture flock; {{he}}. Today his voice is calling, so hear him. {{ha}}; {{fr}}.`,
    ['we be people for im pasture','we are the people of his pasture'], ['àgùntàn ọwọ́ rẹ̀ ni wá','we are sheep of his hand'], ['er ist unser Gott','he is our God'], ['ki hu Eloheinu vaanachnu am marito vetzon yado hayom im bekolo tishmau','he is our God and we are his pasture people and sheep; today if you hear his voice'], [['ha','ku saurari muryarsa yau','listen to his voice today'], ['fr','écoutez sa voix aujourd’hui','hear his voice today']]),
  row(`Do not lock your heart shut, y'all: {{pcm}}; {{yo}}. {{de}}—{{he}}. Remember that wilderness day of provocation and testing; do not replay it. {{jam}}.`,
    ['no harden your heart like wilderness day','do not harden your heart like that wilderness day'], ['ẹ má ṣe sé ọkàn yín mọ́','do not close your hearts'], ['wie damals in der Wüste','as back then in the wilderness'], ['al takshu levavkhem kimrivah keyom massah bamidbar','do not harden your hearts as at Meribah, as at Massah in the wilderness'], [['jam','Nuh lock up yuh heart','do not harden your heart']]),
  row(`Hold up—God's voice cuts in: “Your ancestors kept testing me there: {{pcm}}. {{yo}}; {{de}}—{{he}}. They saw my work with their own eyes, and still put me to the test.” {{fr}}.`,
    ['dem test me though dem see my work','they tested me although they saw my work'], ['àwọn baba yín dán mi wò','your ancestors tested me'], ['sie hatten mein Werk gesehen','they had seen my work'], ['asher nissuni avoteikhem bechanuni gam rau faoli','your fathers tested and tried me though they saw my work'], [['fr','ils ont vu mon œuvre','they saw my work']]),
  row(`God says, “Forty years with that generation—seriously, their wandering hearts grieved me: {{pcm}}. {{yo}}; {{de}}—{{he}}. They never learned the way I lead.” {{ig}}; {{sw}}.`,
    ['dem hearts dey wander still','their hearts keep straying'], ['ogójì ọdún ni wọ́n ń ṣìnà lọ́kàn','for forty years they strayed in heart'], ['sie kannten meine Wege nicht','they did not know my ways'], ['arbaim shanah akut bedor vaomar am toei levav hem vehem lo yadeu derakhai','for forty years I loathed that generation: their hearts err and they do not know my ways'], [['ig','ha amaghị ụzọ m','they did not know my ways'], ['sw','hawakuzijua njia zangu','they did not know my ways']]),
  row(`“So in my anger I swore it,” God says: {{pcm}}. {{yo}}; {{de}}—{{he}}. They would not enter my rest. That warning stays heavy, no cap. {{ha}}; {{jam}}.`,
    ['I swear say dem no go enter my rest','I swore they would not enter my rest'], ['wọn kò ní wọ inú ìsinmi mi','they will not enter my rest'], ['in meinem Zorn schwor ich','in my anger I swore'], ['asher nishbati veapi im yevo un el menuchati','I swore in my anger they shall not enter my rest'], [['ha','ba za su shiga hutuna ba','they will not enter my rest'], ['jam','Dem nah enter mi rest','they will not enter my rest']]),
];

const voice = [
  `Come on, let's sing to the Lord—{{pcm}}! {{yo}}; let the rock who saved us hear our joy, {{de}}, {{fr}}, {{es}}. {{he}}.`,
  `Let's walk into his presence grateful, {{pcm}}; {{yo}}. Bring psalms and let the joy ring: {{de}}, {{ig}}, {{ha}}. {{he}}.`,
  `The Lord is a great God, {{yo}}; a great King above every god, {{pcm}}. {{de}}; {{ha}}; {{ig}}. {{he}}.`,
  `Go down to earth's deepest places or up to the mountain peaks: all of it is in his hand, {{pcm}}. {{yo}}; {{de}}; {{jam}}. {{he}}.`,
  `The sea belongs to him because he made it—{{pcm}}—and his hands shaped dry land, {{yo}}. {{de}}; {{fr}}; {{jam}}. {{he}}.`,
  `Come worship; bow low before the Lord who made us, {{pcm}}. {{yo}}; {{de}}; {{ig}}. {{he}}.`,
  `He is our God, and {{pcm}}; we are the sheep he tends, {{yo}}. {{de}}; {{ha}}; {{fr}}. Today, if you hear his voice, listen: {{he}}.`,
  `Don't harden your hearts like they did in the wilderness, {{pcm}}; {{yo}}. Remember that day of testing: {{de}}; {{jam}}. {{he}}.`,
  `“Your ancestors tested me even after seeing what I did—{{pcm}}. {{yo}}; {{de}}; {{fr}}. {{he}}.”`,
  `“For forty years that generation grieved me; {{pcm}}. I said, ‘Their hearts keep straying; they haven't learned my ways.’ {{yo}}; {{de}}; {{ig}}; {{sw}}. {{he}}.”`,
  `“In my anger, {{pcm}}. That oath was final: they will not enter my rest—{{yo}}. {{de}}; {{ha}}; {{jam}}. {{he}}.”`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];
writePsalmsDraft(95, rows, 'saved bible.zip Psalm 95 (11 verses)');
