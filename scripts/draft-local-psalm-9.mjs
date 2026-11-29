import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, I will praise you with my whole heart and tell every wonderful thing you have done—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'I go praise God with whole heart', 'I will praise God with my whole heart'],
      ['yo', 'Èmi yóò yin Olúwa pẹ̀lú gbogbo ọkàn mi', 'I will praise the LORD with my whole heart'],
      ['de', 'Ich erzähle alle deine wunderbaren Taten', 'I tell of all your marvelous deeds'],
      ['he', 'Odeh Adonai bekhol libi asapperah kol nifleotekha', 'I thank the LORD with my whole heart and recount all your wonders'],
      ['fr', 'je raconte toutes tes merveilles', 'I tell of all your wonders'],
    ],
  },
  {
    text: `I am glad in you, God; joy rises and I sing your name, Most High. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ig}}.`,
    sw: [
      ['pcm', 'I dey rejoice sing God name', 'I rejoice and sing God’s name'],
      ['yo', 'Mo yọ̀ mo sì kọrin sí orúkọ rẹ', 'I rejoice and sing to your name'],
      ['de', 'Ich freue mich und besinge deinen Namen', 'I rejoice and sing your name'],
      ['he', 'Esmechah veeeltzah vakh azamrah shimkha Elyon', 'I rejoice and exult in you and sing your name, Most High'],
      ['ig', 'Ana m aṅụrị ọṅụ n’ime gị', 'I rejoice in you'],
    ],
  },
  {
    text: `When my enemies turn back, they stumble and perish before your presence—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ha}}.`,
    sw: [
      ['pcm', 'Enemies turn back fall before God', 'enemies turn back and fall before God'],
      ['yo', 'Àwọn ọ̀tá mi ṣubú níwájú rẹ', 'my enemies fall before you'],
      ['de', 'Meine Feinde stolpern vor deinem Angesicht', 'my enemies stumble before your presence'],
      ['he', 'Beshuv oyvai achor yikashelu veyovedu mipanekha', 'when my enemies turn back they stumble and perish before you'],
      ['ha', 'maƙiyana sun faɗi a gabanka', 'my enemies fall before you'],
    ],
  },
  {
    text: `You upheld my right and my case; you took your throne and judged with justice. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{jam}}.`,
    sw: [
      ['pcm', 'God hold my case judge am right', 'God upheld my case and judged it rightly'],
      ['yo', 'O dá ẹjọ́ mi ní òdodo', 'you judged my case with righteousness'],
      ['de', 'Du sitzt auf dem Thron und richtest gerecht', 'you sit on the throne and judge justly'],
      ['he', 'Ki asita mishpati vedini yashavta lekise shofet tzedek', 'you upheld my right and case and sat on the throne as righteous judge'],
      ['jam', 'Yuh judge mi case fair', 'you judged my case fairly'],
    ],
  },
  {
    text: `You rebuked the nations, destroyed the wicked, and wiped their name away forever—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, that judgment lasts—{{es}}.`,
    sw: [
      ['pcm', 'God rebuke nations wipe wicked name', 'God rebuked nations and erased the wicked name'],
      ['yo', 'O bá àwọn orílẹ̀ èdè wí o pa àwọn ènìyàn búburú run', 'you rebuked nations and destroyed wicked people'],
      ['de', 'Du vernichtest Gottlose und löschst ihren Namen', 'you destroy the wicked and erase their name'],
      ['he', 'Gaarta goyim ibadta rasha shemam machita leolam vaed', 'you rebuked nations, destroyed the wicked, and erased their name forever'],
      ['es', 'borraste su nombre para siempre', 'you erased their name forever'],
    ],
  },
  {
    text: `Enemy, your devastation has reached its end for good. The cities you ruined, even their memory is gone—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{fr}}.`,
    sw: [
      ['pcm', 'Enemy your destruction don finish forever', 'enemy, your destruction has ended forever'],
      ['yo', 'Ọ̀tá ìparun rẹ ti dópin títí láé', 'enemy, your destruction has ended forever'],
      ['de', 'Feind deine Verwüstungen sind für immer vorbei', 'enemy, your devastation is over forever'],
      ['he', 'Haoyev tamu choravot lanetzach vearim natáshta', 'enemy, destruction has ended forever; you uprooted cities'],
      ['fr', 'leur souvenir a disparu avec elles', 'their memory vanished with them'],
    ],
  },
  {
    text: `But the LORD remains enthroned forever; his throne is ready for judgment. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}.`,
    sw: [
      ['pcm', 'God throne stand forever for judgment', 'God’s throne stands forever for judgment'],
      ['yo', 'Ìtẹ́ Olúwa dúró títí láé fún ìdájọ́', 'the LORD’s throne stands forever for judgment'],
      ['de', 'Der HERR bleibt ewig auf seinem Richterthron', 'the LORD remains forever on his judgment throne'],
      ['he', 'VaAdonai leolam yeshev konen lamishpat kiso', 'the LORD remains enthroned forever and establishes his throne for judgment'],
      ['ig', 'Ocheeze Onyenweanyị dịruo mgbe ebighị ebi', 'the LORD’s throne remains forever'],
    ],
  },
  {
    text: `He will judge the world with righteousness and give the peoples fair judgment—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ha}}.`,
    sw: [
      ['pcm', 'God go judge whole world with fairness', 'God will judge the whole world fairly'],
      ['yo', 'Ó yóò dá ayé lẹ́jọ́ pẹ̀lú òdodo', 'he will judge the world with righteousness'],
      ['de', 'Er richtet die Welt mit Gerechtigkeit', 'he judges the world with righteousness'],
      ['he', 'Vehu yishpot tevel betzedek yadin leumim bemeisharim', 'he judges the world in righteousness and peoples with equity'],
      ['ha', 'zai yi wa duniya hukunci da adalci', 'he will judge the world with justice'],
    ],
  },
  {
    text: `For people pressed down, the LORD is a strong refuge, a safe height when trouble closes in—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'God na shelter for people wey suffer', 'God is shelter for people who suffer'],
      ['yo', 'Olúwa ni ibi ààbò fún àwọn tí a ń ni lára', 'the LORD is refuge for the oppressed'],
      ['de', 'Der HERR ist Zuflucht für Bedrängte', 'the LORD is refuge for the oppressed'],
      ['he', 'Vihi Adonai misgav ladakh misgav leittot batzarah', 'the LORD is a refuge for the oppressed and a refuge in trouble'],
      ['jam', 'Di LORD shelter people in trouble', 'the LORD shelters people in trouble'],
    ],
  },
  {
    text: `Those who know your name trust you, because you have never abandoned the ones seeking you, LORD. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, the seekers are not forgotten—{{ig}}.`,
    sw: [
      ['pcm', 'People wey know God trust am', 'those who know God trust him'],
      ['yo', 'Àwọn tó mọ orúkọ rẹ gbẹ́kẹ̀lé ọ', 'those who know your name trust you'],
      ['de', 'Du verlässt die Suchenden nicht HERR', 'you do not forsake those seeking you, LORD'],
      ['he', 'Veyivtechu vekha yodeei shemekha ki lo azavta dorshekha Adonai', 'those knowing your name trust you, for you do not forsake seekers, LORD'],
      ['ig', 'Ị naghị ahapụ ndị na-achọ gị', 'you do not abandon those seeking you'],
    ],
  },
  {
    text: `Sing to the LORD who dwells in Zion, and tell the peoples what he has done—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}.`,
    sw: [
      ['pcm', 'Sing God for Zion tell people im work', 'sing to God in Zion and tell people his work'],
      ['yo', 'Ẹ kọrin sí Olúwa ní Síónì', 'sing to the LORD in Zion'],
      ['de', 'Singt dem HERRN in Zion und erzählt', 'sing to the LORD in Zion and tell'],
      ['he', 'Zameru laAdonai yoshev Tziyon hagidu vaamim alilotav', 'sing to the LORD dwelling in Zion; tell his deeds among the peoples'],
      ['fr', 'annoncez ses œuvres parmi les peuples', 'announce his works among the peoples'],
    ],
  },
  {
    text: `When God calls bloodshed to account, he remembers its victims; he does not forget the humble person's cry. {{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, {{ig}}.`,
    sw: [
      ['pcm', 'God remember blood no forget humble cry', 'God remembers bloodshed and does not forget the humble cry'],
      ['yo', 'Olúwa kò gbàgbé igbe àwọn onírẹ̀lẹ̀', 'the LORD does not forget the humble cry'],
      ['de', 'Er vergisst den Ruf der Demütigen nicht', 'he does not forget the cry of the humble'],
      ['he', 'Ki doresh damim otam zakhar lo shakhach tzaakat anavim', 'he investigates bloodshed, remembers them, and does not forget the humble cry'],
      ['ig', 'Chineke anaghị echefu mkpu ndị dị umeala', 'God does not forget the cry of the humble'],
    ],
  },
  {
    text: `LORD, have mercy. See the hurt my haters bring, and lift me away from death's gates—{{he}}. {{pcm}}; {{yo}}; {{de}}. Please see me, for real—{{ha}}.`,
    sw: [
      ['pcm', 'God pity me lift me from death', 'God, have mercy and lift me from death'],
      ['yo', 'Olúwa ṣàánú mi gbé mi kúrò ní ikú', 'LORD, have mercy and lift me from death'],
      ['de', 'HERR sieh meine Not und heb mich empor', 'LORD, see my distress and lift me up'],
      ['he', 'Channeni Adonai reeh onyi misonai meromemi misharei mavet', 'be gracious LORD, see my affliction from haters, lift me from death’s gates'],
      ['ha', 'Ubangiji ka ji tausayina ka ɗaga ni', 'LORD, have mercy and lift me'],
    ],
  },
  {
    text: `Then at Zion's daughter-gates I can tell all your praise and rejoice in your salvation—{{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{jam}}.`,
    sw: [
      ['pcm', 'I go praise God for Zion gate', 'I will praise God at Zion’s gates'],
      ['yo', 'Mo yóò yin ọ ní ẹnu ọ̀nà Síónì', 'I will praise you at Zion’s gates'],
      ['de', 'Ich lobe dich an den Toren Zions', 'I praise you at Zion’s gates'],
      ['he', 'Lemaan asapperah kol tehilotekha beshaarei vat Tziyon', 'so I can tell all your praise at the gates of daughter Zion'],
      ['jam', 'Mi rejoice inna yuh salvation', 'I rejoice in your salvation'],
    ],
  },
  {
    text: `The nations sink into the pit they dug; their hidden net snags their own feet—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, their trap folds back on them.`,
    sw: [
      ['pcm', 'Dem dig pit fall inside am', 'they dig a pit and fall in'],
      ['yo', 'Wọ́n ṣubú sínú kòtò tí wọ́n gbẹ́', 'they fall in the pit they dug'],
      ['de', 'Sie fallen in ihre eigene Grube', 'they fall into their own pit'],
      ['he', 'Taveu goyim beshachat asu bereshet zu tamanu nilkedah raglam', 'nations sink in the pit they made and their foot catches in the hidden net'],
    ],
  },
  {
    text: `The LORD makes himself known through his judgment; the wicked get caught in what their own hands have made. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}. Higgaion. Selah.`,
    sw: [
      ['pcm', 'Wicked catch for trap wey dem make', 'the wicked are caught in the trap they made'],
      ['yo', 'Ẹlẹ́ṣẹ̀ wọ inú ẹ̀gẹ́ ọwọ́ rẹ̀', 'the wicked enter the trap of their own hands'],
      ['de', 'Der Böse verfängt sich im eigenen Werk', 'the wicked are trapped by their own work'],
      ['he', 'Noda Adonai mishpat asah befoal kapav nokesh rasha', 'the LORD is known by his judgment; the wicked are snared in their own work'],
      ['fr', 'le méchant tombe dans son propre piège', 'the wicked fall into their own trap'],
    ],
  },
  {
    text: `The wicked turn toward the realm of the dead, and so do the nations that forget God. {{he}}. {{pcm}}; {{yo}}; {{de}}. This warning is grave, for real—{{ig}}.`,
    sw: [
      ['pcm', 'Wicked people go grave forget God', 'the wicked who forget God go to the grave'],
      ['yo', 'Ẹlẹ́ṣẹ̀ padà sí ibojì àwọn tó gbàgbé Ọlọ́run', 'the wicked return to the grave, those who forget God'],
      ['de', 'Die Gottlosen kehren ins Totenreich zurück', 'the wicked return to the realm of the dead'],
      ['he', 'Yashuvu reshaim lisholah kol goyim shekhei Elohim', 'the wicked return to Sheol, all nations that forget God'],
      ['ig', 'Ndị ajọ omume na-echefu Chineke', 'the wicked forget God'],
    ],
  },
  {
    text: `But those in need will not be forgotten forever; the poor person's hope will not vanish for good. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ha}}.`,
    sw: [
      ['pcm', 'Poor people no go stay forgotten forever', 'poor people will not stay forgotten forever'],
      ['yo', 'A kò ní gbàgbé aláìní títí láé', 'the needy will not be forgotten forever'],
      ['de', 'Die Hoffnung der Armen vergeht nicht für immer', 'the hope of the poor does not perish forever'],
      ['he', 'Ki lo lanetzach yishakhach evyon tikvat anavim tovad laad', 'the needy will not be forgotten forever nor their hope perish forever'],
      ['ha', 'ba za a manta da matalauta har abada ba', 'the poor will not be forgotten forever'],
    ],
  },
  {
    text: `Rise, LORD; do not let humans seize the upper hand. Judge the nations before your face—{{he}}. {{pcm}}; {{yo}}; {{de}}. Please act, for real—{{jam}}.`,
    sw: [
      ['pcm', 'God rise no let people win', 'God, rise and do not let people prevail'],
      ['yo', 'Dìde Olúwa má jẹ́ kí ènìyàn borí', 'rise, LORD; do not let humans prevail'],
      ['de', 'Steh auf HERR lass Menschen nicht siegen', 'rise, LORD; do not let humans win'],
      ['he', 'Kumah Adonai al yaoz enosh yishafetu goyim al panekha', 'rise LORD, let not humans prevail; judge nations before you'],
      ['jam', 'LORD rise judge di nations', 'LORD, rise and judge the nations'],
    ],
  },
  {
    text: `LORD, put fear in the nations so they know they are only human. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{sw}}. Selah.`,
    sw: [
      ['pcm', 'God make nations know dem be human', 'God, make nations know they are human'],
      ['yo', 'Olúwa jẹ́ kí orílẹ̀ èdè mọ̀ pé ènìyàn ni wọ́n', 'LORD, let nations know they are human'],
      ['de', 'Die Völker sollen erkennen dass sie Menschen sind', 'the nations should know they are human'],
      ['he', 'Shitah Adonai morah lahem yedeu goyim enosh hemah', 'LORD, put fear on them so nations know they are human'],
      ['sw', 'mataifa wajue kuwa wao ni wanadamu', 'let the nations know they are human'],
    ],
  },
];

writePsalmsDraft(9, rows, 'saved bible.zip Psalm 9 (twenty verses)');
