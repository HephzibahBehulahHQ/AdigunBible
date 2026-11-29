import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const themes = {
  earth: [
    ['pcm','Whole earth belong to God alone','the whole earth belongs to God alone'],
    ['yo','Gbogbo ayé àti ohun inú rẹ jẹ́ ti Olúwa','the whole earth and everything in it belong to the LORD'],
    ['de','Die ganze Erde gehört dem HERRN','the whole earth belongs to the LORD'],
    ['he','LAdonai haaretz umloah tevel veyoshvei vah','the earth and all it holds, the world and its inhabitants, are the LORD’s'],
  ],
  seas: [
    ['pcm','God set earth firm over waters','God established earth firmly over waters'],
    ['yo','Ó fi ilẹ̀ múlẹ̀ lórí omi','he established the earth over waters'],
    ['de','Er gründete die Erde über Meeren','he founded the earth over seas'],
    ['he','Ki hu al yamim yesadah veal neharot yekhoneneha','he founded it upon seas and established it over rivers'],
  ],
  ascend: [
    ['pcm','Who fit climb God holy mountain','who can climb God’s holy mountain'],
    ['yo','Ta ni yóò gun òkè Olúwa','who will climb the LORD’s mountain'],
    ['de','Wer darf den Berg des HERRN besteigen','who may climb the LORD’s mountain'],
    ['he','Mi yaaleh behar Adonai umi yakum bimkom kodsho','who may climb the LORD’s hill and stand in his holy place'],
  ],
  clean: [
    ['pcm','Clean hands pure heart no false oath','clean hands, pure heart, no false oath'],
    ['yo','Ọwọ́ mímọ́ ọkàn mímọ́ kò búra èké','clean hands, pure heart, no false oath'],
    ['de','Reine Hände reines Herz kein falscher Eid','clean hands, pure heart, no false oath'],
    ['he','Neki chapayim uvar levav asher lo nishba lemirmah','clean hands and pure heart, one who did not swear deceitfully'],
  ],
  bless: [
    ['pcm','God give blessing and right standing','God gives blessing and right standing'],
    ['yo','Olúwa fún un ní ìbùkún àti òdodo','the LORD gives him blessing and righteousness'],
    ['de','Der HERR schenkt Segen und Gerechtigkeit','the LORD gives blessing and righteousness'],
    ['he','Yisa verakhah meet Adonai utzedakah meelohei yisho','he receives blessing from the LORD and righteousness from the God of his salvation'],
  ],
  seek: [
    ['pcm','This generation dey seek God face','this generation seeks God’s face'],
    ['yo','Ìran yìí ń wá ojú Ọlọ́run','this generation seeks God’s face'],
    ['de','Diese Generation sucht Gottes Angesicht','this generation seeks God’s face'],
    ['he','Zeh dor dorshav mevakshei fanekha Yaakov selah','this is the generation seeking him, seeking your face, Jacob; Selah'],
  ],
  gates: [
    ['pcm','Gates raise your heads for glory King','gates, lift your heads for the King of glory'],
    ['yo','Ẹnu-ọ̀nà gbé orí sókè fún Ọba ògo','gates, lift your heads for the King of glory'],
    ['de','Tore hebt eure Häupter für den König','gates, lift your heads for the King'],
    ['he','Seu shearim rasheikhem vehinaseu pitchei olam veyavo melekh hakavod','lift your heads, gates; rise, ancient doors, that the King of glory may come'],
  ],
  mighty: [
    ['pcm','God strong for battle glory King','God is strong in battle, the King of glory'],
    ['yo','Olúwa lágbára nínú ogun Ọba ògo','the LORD is mighty in battle, the King of glory'],
    ['de','Der HERR ist mächtig im Kampf','the LORD is mighty in battle'],
    ['he','Mi zeh melekh hakavod Adonai izuz vegibor Adonai gibor milchamah','who is the King of glory? The LORD, strong and mighty in battle'],
  ],
  hosts: [
    ['pcm','God of armies na glory King','God of armies is the King of glory'],
    ['yo','Olúwa àwọn ọmọ-ogun ni Ọba ògo','the LORD of armies is the King of glory'],
    ['de','Der HERR der Heerscharen ist der König','the LORD of hosts is the King'],
    ['he','Adonai tzevaot hu melekh hakavod selah','the LORD of hosts is the King of glory; Selah'],
  ],
};

const rows = [
  [`The whole earth is the LORD's—everything packed into it, the world and every person living here—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, all of it belongs to him.`, 'earth', [
    ['fr','toute la terre appartient au Seigneur','the whole earth belongs to the LORD'],
    ['jam','Di whole world belong to di LORD','the whole world belongs to the LORD'],
  ]],
  [`He laid earth's foundation over the seas and set it firm above the streams—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, he made it stand.`, 'seas', [
    ['ig','Ọ tọrọ ụwa n’elu mmiri','he founded the earth above water'],
    ['ha','ya kafa duniya bisa ruwaye','he founded the world upon waters'],
  ]],
  [`Who gets to climb the LORD's hill? Who can stand in his holy place—{{he}}? {{pcm}}; {{yo}}; {{de}}. Hold up, that question searches the heart.`, 'ascend', [
    ['fr','qui montera sur la montagne du Seigneur','who will ascend the LORD’s mountain'],
    ['ha','wa zai hau dutsen Ubangiji','who will ascend the LORD’s mountain'],
  ]],
  [`The one with clean hands and a pure heart—no empty devotion, no lying under oath—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, the inside and outside have to line up.`, 'clean', [
    ['fr','des mains propres et un cœur pur','clean hands and a pure heart'],
    ['jam','Clean hand an pure heart fi true','clean hands and pure heart in truth'],
    ['es','manos limpias y corazón puro','clean hands and pure heart'],
  ]],
  [`That person receives blessing from the LORD and right standing from the God who saves—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the gift comes from him.`, 'bless', [
    ['ig','ngọzi na ezi omume sitere n’aka Chineke','blessing and righteousness come from God'],
    ['jam','God gi blessing an righteousness','God gives blessing and righteousness'],
  ]],
  [`This is the generation looking for him, seeking your face—the people of Jacob. Selah; let it sink in—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, they keep searching.`, 'seek', [
    ['ig','ọgbọ a na achọ ihu gị','this generation seeks your face'],
    ['ha','wannan tsara tana neman fuskarka','this generation seeks your face'],
  ]],
  [`Gates, lift your heads! Ancient doors, rise high; the King of glory is coming in—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, open wide.`, 'gates', [
    ['fr','que le Roi de gloire entre','let the King of glory enter'],
    ['sw','Mfalme wa utukufu aingie','let the King of glory enter'],
  ]],
  [`Who is this King of glory? The LORD—strong, mighty, and powerful in battle—{{pcm}}; {{yo}}; {{de}}; {{he}}. For real, he is the one.`, 'mighty', [
    ['ig','Onyenweanyị dị ike n’agha','the LORD is mighty in battle'],
    ['jam','Di LORD strong inna battle','the LORD is strong in battle'],
  ]],
  [`Gates, lift your heads again; ancient doors, open up high, because the King of glory is coming through—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, make way.`, 'gates', [
    ['ha','ku ɗaga kawunanku ƙofofi na dā','lift your heads, ancient gates'],
  ]],
  [`So who is this King of glory? The LORD of hosts—he is the King of glory. Selah—{{pcm}}; {{yo}}; {{de}}; {{he}}. No cap, let that name ring.`, 'hosts'],
];

if (rows.length !== 10) throw new Error(`Psalm 24 draft incomplete: ${rows.length}/10 verses`);
writePsalmsDraft(24, rows.map(([text, theme, extra = []]) => ({
  text: `${text}${extra.map(([lang]) => ` {{${lang}}}.`).join('')}`,
  sw: [...themes[theme], ...extra],
})), 'saved bible.zip Psalm 24 (10 verses)');
