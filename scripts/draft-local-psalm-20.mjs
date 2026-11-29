import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, may he cover you. {{fr}}; {{ig}}.`, sw: [
    ['pcm','trouble day no swallow you','may trouble not overwhelm you'],
    ['yo','orúkọ Ọlọ́run Jákọ́bù kí ó gbé ọ','may the name of Jacob’s God lift you'],
    ['de','sein Name schütze dich','may his name protect you'],
    ['he','Yaanekha Adonai beyom tzarah','may the LORD answer you in the day of trouble'],
    ['fr','que Dieu te protège dans la détresse','may God protect you in distress'],
    ['ig','ka Chineke zaa gị n’ụbọchị nsogbu','may God answer you in the day of trouble'],
  ] },
  { text: `{{he}}; {{yo}}. {{pcm}}—{{de}}. No cap, may support arrive. {{ha}}; {{jam}}.`, sw: [
    ['pcm','God support you right now','may God support you now'],
    ['yo','láti Síónì ni agbára wá','from Zion comes strength'],
    ['de','von Zion stütze er dich','from Zion may he support you'],
    ['he','Yishlach ezrekha mikodesh Adonai','may he send your help from the sanctuary, LORD'],
    ['ha','taimako ya zo daga wuri mai tsarki','may help come from the holy place'],
    ['jam','Mek help come from Him holy place','may help come from his holy place'],
  ] },
  { text: `{{he}}—{{yo}}; {{pcm}}—{{de}}. Selah. For real, may your worship be received. {{fr}}; {{ig}}.`, sw: [
    ['pcm','burnt sacrifice get acceptance','may the burnt sacrifice be accepted'],
    ['yo','ẹbọ tí o ti rú','the offerings that you presented'],
    ['de','dein Brandopfer nehme er an','may he accept your burnt offering'],
    ['he','Yizkor kol minchotekha Adonai','may he remember all your offerings, LORD'],
    ['fr','qu’il accueille ton sacrifice offert','may he welcome your offered sacrifice'],
    ['ig','ka Ọ cheta onyinye gị niile','may he remember all your offerings'],
  ] },
  { text: `{{he}} {{yo}}; {{pcm}}—{{de}}. No cap, may the work come through. {{ha}}; {{jam}}.`, sw: [
    ['pcm','make your plan land','may your plan come through'],
    ['yo','gẹ́gẹ́ bí ọkàn rẹ ṣe fẹ́','according to what your heart desires'],
    ['de','alle deine Pläne gelingen','may all your plans succeed'],
    ['he','Yiten lekha khilvavekha Adonai','may he grant your heart’s desire, LORD'],
    ['ha','Allah ya cika duk shawararka','may God fulfill all your plans'],
    ['jam','Mek Him bring yuh plans through','may he bring your plans to completion'],
  ] },
  { text: `{{he}}; {{pcm}} {{de}}. {{yo}}. For real, let the flags fly. {{fr}}; {{ig}}.`, sw: [
    ['pcm','we go lift banner high','we will raise the banner high'],
    ['yo','Olúwa mú gbogbo ìbéèrè rẹ ṣẹ','may the LORD fulfill all your petitions'],
    ['de','in Gottes Namen wehen Fahnen','banners fly in God’s name'],
    ['he','Nerannenah vishuatekha Adonai Elohai','we will rejoice in your salvation, LORD my God'],
    ['fr','nous dresserons nos bannières en son nom','we will raise our banners in his name'],
    ['ig','anyị ga etie mkpu ọṅụ n’ihi nzọpụta','we will shout for joy over salvation'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. No cap, that is where the power comes from. {{ha}}; {{jam}}.`, sw: [
    ['pcm','God don rescue im anointed','God saves his anointed one'],
    ['yo','láti ọ̀run mímọ́ rẹ','from his holy heaven'],
    ['de','seine Rechte antwortet mit Kraft','his right hand answers with power'],
    ['he','Atah yadati ki hoshia','now I know that he saves'],
    ['ha','Ubangiji ya ceci zaɓaɓɓen sarkinsa','the LORD saved his chosen king'],
    ['jam','Him right hand bring mighty rescue','his right hand brings mighty rescue'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, our confidence has a name. {{fr}}; {{ig}}.`, sw: [
    ['pcm','we no lean on those','we do not rely on those'],
    ['yo','orúkọ Olúwa Ọlọ́run wa','the name of the LORD our God'],
    ['de','daran erinnern wir uns','we remember it'],
    ['he','Eleh varekhev veeleh vasusim','some rely on chariots and some on horses'],
    ['fr','nous invoquons le nom du Seigneur','we invoke the name of the LORD'],
    ['ig','anyị chetara aha Onyenweanyị Chineke anyị','we remember the name of the LORD our God'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. No cap, our feet hold because he holds us. {{ha}}; {{jam}}.`, sw: [
    ['pcm','we stand back up','we rise to stand again'],
    ['yo','àwa sì dìde dúró','and we rose and stood'],
    ['de','aufrecht bleiben wir stehen','we remain standing upright'],
    ['he','Hemah kareu venafalu Adonai','they bowed and fell, LORD'],
    ['ha','sun fāɗi mu kuwa mun tashi','they fell; we rose'],
    ['jam','Dem fall but wi stand firm','they fell, but we stand firm'],
  ] },
  { text: `{{he}}; {{pcm}}. {{yo}}—{{de}}. For real, we need an answer now. {{es}}; {{sw}}.`, sw: [
    ['pcm','God abeg hear our call','God, please hear our call'],
    ['yo','ní ọjọ́ tá a pè ọ́','on the day we call you'],
    ['de','unser König gebe Antwort','may our king give an answer'],
    ['he','Adonai hoshiah hamelech yaanenu','LORD save; may the king answer us'],
    ['es','Señor sálvanos cuando clamamos','LORD, save us when we cry out'],
    ['sw','Bwana tuokoe tunapokuita','LORD, save us when we call you'],
  ] },
];

if (rows.length !== 9) throw new Error(`Psalm 20 draft incomplete: ${rows.length}/9 verses`);
writePsalmsDraft(20, rows, 'saved bible.zip Psalm 20 (9 verses)');
