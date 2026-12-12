// Public samples from the published AdigunBible reader.
const samples = [
  ['Deuteronomy 6:5', [
    ['veahavta✨ et✨ Adonai🙏 Eloheicha✨', 'Love the LORD your God', 'he'], ' ',
    ['with✨ all✨ your✨ heart❤️', 'with your whole heart', 'pcm'], ', ',
    ['pẹ̀lú✨ gbogbo✨ ẹ̀mí✨ rẹ✨', 'with your whole soul', 'yo'], ', and✨ ',
    ['toute✨ ta✨ force💯', 'all your strength', 'fr'], '. ',
    ['Gib✨ ihm✨ alles✨ was✨ du✨ hast✨', "Give him everything you've got", 'de'], '.'
  ]],
  ['Deuteronomy 6:7', [
    ['Präge✨ diese✨ Worte✨ gut✨ ein✨', 'Teach these words carefully', 'de'], ' to✨ ',
    ['ụmụ✨ gị🫶', 'your children', 'ig'], '. ',
    ['Make✨ you✨ talk✨ about✨ dem✨', 'Talk about them', 'pcm'], ' ',
    ['beshivtecha✨ beveitecha✨ uvelechtecha✨ vaderech✨', 'when you sit at home and walk along the road', 'he'], ', ',
    ['nígbà✨ tí✨ o✨ bá✨ dùbúlẹ̀✨ àti✨ nígbà✨ tí✨ o✨ bá✨ dìde✨', 'when you lie down and when you get up', 'yo'], '.'
  ]],
  ['Deuteronomy 7:8', [
    ['Nítorí✨ pé✨ Olúwa🙏 nífẹ̀ẹ́✨ yín✨', 'Because the LORD loves you', 'yo'], ' and✨ ',
    ['weil✨ er✨ seinen✨ Eid✨ hält✨', 'because he keeps his oath', 'de'], ' to✨ your✨ ancestors🫶, ',
    ['hotzi✨ Adonai🙏 etchem✨ beyad✨ chazakah✨', 'the LORD brought you out with a mighty hand', 'he'], '; ',
    ['e✨ free✨ una✨ from✨ slavery✨', 'he freed you from slavery', 'pcm'], ' under✨ Pharaoh✨, the✨ king✨ of✨ Egypt🌍.'
  ]]
];
const byId = id => document.getElementById(id);
const overview = byId('overview');
const studio = byId('studio');
const preview = document.querySelector('.preview');
const passage = byId('passage');
const preset = byId('preset');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const presets = ['orbit', 'focus', 'constellation'];
let previewIndex = 0;
let studioIndex = 0;
let studioMode = false;
let previousLink;
let overviewScroll = 0;
let clock = 0;
let previousFrame = 0;

function showVerse(view, index) {
  const [reference, phrases] = samples[index];
  const gloss = byId(view + '-gloss');
  const verse = byId(view + '-text');
  byId(view + '-ref').textContent = reference;
  const hint = 'Hover, tap, or focus a phrase for its meaning.';
  gloss.textContent = hint;
  verse.replaceChildren(...phrases.map(phrase => {
    if (typeof phrase === 'string') return document.createTextNode(phrase);
    const [text, meaning, language] = phrase;
    const word = document.createElement('button');
    word.type = 'button';
    word.className = 'word';
    word.lang = language;
    word.title = meaning;
    word.textContent = text;
    word.setAttribute('aria-pressed', 'false');
    word.addEventListener('pointerenter', () => { gloss.textContent = meaning; });
    word.addEventListener('focus', () => { gloss.textContent = meaning; });
    word.addEventListener('click', () => {
      verse.querySelector('[aria-pressed="true"]')?.setAttribute('aria-pressed', 'false');
      word.setAttribute('aria-pressed', 'true');
      gloss.textContent = meaning;
    });
    return word;
  }));
}

function previewVerse(delta) {
  previewIndex = (previewIndex + delta + samples.length) % samples.length;
  showVerse('preview', previewIndex);
  byId('preview-count').textContent = (previewIndex + 1) + ' / ' + samples.length;
}

function studioVerse(index) {
  studioIndex = (index + samples.length) % samples.length;
  passage.value = String(studioIndex);
  showVerse('studio', studioIndex);
}

function toggle(button, paused, label) {
  button.setAttribute('aria-pressed', String(paused));
  button.textContent = (paused ? 'Resume ' : 'Pause ') + label;
}

function isPaused(button) {
  return button.getAttribute('aria-pressed') === 'true';
}

function route() {
  const [, selection] = location.hash.split('/');
  const open = /^#studio(?:\/|$)/.test(location.hash);
  if (open && !studioMode) {
    previousLink = document.activeElement;
    overviewScroll = window.scrollY;
    studioVerse(previewIndex);
  }
  if (open && presets.includes(selection)) preset.value = selection;
  if(open)document.querySelectorAll('.bible-films video').forEach(video=>video.pause());
  overview.hidden = open;
  studio.hidden = !open;
  document.body.classList.toggle('studio-open', open);
  if (open && !studioMode) byId('back').focus({ preventScroll: true });
  if (!open && studioMode) {
    window.scrollTo({ top: overviewScroll, behavior: 'instant' });
    previousLink?.focus({ preventScroll: true });
  }
  studioMode = open;
}

const stars = Array.from({ length: 88 }, (_, i) => ({
  angle: i * 2.399963,
  orbit: Math.sqrt((i + 1) / 88),
  size: i % 8 === 0 ? 2 : .75,
  color: i % 3 ? '#8bdfff' : '#b09aff'
}));

function draw(canvas, style, time) {
  const { clientWidth: width, clientHeight: height } = canvas;
  if (!width || !height) return;
  const ratio = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const x = width / 2, y = height / 2;
  const radius = Math.min(width, height) * .47;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 1.6);
  glow.addColorStop(0, '#43358280');
  glow.addColorStop(.55, '#17415a50');
  glow.addColorStop(1, '#070a1600');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);
  ctx.beginPath();
  for (let i = x % 34; i < width; i += 34) { ctx.moveTo(i, 0); ctx.lineTo(i, height); }
  for (let i = y % 34; i < height; i += 34) { ctx.moveTo(0, i); ctx.lineTo(width, i); }
  ctx.strokeStyle = '#84c2ff18';
  ctx.stroke();
  for (const scale of [.46, .72, 1]) {
    ctx.beginPath();
    ctx.ellipse(x, y, radius * scale * 1.13, radius * scale * .72, -.27, 0, Math.PI * 2);
    ctx.strokeStyle = '#96b7ff35';
    ctx.stroke();
  }
  let last;
  for (const [index, star] of stars.entries()) {
    if (style === 'focus' && index % 3) continue;
    const angle = star.angle + time * (.16 + star.orbit * .30);
    const px = x + Math.cos(angle) * star.orbit * radius * 1.2;
    const py = y + Math.sin(angle) * star.orbit * radius * .84;
    if (style === 'constellation' && last && Math.hypot(px - last[0], py - last[1]) < radius * .85) {
      ctx.beginPath();
      ctx.moveTo(...last);
      ctx.lineTo(px, py);
      ctx.strokeStyle = '#a7a2ff60';
      ctx.stroke();
    }
    last = [px, py];
    ctx.beginPath();
    ctx.arc(px, py, star.size, 0, Math.PI * 2);
    ctx.fillStyle = star.color;
    ctx.fill();
  }
}

const previewToggle = byId('preview-toggle');
const motion = byId('motion');
const previewCanvas = byId('preview-canvas');
const studioCanvas = byId('studio-canvas');
let previewVisible = true;
new IntersectionObserver(([entry]) => { previewVisible = entry.isIntersecting; }).observe(preview);
let previewTime = 0;
function frame(now) {
  const delta = Math.min(now - (previousFrame || now), 60) / 1000;
  previousFrame = now;
  if (studioMode) {
    const mode = preset.value;
    if (!isPaused(motion)) clock += delta * Number(byId('speed').value) * (mode === 'focus' ? .25 : 1);
    draw(studioCanvas, mode, clock);
  } else if (previewVisible) {
    if (!isPaused(previewToggle)) previewTime += delta;
    draw(previewCanvas, 'orbit', previewTime);
  }
  requestAnimationFrame(frame);
}

samples.forEach(([reference], index) => passage.add(new Option(reference, index)));
previewVerse(0);
toggle(previewToggle, reduced.matches, 'preview');
toggle(motion, reduced.matches, 'motion');
reduced.addEventListener('change', event => {
  toggle(previewToggle, event.matches, 'preview');
  toggle(motion, event.matches, 'motion');
});
previewToggle.addEventListener('click', () => toggle(previewToggle, !isPaused(previewToggle), 'preview'));
motion.addEventListener('click', () => toggle(motion, !isPaused(motion), 'motion'));
byId('preview-next').addEventListener('click', () => previewVerse(1));
byId('previous').addEventListener('click', () => studioVerse(studioIndex - 1));
byId('next').addEventListener('click', () => studioVerse(studioIndex + 1));
passage.addEventListener('change', () => studioVerse(Number(passage.value)));
byId('back').addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState(null, '', location.pathname + location.search);
  route();
});
window.addEventListener('hashchange', route);
window.addEventListener('popstate', route);
setInterval(() => {
  if (!document.hidden && !studioMode && previewVisible && !isPaused(previewToggle) &&
      !preview.matches(':hover, :focus-within')) previewVerse(1);
}, 8500);
route();
requestAnimationFrame(frame);

// Separate reference and media views keep the reading overview within the viewport.
for (const tab of document.querySelectorAll('[data-view]')) tab.addEventListener('click', () => {
  for (const film of document.querySelectorAll('.bible-films video')) film.pause();
  for (const button of document.querySelectorAll('[data-view]')) button.setAttribute('aria-pressed', String(button === tab));
  for (const panel of document.querySelectorAll('[data-panel]')) panel.hidden = panel.dataset.panel !== tab.dataset.view;
});
