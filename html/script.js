// Speciality filter: choose a speciality, see only the doctors who treat it.
const specButtons = document.querySelectorAll('.specs button');
const doctorCards = document.querySelectorAll('.docs article[data-specs]');
const note = document.getElementById('filter-note');

function filterDoctors(spec) {
  specButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.spec === spec)));
  doctorCards.forEach((card) => {
    card.hidden = Boolean(spec) && !card.dataset.specs.split('|').includes(spec);
  });
  note.hidden = !spec;
  note.querySelector('span').textContent = spec ? `Showing doctors for ${spec}.` : '';
}

specButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const spec = button.getAttribute('aria-pressed') === 'true' ? '' : button.dataset.spec;
    filterDoctors(spec);
    if (spec) document.getElementById('doctors').scrollIntoView();
  });
});
note.querySelector('button').addEventListener('click', () => filterDoctors(''));

// Show 3 cards, then "Load more" adds the next 3. Without JavaScript every card shows.
document.querySelectorAll('.news, .quotes').forEach((list) => {
  const cards = [...list.children];
  const step = 3;
  if (cards.length <= step) return;
  let shown = step;
  const more = document.createElement('button');
  more.type = 'button';
  more.className = 'load-more';
  more.textContent = 'Load more';
  const render = () => {
    cards.forEach((card, i) => { card.hidden = i >= shown; });
    more.hidden = shown >= cards.length;
    clampQuotes();
  };
  more.addEventListener('click', () => {
    const first = cards[shown];
    shown += step;
    render();
    first.tabIndex = -1;
    first.focus({ preventScroll: true });
  });
  list.after(more);
  render();
});

// Long testimonials: cut to a few lines with "Read more".
function clampQuotes() {
  document.querySelectorAll('.quotes figure').forEach((figure) => {
    const text = figure.querySelector('blockquote p');
    if (figure.hidden || figure.querySelector('.read-more')) return;
    text.classList.add('clamp');
    if (text.scrollHeight <= text.clientHeight + 2) { text.classList.remove('clamp'); return; }
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'read-more';
    toggle.textContent = 'Read more';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => {
      const open = !text.classList.toggle('clamp');
      toggle.textContent = open ? 'Show less' : 'Read more';
      toggle.setAttribute('aria-expanded', String(open));
    });
    figure.querySelector('blockquote').after(toggle);
  });
}
clampQuotes();
// A narrower screen wraps more lines, so check again once fonts load and after resizing.
document.fonts.ready.then(clampQuotes);
window.addEventListener('resize', clampQuotes);

// FAQ: topic buttons, search box, result count and "Load more".
const faqTools = document.querySelector('.faq-tools');
if (faqTools) {
  const faqs = [...document.querySelectorAll('.faq-list details')];
  const tabs = [...faqTools.querySelectorAll('.faq-tabs button')];
  const search = faqTools.querySelector('input');
  const count = faqTools.querySelector('.faq-count');
  const moreFaq = document.querySelector('.faq-more');
  let topic = '';
  let limit = 4;
  const showFaqs = () => {
    const words = search.value.trim().toLowerCase();
    const matches = faqs.filter((f) =>
      (!topic || f.dataset.cat === topic) && f.textContent.toLowerCase().includes(words));
    faqs.forEach((f) => { f.hidden = !matches.slice(0, limit).includes(f); });
    moreFaq.hidden = matches.length <= limit;
    count.textContent = matches.length === 0 ? 'No questions match. Try another word or topic.'
      : `${matches.length} ${matches.length === 1 ? 'result' : 'results'}`;
  };
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    topic = tab.dataset.cat;
    limit = 4;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    showFaqs();
  }));
  search.addEventListener('input', () => { limit = 4; showFaqs(); });
  moreFaq.addEventListener('click', () => { limit += 4; showFaqs(); });
  faqTools.hidden = false;
  showFaqs();
}

// Gallery: click a photo to see it large. Esc or Close shuts it.
const lightbox = document.querySelector('.lightbox');
if (lightbox) {
  document.querySelectorAll('.shot-open').forEach((shot) => shot.addEventListener('click', () => {
    const photo = shot.querySelector('img');
    const large = lightbox.querySelector('img');
    large.src = photo.src;
    large.alt = photo.alt;
    lightbox.showModal();
  }));
  lightbox.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') lightbox.close(); });
}

// Tablet and phone menu: the button opens and closes the section links.
const menuButton = document.querySelector('.menu-btn');
const menu = document.getElementById('site-menu');
if (menuButton && menu) {
  const setMenu = (open) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  };
  menuButton.hidden = false;
  menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth >= 1180) setMenu(false); });
}
