import { writePsalmsDraft } from './draft-local-psalms-common.mjs';

const rows = [
  { text: `God, {{pcm}}—{{yo}}. I am calling on your name, {{ig}}, for this rescue; let your strength settle my case, {{de}}, {{ha}}, {{fr}}. {{he}}.`, sw: [
    ['pcm','abeg save me now','please save me now'], ['yo','gbà mí là nísinsin yìí','save me right now'], ['de','sprich Recht für mich','judge my case'], ['he','Elohim beshimkha hoshi-eni u-vigvuratekha tedineini','God save me by your name and judge me by your strength'], ['fr','par ta puissance','by your power'], ['ig','n’aha gị','by your name'], ['ha','ka yi mini shari’a','judge my case'],
  ] },
  { text: `God, {{pcm}}. Please lean in to every word coming out of my mouth—{{yo}}, {{jam}}. I need you to listen to this prayer, {{de}}, {{fr}}, {{ig}}; {{he}}.`, sw: [
    ['pcm','God abeg hear wetin I dey pray','God please hear what I am praying'], ['yo','fetí sí ọ̀rọ̀ ẹnu mi','listen to the words of my mouth'], ['de','höre mein Gebet jetzt','hear my prayer now'], ['he','Elohim shema tefillati haazina le-imrei fi','God hear my prayer; give ear to the words of my mouth'], ['fr','écoute ma prière','listen to my prayer'], ['ig','nụrụ okwu ọnụ m','hear the words of my mouth'], ['jam','Hear di words from mi mouth','hear the words from my mouth'],
  ] },
  { text: `Strangers {{pcm}}; {{fr}}, and the ruthless are hunting my very life, {{yo}}, {{es}}. They {{de}}, {{ha}}—living as if God is nowhere in the picture. {{he}}. Selah.`, sw: [
    ['pcm','don rise against me','have risen against me'], ['yo','ń wá ẹ̀mí mi','seek my life'], ['de','stellen Gott nicht vor sich','do not set God before themselves'], ['he','ki zarim kamu alai','for strangers have risen against me'], ['fr','des oppresseurs me traquent','oppressors pursue me'], ['ha','ba su sa Allah a gabansu ba','they do not set God before themselves'], ['es','buscan mi vida','they seek my life'],
  ] },
  { text: `Look, {{pcm}}—{{jam}}. The Lord is right there with the people holding my life up, {{yo}}, {{ha}}. {{de}}; {{ig}}; {{he}}—I have help standing with me.`, sw: [
    ['pcm','God dey help me','God is helping me'], ['yo','wà pẹ̀lú àwọn tí ń gbé mi ró','is with those who uphold me'], ['de','der Herr stützt mein Leben','the Lord sustains my life'], ['he','hinneh Elohim ozer li','behold God is my helper'], ['ig','Onyenwe anyị na-akwado ndụ m','the Lord upholds my life'], ['ha','Ubangiji yana tare da masu taimakona','the Lord is with my helpers'], ['jam','God a mi helper','God is my helper'],
  ] },
  { text: `The evil they aimed at me will come back on them, {{pcm}}, {{de}}, {{fr}}. God, by your truth, {{yo}}, {{ig}}, {{jam}}. {{he}}—end what these enemies are doing.`, sw: [
    ['pcm','God go send their evil back to dem','God will repay their evil to them'], ['yo','pa wọ́n run ní òtítọ́ rẹ','cut them off by your truth'], ['de','vergilt meinen Feinden ihr Böses','repay my enemies their evil'], ['he','yashiv hara le-tsorerai be-amitekha hatmitem','he returns evil to my enemies; cut them off in your truth'], ['fr','rends-leur leur mal','return their evil to them'], ['ig','wepụ ha n’eziokwu gị','cut them off in your truth'], ['jam','Cut dem off by yuh truth','cut them off by your truth'],
  ] },
  { text: `This offering is coming from me freely, {{pcm}}. LORD, your name is good—{{de}}, {{ha}}—so I will praise it with my whole voice, {{yo}}, {{fr}}, {{sw}}. {{he}}.`, sw: [
    ['pcm','go bring freewill sacrifice','will bring a voluntary sacrifice'], ['yo','èmi yóò yìn orúkọ rẹ','I will praise your name'], ['de','dein Name ist gut','your name is good'], ['he','ezbecha lekha bindavah odeh shimkha','I will sacrifice to you willingly and praise your name'], ['fr','je louerai ton nom','I will praise your name'], ['ha','sunanka yana da kyau','your name is good'], ['sw','nitakusifu jina lako','I will praise your name'],
  ] },
  { text: `God has pulled me through every trouble, {{pcm}}, {{de}}, {{ha}}. Now my own eyes have seen the outcome I was longing for against those enemies, {{yo}}, {{ig}}, {{jam}}. {{he}}.`, sw: [
    ['pcm','God don pull me out of every trouble','God has delivered me from every trouble'], ['yo','ti rí ohun tí mo fẹ́','have seen what I desired'], ['de','aus jeder Not gerettet','delivered from every trouble'], ['he','ki mikol tzarah hitzilani u-veoyvai raata eini','for he delivered me from every trouble and my eye saw its desire upon my enemies'], ['ig','anya m ahụla ihe m chọrọ','my eyes have seen what I desired'], ['ha','ya cece ni daga wahala','he delivered me from trouble'], ['jam','Mi eye see di outcome','my eye saw the outcome'],
  ] },
];

if (rows.length !== 7) throw new Error(`Psalm 54 draft incomplete: ${rows.length}/7 verses`);
writePsalmsDraft(54, rows, 'saved local Psalm 54 (7 verses)');
