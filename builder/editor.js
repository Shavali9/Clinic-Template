/* Editor: state, history, canvas, sidebars, save, preview, publish. */
'use strict';

const $ = s => document.querySelector(s);
const clone = o => JSON.parse(JSON.stringify(o));
const uid = () => 's' + Math.random().toString(36).slice(2, 9);
const STORE = 'clinic-builder:';
const DEVICES = { desktop: 1280, tablet: 820, mobile: 390 };
const BASE = new URL('.', location.href).href;

let site = null;          // the saved configuration
let sel = null;           // selected section id
let device = 'desktop';
let tab = 'Content';
let past = [], future = [], snapshot = '';
let saveTimer, typeTimer, toastTimer;
let drag = null;          // { type: 'new', cat, v } | { type: 'move', id }
let openCat = null;
const openItems = new Set();

/* ---------- editor icons (lucide outlines) ---------- */
const UI_ICONS = {
  back: 'M19 12H5M12 19l-7-7 7-7', undo: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11', redo: 'm15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13',
  desktop: 'M4 4h16v11H4zM8 20h8M12 15v5', tablet: 'M6 3h12v18H6zM11 17.5h2', mobile: 'M8 3h8v18H8zM11 17.5h2',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', save: 'M5 3h11l5 5v13H3V5zM7 3v5h8M7 21v-7h10v7', send: 'm22 2-7 20-4-9-9-4zM22 2 11 13',
  header: 'M3 4h18v16H3zM3 9h18', hero: 'M3 4h18v16H3zM7 9h7M7 13h10', about: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5h.01',
  gallery: 'M4 4h16v16H4zM8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM20 15l-5-5L5 20', specialities: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  doctors: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0', services: 'M22 12h-4l-3 9L9 3l-3 9H2', news: 'M4 4h16v16H4zM8 8h8M8 12h8M8 16h5',
  testimonials: 'M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', faqs: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
  location: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0', footer: 'M3 4h18v16H3zM3 15h18', plus: 'M12 5v14M5 12h14'
};
const uiIcon = n => `<svg class="ui" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${UI_ICONS[n]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', uiIcon(el.dataset.icon)));

/* ---------- model ---------- */
function newSection(cat, v, overrides) {
  return { id: uid(), cat, v, hidden: false, content: Object.assign(clone(CONTENT[cat]), clone(overrides || {})), style: { desktop: {}, tablet: {}, mobile: {} } };
}
function fromTemplate(t) {
  return {
    templateId: t.id,
    name: (t.content.header && t.content.header.name) || CONTENT.header.name,
    theme: clone(t.theme),
    sections: t.layout.map(([cat, v]) => newSection(cat, v, t.content[cat])),
    publishedAt: null
  };
}
/* a blank site: default theme, no sections */
const SCRATCH = 'scratch';
const blankSite = () => ({ templateId: SCRATCH, name: CONTENT.header.name, theme: clone(TEMPLATES[0].theme), sections: [], publishedAt: null });

/* validate anything coming from storage or an imported file */
function normalise(s) {
  if (!s || !Array.isArray(s.sections) || !s.theme) throw new Error('Not a builder site file');
  s.sections = s.sections.filter(x => x && V[x.cat] && V[x.cat][x.v]).map(x => ({
    id: /^[a-z0-9]+$/i.test(x.id) ? x.id : uid(), cat: x.cat, v: x.v, hidden: !!x.hidden,
    content: Object.assign(clone(CONTENT[x.cat]), x.content),
    style: Object.assign({ desktop: {}, tablet: {}, mobile: {} }, x.style)
  }));
  return s;
}
const current = () => site.sections.find(s => s.id === sel);
const getPath = (obj, path) => path.split('.').reduce((o, k) => o && o[k], obj);
function setPath(obj, path, val) {
  const keys = path.split('.'), last = keys.pop();
  const target = keys.reduce((o, k) => o[k], obj);
  if (target) target[last] = val;
}

/* ---------- history and saving ---------- */
function commit() {
  clearTimeout(typeTimer); typeTimer = null;
  const now = JSON.stringify(site);
  if (now === snapshot) return;
  past.push(snapshot); if (past.length > 60) past.shift();
  future = []; snapshot = now;
  updateHistoryButtons();
  scheduleSave();
}
function commitSoon() { clearTimeout(typeTimer); typeTimer = setTimeout(commit, 500); $('#status').textContent = 'Unsaved changes'; }
function travel(from, to) {
  if (typeTimer) commit();
  if (!from.length) return;
  to.push(snapshot); snapshot = from.pop(); site = JSON.parse(snapshot);
  if (!current()) sel = null;
  renderAll(); updateHistoryButtons(); scheduleSave();
}
function updateHistoryButtons() {
  $('[data-act="undo"]').disabled = !past.length;
  $('[data-act="redo"]').disabled = !future.length;
}
function save() {
  if (!site) return false;
  try {
    localStorage.setItem(STORE + site.templateId, JSON.stringify(site));
    $('#status').textContent = 'Saved ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    return true;
  } catch (e) {
    $('#status').textContent = 'Save failed: storage full';
    toast('Browser storage is full. Export the site file from settings, or use smaller images.');
    return false;
  }
}
function scheduleSave() { $('#status').textContent = 'Saving…'; clearTimeout(saveTimer); saveTimer = setTimeout(save, 700); }
function loadSaved(id) {
  try { const raw = localStorage.getItem(STORE + id); return raw ? normalise(JSON.parse(raw)) : null; }
  catch (e) { return null; }
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 3500);
}

/* ---------- dashboard ---------- */
function thumbnail(box, data, mode) {
  const f = document.createElement('iframe');
  f.tabIndex = -1; f.title = 'Design thumbnail'; f.loading = 'lazy';
  f.srcdoc = documentHTML(data, BASE, true);
  box.appendChild(f);
  const scale = () => box.clientWidth / 1280;
  requestAnimationFrame(() => {
    f.style.transform = `scale(${scale()})`;
    f.style.height = box.clientHeight / scale() + 'px';
  });
  f.addEventListener('load', () => {
    const body = f.contentDocument.body;
    if (!body.firstElementChild) return;
    if (mode === 'fit') {
      const h = body.getBoundingClientRect().height, k = scale();
      f.style.height = h + 'px';
      box.style.height = Math.max(56, Math.min(230, h * k)) + 'px';
    } else if (mode === 'scroll') {
      const k = scale(), h = Math.min(body.scrollHeight, 4200), travel = Math.max(0, h - box.clientHeight / k);
      f.style.height = h + 'px';
      const card = box.parentNode;
      card.addEventListener('mouseenter', () => (f.style.transform = `scale(${k}) translateY(${-travel}px)`));
      card.addEventListener('mouseleave', () => (f.style.transform = `scale(${k})`));
    }
  });
}
function showDashboard() {
  if (site) { commit(); save(); }
  site = null; sel = null;
  $('#editor').hidden = true; $('#flyout').hidden = true; $('#dashboard').hidden = false;
  const wrapEl = $('#templates'); wrapEl.textContent = '';
  TEMPLATES.forEach(t => {
    const saved = loadSaved(t.id);
    const card = document.createElement('article');
    card.className = 'tpl';
    card.innerHTML = `<div class="thumb"></div><div class="tpl-info"><h2>${esc(t.name)}</h2><p>${esc(t.note)}</p><div>
      <button class="primary" data-use="${t.id}">${saved ? 'Continue editing' : 'Select Template'}</button>
      <button data-peek="${t.id}">Preview</button>
      ${saved ? `<button class="ghost" data-fresh="${t.id}">Start fresh</button>` : ''}</div></div>`;
    wrapEl.appendChild(card);
    thumbnail(card.firstElementChild, saved || fromTemplate(t), 'scroll');
  });
  customCards(wrapEl);
  scratchCard(wrapEl);
}
function scratchCard(wrapEl) {
  const saved = loadSaved(SCRATCH), card = document.createElement('article');
  if (!saved || !saved.sections.length) {
    card.className = 'tpl own';
    card.innerHTML = `<button class="own-start" data-scratch="new"><b>+</b><strong>Build from scratch</strong><span>Start with a blank page and drag in the sections you need.</span></button>`;
  } else {
    card.className = 'tpl';
    card.innerHTML = `<div class="thumb"></div><div class="tpl-info"><h2>My own layout</h2><p>Built from scratch</p><div>
      <button class="primary" data-scratch="open">Continue editing</button>
      <button class="ghost" data-scratch="ask-fresh">Start fresh</button></div></div>`;
  }
  wrapEl.prepend(card);
  if (card.firstElementChild.className === 'thumb') thumbnail(card.firstElementChild, saved, 'scroll');
}
function openEditor(data) {
  site = data; sel = null; past = []; future = []; snapshot = JSON.stringify(site); tab = 'Content';
  $('#dashboard').hidden = true; $('#editor').hidden = false;
  $('#status').textContent = 'Saved';
  initCanvas(); renderAll(); updateHistoryButtons(); save();
}

/* ---------- canvas ---------- */
const frame = () => $('#canvas');
const cdoc = () => frame().contentDocument;
const EDIT_CSS = `
[data-sid]{cursor:default}
[data-sid]:hover{outline:1px dashed #0a84ff;outline-offset:-1px}
[data-sid].selected{outline:2px solid #0a84ff;outline-offset:-2px}
[data-k]{cursor:text}[data-k]:focus{outline:2px solid #0a84ff;outline-offset:2px}
[data-img]{cursor:pointer}
iframe{pointer-events:none}
.drop-before{box-shadow:0 -5px 0 0 #0a84ff}.drop-after{box-shadow:0 5px 0 0 #0a84ff}
.tools{position:absolute;top:10px;right:10px;z-index:40;display:flex;gap:2px;background:#0f1115;border-radius:999px;padding:5px;width:auto!important;font:500 13px system-ui;box-shadow:0 14px 30px -10px rgba(0,0,0,.5)}
.tools button{background:none;border:0;color:#fff;padding:7px 13px;border-radius:999px}.tools button:hover{background:#333}
.handle{position:absolute;bottom:-1px;left:50%;transform:translateX(-50%);width:60px!important;height:10px;background:#0a84ff;border-radius:6px 6px 0 0;cursor:ns-resize;z-index:40}
.empty{margin:24px;min-height:calc(100vh - 48px);display:grid;place-content:center;gap:6px;padding:20px;text-align:center;font:15px system-ui;color:#666;border:2px dashed #c9ccd4;border-radius:16px}
.empty b{font-size:19px;color:#0f1115}
.empty.over{border-color:#0a84ff;background:#f0f7ff}`;

function initCanvas() {
  const d = cdoc();
  d.open();
  d.write(`<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="${esc(BASE)}"><style id="css"></style></head><body></body></html>`);
  d.close();
  d.addEventListener('click', canvasClick);
  d.addEventListener('submit', e => e.preventDefault());
  d.addEventListener('input', canvasInput);
  d.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.dataset.k) { e.preventDefault(); e.target.blur(); } else shortcuts(e);
  });
  d.addEventListener('focusout', e => { if (e.target.dataset && e.target.dataset.k) { commit(); renderCanvas(); renderProps(); } });
  d.addEventListener('paste', e => {
    if (!e.target.closest('[data-k]')) return;
    e.preventDefault(); d.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
  });
  d.addEventListener('dragover', canvasDragOver);
  d.addEventListener('drop', canvasDrop);
  d.addEventListener('dragleave', e => { if (!e.relatedTarget) clearDrop(); });
  d.addEventListener('pointerdown', startResize);
  setDevice(device);
}
function renderCanvas() {
  const d = cdoc(), y = frame().contentWindow.scrollY;
  d.getElementById('css').textContent = siteStyles(site) + EDIT_CSS;
  d.body.innerHTML = siteHTML(site) || '<div class="empty"><b>Your page is empty</b><span>Click a component on the left, then drag a design here.</span><span>Or press Add on a design.</span></div>';
  d.querySelectorAll('[data-k]').forEach(el => { el.contentEditable = 'true'; el.spellcheck = false; });
  markSelected();
  frame().contentWindow.scrollTo(0, y);
}
function markSelected() {
  const d = cdoc();
  d.querySelectorAll('.tools,.handle').forEach(n => n.remove());
  d.querySelectorAll('[data-sid]').forEach(n => n.classList.toggle('selected', n.dataset.sid === sel));
  const el = sel && d.getElementById(sel);
  if (!el) return;
  el.insertAdjacentHTML('beforeend', `<div class="tools" role="toolbar" aria-label="Section actions">
    <button data-tool="up" title="Move up">↑</button><button data-tool="down" title="Move down">↓</button>
    <button data-tool="change">Change design</button><button data-tool="dup">Duplicate</button>
    <button data-tool="hide">Hide</button><button data-tool="del">Delete</button></div>
    <div class="handle" title="Drag to resize height"></div>`);
}
function select(id, scroll) {
  sel = id;
  markSelected(); renderLayers(); renderProps();
  if (scroll && id) { const el = cdoc().getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}
function canvasClick(e) {
  const tool = e.target.closest('[data-tool]');
  if (tool) { e.preventDefault(); sectionAction(tool.dataset.tool, sel); return; }
  if (e.target.closest('a,button,summary,label')) e.preventDefault();
  const sec = e.target.closest('[data-sid]');
  closeFlyout();
  if (!sec) return select(null);
  if (e.target.closest('.burger')) sec.classList.toggle('open');
  const img = e.target.closest('[data-img]') || (e.target.closest('.v2.s-hero') && !e.target.closest('.copy') && sec.querySelector('[data-img]'));
  if (sec.dataset.sid !== sel) select(sec.dataset.sid);
  const key = img ? img.dataset.img : e.target.closest('[data-k]')?.dataset.k;
  if (key) revealField(key);
  const faqItem = e.target.closest('summary');
  if (faqItem && !e.target.closest('[data-k]')) faqItem.parentNode.open = !faqItem.parentNode.open;
}
function revealField(key) {
  if (tab !== 'Content') { tab = 'Content'; renderProps(); }
  const parts = key.split('.');
  if (parts.length === 3) {
    const item = $(`#props details[data-item="${parts[0]}.${parts[1]}"]`);
    if (item) item.open = true;
  }
  const field = $(`#props [data-field="${key}"]`);
  if (field) field.scrollIntoView({ block: 'center' });
}
function canvasInput(e) {
  const el = e.target.closest('[data-k]'), sec = el && el.closest('[data-sid]');
  if (!sec) return;
  const s = site.sections.find(x => x.id === sec.dataset.sid);
  setPath(s.content, el.dataset.k, el.textContent);
  const field = sel === s.id && $(`#props [data-field="${el.dataset.k}"]`);
  if (field) field.value = el.textContent;
  commitSoon();
}
function startResize(e) {
  if (!e.target.classList.contains('handle')) return;
  e.preventDefault();
  const d = cdoc(), el = e.target.closest('[data-sid]'), s = current();
  const startY = e.clientY, startH = el.getBoundingClientRect().height;
  const move = ev => {
    s.style[device].minHeight = Math.max(60, Math.round(startH + ev.clientY - startY));
    el.style.minHeight = s.style[device].minHeight + 'px';
  };
  const up = () => {
    d.removeEventListener('pointermove', move); d.removeEventListener('pointerup', up);
    commit(); renderCanvas(); renderProps();
  };
  d.addEventListener('pointermove', move); d.addEventListener('pointerup', up);
}

/* ---------- drag and drop ---------- */
function clearDrop() { cdoc().querySelectorAll('.drop-before,.drop-after,.empty.over').forEach(n => n.classList.remove('drop-before', 'drop-after', 'over')); }
function dropTarget(e) {
  const el = e.target.closest && e.target.closest('[data-sid]');
  if (!el) return { el: null, after: true };
  const r = el.getBoundingClientRect();
  return { el, after: e.clientY > r.top + r.height / 2 };
}
function canvasDragOver(e) {
  if (!drag) return;
  e.preventDefault(); clearDrop();
  const { el, after } = dropTarget(e);
  if (el) el.classList.add(after ? 'drop-after' : 'drop-before');
  else cdoc().querySelector('.empty')?.classList.add('over');
  const w = frame().contentWindow;
  if (e.clientY < 80) w.scrollBy(0, -24);
  else if (e.clientY > w.innerHeight - 80) w.scrollBy(0, 24);
}
function canvasDrop(e) {
  if (!drag) return;
  e.preventDefault(); clearDrop();
  const { el, after } = dropTarget(e);
  let at = el ? site.sections.findIndex(s => s.id === el.dataset.sid) + (after ? 1 : 0) : site.sections.length;
  if (drag.type === 'new') addSection(drag.cat, drag.v, at);
  drag = null;
}
function moveSection(id, to) {
  const from = site.sections.findIndex(s => s.id === id);
  if (from < 0 || to < 0 || to > site.sections.length) return;
  const [s] = site.sections.splice(from, 1);
  site.sections.splice(from < to ? to - 1 : to, 0, s);
}

/* ---------- section management ---------- */
/* content of a new section: copy the same category already on the page, else template content */
function contentFor(cat) {
  const existing = site.sections.find(s => s.cat === cat);
  if (existing) return existing.content;
  const t = TEMPLATES.find(x => x.id === site.templateId);
  return t && t.content[cat];
}
function defaultIndex(cat) {
  if (sel) return site.sections.findIndex(s => s.id === sel) + 1;
  if (cat === 'header') return 0;
  const foot = site.sections.findIndex(s => s.cat === 'footer');
  return cat === 'footer' || foot < 0 ? site.sections.length : foot;
}
function addSection(cat, v, at) {
  const s = newSection(cat, v, contentFor(cat));
  site.sections.splice(at == null ? defaultIndex(cat) : at, 0, s);
  commit(); sel = s.id; renderAll(); select(s.id, true);
  toast(catName(cat) + ' added');
}
function setVariation(id, v) {
  const s = site.sections.find(x => x.id === id);
  s.v = v;                       // content and styles are untouched
  commit(); renderAll();
}
function sectionAction(act, id) {
  const i = site.sections.findIndex(s => s.id === id), s = site.sections[i];
  if (!s) return;
  if (act === 'up') moveSection(id, i - 1);
  else if (act === 'down') moveSection(id, i + 2);
  else if (act === 'dup') { const copy = clone(s); copy.id = uid(); site.sections.splice(i + 1, 0, copy); sel = copy.id; }
  else if (act === 'hide') { s.hidden = !s.hidden; if (s.hidden) toast('Hidden. Restore it from Layers.'); }
  else if (act === 'del') { site.sections.splice(i, 1); if (sel === id) sel = null; toast('Deleted. Undo to bring it back.'); }
  else if (act === 'change') return openFlyout(s.cat, id);
  commit(); renderAll();
}

/* ---------- left sidebar ---------- */
function renderCats() {
  const q = $('#search').value.trim().toLowerCase();
  if (q) {
    const hits = [];
    CATS.forEach(([cat, name, variants]) => variants.forEach((vn, v) => {
      if (`${name} ${vn}`.toLowerCase().includes(q)) hits.push([cat, v]);
    }));
    $('#cats').innerHTML = `<li class="hint">${hits.length} component${hits.length === 1 ? '' : 's'} found</li>`;
    showVariants(hits, 'Search results');
    return;
  }
  $('#cats').innerHTML = CATS.map(([cat, name, v]) => `<li><button data-cat="${cat}" aria-expanded="${openCat === cat}"><i class="cat-ic">${uiIcon(cat)}</i><span>${name}</span><b class="count">${v.length}</b></button></li>`).join('');
}
let replaceId = null;
function openFlyout(cat, replace) {
  openCat = cat; replaceId = replace || null;
  showVariants(CATS.find(c => c[0] === cat)[2].map((_, v) => [cat, v]), catName(cat));
  renderCats();
}
function showVariants(entries, title) {
  const fly = $('#flyout');
  fly.hidden = false;
  $('#editor').classList.add('fly'); fitCanvas();
  fly.innerHTML = `<div class="fly-head"><b>${esc(title)}</b><button class="ghost" data-act="closeFlyout" aria-label="Close">✕</button></div>
    <p class="hint">${replaceId ? 'Pick a design. Your content is kept.' : 'Drag onto the canvas, or press Add.'}</p>`;
  const target = current();
  entries.forEach(([cat, v]) => {
    const box = document.createElement('div');
    box.className = 'variant'; box.draggable = true; box.dataset.new = cat; box.dataset.v = v;
    const canReplace = target && target.cat === cat;
    box.innerHTML = `<div class="thumb"></div><div class="variant-foot"><span>${esc(CATS.find(c => c[0] === cat)[2][v])}</span><span>
      ${canReplace ? `<button data-replace="${v}">Apply</button>` : ''} <button class="add" data-add="${cat}" data-v="${v}">${uiIcon('plus')}Add</button></span></div>`;
    fly.appendChild(box);
    const s = newSection(cat, v, contentFor(cat));
    thumbnail(box.firstElementChild, { name: 'thumb', theme: site.theme, sections: [s] }, 'fit');
  });
}
function closeFlyout() {
  if ($('#flyout').hidden) return;
  $('#flyout').hidden = true; openCat = null; replaceId = null;
  $('#editor').classList.remove('fly'); fitCanvas();
  if ($('#search').value) $('#search').value = '';
  renderCats();
}
function renderLayers() {
  $('#layers').innerHTML = `<li class="hint">${esc(site.name)}</li>` + site.sections.map(s => `
    <li draggable="true" data-layer="${s.id}" class="${s.id === sel ? 'sel' : ''} ${s.hidden ? 'off' : ''}">
      <span class="hint" aria-hidden="true">⠿</span>
      <button class="layer-name" data-pick="${s.id}">${esc(catName(s.cat))}</button>
      <button class="mini" data-layer-act="up" data-id="${s.id}" title="Move up" aria-label="Move up">↑</button>
      <button class="mini" data-layer-act="down" data-id="${s.id}" title="Move down" aria-label="Move down">↓</button>
      <button class="mini" data-layer-act="hide" data-id="${s.id}" title="${s.hidden ? 'Show' : 'Hide'}">${s.hidden ? 'Show' : 'Hide'}</button>
      <button class="mini" data-layer-act="del" data-id="${s.id}" title="Delete" aria-label="Delete">✕</button>
    </li>`).join('');
}

/* ---------- right sidebar ---------- */
const LABELS = { cta: 'Button text', ctaLink: 'Button link', cta2: 'Second button text', cta2Link: 'Second button link', image2: 'Doctor / overlay image', mapQuery: 'Map search (address)', title: 'Title', link: 'Link', url: 'Link', video: 'Video link', group: 'Category' };
const label = k => LABELS[k] || k.charAt(0).toUpperCase() + k.slice(1);
const opt = (value, cur, text) => `<option value="${esc(value)}"${String(value) === String(cur ?? '') ? ' selected' : ''}>${esc(text ?? value)}</option>`;

function contentField(path, key, val) {
  const attr = `data-field="${path}"`;
  if (key === 'image' || key === 'image2' || key === 'logo') {
    return `<div class="field"><span>${label(key)}</span><div class="img-field">${safeUrl(val) ? `<img src="${safeUrl(val)}" alt="">` : '<i></i>'}
      <div class="img-actions"><label class="file">Upload<input type="file" accept="image/*" data-upload="${path}"></label>
      ${val ? `<button data-clear="${path}">Remove</button>` : ''}</div></div>
      <input ${attr} value="${esc(String(val).startsWith('data:') ? '' : val)}" placeholder="${String(val).startsWith('data:') ? 'Uploaded image' : 'or paste image URL'}" aria-label="${label(key)} URL"></div>`;
  }
  if (key === 'icon') return `<label class="field"><span>Icon</span><select ${attr}>${Object.keys(ICONS).map(n => opt(n, val)).join('')}</select></label>`;
  const long = key === 'description' || key === 'quote' || key === 'address' || String(val).length > 60 && !/link|url/i.test(key);
  return `<label class="field"><span>${label(key)}</span>${long ? `<textarea rows="3" ${attr}>${esc(val)}</textarea>` : `<input ${attr} value="${esc(val)}">`}</label>`;
}
function contentTab(s) {
  let simple = '', lists = '';
  Object.entries(s.content).forEach(([key, val]) => {
    if (!Array.isArray(val)) { simple += contentField(key, key, val); return; }
    lists += `<div class="sect"><h3>${label(key)} (${val.length})</h3>` + val.map((it, i) => {
      const p = `${key}.${i}`, open = openItems.has(s.id + p) ? ' open' : '';
      return `<details class="item" data-item="${p}"${open}><summary><b>${esc(it.title || it.name || it.label || 'Item ' + (i + 1))}</b>
        <button data-item-act="up" data-list="${key}" data-i="${i}" title="Move up">↑</button>
        <button data-item-act="down" data-list="${key}" data-i="${i}" title="Move down">↓</button>
        <button data-item-act="del" data-list="${key}" data-i="${i}" title="Remove">✕</button></summary>
        <div>${Object.entries(it).map(([k, v]) => contentField(`${p}.${k}`, k, v)).join('')}</div></details>`;
    }).join('') + `<button class="wide" data-item-act="add" data-list="${key}">+ Add item</button></div>`;
  });
  return `<div class="sect">${simple}</div>${lists}`;
}

const num = (key, name, st, ph) => `<label class="row"><span>${name}</span><input type="number" data-style="${key}" value="${esc(st[key] ?? '')}" placeholder="${ph || 'Auto'}"></label>`;
const pick = (key, name, st, options) => `<label class="row"><span>${name}</span><select data-style="${key}">${opt('', st[key], 'Default')}${options.map(o => Array.isArray(o) ? opt(o[0], st[key], o[1]) : opt(o, st[key])).join('')}</select></label>`;
const color = (key, name, st) => `<div class="row"><span>${name}</span><div class="color"><input type="color" data-style="${key}" value="${esc(st[key] || '#ffffff')}" aria-label="${name}">
  <span class="hint">${esc(st[key] || 'Default')}</span>${st[key] ? `<button data-reset="${key}" title="Reset">✕</button>` : ''}</div></div>`;
const group = (title, body) => body ? `<div class="sect"><h3>${title}</h3>${body}</div>` : '';

/* only offer controls that the rendered section can actually use */
function traits(s) {
  const el = document.createElement('div'); el.innerHTML = sectionHTML(s);
  const has = q => !!el.querySelector(q);
  return { grid: has('.grid'), gap: has('.grid,.rail,.masonry,.magazine'), split: has('.split'), image: has('img,.ph'), card: has('.card'), button: has('.btn'), heading: has('h1,h2') };
}
function layoutTab(s, st, t) {
  return group('Size', num('minHeight', 'Height', st) + num('maxWidth', 'Content width', st, '1180'))
    + group('Spacing', num('padTop', 'Padding top', st) + num('padBottom', 'Padding bottom', st) + num('marginTop', 'Margin top', st, '0') + num('marginBottom', 'Margin bottom', st, '0'))
    + group('Alignment', pick('align', 'Text align', st, ['left', 'center', 'right']) + pick('position', 'Position', st, ['sticky']))
    + group('Columns', (t.grid ? pick('cols', 'Columns', st, ['1', '2', '3', '4']) : '') + (t.gap ? num('gap', 'Gap', st, '24') : '') + (t.split ? pick('imgSide', 'Swap sides', st, [['first', 'Swapped']]) : ''))
    + group('Images', t.image ? num('imgHeight', 'Image height', st) + pick('imgPos', 'Image focus', st, ['top', 'center', 'bottom', 'left', 'right']) : '');
}
function styleTab(s, st, t) {
  return group('Colours', color('bg', 'Background', st) + color('color', 'Text', st))
    + group('Typography', (t.heading ? pick('font', 'Heading font', st, Object.entries(FONTS).map(([n, v]) => [v, n])) + num('headSize', 'Heading size', st) : '')
      + num('bodySize', 'Text size', st, '16') + pick('headWeight', 'Weight', st, ['400', '500', '600', '700', '800']) + pick('lineHeight', 'Line height', st, ['1', '1.15', '1.3', '1.5', '1.7']))
    + group('Cards and corners', (t.card || t.image ? num('radius', 'Radius', st, String(site.theme.radius)) : '')
      + (t.card ? num('borderWidth', 'Border', st, '1') + color('borderColor', 'Border colour', st) + pick('shadow', 'Shadow', st, [['none', 'None'], ['0 4px 14px rgba(0,0,0,.08)', 'Soft'], ['0 16px 40px rgba(0,0,0,.16)', 'Strong']]) : ''))
    + group('Buttons', t.button ? color('btnBg', 'Fill', st) + color('btnColor', 'Label', st) + num('btnRadius', 'Radius', st, String(site.theme.btnRadius)) : '');
}
function responsiveTab(s, st) {
  return `<p class="hint">Settings below, and in Layout and Style, apply to the device selected in the top bar.</p>
    <div class="group seg">${Object.keys(DEVICES).map(d => `<button data-device="${d}" aria-pressed="${d === device}">${label(d)}</button>`).join('')}</div>`
    + group(label(device) + ' visibility', pick('visible', 'Section', st, device === 'desktop' ? [['hide', 'Hidden']] : [['hide', 'Hidden'], ['show', 'Shown']]))
    + group(label(device) + ' spacing', num('padTop', 'Padding top', st) + num('padBottom', 'Padding bottom', st) + pick('align', 'Text align', st, ['left', 'center', 'right']) + num('headSize', 'Heading size', st))
    + `<button class="wide" data-act="resetDevice">Reset ${device} settings</button>`;
}
function themePanel() {
  const t = site.theme;
  const col = (k, n) => `<div class="row"><span>${n}</span><div class="color"><input type="color" data-theme="${k}" value="${esc(t[k])}" aria-label="${n}"><span class="hint">${esc(t[k])}</span></div></div>`;
  const font = (k, n) => `<label class="row"><span>${n}</span><select data-theme="${k}">${Object.keys(FONTS).map(f => opt(f, t[k])).join('')}</select></label>`;
  return `<p class="panel-title">Site theme</p><p class="hint">Applies to the whole website. Click a section to edit it.</p>`
    + group('Brand colours', col('primary', 'Primary') + col('accent', 'Accent') + col('tint', 'Tint') + col('ink', 'Text'))
    + group('Typography', font('head', 'Headings') + font('body', 'Body'))
    + group('Shape', `<label class="row"><span>Corners</span><input type="number" min="0" data-theme="radius" value="${esc(t.radius)}"></label><label class="row"><span>Buttons</span><input type="number" min="0" data-theme="btnRadius" value="${esc(t.btnRadius)}"></label>`);
}
function renderProps() {
  const s = current(), box = $('#props'), scroll = $('.right').scrollTop;
  if (!s) { $('#propTabs').innerHTML = ''; $('#propTop').innerHTML = ''; box.innerHTML = themePanel(); return; }
  const tabs = ['Content', 'Layout', 'Style', 'Responsive'];
  $('#propTabs').innerHTML = tabs.map(n => `<button role="tab" data-tab="${n}" aria-selected="${n === tab}">${n}</button>`).join('');
  const st = s.style[device], t = traits(s);
  const names = CATS.find(c => c[0] === s.cat)[2];
  const body = tab === 'Content' ? contentTab(s) : tab === 'Layout' ? layoutTab(s, st, t) : tab === 'Style' ? styleTab(s, st, t) : responsiveTab(s, st);
  $('#propTop').innerHTML = `<p class="panel-title">${esc(catName(s.cat))}</p>
    <label class="row"><span>Design</span><select id="variation">${names.map((n, i) => opt(i, s.v, n)).join('')}</select></label>`;
  box.innerHTML = `${tab === 'Layout' || tab === 'Style' ? `<p class="hint">Editing ${device} settings</p>` : ''}${s.hidden ? '<p class="hint">This section is hidden.</p>' : ''}${body}`;
  $('.right').scrollTop = scroll;
}
function renderAll() {
  $('#siteName').value = site.name;
  renderCanvas(); renderLayers(); renderProps(); renderCats();
}

/* ---------- device sizing ---------- */
function fitCanvas() {
  if (!site) return;
  const stage = $('#stage'), w = DEVICES[device];
  const k = Math.min(1, (stage.clientWidth - 32) / w);
  const f = frame(), h = (stage.clientHeight - 32) / k;
  f.style.width = w + 'px'; f.style.height = h + 'px'; f.style.transform = `scale(${k})`;
  $('#device').style.marginLeft = -(w * k) / 2 + 'px';
}
function setDevice(d) {
  device = d;
  document.querySelectorAll('#editor [data-device]').forEach(b => b.setAttribute('aria-pressed', b.dataset.device === d));
  fitCanvas();
}

/* ---------- preview, publish, settings ---------- */
function openPreview(data, templateId) {
  $('#previewName').textContent = data.name;
  $('#previewFrame').srcdoc = documentHTML(data, BASE);
  $('#previewUse').hidden = !templateId;
  $('#previewUse').dataset.use = templateId || '';
  previewDevice(templateId ? 'desktop' : device);
  $('#preview').showModal();
}
function previewDevice(d) {
  $('#previewFrame').style.width = d === 'desktop' ? '100%' : DEVICES[d] + 'px';
  document.querySelectorAll('[data-pv]').forEach(b => b.setAttribute('aria-pressed', b.dataset.pv === d));
}
const toDataURL = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
async function standaloneHTML() {
  let html = documentHTML(site);
  const paths = [...new Set(html.match(/assets\/[\w./-]+\.(?:png|jpe?g|webp|woff2)/g) || [])];
  for (const p of paths) {
    const res = await fetch(p);
    if (!res.ok) throw new Error('Missing file ' + p);
    html = html.split(p).join(await toDataURL(await res.blob()));
  }
  return html;
}
function download(name, text, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const slug = () => site.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'clinic';
function modal(html) { const m = $('#modal'); m.innerHTML = html; m.showModal(); }
function askPublish() {
  modal(`<h2>Publish website</h2><p>This builds one finished HTML file of your website and downloads it, ready to upload to any web host. It does not put the site online by itself.
    ${site.publishedAt ? '<br>Last published ' + esc(new Date(site.publishedAt).toLocaleString()) + '.' : ''}</p>
    <div class="actions-row"><button class="primary" data-act="doPublish">Build and download</button><button data-act="closeModal">Cancel</button></div>`);
}
async function publish() {
  $('#modal').close();
  try {
    const html = await standaloneHTML();
    download(slug() + '.html', html, 'text/html');
    site.publishedAt = new Date().toISOString(); commit(); save();
    toast('Published file downloaded');
  } catch (e) {
    toast('Publish failed. Open the builder through a local web server, not as a file.');
  }
}
function settings() {
  modal(`<h2>Site settings</h2><p>Export the site configuration to back it up or hand it to developers. Import it to continue on another computer.</p>
    <div class="actions-row"><button data-act="export">Export site file</button><label class="file">Import site file<input type="file" accept=".json,application/json" id="import"></label>
    <button data-act="themePanel">Edit theme</button><button data-act="closeModal">Close</button></div>`);
}

/* ---------- images ---------- */
function shrink(file) {
  return new Promise((res, rej) => {
    const img = new Image(), url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, 1600 / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL('image/webp', 0.82));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('bad image')); };
    img.src = url;
  });
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.scratch === 'ask-fresh') return modal(`<h2>Start a blank page?</h2><p>This replaces the layout you built from scratch. It cannot be undone.</p>
    <div class="actions-row"><button class="primary" data-scratch="reset">Replace my layout</button><button data-act="closeModal">Cancel</button></div>`);
  if (d.scratch) {
    if (d.scratch === 'reset') { localStorage.removeItem(STORE + SCRATCH); $('#modal').close(); }
    return openEditor(loadSaved(SCRATCH) || blankSite());
  }
  if (d.use) { $('#preview').close(); const t = TEMPLATES.find(x => x.id === d.use); openEditor(loadSaved(t.id) || fromTemplate(t)); }
  else if (d.peek) { const t = TEMPLATES.find(x => x.id === d.peek); openPreview(loadSaved(t.id) || fromTemplate(t), t.id); }
  else if (d.fresh) {
    modal(`<h2>Start fresh?</h2><p>This replaces your saved edits for this template. It cannot be undone.</p><div class="actions-row">
      <button class="primary" data-act="doFresh" data-id="${esc(d.fresh)}">Replace my edits</button><button data-act="closeModal">Cancel</button></div>`);
  }
  else if (d.device) { setDevice(d.device); renderProps(); }
  else if (d.pv) previewDevice(d.pv);
  else if (d.left) {
    document.querySelectorAll('[data-left]').forEach(x => x.setAttribute('aria-selected', x === b));
    $('#leftAdd').hidden = d.left !== 'add'; $('#layers').hidden = d.left !== 'layers'; closeFlyout();
  }
  else if (d.cat) { openCat === d.cat ? closeFlyout() : openFlyout(d.cat, current()?.cat === d.cat ? sel : null); }
  else if (d.add) { addSection(d.add, +d.v); closeFlyout(); }
  else if (d.replace !== undefined) { setVariation(sel, +d.replace); closeFlyout(); }
  else if (d.pick) select(d.pick, true);
  else if (d.layerAct) sectionAction(d.layerAct, d.id);
  else if (d.tab) { tab = d.tab; renderProps(); }
  else if (d.reset) { delete current().style[device][d.reset]; commit(); renderCanvas(); renderProps(); }
  else if (d.clear) { setPath(current().content, d.clear, ''); commit(); renderCanvas(); renderProps(); }
  else if (d.itemAct) {
    e.preventDefault();
    const s = current(), arr = s.content[d.list], i = +d.i;
    if (d.itemAct === 'add') {
      const model = clone(arr[arr.length - 1] || CONTENT[s.cat][d.list][0]);
      Object.keys(model).forEach(k => { if (k !== 'icon' && k !== 'group') model[k] = ''; });
      if ('title' in model) model.title = 'New item';
      if ('name' in model) model.name = 'New item';
      if ('label' in model) model.label = 'New link';
      openItems.add(s.id + d.list + '.' + arr.length);
      arr.push(model);
    } else {
      openItems.clear();
      if (d.itemAct === 'del') arr.splice(i, 1);
      else { const j = i + (d.itemAct === 'up' ? -1 : 1); if (arr[j]) [arr[i], arr[j]] = [arr[j], arr[i]]; }
    }
    commit(); renderCanvas(); renderProps();
  }
  else if (d.act) ({
    home: showDashboard,
    undo: () => travel(past, future),
    redo: () => travel(future, past),
    preview: () => openPreview(site),
    closePreview: () => { $('#preview').close(); $('#previewFrame').srcdoc = ''; },
    save: () => { commit(); if (save()) toast('Saved in this browser'); },
    publish: askPublish,
    doPublish: publish,
    doFresh: () => { localStorage.removeItem(STORE + d.id); $('#modal').close(); openEditor(fromTemplate(TEMPLATES.find(x => x.id === d.id))); },
    settings,
    themePanel: () => { $('#modal').close(); select(null); },
    export: () => download(slug() + '.json', JSON.stringify(site, null, 2), 'application/json'),
    closeModal: () => $('#modal').close(),
    closeFlyout,
    resetDevice: () => { current().style[device] = {}; commit(); renderCanvas(); renderProps(); }
  })[d.act]?.();
});

document.addEventListener('input', e => {
  const el = e.target, d = el.dataset;
  if (el.id === 'search') { el.value.trim() ? renderCats() : (closeFlyout(), renderCats()); return; }
  if (el.id === 'siteName') { site.name = el.value; renderLayers(); commitSoon(); return; }
  if (d.field) setPath(current().content, d.field, el.value);
  else if (d.style) current().style[device][d.style] = el.value;
  else if (d.theme) site.theme[d.theme] = el.value;
  else return;
  renderCanvas(); commitSoon();
});

document.addEventListener('change', async e => {
  const el = e.target;
  if (el.id === 'variation') setVariation(sel, +el.value);
  else if (el.dataset.upload) {
    if (!el.files[0]) return;
    try {
      setPath(current().content, el.dataset.upload, await shrink(el.files[0]));
      commit(); renderCanvas(); renderProps();
    } catch (err) { toast('That file could not be read as an image'); }
  } else if (el.id === 'import') {
    try {
      const data = normalise(JSON.parse(await el.files[0].text()));
      if (data.templateId !== SCRATCH && !TEMPLATES.some(t => t.id === data.templateId)) data.templateId = 'modern';
      $('#modal').close(); openEditor(data); toast('Site imported');
    } catch (err) { toast('That is not a valid site file'); }
  } else if (el.dataset.field || el.dataset.style || el.dataset.theme) { commit(); renderProps(); }
});

document.addEventListener('toggle', e => {
  const item = e.target.dataset && e.target.dataset.item;
  if (item && sel) openItems[e.target.open ? 'add' : 'delete'](sel + item);
}, true);

document.addEventListener('dragstart', e => {
  const variant = e.target.closest('[data-new]'), layer = e.target.closest('[data-layer]');
  if (variant) drag = { type: 'new', cat: variant.dataset.new, v: +variant.dataset.v };
  else if (layer) drag = { type: 'move', id: layer.dataset.layer };
  else return;
  e.dataTransfer.setData('text/plain', 'section');
});
document.addEventListener('dragover', e => {
  const layer = e.target.closest('[data-layer]');
  if (!drag || !layer) return;
  e.preventDefault();
  document.querySelectorAll('#layers .over').forEach(n => n.classList.remove('over'));
  layer.classList.add('over');
});
document.addEventListener('drop', e => {
  const layer = e.target.closest('[data-layer]');
  if (!drag || !layer) return;
  e.preventDefault();
  const at = site.sections.findIndex(s => s.id === layer.dataset.layer);
  if (drag.type === 'move') { moveSection(drag.id, at); commit(); renderAll(); }
  else addSection(drag.cat, drag.v, at);
  drag = null;
});
document.addEventListener('dragend', () => {
  drag = null;
  document.querySelectorAll('#layers .over').forEach(n => n.classList.remove('over'));
  if (site) clearDrop();
});

function shortcuts(e) {
  if (!site || !(e.metaKey || e.ctrlKey)) return;
  const k = e.key.toLowerCase();
  if (k === 's') { e.preventDefault(); commit(); save(); }
  else if (k === 'z') { e.preventDefault(); e.shiftKey ? travel(future, past) : travel(past, future); }
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeFlyout(); shortcuts(e); });
window.addEventListener('resize', fitCanvas);
window.addEventListener('beforeunload', () => { if (site) save(); });

showDashboard();
