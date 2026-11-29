import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, you {{pcm}} and scattered us; your displeasure {{yo}}. {{de}}—turn back to us again, {{he}}. {{fr}}; {{ig}}; {{ha}}.`, sw: [
    ['pcm','don cast us away','have cast us away'], ['yo','wà lórí gbogbo wa','is upon all of us'], ['de','kehre wieder zu uns','return to us again'], ['he','Elohim zenachtanu peratztanu anaftah teshovev lanu','God you cast us off, scattered us, were angry; restore us'], ['fr','reviens vers nous','return to us'], ['ig','laghachikwute anyị ọzọ','return to us again'], ['ha','ka dawo gare mu','return to us'],
  ] },
  { text: `You {{pcm}} and split the earth; {{yo}} because it still shakes. {{de}}; {{he}}—heal those breaks. {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','make earth shake hard','made the earth shake strongly'], ['yo','wo àwọn àlàfo rẹ̀ sàn','heal its breaches'], ['de','die Erde bebt noch','the earth still shakes'], ['he','hirash-ta eretz petzamtah refah shevareha ki matah','you made the earth tremble and split it; heal its breaches for it shakes'], ['fr','guéris ses brèches','heal its breaches'], ['ig','gwọọ mgbawa ya','heal its cracks'], ['jam','Di earth still shake','the earth still shakes'],
  ] },
  { text: `{{pcm}} to your people; you made us {{yo}}. {{de}}—it felt like a cup of staggering, {{he}}. {{ig}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','You don show hard things','you showed hard things'], ['yo','mu wáìnì ìyàlẹ́nu náà','drink that wine of astonishment'], ['de','gabst uns taumelnden Wein','gave us staggering wine'], ['he','hireita ammeka kashah hishkitanu yayin tarelah','you showed your people hardship and made us drink staggering wine'], ['ig','anyị ṅụrụ mmanya nke ụjọ','we drank wine of bewilderment'], ['ha','mun sha ruwan inabin ruɗani','we drank wine of bewilderment'], ['es','vino de aturdimiento','wine of staggering'],
  ] },
  { text: `Yet you {{pcm}} to those who fear you; {{yo}} because of truth. {{de}}; {{he}}. Selah. {{fr}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','give your people banner','give your people a banner'], ['yo','gbé àsíá náà sókè','raise that banner high'], ['de','für die Wahrheit entfaltet','unfurled for the truth'], ['he','natata lireeikha nes lehitnoses mipnei koshet','you gave those fearing you a banner to display because of truth'], ['fr','une bannière pour tes fidèles','a banner for your faithful ones'], ['ha','tutar da za a nuna','a banner to display'], ['jam','Wave di banner fi truth','wave the banner for truth'],
  ] },
  { text: `So your beloved {{pcm}}; {{yo}} and answer me. {{de}}—save by your right hand, {{he}}. {{ig}}; {{ha}}; {{sw}}.`, sw: [
    ['pcm','fit find rescue now','may find deliverance now'], ['yo','gbà wá là pẹ̀lú ọwọ́ ọ̀tún rẹ','save us with your right hand'], ['de','erhöre mich und rette','answer me and save'], ['he','lemaan yechaltzun yedidekha hoshia yeminekha vaaneni','so your beloved may be delivered; save with your right hand and answer me'], ['ig','zọpụta ndị ị hụrụ n’anya','save those you love'], ['ha','ka ceci ƙaunatattunka','save your beloved'], ['sw','waokoe wapendwa wako','save your beloved'],
  ] },
  { text: `God spoke in holiness: “{{pcm}}; {{yo}} and measure Succoth's valley. {{de}}; {{he}}.” {{fr}}; {{ig}}; {{jam}}.`, sw: [
    ['pcm','I go rejoice now','I will rejoice now'], ['yo','èmi yóò pín Ṣekemu','I will divide Shechem'], ['de','das Tal von Sukkot ausmessen','measure the valley of Succoth'], ['he','Elohim diber beqodsho eelozah achalqah Shekhem','God has spoken in his holiness; I will rejoice and divide Shechem'], ['fr','je mesurerai la vallée de Soukkoth','I will measure the valley of Succoth'], ['ig','m ga-ekewa Shekem','I will divide Shechem'], ['jam','Mi measure Succoth valley','I measure Succoth’s valley'],
  ] },
  { text: `“Gilead {{pcm}}; Manasseh {{yo}}. Ephraim {{de}} for my head; Judah {{he}}.” {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','na my own land','is my own land'], ['yo','jẹ́ tèmi náà pẹ̀lú','is mine too'], ['de','ist die Stärke meines Hauptes','is the strength of my head'], ['he','li Gilad veli Menashe ve-Efrayim maoz roshi Yehudah mechokeki','Gilead and Manasseh are mine, Ephraim my head’s strength, Judah my lawgiver'], ['fr','Juda est mon législateur','Judah is my lawgiver'], ['ha','Yahuda mai ba ni doka ne','Judah is my lawgiver'], ['es','Efraín es mi fortaleza','Ephraim is my strength'],
  ] },
  { text: `“Moab {{pcm}}; over Edom {{yo}}. Philistia, {{de}}.” {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','na my wash pot','is my washpot'], ['yo','èmi yóò ju bàtà mi','I will cast my shoe'], ['de','juble laut wegen mir','triumph loudly because of me'], ['he','Moav sir rachtzi al Edom ashlikh naali alai Peleshet hitroai','Moab is my washpot; on Edom I cast my shoe; Philistia triumph because of me'], ['ig','Moab bụ ite ịsa m','Moab is my washpot'], ['ha','zan jefa takalmata bisa Edom','I will cast my shoe upon Edom'], ['jam','Philistia shout triumph bout mi','Philistia shouts triumph because of me'],
  ] },
  { text: `Who {{pcm}} the fortified city? Who {{yo}} into Edom? {{de}}; {{he}}. {{fr}}; {{ig}}; {{sw}}.`, sw: [
    ['pcm','go carry me inside','will bring me inside'], ['yo','yóò tọ́ mi lọ','will lead me there'], ['de','führt mich nach Edom','leads me into Edom'], ['he','mi yovileni ir matzor mi nachani ad Edom','who will bring me into the fortified city; who leads me to Edom'], ['fr','qui me conduira en Édom','who will lead me to Edom'], ['ig','onye ga-eduga m Edom','who will lead me to Edom'], ['sw','nani atanifikisha Edomu','who will bring me to Edom'],
  ] },
  { text: `God, wasn't it you who {{pcm}}? You {{yo}} with our armies. {{de}}—we need you with us again, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','don cast us aside','had cast us aside'], ['yo','kò bá ogun wa jáde','did not go out with our army'], ['de','zogst nicht mit unseren Heeren','did not go with our armies'], ['he','halo atah Elohim zenachtanu velo tetze Elohim betzivoteinu','was it not you God who cast us off and did not go out with our armies'], ['ig','ị jereghị na ndị agha anyị','you did not go with our armies'], ['ha','ba ka fita da rundunarmu ba','you did not go out with our army'], ['jam','God never march wid wi army','God did not march with our army'],
  ] },
  { text: `{{pcm}}; human help {{yo}}. {{de}}—we can't lean on that, {{he}}. {{fr}}; {{ha}}; {{es}}.`, sw: [
    ['pcm','help us through dis trouble','help us through this trouble'], ['yo','jẹ́ asán ní tòótọ́','is truly in vain'], ['de','Menschenhilfe ist völlig vergeblich','human help is completely vain'], ['he','havah lanu ezrat mitzareh veshav teshuat adam','give us help from trouble, for human deliverance is vain'], ['fr','l’aide humaine est vaine','human help is vain'], ['ha','taimakon mutum banza ne','human help is vain'], ['es','vana es la ayuda humana','human help is vain'],
  ] },
  { text: `Through God {{pcm}}; he {{yo}}. {{de}}—our enemies will be trampled by him, {{he}}. {{ig}}; {{ha}}; {{jam}}.`, sw: [
    ['pcm','we go do mighty things','we will act valiantly'], ['yo','yóò tẹ àwọn ọ̀tá wa mọ́lẹ̀','will tread down our enemies'], ['de','tritt unsere Feinde nieder','treads down our enemies'], ['he','be-Elohim naaseh chayil vehu yavus tzareinu','through God we shall do valiantly and he will tread down our foes'], ['ig','Chineke ga-azọda ndị iro anyị','God will trample our enemies'], ['ha','Allah zai tattake maƙiyanmu','God will tread down our enemies'], ['jam','God trample wi enemies','God tramples our enemies'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 60 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(60, rows, 'saved local Psalm 60 (12 verses)');
