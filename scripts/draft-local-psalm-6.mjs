import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  {
    text: `LORD, please do not correct me while your anger burns; do not discipline me in fierce displeasure. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, I am asking you to hold back that wrath—{{fr}}; {{ha}}.`,
    sw: [
      ['pcm', 'God no rebuke me with vex', 'God, do not rebuke me in anger'],
      ['yo', 'Olúwa má bá mi wí nínú ìbínú rẹ', 'LORD, do not rebuke me in your anger'],
      ['de', 'HERR strafe mich nicht in deinem Zorn', 'LORD, do not punish me in your anger'],
      ['he', 'Adonai al beapekha tokhikhēni veal bachamatkha teyasserēni', 'LORD, do not rebuke me in anger or discipline me in wrath'],
      ['fr', 'ne me reprends pas dans ta colère', 'do not rebuke me in your anger'],
      ['ha', 'Ubangiji kada ka tsauta mini cikin fushi', 'LORD, do not rebuke me in anger'],
    ],
  },
  {
    text: `Have mercy, LORD; I am worn thin. Heal me—my very bones are shaking. {{he}}. {{pcm}}; {{yo}}; {{de}}. This pain reaches deep, for real; {{ig}}; {{jam}}.`,
    sw: [
      ['pcm', 'God pity me heal my bones', 'God, have mercy and heal my bones'],
      ['yo', 'Olúwa ṣàánú mi mo rẹ̀', 'LORD, have mercy on me; I am weak'],
      ['de', 'HERR heile mich meine Knochen zittern', 'LORD, heal me; my bones tremble'],
      ['he', 'Channeni Adonai ki umlal ani refaeni Adonai ki nivhalu atzamai', 'be gracious, LORD, for I am weak; heal me, for my bones are troubled'],
      ['ig', 'Onyenweanyị nwee ebere n’ebe m nọ', 'LORD, have mercy on me'],
      ['jam', 'LORD heal mi bones dem shake', 'LORD, heal me; my bones shake'],
    ],
  },
  {
    text: `My soul is shaken too, right down inside. But you, LORD—how long will this go on? {{he}}. {{pcm}}; {{yo}}; {{de}}. I am still waiting, for real; {{ha}}.`,
    sw: [
      ['pcm', 'My soul dey shake God how long', 'my soul trembles; God, how long'],
      ['yo', 'Ọkàn mi dàrú gan Olúwa títí di ìgbà wo', 'my soul is greatly troubled; LORD, how long'],
      ['de', 'Meine Seele zittert HERR wie lange noch', 'my soul trembles; LORD, how much longer'],
      ['he', 'Venafshi nivhalah meod veatah Adonai ad matai', 'my soul is greatly troubled; and you, LORD, how long'],
      ['ha', 'raina ta damu sosai har yaushe', 'my soul is greatly distressed; how long'],
    ],
  },
  {
    text: `Come back, LORD, and rescue my soul; save me because your mercy is faithful. {{he}}. {{pcm}}; {{yo}}; {{de}}. Please, for real, {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'God return save my soul for mercy', 'God, return and save my soul for mercy’s sake'],
      ['yo', 'Padà Olúwa gba ẹ̀mí mi là', 'return, LORD, save my life'],
      ['de', 'Kehre zurück HERR rette mein Leben', 'return, LORD, save my life'],
      ['he', 'Shuvah Adonai chaltzah nafshi hoshieni lemaan chasdekha', 'return, LORD, deliver my soul; save me for your mercy’s sake'],
      ['fr', 'sauve-moi à cause de ta bonté', 'save me because of your mercy'],
      ['jam', 'Come back LORD save mi soul', 'return, LORD, and save my soul'],
    ],
  },
  {
    text: `In death, who can remember you there? From the grave, who gets to thank you? {{he}}. {{pcm}}; {{yo}}; {{de}}. That is my urgent question, for real—{{ig}}.`,
    sw: [
      ['pcm', 'For grave who go thank God', 'in the grave who will thank God'],
      ['yo', 'Nínú ikú ta ni yóò dúpẹ́ lọwọ rẹ', 'in death who will give you thanks'],
      ['de', 'Im Grab wer wird dir danken', 'in the grave who will thank you'],
      ['he', 'Ki ein bamavet zikhrekha bishol mi yodeh lakh', 'in death there is no remembrance of you; in Sheol who gives thanks'],
      ['ig', 'N’ili onye ga-ekele gị', 'in the grave who will thank you'],
    ],
  },
  {
    text: `My groaning has drained me. Every night my tears flood the bed and soak the couch—{{he}}. {{pcm}}; {{yo}}; {{de}}. No cap, this grief is exhausting: {{fr}}; {{jam}}.`,
    sw: [
      ['pcm', 'I tire cry every night wet bed', 'I am weary from crying and wet my bed every night'],
      ['yo', 'Omijé mi ń rọ̀ sórí ibùsùn mi', 'my tears fall on my bed'],
      ['de', 'Meine Tränen durchnässen jede Nacht mein Bett', 'my tears soak my bed every night'],
      ['he', 'Yagati beanchati ascheh bekhol laylah mitati', 'I am weary with groaning; each night I flood my bed'],
      ['fr', 'mes larmes trempent mon lit', 'my tears soak my bed'],
      ['jam', 'Mi tears soak di bed all night', 'my tears soak the bed all night'],
    ],
  },
  {
    text: `Grief has worn my eyes down; all my enemies have made that sorrow feel old and heavy. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{ig}}; {{es}}.`,
    sw: [
      ['pcm', 'My eye weak from grief an enemies', 'my eye is worn by grief and enemies'],
      ['yo', 'Ojú mi rẹ̀ nítorí ìbànújẹ́', 'my eye is worn out from grief'],
      ['de', 'Meine Augen sind vor Kummer müde', 'my eyes are weary from sorrow'],
      ['he', 'Asheshah mikaas eini atkah bekhol tzorerei', 'my eye wastes away with grief and grows old because of my foes'],
      ['ig', 'Anya m agwụla n’ihi mwute', 'my eyes are worn out with grief'],
      ['es', 'mis ojos se gastan de pena', 'my eyes are worn out from sorrow'],
    ],
  },
  {
    text: `All you who do evil, leave me. The LORD has heard the sound of my weeping—{{he}}. {{pcm}}; {{yo}}; {{de}}. He heard these tears, for real; {{ha}}; {{sw}}.`,
    sw: [
      ['pcm', 'Wicked people leave me God hear cry', 'evildoers leave me; God hears my crying'],
      ['yo', 'Ẹ kúrò lọ́dọ̀ mi ẹlẹ́ṣẹ̀', 'depart from me, evildoers'],
      ['de', 'Weicht von mir der HERR hört mein Weinen', 'depart from me; the LORD hears my weeping'],
      ['he', 'Suru mimeni kol poalei aven ki shama Adonai kol bikhyi', 'depart from me, evildoers, for the LORD has heard my weeping'],
      ['ha', 'Ubangiji ya ji sautin kukana', 'the LORD heard the sound of my weeping'],
      ['sw', 'Bwana amesikia kilio changu', 'the LORD has heard my cry'],
    ],
  },
  {
    text: `The LORD has heard my plea; he will receive this prayer. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, {{fr}}; {{jam}}—I am heard.`,
    sw: [
      ['pcm', 'God don hear my prayer well', 'God has truly heard my prayer'],
      ['yo', 'Olúwa ti gbọ́ ẹ̀bẹ̀ mi', 'the LORD has heard my plea'],
      ['de', 'Der HERR hört mein Flehen und Gebet', 'the LORD hears my plea and prayer'],
      ['he', 'Shama Adonai techinati Adonai tefilati yikach', 'the LORD has heard my plea; the LORD accepts my prayer'],
      ['fr', 'le Seigneur accueille ma prière', 'the LORD receives my prayer'],
      ['jam', 'Di LORD hear mi prayer', 'the LORD hears my prayer'],
    ],
  },
  {
    text: `Let all my enemies turn back in sudden shame, shaken to the core. {{he}}. {{pcm}}; {{yo}}; {{de}}. For real, the reversal comes fast—{{ig}}; {{ha}}.`,
    sw: [
      ['pcm', 'Make my enemies turn back shame quick', 'let my enemies turn back in sudden shame'],
      ['yo', 'Kí àwọn ọ̀tá mi tìjú lójijì', 'let my enemies be ashamed suddenly'],
      ['de', 'Meine Feinde sollen plötzlich beschämt zurückweichen', 'my enemies should retreat suddenly in shame'],
      ['he', 'Yevoshu veyibahalu meod kol oyvai yashuvu yevoshu raga', 'all my enemies will be greatly ashamed and troubled; they will turn back suddenly in shame'],
      ['ig', 'Ka ndị iro m laghachi n’ihere', 'let my enemies return in shame'],
      ['ha', 'maƙiyana su koma cikin kunya nan take', 'let my enemies turn back in shame at once'],
    ],
  },
];

writePsalmsDraft(6, rows, 'saved bible.zip Psalm 6 (ten verses)');
