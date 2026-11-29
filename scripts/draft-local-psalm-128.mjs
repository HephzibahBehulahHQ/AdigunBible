import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{pcm}}. Every reverent step stays on the LORD's road, {{yo}}; {{de}}. {{he}}—that is the blessed way. {{fr}}; {{ig}}; {{es}}.`,
    ['blessed person fear the Lord', 'blessed is one who reveres the LORD'], ['ń rìn ní ọ̀nà rẹ̀', 'walks in his ways'], ['seine Wege wirklich geht', 'truly walks his ways'], ['ashrei kol yere Adonai haholekh bidrachav', 'blessed is everyone fearing the LORD and walking his ways'], [['fr', 'marche dans ses voies', 'walks in his ways'], ['ig', 'na eje ije n ụzọ ya', 'walks in his ways'], ['es', 'feliz quien teme al Señor', 'happy is one fearing the LORD']]),
  row(`You will eat what your own hands worked for, {{pcm}}, {{yo}}. {{he}}—{{de}}. {{fr}}; {{ig}}; {{sw}}.`,
    ['eat food from your work', 'eat food from your work'], ['iṣẹ́ ọwọ́ tirẹ gan', 'the work of your own hands'], ['glücklich und wohlauf sein', 'be happy and well'], ['yegia kapeikha ki tokhel ashrekha vetov lakh', 'you eat the fruit of your hands’ work; happy and well are you'], [['fr', 'manger le fruit du travail de tes mains', 'eat the fruit of your hands’ work'], ['ig', 'rie mkpụrụ ọrụ aka gị', 'eat the fruit of your hands’ labor'], ['sw', 'utakula matunda ya kazi yako', 'you will eat the fruit of your work']]),
  row(`At home, {{pcm}}—{{yo}} beside your house; {{de}} cluster round your table. {{he}}; {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['your wife like fruitful vine', 'your wife like a fruitful vine'], ['àjàrà eléso lẹ́gbẹ̀ẹ́ ilé', 'a fruitful vine beside the home'], ['Kinder wie junge Olivenbäume', 'children like young olive trees'], ['eshtekha kegefen poriyah beyarketei veitekha', 'your wife is like a fruitful vine by your house'], [['fr', 'tes enfants comme jeunes oliviers', 'your children like young olive plants'], ['ig', 'ụmụ gị dịka osisi olive', 'your children like olive trees'], ['ha', 'matarka kamar itacen inabi', 'your wife like a vine'], ['jam', 'pickney round di table', 'children around the table']]),
  row(`Look at that blessing, {{pcm}}, for {{yo}} and all who {{de}}. {{he}}—the LORD blesses those who revere him. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['God bless person like this', 'God blesses a person this way'], ['ẹni tó bẹ̀rù Olúwa', 'one who fears the LORD'], ['den HERRN wirklich fürchtet', 'truly reveres the LORD'], ['hineh ki chen yevorakh gaver yere Adonai', 'behold, thus is the person blessed who fears the LORD'], [['fr', 'béni celui qui craint Dieu', 'blessed is one fearing God'], ['ig', 'ngọzi dịịrị onye na atụ egwu Chineke', 'blessing belongs to one revering God'], ['ha', 'albarka ga mai tsoron Ubangiji', 'blessing for one fearing the LORD'], ['jam', 'blessing fi God fearing people', 'blessing for God-fearing people']]),
  row(`May the LORD bless you from Zion, {{pcm}}, {{yo}}. {{he}}—and may you see Jerusalem's good, {{de}}, all your days. {{ha}}; {{jam}}.`,
    ['Lord bless you from Zion', 'the LORD blesses you from Zion'], ['láti Òkè Síónì gan-an', 'from Mount Zion itself'], ['Jerusalems Wohlergehen täglich sehen', 'see Jerusalem’s welfare daily'], ['yevarekhekha Adonai mitziyon ureeh betuv Yerushalayim', 'the LORD bless you from Zion and let you see Jerusalem’s good'], [['ha', 'Ubangiji ya albarkace ka daga Sihiyona', 'the LORD bless you from Zion'], ['jam', 'see Jerusalem good all days', 'see Jerusalem’s good all your days']]),
  row(`May you see your children's children, {{pcm}}, {{yo}}. {{he}}—and {{de}}. {{ha}}; {{jam}}.`,
    ['you see your grandchildren', 'you see your grandchildren'], ['àwọn ọmọ ọmọ rẹ', 'your children’s children'], ['Friede sei über Israel', 'peace be upon Israel'], ['ureeh vanim levaneikha shalom al Yisrael', 'see your children’s children and peace upon Israel'], [['ha', 'za ka ga jikokinka', 'you will see your grandchildren'], ['jam', 'peace rest pon Israel', 'peace rests on Israel']]),
];

writePsalmsDraft(128, rows, 'saved local Chapter 128.txt');
