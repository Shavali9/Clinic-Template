/* Custom code sites: paste a developer's own HTML/CSS/JS, preview, save, download.
   The pasted code always runs in a sandboxed frame without same-origin access,
   so it cannot read or change the builder or its saved sites. */
'use strict';

const CUSTOM_KEY = 'clinic-builder:custom';
const SANDBOX = 'allow-scripts allow-forms allow-popups allow-modals';
const TEXT_FILE = /\.(css|js)$/i;

let custom = null;            // { id, name, code, updated }
let customDevice = 'desktop';
let customTimer, previewTimer;

const customList = () => {
  try { const l = JSON.parse(localStorage.getItem(CUSTOM_KEY)); return Array.isArray(l) ? l.filter(s => s && typeof s.code === 'string') : []; }
  catch (e) { return []; }
};
function customWrite(list) {
  try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(list)); return true; }
  catch (e) { toast('Browser storage is full. Download the file, or use smaller images.'); return false; }
}

/* a pasted fragment gets the document shell it needs to lay out correctly */
const fullDocument = code => /<html[\s>]|<!doctype/i.test(code) ? code
  : `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n</head>\n<body>\n${code}\n</body>\n</html>`;

/* references to files that were not pasted along with the code */
function missingFiles(code) {
  const found = new Set();
  const re = /(?:\b(?:src|href|poster)\s*=\s*["']|url\(\s*["']?)([^"'()<>\s]+\.(?:css|js|png|jpe?g|gif|webp|svg|woff2?|ttf|mp4))(?:[?#][^"'()<>\s]*)?/gi;
  for (const m of code.matchAll(re)) if (!/^(?:[a-z]+:|\/\/|#)/i.test(m[1])) found.add(m[1]);
  return [...found];
}

/* put attached files inside the code, matched by file name */
async function inlineFiles(code, files) {
  const read = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; TEXT_FILE.test(f.name) ? r.readAsText(f) : r.readAsDataURL(f); });
  const unused = [];
  for (const f of [...files].sort((a, b) => TEXT_FILE.test(b.name) - TEXT_FILE.test(a.name))) {
    const name = f.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const path = `(?![a-z]+:|//)(?:[^"'()<>\\s]*/)?${name}(?:\\?[^"'()<>\\s]*)?`;
    const body = await read(f), before = code;
    if (/\.css$/i.test(f.name)) code = code.replace(new RegExp(`<link\\b[^>]*href\\s*=\\s*["']${path}["'][^>]*>`, 'gi'), () => `<style>\n${body}\n</style>`);
    else if (/\.js$/i.test(f.name)) code = code.replace(new RegExp(`<script\\b([^>]*?)\\ssrc\\s*=\\s*["']${path}["']([^>]*)>\\s*</script>`, 'gi'),
      (m, a, b) => `<script${/module/i.test(a + b) ? ' type="module"' : ''}>\n${body.replace(/<\/script/gi, '<\\/script')}\n</script>`);
    else code = code.replace(new RegExp(`(["'(])${path}(?=["')])`, 'gi'), (m, open) => open + body);
    if (code === before) unused.push(f.name);
  }
  return { code, unused };
}

/* a "#section" link in a sandboxed frame would otherwise load the builder inside the preview */
const PREVIEW_LINKS = `<script>addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const id=a.getAttribute('href').slice(1),t=id&&document.getElementById(id);t?t.scrollIntoView({behavior:'smooth'}):scrollTo({top:0,behavior:'smooth'})})<\/script>`;

async function loadSample() {
  try {
    const res = await fetch('sample-site.html');
    if (!res.ok) throw new Error(res.status);
    $('#code').value = await res.text(); customChanged();
  } catch (e) { toast('The sample could not be loaded'); }
}

/* ---------- screen ---------- */
function openCustom(id) {
  const found = customList().find(s => s.id === id);
  custom = found || { id: uid(), name: 'My clinic website', code: '', updated: 0 };
  $('#dashboard').hidden = true; $('#custom').hidden = false;
  $('#customName').value = custom.name;
  $('#code').value = custom.code;
  $('#customStatus').textContent = found ? 'Saved' : 'Not saved yet';
  renderCustomPreview(); setCustomDevice(customDevice);
  $('#code').focus();
}
function saveCustom() {
  if (!custom || !custom.code.trim()) return false;
  clearTimeout(customTimer);
  custom.updated = Date.now();
  const list = customList().filter(s => s.id !== custom.id);
  const ok = customWrite([custom, ...list]);
  $('#customStatus').textContent = ok ? 'Saved ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Save failed: storage full';
  return ok;
}
function closeCustom() {
  clearTimeout(previewTimer); saveCustom();
  custom = null; $('#customFrame').srcdoc = ''; $('#custom').hidden = true;
  showDashboard();
}
function renderCustomPreview() {
  const code = custom.code.trim();
  $('#customFrame').srcdoc = code ? fullDocument(custom.code) + PREVIEW_LINKS : '';
  $('#customEmpty').hidden = !!code;
  const missing = missingFiles(custom.code), note = $('#missing');
  note.hidden = !missing.length;
  note.textContent = missing.length ? `Not included in the code: ${missing.slice(0, 6).join(', ')}${missing.length > 6 ? ` and ${missing.length - 6} more` : ''}. Use "Add files" to include them.` : '';
}
function customChanged() {
  custom.code = $('#code').value;
  $('#customStatus').textContent = 'Unsaved changes';
  clearTimeout(previewTimer); previewTimer = setTimeout(renderCustomPreview, 400);
  clearTimeout(customTimer); customTimer = setTimeout(saveCustom, 1200);
}
function setCustomDevice(d) {
  customDevice = d;
  document.querySelectorAll('[data-cdev]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cdev === d));
  const stage = $('#customStage'), w = DEVICES[d], f = $('#customFrame');
  const k = Math.min(1, (stage.clientWidth - 32) / w);
  f.style.width = w + 'px'; f.style.height = (stage.clientHeight - 32) / k + 'px';
  f.style.transform = `scale(${k})`; f.style.marginLeft = -(w * k) / 2 + 'px';
}

/* ---------- dashboard cards ---------- */
function customCards(wrapEl) {
  const start = document.createElement('article');
  start.className = 'tpl own';
  start.innerHTML = `<button class="own-start" data-cx="new"><b>&lt;/&gt;</b><strong>Bring your own design</strong><span>Already have a website? Paste its HTML, CSS and JavaScript to preview and download it.</span></button>`;
  wrapEl.prepend(start);
  customList().forEach(s => {
    const card = document.createElement('article');
    card.className = 'tpl';
    card.innerHTML = `<div class="thumb"></div><div class="tpl-info"><h2>${esc(s.name)}</h2><p>Your own design</p><div>
      <button class="primary" data-cx="open" data-id="${esc(s.id)}">Continue editing</button>
      <button class="ghost" data-cx="ask-delete" data-id="${esc(s.id)}">Delete</button></div></div>`;
    start.after(card);
    const box = card.firstElementChild, f = document.createElement('iframe');
    f.setAttribute('sandbox', SANDBOX); f.tabIndex = -1; f.title = 'Design thumbnail'; f.loading = 'lazy';
    f.srcdoc = fullDocument(s.code);
    box.appendChild(f);
    requestAnimationFrame(() => { const k = box.clientWidth / 1280; f.style.transform = `scale(${k})`; f.style.height = box.clientHeight / k + 'px'; });
  });
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  if (d.cdev) return setCustomDevice(d.cdev);
  if (d.cx === 'new') openCustom();
  else if (d.cx === 'open') openCustom(d.id);
  else if (d.cx === 'back') closeCustom();
  else if (d.cx === 'sample') {
    if (!custom.code.trim()) return loadSample();
    modal(`<h2>Replace your code?</h2><p>The sample will replace everything in the code box.</p><div class="actions-row">
    <button class="primary" data-cx="sample-ok">Replace with sample</button><button data-act="closeModal">Cancel</button></div>`);
  }
  else if (d.cx === 'sample-ok') { $('#modal').close(); loadSample(); }
  else if (d.cx === 'save') { if (saveCustom()) toast('Saved in this browser'); else if (!custom.code.trim()) toast('Paste your code first'); }
  else if (d.cx === 'download') {
    if (!custom.code.trim()) return toast('Paste your code first');
    download((custom.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'clinic') + '.html', fullDocument(custom.code), 'text/html');
  }
  else if (d.cx === 'ask-delete') modal(`<h2>Delete this website?</h2><p>This removes the saved code from this browser. It cannot be undone.</p><div class="actions-row">
    <button class="primary" data-cx="delete" data-id="${esc(d.id)}">Delete</button><button data-act="closeModal">Cancel</button></div>`);
  else if (d.cx === 'delete') { customWrite(customList().filter(s => s.id !== d.id)); $('#modal').close(); showDashboard(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'code') customChanged();
  else if (e.target.id === 'customName') { custom.name = e.target.value; customChanged(); }
});
document.addEventListener('change', async e => {
  const el = e.target;
  if (el.id !== 'codeFiles' || !el.files.length) return;
  const files = [...el.files];
  el.value = '';
  try {
    const page = files.find(f => /\.html?$/i.test(f.name));
    const rest = files.filter(f => f !== page);
    const { code, unused } = await inlineFiles(page ? await page.text() : $('#code').value, rest);
    $('#code').value = code; customChanged();
    if (unused.length) toast('Not referenced in the code: ' + unused.join(', '));
  } catch (err) { toast('A file could not be read'); }
});
document.addEventListener('keydown', e => {
  if (custom && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (saveCustom()) toast('Saved in this browser'); }
});
window.addEventListener('resize', () => { if (custom) setCustomDevice(customDevice); });
window.addEventListener('beforeunload', () => { if (custom) saveCustom(); });
