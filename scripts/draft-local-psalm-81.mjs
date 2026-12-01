import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Y'all, {{pcm}}—{{yo}} for Jacob's God! {{de}}, so {{he}}. {{fr}}! For real, let the whole crowd sound joyful.`,
    ['make una sing out loud','let everyone sing aloud'], ['ẹ hó ìdùnnú sókè','shout for joy'], ['Gott ist unsere Stärke','God is our strength'], ['harninu le-Elohim uzzeinu hariu le-Elohei Yaakov','sing aloud to God our strength; shout to Jacob’s God'], [['fr','criez de joie pour Dieu','shout for joy to God']]),
  row(`Bring {{pcm}}; {{yo}}! {{de}} alongside the psaltery—music everywhere, {{he}}. {{fr}}; let them play.`,
    ['song wey dey rise','a song that rises'], ['ẹ mú ìlù àtẹ́lẹwọ́ wá','bring the timbrel'], ['die schöne Harfe erklingt','the pleasant harp sounds'], ['seu zimrah utenu tof kinnor naim im navel','raise a psalm, bring the timbrel and pleasant harp with psaltery'], [['fr','la harpe et le tambourin','the harp and tambourine']]),
  row(`{{pcm}} when the moon turns new! {{yo}} is our feast day; {{de}} marks the appointed time. {{he}}—{{fr}} {{es}}.`,
    ['blow di trumpet loud','blow the trumpet loudly'], ['ní ọjọ́ àjọyọ̀ wa','on our festival day'], ['am festgesetzten Tag des Festes','on the appointed day of the feast'], ['tiku vachodesh shofar bakesseh leyom chaggeinu','blow the trumpet at the new moon, at the appointed time, on our feast day'], [['fr','sonnez au jour de fête','sound it on the feast day'], ['es','en la luna nueva','at the new moon']]),
  row(`Fam, {{pcm}}—{{yo}}. {{de}}; {{he}}. {{fr}}: this celebration follows Jacob's God's command.`,
    ['na law for Israel','is a law for Israel'], ['ìlànà ti Ọlọ́run Jakọbu','a statute of Jacob’s God'], ['ein Gebot für Israel','a command for Israel'], ['ki chok leYisrael hu mishpat le-Elohei Yaakov','for it is a statute for Israel, a law of Jacob’s God'], [['fr','une loi pour Israël','a law for Israel']]),
  row(`{{pcm}} as Joseph's witness when he {{yo}}. Then {{de}}—and I couldn't decode it. {{he}}; {{ig}}.`,
    ['God set am down','God established it'], ['jáde lórí ilẹ̀ Íjíbítì','went out through Egypt’s land'], ['ich hörte eine unbekannte Stimme','I heard an unfamiliar voice'], ['edut biYehosef samo betzeto al eretz Mitzrayim','he established it as testimony for Joseph when he went through Egypt’s land'], [['ig','olu m na-amaghị','a voice I did not know']]),
  row(`“I {{pcm}} from his shoulder; {{yo}}! {{de}}—{{he}}. {{ig}}; that load is off.”`,
    ['don take heavy load away','removed the heavy load'], ['ọwọ́ rẹ̀ bọ́ kúrò nínú ìkòkò','his hands were freed from the pots'], ['seine Schultern wurden entlastet','his shoulders were relieved'], ['hasiroti missevel shichmo kappav middud taavorna','I removed the burden from his shoulder; his hands left the pots'], [['ig','ewepụrụ m ibu n’ubu ya','I removed the burden from his shoulder']]),
  row(`“{{pcm}}; {{yo}}. {{de}}; at Meribah's waters I tested you—{{he}}.” Selah. {{ig}}.`,
    ['You don call me for trouble','you called to me in trouble'], ['mo gbà ọ là níbẹ̀','I delivered you there'], ['ich antwortete im verborgenen Donner','I answered in the hidden thunder'], ['batzarah karata vaachaltzeka eenkha beseter raam evchankhah al mei Merivah','you called in trouble and I delivered you; I answered in hidden thunder and tested you at Meribah'], [['ig','anwale m gị na Meriba','I tested you at Meribah']]),
  row(`“My people, {{pcm}}. {{yo}}—Israel, {{de}}! {{he}}; {{ig}}. Hear me closely.”`,
    ['make una hear me now','listen to me now'], ['èmi yóò jẹ́rìí sí ọ','I will testify to you'], ['hör doch auf mich','do listen to me'], ['shema ammi veaidah bakh Yisrael im tishma li','hear my people and I will testify; Israel, if you would listen to me'], [['ig','gee m ntị Izrel','listen to me, Israel']]),
  row(`“{{pcm}} among you. {{yo}}; {{de}}. {{he}}—no divided worship. {{ha}}.”`,
    ['No strange god fit stay','no foreign god may remain'], ['má ṣe tẹríba fún òrìṣà mìíràn','do not bow to another god'], ['bete keinen fremden Gott an','worship no foreign god'], ['lo yihyeh vekha el zar velo tishtachaveh le-el nekhar','there shall be no foreign god among you and you shall not bow to one'], [['ha','kada ku bauta wa baƙon allah','do not worship a foreign god']]),
  row(`“I am the Lord your God—{{pcm}}! Go on, {{yo}}; {{de}}. {{he}}; {{ha}}.”`,
    ['I don bring una out of Egypt','I brought you out of Egypt'], ['ṣí ẹnu rẹ sílẹ̀ gbangba','open your mouth wide'], ['ich werde ihn reichlich füllen','I will fill it abundantly'], ['anochi Adonai Elohekha hamaalkha meeretz Mitzrayim harchev pikha vaamalehu','I am the LORD your God who brought you from Egypt; open your mouth and I will fill it'], [['ha','buɗe bakinka sosai','open your mouth wide']]),
  row(`“But my people {{pcm}}. Israel {{yo}}—{{de}}. {{he}}; {{ha}}. They turned me down.”`,
    ['no gree hear my voice','would not listen to my voice'], ['kò fẹ́ gbà mí','would not accept me'], ['Israel wollte mich nicht','Israel did not want me'], ['velo shama ammi lekoli veYisrael lo avah li','my people did not listen to my voice and Israel did not want me'], [['ha','mutanena ba su saurare ni ba','my people did not listen to me']]),
  row(`“So {{pcm}}; they {{yo}}. {{de}}—their own plans led them now. {{he}}; {{ha}}; {{sw}}.”`,
    ['I leave dem for dem stubborn hearts','I gave them over to their stubborn hearts'], ['rìn nínú èrò ara wọn','walked in their own counsel'], ['sie folgten ihren eigenen Plänen','they followed their own plans'], ['vaashalchehu bishrirut libam yelekhu bemoatzoteihem','I gave them over to stubborn hearts; they walked in their own counsels'], [['ha','suka bi shawarar kansu','they followed their own counsel'], ['sw','walifuata mashauri yao','they followed their own advice']]),
  row(`“If only {{pcm}}! If Israel {{yo}}, {{de}}—{{he}}. {{jam}}; I longed for them to walk my way.”`,
    ['my people bin listen to me','my people had listened to me'], ['rìn ní àwọn ọ̀nà mi','walked in my ways'], ['hätten sie auf mich gehört','if only they had listened to me'], ['lu ammi shomea li Yisrael bidrachai yehallechu','if my people listened to me and Israel walked in my ways'], [['jam','If only dem walk mi way','if only they walked in my way']]),
  row(`“Then {{pcm}}; {{yo}}. {{de}} as my hand moved—{{he}}. {{jam}}.”`,
    ['I go subdue dem enemies quick','I would subdue their enemies quickly'], ['èmi yóò yí ọwọ́ mi sí àwọn ọ̀tá wọn','I would turn my hand against their adversaries'], ['ich beuge ihre Gegner rasch','I quickly subdue their opponents'], ['kimat oyveihem achnia veal tzareihem ashiv yadi','I would quickly subdue their enemies and turn my hand on their adversaries'], [['jam','Mi turn hand pon foes','I turn my hand against enemies']]),
  row(`“If Israel had listened, the LORD's haters {{pcm}}; {{yo}}. {{de}}—{{he}}. Their time would last, {{jam}}.”`,
    ['dem wey hate LORD go cower','those who hate the LORD would cower'], ['ìtìjú wọn yóò pé títí láé','their disgrace would last forever'], ['ihre Demütigung wird ewig dauern','their humiliation would endure forever'], ['mesanei Adonai yekhachashu lo vihi itam leolam','the LORD’s haters would cower; their time of humiliation would endure'], [['jam','Dem shame go last forever','their shame would endure forever']]),
  row(`“And {{pcm}}—{{yo}}! {{de}}; {{he}}. I'd satisfy you fully; {{jam}}.”`,
    ['He for don feed dem best wheat','He would have fed them the finest wheat'], ['oyin láti inú àpáta','honey from the rock'], ['er hätte sie mit bestem Weizen genährt','he would have fed them the finest wheat'], ['vayaachilehu mechelev chittah umitzur devash asbi-ekha','he would have fed them the finest wheat and I would have satisfied you with honey from the rock'], [['jam','Honey come from di rock','honey comes from the rock']]),
];

const voice = [
  `Y'all, {{pcm}}! {{de}}. {{yo}} for Jacob's God; {{he}}. {{fr}}!`,
  `Bring the music: {{pcm}}; {{yo}}! Hear that {{de}} beside the psaltery? {{he}}; {{fr}}.`,
  `New moon? {{pcm}}! {{yo}}; {{de}}. It's the appointed feast: {{he}}; {{fr}}; {{es}}.`,
  `This feast carries a command, fam: {{pcm}}. {{yo}}; {{de}}. {{he}}; {{fr}}.`,
  `{{pcm}} as Joseph's witness when he {{yo}}. Then I heard a voice I couldn't recognize—{{de}}. {{he}}; {{ig}}.`,
  `“That load? I {{pcm}} from his shoulder. His hands came free from the pots: {{yo}}. {{de}}; {{he}}; {{ig}}.”`,
  `“{{pcm}}, and {{yo}}. My answer came from thunder's hidden place: {{de}}. At Meribah's waters I tested you—{{he}}; {{ig}}.” Selah.`,
  `“My people, {{pcm}}; {{yo}}. Israel, if you'd only listen to me: {{de}}. {{he}}; {{ig}}.”`,
  `“{{pcm}} among you; {{yo}}. {{de}}—{{he}}; {{ha}}.”`,
  `“I'm the LORD your God; {{pcm}}. Open wide: {{yo}}—{{de}}. {{he}}; {{ha}}.”`,
  `“But my people {{pcm}}; Israel {{yo}}. {{de}}; {{he}}—{{ha}}.”`,
  `“So {{pcm}}; they {{yo}}. {{de}}; {{he}}; {{ha}}; {{sw}}.”`,
  `“If only {{pcm}}! Israel, if only you had {{yo}}. {{de}}; {{he}}; {{jam}}.”`,
  `“Then {{pcm}}; my hand would turn on their adversaries: {{yo}}. {{de}}; {{he}}; {{jam}}.”`,
  `“The LORD's haters—{{pcm}}. {{yo}}; {{de}}. {{he}}; {{jam}}.”`,
  `“And {{pcm}}; {{de}}. {{yo}}? I'd have filled you up with it. {{he}}; {{jam}}.”`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 16) throw new Error(`Psalm 81 draft incomplete: ${rows.length}/16 verses`);
writePsalmsDraft(81, rows, 'saved local Psalm 81 (16 verses)');
