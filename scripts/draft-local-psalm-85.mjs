import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const row = (text, pcm, yo, de, he, extra = []) => ({ text, sw: [['pcm', ...pcm], ['yo', ...yo], ['de', ...de], ['he', ...he], ...extra] });
const rows = [
  row(`Lord, {{pcm}}—{{yo}}! {{de}}; {{he}}. {{fr}}; Jacob's comeback came from you.`,
    ['You don favor your land well-well','you have shown great favor to your land'], ['mú ìgbèkùn Jakọbu padà','restored Jacob from captivity'], ['hast Jakobs Gefangenschaft gewendet','turned Jacob’s captivity'], ['ratzita Adonai artzekha shavta shevut Yaakov','LORD you favored your land and restored Jacob’s captivity'], [['fr','tu as favorisé ta terre','you favored your land']]),
  row(`Wait—{{pcm}}; {{yo}}. {{de}}—{{he}}. Selah. {{fr}}; their sin is covered.`,
    ['You don forgive your people wrong','you forgave your people’s wrongdoing'], ['bo gbogbo ẹ̀ṣẹ̀ wọn mọ́lẹ̀','covered all their sin'], ['hast alle Schuld vergeben','forgave all guilt'], ['nasata avon amekha kissita kol chatatam','you forgave your people’s iniquity and covered all their sin'], [['fr','tu as couvert leurs péchés','you covered their sins']]),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. {{fr}}; {{es}}. That fierce anger backed off.`,
    ['You don comot all your vex','you have taken away all your wrath'], ['yí padà kúrò nínú ìbínú','turned away from anger'], ['hast deinen Zorn abgewandt','turned away your wrath'], ['asafta kol evratekha heshivota mecharon appekha','you withdrew all wrath and turned from your fierce anger'], [['fr','tu as retiré ta colère','you withdrew your anger'], ['es','apartaste tu furor','you turned away your fury']]),
  row(`God our rescuer, {{pcm}}; {{yo}}. {{de}}—{{he}}. {{fr}}; {{ig}}. Let your anger stop.`,
    ['God abeg turn us back to you','God please restore us to you'], ['dá ìbínú rẹ dúró','make your anger cease'], ['lass deinen Zorn aufhören','let your anger cease'], ['shuveinu Elohei yisheinu vehafar kaas-kha imanu','restore us God of our salvation and end your anger toward us'], [['fr','ramène-nous vers toi','bring us back to you'], ['ig','mee ka iwe gị kwụsị','let your anger cease']]),
  row(`{{pcm}}? {{yo}}? {{de}}—{{he}}. {{ig}}; forever is such a long time.`,
    ['You go vex with us forever','will you be angry with us forever'], ['ṣé ìbínú rẹ yóò pẹ́ dé gbogbo ìran','will your anger last through all generations'], ['zieht sich dein Zorn endlos','does your anger stretch endlessly'], ['haleolam teenaf banu timshokh apekha ledor vador','will you be angry with us forever and stretch your anger through every generation'], [['ig','iwe gị ọ ga-adị ruo mgbe ebighị ebi','will your anger last forever']]),
  row(`Won't you {{pcm}} again? {{yo}}—{{de}}. {{he}}; {{ig}}. Bring your people joy with that new life.`,
    ['abeg make us live again','please revive us again'], ['yóò yọ̀ nínú rẹ','will rejoice in you'], ['dein Volk freut sich','your people rejoices'], ['halo atah tashuv techayeinu veammekha yismechu vakh','will you not revive us again so your people may rejoice in you'], [['ig','mee ka ndị gị ṅụrịa','let your people rejoice']]),
  row(`Lord, {{pcm}}; {{yo}}. {{de}}—{{he}}. {{ig}}; {{ha}}. We need your rescue, for real.`,
    ['Make we see your mercy Lord','Lord show us your mercy'], ['fún wa ní ìgbàlà rẹ','grant us your salvation'], ['zeige uns deine Gnade','show us your mercy'], ['hareinu Adonai chasdekha veyeshakha titen lanu','show us your mercy LORD and grant us your salvation'], [['ig','gosi anyị ebere gị','show us your mercy'], ['ha','ka ba mu cetonka','grant us your salvation']]),
  row(`{{pcm}}—God is speaking peace. He {{yo}}, but {{de}}. {{he}}; {{ha}}. No going back to foolishness.`,
    ['I go listen God word','I will listen to God’s word'], ['ń sọ àlàáfíà sí àwọn ènìyàn rẹ̀ àti àwọn ẹni mímọ́','speaks peace to his people and holy ones'], ['kehrt nicht zur Torheit zurück','do not return to folly'], ['eshmeah mah yedaber haEl Adonai ki yedaber shalom el ammo ve-el chasidav','I will hear what the Lord God says; he speaks peace to his people and saints'], [['ha','kada su koma ga wauta','let them not return to folly']]),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. {{ha}}; his glory can settle right here.`,
    ['God rescue dey near pipol wey fear am','God’s salvation is near people who fear him'], ['ògo yóò gbé ilẹ̀ wa','glory will dwell in our land'], ['sein Heil ist nahe','his salvation is near'], ['akh karov lireav yisho lishkon kavod beartzeinu','surely his salvation is near those fearing him, so glory may dwell in our land'], [['ha','ɗaukaka ta zauna a ƙasarmu','glory dwells in our land']]),
  row(`No way—{{pcm}}; {{yo}}! {{de}}—{{he}}. {{ha}}; {{jam}}. Mercy and truth meet face to face.`,
    ['Mercy don meet with truth','mercy has met with truth'], ['òdodo ti fẹnuko àlàáfíà','righteousness has kissed peace'], ['Gerechtigkeit und Frieden küssen sich','righteousness and peace kiss each other'], ['chesed ve-emet nifgashu tzedek veshalom nashaku','mercy and truth meet; righteousness and peace kiss'], [['ha','rahamma da gaskiya sun haɗu','mercy and truth have met'], ['jam','Peace an justice kiss','peace and justice kiss']]),
  row(`{{pcm}} while righteousness {{yo}}. {{de}}—{{he}}. {{jam}}; {{sw}}. From earth to heaven, for real.`,
    ['Truth go spring from ground','truth will spring from the ground'], ['wo láti ọ̀run wá','looks down from heaven'], ['Wahrheit wächst aus Erde','truth grows from earth'], ['emet meeretz titzmach vetzedek mishamayim nishkaf','truth springs from earth and righteousness looks from heaven'], [['jam','Truth rise from di earth','truth rises from earth'], ['sw','haki hutazama kutoka mbinguni','righteousness looks from heaven']]),
  row(`Yes, {{pcm}}; our land {{yo}}. {{de}}—{{he}}. {{jam}}. Good gifts and crops, fr.`,
    ['Lord go give wetin good','the Lord will give what is good'], ['yóò mú èso rẹ jáde','will yield its produce'], ['unser Land bringt Ertrag','our land brings forth increase'], ['gam Adonai yiten hatov veartzeinu titen yevulah','yes, the LORD gives what is good and our land yields its increase'], [['jam','Di land bear good fruit','the land bears good fruit']]),
  row(`{{pcm}}; {{yo}}. {{de}}—{{he}}. {{jam}}; righteousness sets us on the path of his steps.`,
    ['Righteousness go waka for im front','righteousness will go before him'], ['ó fi wa sí ọ̀nà ìṣísẹ̀ rẹ̀','it sets us in the way of his steps'], ['bereitet den Weg seiner Schritte','prepares the way of his steps'], ['tzedek lefanav yehalech veyasem lederekh peamav','righteousness goes before him and sets the way for his steps'], [['jam','Justice go before him','righteousness goes before him']]),
];

const voice = [
  `LORD, you welcomed your land back into favor, {{pcm}}, {{fr}}. Jacob's people came home from captivity, {{yo}}, {{de}}; {{he}}—what a homecoming.`,
  `You lifted the guilt off your people, {{pcm}}, {{de}}. Every sin they carried is covered, {{yo}}, {{fr}}; {{he}}. Selah.`,
  `The heat of your wrath cooled, {{pcm}}, {{fr}}, {{es}}. You turned away even its fiercest edge, {{yo}}, {{de}}; {{he}}.`,
  `God of our rescue, turn us toward you again, {{pcm}}, {{fr}}. Let this anger finally end, {{yo}}, {{de}}, {{ig}}; {{he}}.`,
  `Are we going to live under your anger forever, {{pcm}}? Will it stretch from one generation into the next, {{yo}}, {{de}}, {{ig}}; {{he}}?`,
  `Bring us back to life, God, {{pcm}}. Then joy can rise among your people again—joy in you, {{yo}}, {{de}}, {{ig}}; {{he}}.`,
  `LORD, please let us see your mercy, {{pcm}}, {{de}}, {{ig}}. Grant us your saving help right here, {{yo}}, {{ha}}; {{he}}.`,
  `I'm quiet now, listening for what God the LORD will say, {{pcm}}. He speaks peace over his people and faithful ones, {{yo}}; don't let them drift back into foolishness, {{de}}, {{ha}}. {{he}}.`,
  `His rescue is close to the people who revere him, {{pcm}}, {{de}}. Then his glory can make a home in our land, {{yo}}, {{ha}}; {{he}}.`,
  `Picture mercy and truth coming face to face, {{pcm}}, {{ha}}. Righteousness and peace lean in and kiss, {{yo}}, {{de}}, {{jam}}; {{he}}.`,
  `Truth starts growing right out of the ground, {{pcm}}, {{de}}, {{jam}}. From heaven, righteousness bends down to see it, {{yo}}, {{sw}}; {{he}}.`,
  `The LORD gives what is good, {{pcm}}. Our own land answers with a harvest, {{yo}}, {{de}}, {{jam}}; {{he}}.`,
  `Righteousness walks just ahead of him, {{pcm}}, {{jam}}. His footsteps mark the road we are set on, {{yo}}, {{de}}; {{he}}.`,
];
for (let index = 0; index < voice.length; index++) rows[index].text = voice[index];

if (rows.length !== 13) throw new Error(`Psalm 85 draft incomplete: ${rows.length}/13 verses`);
writePsalmsDraft(85, rows, 'saved local Psalm 85 (13 verses)');
