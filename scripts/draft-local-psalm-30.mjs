import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `{{de}}, LORD—{{pcm}}. {{he}}—{{yo}}. For real, foes don't get to celebrate over me. {{fr}}; {{jam}}.`, sw: [
    ['pcm','God pull me up high','God pulled me up high'],
    ['yo','ọ̀tá mi kò le yọ̀','my enemies cannot rejoice'],
    ['de','ich will dich erheben','I will exalt you'],
    ['he','ki dilitani Adonai velo simachta oyvai','for you lifted me, LORD, and did not let my foes rejoice'],
    ['fr','tu m’as relevé devant mes ennemis','you raised me before my enemies'],
    ['jam','God lift mi up enemy cyaan celebrate','God lifted me; enemies cannot celebrate'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}—{{de}}. No cap, you made me whole. {{ig}}.`, sw: [
    ['pcm','God I cry come you','God, I cried out to you'],
    ['yo','o wò mí sàn','you healed me'],
    ['de','du hast mich geheilt','you have healed me'],
    ['he','Adonai elohai shivati elekha','LORD my God, I cried to you'],
    ['ig','akpọrọ m Chineke ọ gwọrọ m','I called God; he healed me'],
  ] },
  { text: `{{he}}—{{pcm}}. {{yo}}, {{de}}; for real, you kept me alive instead of letting me go down. {{ha}}.`, sw: [
    ['pcm','God pull my soul from grave','God pulled my soul from the grave'],
    ['yo','o pa mí mọ́ láàyè','you kept me alive'],
    ['de','nicht hinab in die Grube','not down into the pit'],
    ['he','heeleta min Sheol nafshi Adonai','you lifted my soul from Sheol, LORD'],
    ['ha','Allah ya fitar da raina daga kabari','God brought my soul from the grave'],
  ] },
  { text: `{{pcm}}. {{de}}; {{yo}}, {{he}}. For real, let his holy name carry the song. {{fr}}; {{es}}.`, sw: [
    ['pcm','people of God make una sing','people of God, sing'],
    ['yo','dúpẹ́ fún orúkọ mímọ́ rẹ','give thanks for his holy name'],
    ['de','ihr Getreuen singt dem HERRN','you faithful ones, sing to the LORD'],
    ['he','vehodu lezekher kodsho Adonai','give thanks for the remembrance of his holiness, LORD'],
    ['fr','chantez au Seigneur et remerciez le','sing to the LORD and thank him'],
    ['es','canten al Señor y den gracias','sing to the LORD and give thanks'],
  ] },
  { text: `{{pcm}}, but {{yo}}. {{de}}; {{he}}—joy arrives with morning, no cap. {{ig}}; {{jam}}.`, sw: [
    ['pcm','anger na just small time','anger lasts only a moment'],
    ['yo','ìfẹ́ rẹ ń fún ní ìyè','his favor gives life'],
    ['de','Weinen bleibt nur eine Nacht','weeping stays only one night'],
    ['he','velaboker rinah birtzono chayim','in the morning joy; in his favor life'],
    ['ig','akwa na abịa n’abalị ọṅụ n’ụtụtụ','tears come at night, joy in morning'],
    ['jam','Tears stay night joy come morning','tears stay at night, joy comes in morning'],
  ] },
  { text: `{{yo}}, {{pcm}}: “{{de}}.” {{he}}—TBH, I sounded more secure than I was. {{ha}}.`, sw: [
    ['pcm','I talk say I no shake','I said I would not be shaken'],
    ['yo','nígbà tí mo ń láásìkí','while I was prospering'],
    ['de','niemals werde ich wanken','I shall never waver'],
    ['he','vani amarti veshalvi bal emot','and in prosperity I said I would not be moved'],
    ['ha','na ce ba zan taɓa girgiza ba','I said I would never be shaken'],
  ] },
  { text: `LORD, {{pcm}}; {{he}}. Then {{yo}}, {{de}}—I panicked when your face was hidden, for real. {{fr}}.`, sw: [
    ['pcm','your favor make mountain stand','your favor made the mountain stand'],
    ['yo','o fi ojú rẹ pamọ́','you hid your face'],
    ['de','da geriet ich in Panik','then I became troubled'],
    ['he','birtzonkha heemadta lehareri oz','by your favor you made my mountain strong'],
    ['fr','tu cachais ton visage et je tremblais','you hid your face and I trembled'],
  ] },
  { text: `{{pcm}}; {{de}}. {{yo}}, {{he}}—seriously, I brought this plea to you. {{ig}}.`, sw: [
    ['pcm','God I cry come you','God, I cried to you'],
    ['yo','mo bẹ̀bẹ̀ fún àánú rẹ','I pleaded for your mercy'],
    ['de','ich rief zum HERRN','I called to the LORD'],
    ['he','elekha Adonai ekra vaetchanan','to you, LORD, I cried and pleaded'],
    ['ig','akpọrọ m Onyenweanyị rịọ ebere','I called the LORD and pleaded for mercy'],
  ] },
  { text: `{{pcm}} if I drop into the pit? {{he}}? {{yo}}? {{de}}? For real, let my living voice keep praising. {{ha}}; {{jam}}.`, sw: [
    ['pcm','wetin my blood go gain','what profit will my blood bring'],
    ['yo','Erùpẹ̀ ha lè yin ọ','can dust praise you'],
    ['de','wird Staub deine Wahrheit verkünden','will dust proclaim your truth'],
    ['he','mah betza bedami beridti el shachat','what gain in my blood as I descend to the pit'],
    ['ha','ƙura ba ta iya yabonka','dust cannot praise you'],
    ['jam','Dust cyaan praise yuh or tell truth','dust cannot praise you or tell truth'],
  ] },
  { text: `{{pcm}}; {{yo}}, {{de}}. {{he}}—no cap, please step in. {{fr}}.`, sw: [
    ['pcm','God hear me now abeg','God, please hear me now'],
    ['yo','ṣàánú fún mi Olúwa','show me mercy, LORD'],
    ['de','sei du mein Helfer','be my helper'],
    ['he','shema Adonai vechoneni heyeh ozer li','hear me, LORD, be gracious, be my helper'],
    ['fr','Seigneur écoute moi et aide moi','LORD, hear me and help me'],
  ] },
  { text: `{{pcm}}; {{he}}. {{yo}}, {{de}}—joy is what I wear now, for real. {{ig}}; {{sw}}.`, sw: [
    ['pcm','God turn crying to dance','God turned mourning into dancing'],
    ['yo','o bọ aṣọ ọ̀fọ̀ mi','you removed my sackcloth'],
    ['de','mit Freude hast du mich bekleidet','you clothed me with gladness'],
    ['he','hafakhta mispedi lemachol li','you turned my mourning into dancing'],
    ['ig','ị gbanwere iru uju m bụrụ ịgba egwu','you turned my mourning into dancing'],
    ['sw','umegeuza huzuni yangu kuwa dansi','you turned my sorrow into dancing'],
  ] },
  { text: `{{pcm}}. {{he}}; {{de}}, {{yo}}—no cap, this thanks won't go quiet, LORD my God. {{ha}}; {{jam}}.`, sw: [
    ['pcm','I go sing no stay silent','I will sing and not remain silent'],
    ['yo','dúpẹ́ fún ọ títí láé','give thanks to you forever'],
    ['de','mein Herz singt dir Lob','my heart sings praise to you'],
    ['he','lemaan yezamerkha kavod velo yidom','so glory may sing to you and not be silent'],
    ['ha','zan yi maka godiya har abada','I will thank you forever'],
    ['jam','Mi sing thanks to God forever','I sing thanks to God forever'],
  ] },
];

if (rows.length !== 12) throw new Error(`Psalm 30 draft incomplete: ${rows.length}/12 verses`);
writePsalmsDraft(30, rows, 'saved bible.zip Psalm 30 (12 verses)');
