import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({
  text,
  sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra],
});
const rows = [
  row(`{{he}}—{{pcm}}; {{yo}} comes out {{de}}. LORD, hear the plea I am voicing aloud. {{fr}}; {{ig}}; {{es}}.`,
    ['I cry to God aloud', 'I cry aloud to God'], ['ẹ̀bẹ̀ mi sí Olúwa', 'my plea to the LORD'], ['mit meiner Stimme rufe ich', 'with my voice I call'], ['koli el Adonai ezak koli el Adonai etchanan', 'with my voice I cry and plead to the LORD'], [['fr', 'je crie vers le Seigneur', 'I cry to the LORD'], ['ig', 'eji olu m kpọkuo Onyenweanyị', 'with my voice I call to the LORD'], ['es', 'con mi voz clamo a Dios', 'with my voice I cry to God']]),
  row(`{{he}}—{{pcm}} before {{yo}}; {{de}} is out in the open. For real, I pour out my complaint and show him my trouble. {{fr}}; {{ig}}; {{sw}}.`,
    ['I pour all my complaint', 'I pour out my complaint'], ['níwájú rẹ̀ ìpọ́njú mi', 'my trouble before him'], ['meine Not lege ich offen', 'I lay my distress open'], ['eshpokh lefanav sichi tzarati lefanav agid', 'I pour my complaint before him and tell my trouble'], [['fr', 'je déverse ma plainte devant lui', 'I pour my complaint before him'], ['ig', 'agwa m ya nsogbu m', 'I tell him my trouble'], ['sw', 'namweleza shida yangu mbele yake', 'I tell my trouble before him']]),
  row(`{{he}}—{{pcm}} inside me, but {{yo}}. {{de}} was hidden on the path I walked. Seriously, you knew my way even when my spirit was overwhelmed and they laid a snare. {{fr}}; {{ig}}.`,
    ['wahala don choke my spirit', 'trouble has overwhelmed my spirit'], ['ọ̀nà mi ni o mọ̀', 'you know my path'], ['eine Falle lag versteckt', 'a trap lay hidden'], ['behitatef alai ruchi veatah yadati netivati', 'when my spirit faints within me, you know my path'], [['fr', 'ils cachent un piège sur ma route', 'they hide a trap on my road'], ['ig', 'ha zoro ọnyà n ụzọ m', 'they hid a trap on my path']]),
  row(`{{he}}—{{pcm}} to {{yo}} and found {{de}}. No one recognized me; shelter failed, and nobody cared for my soul. That's a lonely place. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['I look right hand nothing', 'I look rightward and find nobody'], ['ẹ̀gbẹ́ ọ̀tún mi ṣófo', 'my right side is empty'], ['niemand kümmert sich um mich', 'nobody cares for me'], ['habet yamin ureeh veein li makir avad manos mimeni', 'look right and see; no one knows me, refuge has failed me'], [['fr', 'personne ne se soucie de moi', 'nobody cares about me'], ['ig', 'ọ dịghị onye na elekọta m', 'nobody cares for me'], ['ha', 'babu mai kula da raina', 'no one cares for my soul'], ['jam', 'nobody care bout mi soul', 'nobody cares about my soul']]),
  row(`{{he}}—{{pcm}}: “{{yo}}.” {{de}} is mine while I live. For real, I call you my refuge and my portion in the land of the living. {{ha}}; {{jam}}.`,
    ['God you be my shelter', 'God, you are my shelter'], ['ìwọ ni ààbò mi', 'you are my refuge'], ['mein Teil im Land der Lebenden', 'my portion in the land of the living'], ['zaakiti eleikha Adonai amarti atah machsi chelki beeretz hachayim', 'I cried to you, LORD: you are my refuge, my portion among the living'], [['ha', 'kai ne mafakata a rayuwa', 'you are my refuge in life'], ['jam', 'yuh a mi portion while alive', 'you are my portion while alive']]),
  row(`{{he}}—{{pcm}}; {{yo}} and {{de}} press harder than I can. LORD, hear my cry and rescue me from persecutors stronger than me. {{ha}}; {{jam}}.`,
    ['I dey very low now', 'I am brought very low now'], ['àwọn tó ń lé mi', 'those who pursue me'], ['sie sind stärker als ich', 'they are stronger than I'], ['hakshivah el rinati ki daloti meod hatzileni mero defai', 'attend my cry, for I am brought very low; deliver me from pursuers'], [['ha', 'ka cece ni daga masu tsananta mini', 'deliver me from my persecutors'], ['jam', 'dem too strong fi mi', 'they are too strong for me']]),
  row(`{{he}}—{{pcm}} from {{yo}} so {{de}} can rise. The righteous will gather around me because you deal generously with me. No cap, I will praise your name. {{ha}}; {{jam}}.`,
    ['bring my soul out prison', 'bring my soul out of prison'], ['ẹ̀mí mi jáde kúrò', 'my soul comes out'], ['deinen Namen will ich preisen', 'I will praise your name'], ['hotziah mimasger nafshi lehodot et shemekha', 'bring my soul out of prison so I may thank your name'], [['ha', 'masu adalci za su kewaye ni', 'the righteous will surround me'], ['jam', 'God deal generous wid mi', 'God deals generously with me']]),
];

writePsalmsDraft(142, rows, 'saved local Chapter 142.txt');
