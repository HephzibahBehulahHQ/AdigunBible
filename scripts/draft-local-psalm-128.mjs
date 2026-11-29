import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}} who {{yo}} and {{de}}. For real, reverence for the LORD shows up in the path you walk. {{fr}}; {{ig}}; {{es}}.`,
    ['blessed person fear the Lord', 'blessed is one who reveres the LORD'], ['ń rìn ní ọ̀nà rẹ̀', 'walks in his ways'], ['seine Wege wirklich geht', 'truly walks his ways'], ['ashrei kol yere Adonai haholekh bidrachav', 'blessed is everyone fearing the LORD and walking his ways'], [['fr', 'marche dans ses voies', 'walks in his ways'], ['ig', 'na eje ije n ụzọ ya', 'walks in his ways'], ['es', 'feliz quien teme al Señor', 'happy is one fearing the LORD']]),
  row(`{{he}}—{{pcm}} from {{yo}}; {{de}} follows you. No cap, the labor of your own hands will feed you and go well with you. {{fr}}; {{ig}}; {{sw}}.`,
    ['eat food from your work', 'eat food from your work'], ['iṣẹ́ ọwọ́ tirẹ̀ gan', 'the work of your own hands'], ['glücklich und wohlauf sein', 'be happy and well'], ['yegia kapeikha ki tokhel ashrekha vetov lakh', 'you eat the fruit of your hands’ work; happy and well are you'], [['fr', 'manger le travail de tes mains', 'eat from the work of your hands'], ['ig', 'rie mkpụrụ ọrụ aka gị', 'eat the fruit of your hands’ labor'], ['sw', 'utakula matunda ya kazi yako', 'you will eat the fruit of your work']]),
  row(`{{he}}—{{pcm}} is pictured as {{yo}} beside your home; {{de}} gather around your table. For real, the poem blesses wife and children with living growth. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['your wife like fruitful vine', 'your wife like a fruitful vine'], ['àjàrà eléso lẹ́gbẹ̀ẹ́ ilé', 'a fruitful vine beside the home'], ['Kinder wie junge Olivenbäume', 'children like young olive trees'], ['eshtekha kegefen poriyah beyarketei veitekha', 'your wife is like a fruitful vine by your house'], [['fr', 'tes enfants comme jeunes oliviers', 'your children like young olive plants'], ['ig', 'ụmụ gị dịka osisi olive', 'your children like olive trees'], ['ha', 'matarka kamar itacen inabi', 'your wife like a vine'], ['jam', 'pickney round di table', 'children around the table']]),
  row(`{{he}}—{{pcm}} is the pattern for {{yo}} who {{de}}. No cap, this is the blessing pictured for a person who fears the LORD. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['God bless person like this', 'God blesses a person this way'], ['ẹni tó bẹ̀rù Olúwa', 'one who fears the LORD'], ['den HERRN wirklich fürchtet', 'truly reveres the LORD'], ['hineh ki chen yevorakh gaver yere Adonai', 'behold, thus is the person blessed who fears the LORD'], [['fr', 'béni celui qui craint Dieu', 'blessed is one fearing God'], ['ig', 'ngọzi dịịrị onye na atụ egwu Chineke', 'blessing belongs to one revering God'], ['ha', 'albarka ga mai tsoron Ubangiji', 'blessing for one fearing the LORD'], ['jam', 'blessing fi God fearing people', 'blessing for God-fearing people']]),
  row(`{{he}}—{{pcm}} reaches you from {{yo}}; {{de}} through all your days. For real, may you see Jerusalem flourish while you live. {{ha}}; {{jam}}.`,
    ['Lord bless you from Zion', 'the LORD blesses you from Zion'], ['Òkè Síónì ibi mímọ́', 'Mount Zion, a holy place'], ['Jerusalems Wohlergehen täglich sehen', 'see Jerusalem’s welfare daily'], ['yevarekhekha Adonai mitziyon ureeh betuv Yerushalayim', 'the LORD bless you from Zion and let you see Jerusalem’s good'], [['ha', 'Ubangiji ya albarkace ka daga Sihiyona', 'the LORD bless you from Zion'], ['jam', 'see Jerusalem good all days', 'see Jerusalem’s good all your days']]),
  row(`{{he}}—{{pcm}} live to see {{yo}}, and {{de}} rest on Israel. No cap, the blessing reaches another generation. {{ha}}; {{jam}}.`,
    ['you see your grandchildren', 'you see your grandchildren'], ['àwọn ọmọ ọmọ rẹ̀', 'your children’s children'], ['Friede sei über Israel', 'peace be upon Israel'], ['ureeh vanim levaneikha shalom al Yisrael', 'see your children’s children and peace upon Israel'], [['ha', 'za ka ga jikokinka', 'you will see your grandchildren'], ['jam', 'peace rest pon Israel', 'peace rests on Israel']]),
];

writePsalmsDraft(128, rows, 'saved local Chapter 128.txt');
