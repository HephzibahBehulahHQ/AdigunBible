import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} toward {{yo}}; {{de}}? For real, I look to the hills and ask where help comes from. {{fr}}; {{ig}}; {{es}}.`,
    ['I lift my eyes', 'I lift my eyes'], ['àwọn òkè tí mo rí', 'the hills that I see'], ['woher kommt meine Hilfe', 'where does my help come from'], ['esa einai el heharim meayin yavo ezri', 'I lift my eyes to the hills; where will my help come from'], [['fr', 'je lève les yeux vers les montagnes', 'I lift my eyes to the hills'], ['ig', 'ele anya m n ugwu', 'I lift my eyes to the hills'], ['es', 'de dónde vendrá mi ayuda', 'where will my help come from']]),
  row(`{{he}}—{{pcm}} from {{yo}}, the One who {{de}}. No cap, my help comes from the LORD who made heaven and earth. {{fr}}; {{ig}}; {{sw}}.`,
    ['my help come from God', 'my help comes from God'], ['Olúwa tó ń ràn mí', 'the LORD who helps me'], ['Himmel und Erde geschaffen hat', 'made heaven and earth'], ['ezri meim Adonai oseh shamayim vaaretz', 'my help comes from the LORD, maker of heaven and earth'], [['fr', 'mon secours vient du Seigneur', 'my help comes from the LORD'], ['ig', 'enyemaka m sitere n Onyenwe anyị', 'my help comes from the LORD'], ['sw', 'msaada wangu watoka kwa Bwana', 'my help comes from the LORD']]),
  row(`{{he}}—{{pcm}} will not slip; {{yo}} does not {{de}}. For real, your keeper stays awake over every step. {{fr}}; {{ig}}.`,
    ['your foot no go slip', 'your foot will not slip'], ['ẹni tó ń ṣọ́ ọ', 'the one who watches you'], ['niemals in Schlaf fallen', 'never fall asleep'], ['al yiten lamot raglekha al yanum shomrekha', 'he will not let your foot slip; your keeper will not slumber'], [['fr', 'il ne laissera pas glisser ton pied', 'he will not let your foot slip'], ['ig', 'onye nche gị anaghị arahụ ụra', 'your keeper does not sleep']]),
  row(`{{he}}—{{pcm}} over Israel; {{yo}} and {{de}} never take him away. No cap, behold the keeper who never sleeps. {{fr}}; {{ig}}.`,
    ['God guard all Israel', 'God guards all Israel'], ['oorun kò mú un', 'sleep does not overtake him'], ['er schlummert und schläft nicht', 'he neither slumbers nor sleeps'], ['hineh lo yanum velo yishan shomer Yisrael', 'the keeper of Israel neither slumbers nor sleeps'], [['fr', 'le gardien Israël veille', 'Israel’s keeper watches'], ['ig', 'onye nche Izrel anaghị ehi ụra', 'Israel’s keeper does not sleep']]),
  row(`{{he}}—{{pcm}} keeps you; {{yo}} rests {{de}}. For real, the LORD is your shade at your right hand. {{ha}}; {{jam}}.`,
    ['Lord dey guard you', 'the LORD guards you'], ['òjìji ní ọwọ́ ọ̀tún', 'shade at the right hand'], ['an deiner rechten Seite', 'at your right side'], ['Adonai shomrekha Adonai tzilkha al yad yeminekha', 'the LORD guards you and is your shade at your right hand'], [['ha', 'Ubangiji shi ne mai kiyaye ka', 'the LORD is your keeper'], ['jam', 'God shade pon yuh right', 'God shades your right side']]),
  row(`{{he}}—{{pcm}} will not strike {{yo}}, nor {{de}} at night. No cap, the sun and moon are inside God's keeping. {{ha}}; {{jam}}.`,
    ['sun no hurt by day', 'the sun will not harm by day'], ['ní ọ̀sán tí ó mọ́', 'in the bright daytime'], ['der Mond nicht nachts', 'the moon not at night'], ['yomam hashemesh lo yakekah veyareach balaylah', 'the sun will not strike by day nor the moon by night'], [['ha', 'rana ba za ta buge ka ba', 'the sun will not strike you'], ['jam', 'moon cyaan harm yuh night', 'the moon cannot harm you at night']]),
  row(`{{he}}—{{pcm}} from {{yo}}; {{de}} reaches your soul. For real, the LORD guards your life against evil. {{ha}}; {{jam}}.`,
    ['God guard you from evil', 'God guards you from evil'], ['ibi gbogbo tó ń bọ̀', 'every evil that comes'], ['er bewahrt deine Seele', 'he keeps your soul'], ['Adonai yishmorkha mikol ra yishmor et nafshekha', 'the LORD guards you from all evil and keeps your soul'], [['ha', 'zai kiyaye ranka daga sharri', 'he protects your life from evil'], ['jam', 'God protect yuh soul', 'God protects your soul']]),
  row(`{{he}}—{{pcm}} and {{yo}} are in {{de}} forever. No cap, the LORD watches your going out and coming in from now on. {{ha}}; {{jam}}.`,
    ['God guard your going out', 'God guards your going out'], ['ìpadàbọ̀ rẹ sí ilé', 'your coming back home'], ['von jetzt an für immer', 'from now on forever'], ['Adonai yishmor tzetkha uvoekha meatah vead olam', 'the LORD guards your going out and coming in from now forever'], [['ha', 'fitarka da shigarka har abada', 'your going out and coming in forever'], ['jam', 'God keep yuh coming in', 'God keeps your coming in']]),
];

writePsalmsDraft(121, rows, 'saved local Chapter 121.txt');
