import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{pcm}} toward {{yo}}—the hills fill my view. {{he}}; {{de}}? {{fr}}, {{ig}}—I search those hills for {{es}}.`,
    ['I lift my eyes', 'I lift my eyes'], ['àwọn òkè tí mo rí', 'the hills that I see'], ['woher kommt meine Hilfe', 'where does my help come from'], ['esa einai el heharim meayin yavo ezri', 'I lift my eyes to the hills; where will my help come from'], [['fr', 'les montagnes', 'the hills'], ['ig', 'ugwu', 'hills'], ['es', 'ayuda', 'help']]),
  row(`{{pcm}}—my help has a name: the LORD, {{yo}}. {{he}}; {{de}}—he made heaven and earth. {{fr}}, {{ig}}, {{sw}}—he is the source.`,
    ['my help come from God', 'my help comes from God'], ['Olúwa tó ń ràn mí', 'the LORD who helps me'], ['Himmel und Erde geschaffen hat', 'made heaven and earth'], ['ezri meim Adonai oseh shamayim vaaretz', 'my help comes from the LORD, maker of heaven and earth'], [['fr', 'secours', 'help'], ['ig', 'enyemaka', 'help'], ['sw', 'msaada', 'help']]),
  row(`Your footing is held, {{pcm}}. {{he}}—{{yo}} stays awake, {{de}}. {{fr}} will not slip; {{ig}} will not sleep.`,
    ['your foot no go slip', 'your foot will not slip'], ['ẹni tó ń ṣọ́ ọ', 'the one who watches you'], ['er wird niemals einschlafen', 'he will never fall asleep'], ['al yiten lamot raglekha al yanum shomrekha', 'he will not let your foot slip; your keeper will not slumber'], [['fr', 'ton pied', 'your foot'], ['ig', 'onye nche gị', 'your keeper']]),
  row(`Look at Israel's keeper, {{he}}, {{pcm}}. {{yo}}; {{de}}. {{fr}}, {{ig}}—he never sleeps.`,
    ['God guard all Israel', 'God guards all Israel'], ['oorun kò mú un', 'sleep does not overtake him'], ['er schlummert und schläft nicht', 'he neither slumbers nor sleeps'], ['hineh lo yanum velo yishan shomer Yisrael', 'the keeper of Israel neither slumbers nor sleeps'], [['fr', 'le gardien d’Israël', 'the keeper of Israel'], ['ig', 'onye nche Izrel', 'the keeper of Israel']]),
  row(`{{pcm}}; {{he}}. {{yo}}—the LORD's shade stays at your right hand, {{de}}. {{ha}}; {{jam}}.`,
    ['Lord dey guard you', 'the LORD guards you'], ['òjìji ní ọwọ́ ọ̀tún', 'shade at the right hand'], ['an deiner rechten Seite', 'at your right side'], ['Adonai shomrekha Adonai tzilkha al yad yeminekha', 'the LORD guards you and is your shade at your right hand'], [['ha', 'Ubangiji shi ne mai kiyaye ka', 'the LORD is your keeper'], ['jam', 'God shade pon yuh right', 'God shades your right side']]),
  row(`{{pcm}}—daylight cannot strike you, {{yo}}. {{he}}—even at night, {{de}}. {{ha}}; {{jam}}.`,
    ['sun no hurt by day', 'the sun will not harm by day'], ['ní ọ̀sán tí ó mọ́', 'in the bright daytime'], ['der Mond trifft dich nicht', 'the moon does not strike you'], ['yomam hashemesh lo yakekah veyareach balaylah', 'the sun will not strike by day nor the moon by night'], [['ha', 'rana ba za ta buge ka ba', 'the sun will not strike you'], ['jam', 'moon cyaan harm yuh night', 'the moon cannot harm you at night']]),
  row(`{{pcm}}. {{he}}—the LORD keeps you from {{yo}} and holds your life, {{de}}. {{ha}}; {{jam}}.`,
    ['God guard you from evil', 'God guards you from evil'], ['ibi gbogbo tó ń bọ̀', 'every evil that comes'], ['er bewahrt deine Seele', 'he keeps your soul'], ['Adonai yishmorkha mikol ra yishmor et nafshekha', 'the LORD guards you from all evil and keeps your soul'], [['ha', 'zai kiyaye ranka daga sharri', 'he protects your life from evil'], ['jam', 'God protect yuh soul', 'God protects your soul']]),
  row(`The LORD holds your every departure, {{pcm}}, and every return, {{yo}}. {{he}}—he keeps both {{de}}. {{ha}}; {{jam}}.`,
    ['God guard your going out', 'God guards your going out'], ['bí o ṣe ń wọlé', 'as you come in'], ['von jetzt an für immer', 'from now on forever'], ['Adonai yishmor tzetkha uvoekha meatah vead olam', 'the LORD guards your going out and coming in from now forever'], [['ha', 'fitarka da shigarka har abada', 'your going out and coming in forever'], ['jam', 'God keep yuh coming in', 'God keeps your coming in']]),
];

writePsalmsDraft(121, rows, 'saved local Chapter 121.txt');
