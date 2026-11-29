import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `When trouble hits, may the LORD answer you, and may the name of Jacob's God lift you beyond its reach—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, may he cover you. {{fr}}; {{ig}}.`, sw: [
    ['pcm','Make God hear you for trouble day','may God hear you on the day of trouble'],
    ['yo','Kí Olúwa gbọ́ ọ ní ọjọ́ ìpọ́njú','may the LORD hear you on the day of distress'],
    ['de','Der HERR höre dich am Tag der Not','may the LORD hear you in the day of trouble'],
    ['he','Yaanekha Adonai beyom tzarah yesagevkha shem elohei Yaakov','may the LORD answer you in trouble; may Jacob’s God lift you high'],
    ['fr','que Dieu te protège dans la détresse','may God protect you in distress'],
    ['ig','ka Chineke zaa gị n’ụbọchị nsogbu','may God answer you in the day of trouble'],
  ] },
  { text: `May help come to you from God's sanctuary; may Zion be where his strength reaches you—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, may support arrive. {{ha}}; {{jam}}.`, sw: [
    ['pcm','Make help come from God holy house','may help come from God’s holy house'],
    ['yo','Kí ìrànlọ́wọ́ wá láti ibi mímọ́','may help come from the sanctuary'],
    ['de','Hilfe komme aus seinem Heiligtum','may help come from his sanctuary'],
    ['he','Yishlach ezrekha mikodesh umitzion yisadekha','may he send your help from the sanctuary and support you from Zion'],
    ['ha','taimako ya zo daga wuri mai tsarki','may help come from the holy place'],
    ['jam','Mek help come from Him holy place','may help come from his holy place'],
  ] },
  { text: `May he remember every offering you brought and welcome your burnt sacrifice. Selah—pause right there. {{he}}; {{pcm}}; {{yo}}; {{de}}. For real, may your worship be received. {{fr}}; {{ig}}.`, sw: [
    ['pcm','Make God remember all your offerings','may God remember all your offerings'],
    ['yo','Kí ó rántí gbogbo ẹbọ rẹ','may he remember all your offerings'],
    ['de','Er denke an alle deine Opfer','may he remember all your sacrifices'],
    ['he','Yizkor kol minchotekha veolatekha yedasheneh selah','may he remember all your offerings and accept your burnt sacrifice; Selah'],
    ['fr','qu’il accueille ton sacrifice offert','may he welcome your offered sacrifice'],
    ['ig','ka Ọ cheta onyinye gị niile','may he remember all your offerings'],
  ] },
  { text: `May he give what your heart longs for and bring every good plan of yours to completion—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, may the work come through. {{ha}}; {{jam}}.`, sw: [
    ['pcm','Make God complete your heart plan','may God complete your heart’s plan'],
    ['yo','Kí ó mú gbogbo èrò rẹ ṣẹ','may he fulfill all your plans'],
    ['de','Er erfülle die Pläne deines Herzens','may he fulfill your heart’s plans'],
    ['he','Yiten lekha khilvavekha vekhol atzatekha yemalle','may he grant your heart’s desire and fulfill all your counsel'],
    ['ha','Allah ya cika duk shawararka','may God fulfill all your plans'],
    ['jam','Mek Him bring yuh plans through','may he bring your plans to completion'],
  ] },
  { text: `We will shout with joy over your rescue and raise banners under our God's name; may the LORD answer every request you have made—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, let the flags fly. {{fr}}; {{ig}}.`, sw: [
    ['pcm','We go shout for your rescue','we will shout over your rescue'],
    ['yo','A ó yọ̀ nítorí ìgbàlà rẹ','we will rejoice over your salvation'],
    ['de','Wir jubeln über deine Rettung','we rejoice over your rescue'],
    ['he','Nerannenah vishuatekha uveshem eloheinu nidgol','we will rejoice in your salvation and raise banners in God’s name'],
    ['fr','nous dresserons nos bannières en son nom','we will raise our banners in his name'],
    ['ig','anyị ga etie mkpu ọṅụ n’ihi nzọpụta','we will shout for joy over salvation'],
  ] },
  { text: `Now I know the LORD saves his anointed king. From his holy heaven he answers him with the mighty rescue of his right hand—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, that is where the power comes from. {{ha}}; {{jam}}.`, sw: [
    ['pcm','God save his chosen king today','God saves his chosen king'],
    ['yo','Olúwa gba ẹni tí ó fi òróró yàn là','the LORD saves the one he appointed with anointing oil'],
    ['de','Der HERR rettet seinen Gesalbten','the LORD saves his anointed one'],
    ['he','Atah yadati ki hoshia Adonai meshicho','now I know the LORD saves his anointed'],
    ['ha','Ubangiji ya ceci zaɓaɓɓen sarkinsa','the LORD saved his chosen king'],
    ['jam','Him right hand bring mighty rescue','his right hand brings mighty rescue'],
  ] },
  { text: `Some people put their trust in chariots, others in horses. We call to mind the name of the LORD our God—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, our confidence has a name. {{fr}}; {{ig}}.`, sw: [
    ['pcm','Some trust horse but we trust God','some trust horses, but we trust God'],
    ['yo','Àwa rántí orúkọ Olúwa Ọlọ́run wa','we remember the name of the LORD our God'],
    ['de','Wir vertrauen dem Namen unseres Gottes','we trust the name of our God'],
    ['he','Eleh varekhev veeleh vasusim vaanachnu beshem Adonai','some rely on chariots and some on horses; we on the LORD’s name'],
    ['fr','nous invoquons le nom du Seigneur','we invoke the name of the LORD'],
    ['ig','anyị chetara aha Onyenweanyị Chineke anyị','we remember the name of the LORD our God'],
  ] },
  { text: `They buckle and fall; we get up and stand our ground—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, our feet hold because he holds us. {{ha}}; {{jam}}.`, sw: [
    ['pcm','Dem fall down we stand strong','they fall down; we stand strong'],
    ['yo','Wọ́n ṣubú àwa sì dìde dúró','they fell; we rose and stood'],
    ['de','Sie fallen wir stehen wieder auf','they fall; we rise again'],
    ['he','Hemah kareu venafalu vaanachnu kamnu vanitodad','they bowed and fell; we rose and stood firm'],
    ['ha','sun fāɗi mu kuwa mun tashi','they fell; we rose'],
    ['jam','Dem fall but wi stand firm','they fell, but we stand firm'],
  ] },
  { text: `LORD, save us! When we call, let the king answer—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, we need an answer now. {{es}}; {{sw}}.`, sw: [
    ['pcm','God save us hear our call','God, save us and hear our call'],
    ['yo','Olúwa gbà wá là gbọ́ ìpè wa','LORD, save us and hear our call'],
    ['de','HERR rette uns und höre uns','LORD, save us and hear us'],
    ['he','Adonai hoshiah hamelech yaanenu veyom korenu','LORD save; may the king answer us on the day we call'],
    ['es','Señor sálvanos cuando clamamos','LORD, save us when we cry out'],
    ['sw','Bwana tuokoe tunapokuita','LORD, save us when we call you'],
  ] },
];

if (rows.length !== 9) throw new Error(`Psalm 20 draft incomplete: ${rows.length}/9 verses`);
writePsalmsDraft(20, rows, 'saved bible.zip Psalm 20 (9 verses)');
