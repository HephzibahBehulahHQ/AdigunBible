import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const themes = {
  earth: [
    ['pcm','everybody wey dey inside am','everyone who lives in it'],
    ['yo','gbogbo ohun inú ayé','everything within the world'],
    ['de','die Erde gehört dem HERRN','the earth belongs to the LORD'],
    ['he','tevel veyoshvei vah laAdonai','the world and its inhabitants belong to the LORD'],
  ],
  seas: [
    ['pcm','e make am stand gidigba','he made it stand firm'],
    ['yo','lórí àwọn omi ńlá','over the great waters'],
    ['de','fest über den Flüssen','firmly above the rivers'],
    ['he','al yamim yesadah Adonai','upon seas the LORD founded it'],
  ],
  ascend: [
    ['pcm','who fit climb dat hill','who can climb that hill'],
    ['yo','Ta ni yóò gun òkè Olúwa','who will climb the LORD’s mountain'],
    ['de','wer darf dort oben stehen','who may stand up there'],
    ['he','umi yakum bimkom kodsho','and who may stand in his holy place'],
  ],
  clean: [
    ['pcm','hand clean no dirty move','hands clean, no crooked action'],
    ['yo','ọkàn rẹ̀ sì mọ́','and the heart is pure'],
    ['de','kein falscher Eid auf Lippen','no false oath on the lips'],
    ['he','lo nasa lashav nafsho','he has not lifted his soul to falsehood'],
  ],
  bless: [
    ['pcm','God go bless dat person','God will bless that person'],
    ['yo','òdodo láti ọ̀dọ̀ Ọlọ́run','righteousness from God'],
    ['de','vom Gott seiner Rettung','from the God of his salvation'],
    ['he','yisa verakhah meet Adonai','he will receive blessing from the LORD'],
  ],
  seek: [
    ['pcm','na dis generation dey find am','this generation is seeking him'],
    ['yo','ń wá ojú rẹ','seeking your face'],
    ['de','Jakobs Leute suchen dich','Jacob’s people seek you'],
    ['he','zeh dor dorshav selah','this is the generation seeking him; Selah'],
  ],
  gates: [
    ['pcm','gate make una raise head','gates, lift your heads'],
    ['yo','ẹyin ilẹ̀kùn ayérayé wọ̀nyí','you everlasting doors'],
    ['de','der König der Herrlichkeit kommt','the King of glory comes'],
    ['he','seu shearim rasheikhem veyavo','lift your heads, gates, so he may enter'],
  ],
  mighty: [
    ['pcm','who be dis glory King','who is this King of glory'],
    ['yo','Olúwa lágbára nínú ogun','the LORD is mighty in battle'],
    ['de','stark und gewaltig im Kampf','strong and mighty in battle'],
    ['he','Adonai izuz vegibor milchamah','the LORD is strong and mighty in battle'],
  ],
  hosts: [
    ['pcm','na who be dis King','who is this King'],
    ['yo','Ọba ògo ni Olúwa','the LORD is the King of glory'],
    ['de','der HERR der Heerscharen','the LORD of hosts'],
    ['he','Adonai tzevaot hu melekh hakavod','the LORD of hosts is the King of glory'],
  ],
};

const rows = [
  [`{{de}}—the earth is the LORD's, {{yo}} and {{pcm}}. {{he}}—no cap, every life here is his. {{fr}}; {{jam}}.`, 'earth', [
    ['fr','toute la terre appartient au Seigneur','the whole earth belongs to the LORD'],
    ['jam','Di whole world belong to di LORD','the whole world belongs to the LORD'],
  ]],
  [`He laid the earth's foundation {{yo}}; {{he}}. Then he set it {{de}}—{{pcm}}, for real, above the flowing waters. {{ig}}; {{ha}}.`, 'seas', [
    ['ig','Ọ tọrọ ụwa n’elu mmiri','he founded the earth above water'],
    ['ha','ya kafa duniya bisa ruwaye','he founded the world upon waters'],
  ]],
  [`Hold up—{{pcm}}? {{yo}}? And {{de}}, {{he}}—who can stand in his holy place? {{fr}}; {{ha}}.`, 'ascend', [
    ['fr','qui montera sur la montagne du Seigneur','who will ascend the LORD’s mountain'],
    ['ha','wa zai hau dutsen Ubangiji','who will ascend the LORD’s mountain'],
  ]],
  [`The one whose {{pcm}} and {{yo}}—clean hands, pure heart, for real. No soul lifted toward empty things, {{he}}; no deceitful oath, {{de}}. {{fr}}; {{jam}}; {{es}}.`, 'clean', [
    ['fr','des mains propres et un cœur pur','clean hands and a pure heart'],
    ['jam','Clean hand an pure heart fi true','clean hands and pure heart in truth'],
    ['es','manos limpias y corazón puro','clean hands and pure heart'],
  ]],
  [`That person—{{pcm}}; {{he}}. And right standing? {{yo}}, {{de}}—from the God who saves, no cap. {{ig}}; {{jam}}.`, 'bless', [
    ['ig','ngọzi na ezi omume sitere n’aka Chineke','blessing and righteousness come from God'],
    ['jam','God gi blessing an righteousness','God gives blessing and righteousness'],
  ]],
  [`{{he}}—this generation, {{pcm}}, seeking {{yo}}; {{de}}. The people of Jacob keep looking for your face. Selah; let it sink in, for real. {{ig}}; {{ha}}.`, 'seek', [
    ['ig','ọgbọ a na achọ ihu gị','this generation seeks your face'],
    ['ha','wannan tsara tana neman fuskarka','this generation seeks your face'],
  ]],
  [`Gates, {{pcm}}! {{yo}}, rise up. {{he}}—{{de}}; the King of glory is coming in, no cap. {{fr}}; {{sw}}.`, 'gates', [
    ['fr','que le Roi de gloire entre','let the King of glory enter'],
    ['sw','Mfalme wa utukufu aingie','let the King of glory enter'],
  ]],
  [`{{pcm}}? The LORD—{{yo}}, {{de}}. {{he}}; he is strong when battle comes, for real. {{ig}}; {{jam}}.`, 'mighty', [
    ['ig','Onyenweanyị dị ike n’agha','the LORD is mighty in battle'],
    ['jam','Di LORD strong inna battle','the LORD is strong in battle'],
  ]],
  [`Again, gates, {{pcm}}! {{yo}}, rise high; {{he}}. {{de}}—the King of glory is coming in, for real. {{ha}}.`, 'gates', [
    ['ha','ku ɗaga kawunanku ƙofofi na dā','lift your heads, ancient gates'],
  ]],
  [`{{pcm}}? {{de}}—the LORD of hosts. {{yo}}; {{he}}. Selah, for real; let that name ring.`, 'hosts'],
];

if (rows.length !== 10) throw new Error(`Psalm 24 draft incomplete: ${rows.length}/10 verses`);
writePsalmsDraft(24, rows.map(([text, theme, extra = []]) => ({
  text,
  sw: [...themes[theme], ...extra],
})), 'saved bible.zip Psalm 24 (10 verses)');
