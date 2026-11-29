import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`God, {{pcm}}—{{yo}}. {{de}}! {{he}}; we're crying for you to speak. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['no keep quiet now','do not keep silent now'], ['má ṣe dákẹ́ sí wa','do not stay silent toward us'], ['bleib nicht länger still','do not remain still any longer'], ['Elohim al domi lakh al techerash veal tishkot','God do not remain silent, quiet, or still'], [['fr','ne reste pas silencieux','do not stay silent'], ['ig','agbachila nkịtị Chineke','do not keep silent, God'], ['ha','kada ka yi shiru','do not keep silent'], ['jam','God nah stay quiet','God do not stay quiet']]),
  row(`Look, your enemies {{pcm}}; your haters {{yo}}. {{de}}—{{he}}. Their heads are up, for real. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dey make loud trouble','are making a loud tumult'], ['gbé orí wọn sókè','have lifted their heads'], ['deine Feinde machen Lärm','your enemies make noise'], ['ki hinneh oyvekha yehemayun umesaneikha naseu rosh','your enemies roar and those hating you raise their heads'], [['fr','tes ennemis font du bruit','your enemies make noise'], ['ig','ndị iro gị weliri isi','your enemies raised their heads'], ['ha','maƙiyanka suna yin hayaniya','your enemies are making noise'], ['jam','Dem lift dem head high','they lift their heads high']]),
  row(`They {{pcm}} against your people and {{yo}}. {{de}}—{{he}}. This is a deliberate plot. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['dey plan crafty counsel','plot crafty counsel'], ['gbìmọ̀ lòdì sí àwọn ààbò rẹ','plot against your protected ones'], ['beraten sich heimlich gegen dein Volk','conspire secretly against your people'], ['al amkha yaarimu sod veyityaatzu al tzefunekha','they plot craftily against your people and consult against your hidden ones'], [['fr','complotent contre ton peuple','conspire against your people'], ['ig','ha kpara nkata megide ndị gị','they plot against your people'], ['ha','suna shirya makirci ga mutanenka','they plot against your people'], ['jam','Dem plot pon yuh people','they plot against your people']]),
  row(`They say, “{{pcm}} as a nation; {{yo}}!” {{de}}—{{he}}. They want Israel's name wiped from memory. {{fr}}; {{ig}}; {{ha}}; {{jam}}.`,
    ['make we cut dem off','let us cut them off'], ['má jẹ́ kí orúkọ Ísírẹ́lì kù','let Israel’s name not remain'], ['Israels Name soll verschwinden','Israel’s name should vanish'], ['lekhu venachchidem migoi velo yizacher shem Yisrael od','come let us wipe them out as a nation so Israel’s name is remembered no more'], [['fr','effaçons le nom d’Israël','let us erase Israel’s name'], ['ig','ka aha Izrel ghara ịdị','let Israel’s name cease'], ['ha','kar a tuna sunan Isra’ila','let Israel’s name not be remembered'], ['jam','Dem want Israel name gone','they want Israel’s name gone']]),
  row(`{{pcm}}—{{yo}}. {{de}}; {{he}}. They're united against you, {{es}}.`,
    ['Dem dey plan together as one','they plan together with one mind'], ['dá májẹ̀mú lòdì sí ọ','make a covenant against you'], ['schließen gemeinsam einen Bund','make a covenant together'], ['ki noatsu lev yachdav aleikha berit yikhrotu','for they consult together with one heart and make a covenant against you'], [['es','se unen contra ti','they unite against you']]),
  row(`{{pcm}}; {{yo}}, {{de}}—{{he}}. The alliance includes all four.`,
    ['Edom camp join dem','Edom’s camps join them'], ['àwọn ọmọ Íṣímáẹ́lì wà níbẹ̀','the Ishmaelites are there'], ['Moab und die Hagariter','Moab and the Hagarenes'], ['oholei Edom veYishmaelim Moav veHagrim','the tents of Edom, Ishmaelites, Moab, and Hagarenes']),
  row(`{{pcm}}; {{yo}}; {{de}}—{{he}}. The coalition keeps growing.`,
    ['Gebal people join alliance','Gebal’s people join the alliance'], ['Ámónì àti Ámálékì náà','Ammon and Amalek too'], ['Philister mit Bewohnern von Tyrus','Philistines with Tyre’s inhabitants'], ['Geval veAmmon vaAmalek Peleshet im yoshvei Tzor','Gebal, Ammon, Amalek, Philistia with Tyre’s inhabitants']),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. Assur backs Lot's children. Selah.`,
    ['Assur join dem too','Assur joins them too'], ['ń ran àwọn ọmọ Lọ́tì lọ́wọ́','help the children of Lot'], ['Assur schließt sich ihnen an','Assur joins them'], ['gam Ashur nilvah imam hayu zeroa livnei Lot','Assur also joins them and helps Lot’s children']),
  row(`God, {{pcm}}; {{yo}}. {{de}}—{{he}}. Remember the Kishon defeat, {{sw}}.`,
    ['do dem like Midian','do to them as to Midian'], ['bí Sísérà àti Jábínì','as with Sisera and Jabin'], ['am Bach von Kischon','at the brook of Kishon'], ['aseh lahem keMidyan keSisera kheYavin benachal Kishon','do to them as to Midian, Sisera, and Jabin by the Kishon brook'], [['sw','kama Midiani na Sisera','as with Midian and Sisera']]),
  row(`At Endor {{pcm}}; their bodies {{yo}}. {{de}}—{{he}}. Their defeat left them like dung on the earth, seriously.`,
    ['Dem perish for Endor','they perished at Endor'], ['di ìdọ̀tí fún ilẹ̀','became refuse for the earth'], ['wurden Dung für die Erde','became dung for the earth'], ['nishmedu veEin Dor hayu domen laadamah','they perished at Endor and became dung for the ground']),
  row(`Make their nobles {{pcm}} and Zeeb; let their princes end up {{yo}}. {{de}}—{{he}}.`,
    ['end up like Oreb','become like Oreb'], ['bí Séba àti Sálmúnà','like Zebah and Zalmunna'], ['ihre Fürsten wie Sebach und Zalmunna','their princes like Zebah and Zalmunna'], ['shitemo nediveimo keOrev vechiZeev ukhol nesicheimo kheZevach uchiTzalmuna','make their nobles like Oreb and Zeeb, all princes like Zebah and Zalmunna']),
  row(`They said, “{{pcm}}!” {{yo}}—{{de}}. {{he}}; they aimed to claim God's dwellings.`,
    ['make we seize God houses','let us seize God’s dwellings'], ['ẹ jẹ́ ká gba wọ́n','let us take them'], ['Gottes Wohnstätten in Besitz nehmen','take possession of God’s dwelling places'], ['asher amru nirshah lanu et neot Elohim','they said let us take the dwelling places of God for ourselves']),
  row(`My God, {{pcm}}; {{yo}}. {{de}}—{{he}}. Let the wind sweep them like stubble.`,
    ['make dem spin like wheel','make them spin like a wheel'], ['bí koríko gbígbẹ nínú ẹ̀fúùfù','like dry stubble in the wind'], ['wie Stoppeln vor dem Wind','like stubble before the wind'], ['Elohai shitemo khagalgal kekash lifnei ruach','my God make them like a wheel, like stubble before the wind']),
  row(`As {{pcm}} and flames {{yo}}, {{de}}—{{he}}. God, the wood and mountains are both in this blaze.`,
    ['fire dey burn through forest','fire burns through a forest'], ['ń jó àwọn òkè ńlá','sets the mountains ablaze'], ['Feuer frisst den Wald','fire devours the woods'], ['keesh tivar yaar ukelehavah telahet harim','as fire burns a forest and flame sets mountains alight']),
  row(`So {{pcm}}; {{yo}}. {{de}}—{{he}}. Let the storm make them afraid.`,
    ['chase dem with storm','pursue them with a storm'], ['fi ìjì rẹ dẹ́rù bà wọ́n','terrify them with your storm'], ['verfolge sie im Sturm','pursue them in the storm'], ['ken tirdfem besaarekha uvesufatekha tevahaleim','so pursue them with your tempest and terrify them with your storm']),
  row(`{{pcm}} so {{yo}}, Lord. {{de}}—{{he}}. Let that shame drive them to your name.`,
    ['fill dem face with shame','fill their faces with shame'], ['kí wọ́n wá orúkọ rẹ','that they seek your name'], ['damit sie deinen Namen suchen','so they seek your name'], ['maleh feneihem kalon vivakshu shimkha Adonai','fill their faces with shame, that they may seek your name, LORD']),
  row(`{{pcm}} forever; {{yo}}. Let them perish, {{de}}—{{he}}.`,
    ['Make dem stay confounded and troubled','let them remain confounded and troubled'], ['jẹ́ kí ìtìjú bá wọn','let shame fall on them'], ['für immer beschämt werden','be shamed forever'], ['yevshu veyibahalu adei ad veyachperu veyovedu','let them be shamed and troubled forever, disgraced and perish']),
  row(`So people {{pcm}}: you alone, whose name is Jehovah, {{yo}}. {{de}}; {{he}}—Most High over all the earth.`,
    ['go know this truth','will know this truth'], ['ni Ọ̀gá Gíga lórí gbogbo ayé','are Most High over all earth'], ['allein du heißt Jehova','you alone are called Jehovah'], ['veyedu ki atah shimkha YHWH levadekha Elyon al kol haaretz','let them know you alone, whose name is YHWH, are Most High over all the earth']),
];

if (rows.length !== 18) throw new Error(`Psalm 83 draft incomplete: ${rows.length}/18 verses`);
writePsalmsDraft(83, rows, 'saved local Psalm 83 (18 verses)');
