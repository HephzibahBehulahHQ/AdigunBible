import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `LORD, I am lifting your name high because you pulled me up before my enemies could celebrate my fall—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, you did not hand them that victory. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God pull me up enemy no rejoice','God lifted me so enemies did not rejoice'],
    ['yo','Olúwa gbé mi sókè ọ̀tá kò yọ̀','the LORD raised me; enemies did not rejoice'],
    ['de','HERR du hobst mich hoch Feinde jubeln nicht','LORD, you lifted me; enemies did not rejoice'],
    ['he','Aromimkha Adonai ki dilitani velo simachta oyvai li','I exalt you, LORD, for you lifted me and did not let enemies rejoice'],
    ['fr','tu m’as relevé devant mes ennemis','you raised me before my enemies'],
    ['jam','God lift mi up enemy cyaan celebrate','God lifted me; enemies cannot celebrate'],
  ] },
  { text: `LORD my God, I cried straight to you, and you healed me—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, my cry reached the one who could make me whole. {{ig}}.`, sw: [
    ['pcm','I cry to God him heal me','I cried to God and he healed me'],
    ['yo','Mo ké pe Olúwa ó sì wò mí sàn','I cried to the LORD and he healed me'],
    ['de','Ich rief zum HERRN er heilte mich','I cried to the LORD; he healed me'],
    ['he','Adonai elohai shivati elekha vatirpaeni','LORD my God, I cried to you and you healed me'],
    ['ig','akpọrọ m Chineke ọ gwọrọ m','I called God; he healed me'],
  ] },
  { text: `You hauled my soul back from the grave, LORD; you kept me alive instead of letting me drop into the pit—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, I am still here because of you. {{ha}}.`, sw: [
    ['pcm','God bring my soul out grave','God brought my soul out of the grave'],
    ['yo','Olúwa mú ọkàn mi jáde nínú ibojì','the LORD brought my soul out of the grave'],
    ['de','HERR du holtest meine Seele aus dem Grab','LORD, you brought my soul from the grave'],
    ['he','Adonai heeleta min Sheol nafshi chiyitani miyordei vor','LORD, you raised my soul from Sheol and kept me from the pit'],
    ['ha','Allah ya fitar da raina daga kabari','God brought my soul from the grave'],
  ] },
  { text: `You faithful people, sing to the LORD and thank him as you remember how holy he is—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, let that song carry. {{fr}}; {{es}}.`, sw: [
    ['pcm','God people sing thank him holy name','God’s people sing and thank his holy name'],
    ['yo','Ẹ̀yin olóòótọ́ kọrin sí Olúwa dúpẹ́','you faithful ones, sing to the LORD and give thanks'],
    ['de','Ihr Treuen singt dem HERRN und dankt','you faithful ones, sing to the LORD and give thanks'],
    ['he','Zameru lAdonai chasidav vehodu lezekher kodsho','sing to the LORD, his faithful ones; thank his holy remembrance'],
    ['fr','chantez au Seigneur et remerciez le','sing to the LORD and thank him'],
    ['es','canten al Señor y den gracias','sing to the LORD and give thanks'],
  ] },
  { text: `His anger is a moment; his favor brings life. Tears may crash on the night shift, but joy shows up with the morning—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the night is not the whole story. {{ig}}; {{jam}}.`, sw: [
    ['pcm','Cry fit stay night joy come morning','weeping may stay at night; joy comes in morning'],
    ['yo','Ẹkún lè wà ní alẹ́ ayọ̀ dé ní àárọ̀','weeping may remain at night; joy arrives in morning'],
    ['de','Weinen bleibt nachts Freude kommt morgens','weeping stays at night; joy arrives in morning'],
    ['he','Ki rega beapo chayim birtzono baerev yalin bekhi velaboker rinah','his anger lasts a moment, favor gives life; weeping at evening, joy in morning'],
    ['ig','akwa na abịa n’abalị ọṅụ n’ụtụtụ','tears come at night, joy in morning'],
    ['jam','Tears stay night joy come morning','tears stay at night, joy comes in morning'],
  ] },
  { text: `When life was going smooth, I told myself, “I will never be shaken.” {{pcm}}; {{yo}}; {{de}}; {{he}}. TBH, I sounded more secure than I really was. {{ha}}.`, sw: [
    ['pcm','I say I no go shake ever','I said I would never be shaken'],
    ['yo','Mo ní mi ò ní mì láéláé','I said I would never be shaken'],
    ['de','Ich sagte ich werde niemals wanken','I said I would never waver'],
    ['he','Vaani amarti veshalvi bal emot leolam','in my ease I said I would never be moved'],
    ['ha','na ce ba zan taɓa girgiza ba','I said I would never be shaken'],
  ] },
  { text: `LORD, your favor made my mountain stand firm. Then you hid your face, and my calm broke into alarm—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, I learned whose strength was holding me. {{fr}}.`, sw: [
    ['pcm','God favor make my mountain stand','God’s favor made my mountain stand'],
    ['yo','Ìfẹ́ Olúwa mú òkè mi dúró ṣinṣin','the LORD’s favor made my mountain stand firm'],
    ['de','Deine Gunst machte meinen Berg fest','your favor made my mountain firm'],
    ['he','Adonai birtzonkha heemadta lehareri oz histarta fanekha','LORD, by your favor you made my mountain strong; you hid your face'],
    ['fr','tu cachais ton visage et je tremblais','you hid your face and I trembled'],
  ] },
  { text: `So I called out to you, LORD, and kept begging you for mercy—{{pcm}}; {{yo}}; {{de}}; {{he}}. Seriously, I brought the need straight to you. {{ig}}.`, sw: [
    ['pcm','I call God beg for mercy','I called God and pleaded for mercy'],
    ['yo','Mo ké pe Olúwa bẹ̀bẹ̀ fún àánú','I cried to the LORD and begged for mercy'],
    ['de','Ich rief den HERRN an und flehte','I called the LORD and pleaded'],
    ['he','Elekha Adonai ekra veel Adonai etchanan','to you, LORD, I call; to the Lord I plead'],
    ['ig','akpọrọ m Onyenweanyị rịọ ebere','I called the LORD and pleaded for mercy'],
  ] },
  { text: `If I bleed out into the pit, what good is that? Can dust praise you or tell people your truth—{{he}}? {{pcm}}; {{yo}}; {{de}}. For real, let my living voice keep singing. {{ha}}; {{jam}}.`, sw: [
    ['pcm','Dust no fit praise God truth','dust cannot praise God’s truth'],
    ['yo','Erùpẹ̀ kò lè yin Ọlọ́run sọ òtítọ́','dust cannot praise God or tell truth'],
    ['de','Staub kann dich nicht loben noch Wahrheit erzählen','dust cannot praise you or tell truth'],
    ['he','Mah betza bedami beridti el shachat hayodkha afar','what gain in my blood as I descend to the pit? Will dust praise you'],
    ['ha','ƙura ba ta iya yabonka','dust cannot praise you'],
    ['jam','Dust cyaan praise yuh or tell truth','dust cannot praise you or tell truth'],
  ] },
  { text: `LORD, hear me and show mercy; please be the helper I need—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, I am asking you to step in. {{fr}}.`, sw: [
    ['pcm','God hear me show mercy help','God, hear me, show mercy, and help'],
    ['yo','Olúwa gbọ́ mi ṣàánú mi ràn mí lọ́wọ́','LORD, hear me, show mercy, and help'],
    ['de','HERR höre mich erbarme dich hilf mir','LORD, hear me, have mercy, help me'],
    ['he','Shema Adonai vechoneni Adonai heyeh ozer li','hear me, LORD, be gracious; LORD, be my helper'],
    ['fr','Seigneur écoute moi et aide moi','LORD, hear me and help me'],
  ] },
  { text: `You turned my mourning into dancing, took off my sackcloth, and dressed me in gladness—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, joy is what I wear now. {{ig}}; {{sw}}.`, sw: [
    ['pcm','God change my crying to dancing','God changed my mourning into dancing'],
    ['yo','O yí ọ̀fọ̀ mi padà sí ijó','you turned my mourning into dancing'],
    ['de','Du verwandeltest meine Trauer in Tanz','you changed my grief into dancing'],
    ['he','Hafakhta mispedi lemachol li pitachta saki vateazreni simchah','you turned my mourning into dance, loosened sackcloth, and clothed me with joy'],
    ['ig','ị gbanwere iru uju m bụrụ ịgba egwu','you turned my mourning into dancing'],
    ['sw','umegeuza huzuni yangu kuwa dansi','you turned my sorrow into dancing'],
  ] },
  { text: `Now my whole being gets to sing your praise instead of going silent. LORD my God, I will keep thanking you forever—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, this song is staying on. {{ha}}; {{jam}}.`, sw: [
    ['pcm','I go sing God thanks forever','I will sing God thanks forever'],
    ['yo','Èmi yóò kọrin dúpẹ́ lọwọ Olúwa títí','I will sing thanks to the LORD always'],
    ['de','Ich singe dir Dank für immer','I sing thanks to you forever'],
    ['he','Lemaan yezamerkha kavod velo yidom leolam odeka','so glory sings to you and is not silent; I thank you forever'],
    ['ha','zan yi maka godiya har abada','I will thank you forever'],
    ['jam','Mi sing thanks to God forever','I sing thanks to God forever'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 30 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(30, rows, 'saved bible.zip Psalm 30 (12 verses)');
