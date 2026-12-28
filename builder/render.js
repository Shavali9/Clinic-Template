/* Renders a site config to HTML. Used by canvas, thumbnails, preview and publish. */
'use strict';

const ICONS = {
  baby: 'M9 12h.01M15 12h.01M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3c2 0 3 1 3 2.5S14 8 13 7',
  ear: 'M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4',
  wind: 'M12.8 19.6A2 2 0 1 0 14 16H2M17.5 8a2.5 2.5 0 1 1 2 4H2M9.8 4.4A2 2 0 1 1 11 8H2',
  stethoscope: 'M11 2v2M5 2v2M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1M8 15a6 6 0 0 0 12 0v-3M20 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  droplet: 'M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7',
  brain: 'M12 18V5M15 13a4 4 0 0 1-3-4 4 4 0 0 1-3 4M17.6 6.3A3 3 0 1 0 12 5a3 3 0 1 0-5.6 1.3M18 5a4 4 0 0 1 2.5 5.8M18 18a4 4 0 0 0 2-7.5M20 17.5a4 4 0 1 1-8 .5 4 4 0 1 1-8-.5M6 18a4 4 0 0 1-2-7.5M6 5a4 4 0 0 0-2.5 5.8',
  syringe: 'm18 2 4 4M17 7l3-3M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6',
  shield: 'M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V6c2 0 5-1 8-3 3 2 6 3 8 3zM9 12l2 2 4-4',
  flask: 'M14 2v6l6 11a2 2 0 0 1-2 3H6a2 2 0 0 1-2-3l6-11V2M6.5 15h11M8.5 2h7',
  activity: 'M22 12h-4l-3 9L9 3l-3 9H2',
  smile: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01',
  gem: 'M7 3h10l4 6-9 13L3 9zM3 9h18',
  scan: 'M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  pin: 'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
  image: 'M4 4h16v16H4zM8 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM20 15l-5-5L5 20'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ICONS.shield}"/></svg>`;

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => { u = String(u || '').trim(); return /^(https?:|tel:|mailto:|#|assets\/|data:image\/)/i.test(u) ? esc(u) : ''; };
const href = u => { const s = safeUrl(u) || '#'; return /^https?:/i.test(s) ? `href="${s}" target="_blank" rel="noopener"` : `href="${s}"`; };

/* element helpers: data-k marks editable text, data-img marks replaceable images */
const tx = (tag, key, val, cls) => val || val === '' ? `<${tag} data-k="${key}"${cls ? ` class="${cls}"` : ''}>${esc(val)}</${tag}>` : '';
const im = (key, src, alt, cls) => safeUrl(src)
  ? `<img data-img="${key}" class="${cls || ''}" src="${safeUrl(src)}" alt="${esc(alt)}">`
  : `<div data-img="${key}" class="ph ${cls || ''}" role="img" aria-label="${esc(alt)}">${ic('image')}<span>Add image</span></div>`;
const btn = (key, label, link, kind) => label ? `<a class="btn ${kind || ''}" ${href(link)}><span data-k="${key}">${esc(label)}</span></a>` : '';
const head = c => `<div class="head">${tx('p', 'subheading', c.subheading, 'tag')}${tx('h2', 'heading', c.heading)}${c.description ? tx('p', 'description', c.description, 'lead') : ''}</div>`;
const list = (c, fn, key) => (c[key || 'items'] || []).map((it, i) => fn(it, `${key || 'items'}.${i}`, i)).join('');
const groups = c => [...new Set((c.items || []).map(i => i.group || 'Other'))];
const rail = inner => `<div class="rail-wrap"><div class="rail">${inner}</div><div class="rail-nav"><button type="button" data-rail="-1" aria-label="Previous">&#8592;</button><button type="button" data-rail="1" aria-label="Next">&#8594;</button></div></div>`;
const wrap = inner => `<div class="wrap">${inner}</div>`;
const grid = (cls, inner) => `<div class="grid ${cls}">${inner}</div>`;

/* ---------- shared cards ---------- */
const logo = c => c.logo ? im('logo', c.logo, c.name, 'logo') : tx('strong', 'name', c.name, 'wordmark');
const navLinks = c => list(c, (l, k) => `<a ${href(l.url)} data-k="${k}.label">${esc(l.label)}</a>`, 'links');
const specCard = (s, k) => `<a class="card spec" ${href(s.link)}><span class="tile">${ic(s.icon)}</span>${tx('h3', k + '.title', s.title)}${tx('p', k + '.description', s.description)}</a>`;
const specImg = (s, k) => `<article class="card pic">${im(k + '.image', s.image, s.title)}<div>${tx('h3', k + '.title', s.title)}${tx('p', k + '.description', s.description)}<a class="link" ${href(s.link)}>Learn more</a></div></article>`;
const docMeta = (d, k) => [d.speciality && tx('span', k + '.speciality', d.speciality), d.qualification && tx('span', k + '.qualification', d.qualification), d.experience && tx('span', k + '.experience', d.experience)].filter(Boolean).join('');
const docCard = (c) => (d, k) => `<article class="card doc">${im(k + '.image', d.image, d.name, 'face')}<div>${tx('h3', k + '.name', d.name)}<p class="meta">${docMeta(d, k)}</p>${btn('cta', c.cta, d.link, 'sm')}</div></article>`;
const svcImg = (s, k) => `<article class="card pic">${im(k + '.image', s.image, s.title)}<div>${tx('h3', k + '.title', s.title)}${tx('p', k + '.description', s.description)}</div></article>`;
const post = c => (n, k) => `<article class="card post">${im(k + '.image', n.image, n.title)}<div>${tx('time', k + '.date', n.date)}${tx('h3', k + '.title', n.title)}${tx('p', k + '.description', n.description)}<a class="link" ${href(n.link)} data-k="cta">${esc(c.cta)}</a></div></article>`;
const mega = c => { const w = String(c.name || '').trim().split(/\s+/)[0].toUpperCase(); return w ? `<svg class="mega" viewBox="0 0 1000 170" aria-hidden="true"><text x="0" y="150" font-size="190" textLength="1000" lengthAdjust="spacingAndGlyphs">${esc(w)}</text></svg>` : ''; };
const quote = (t, k) => `<figure class="card quote"><blockquote>${tx('p', k + '.quote', t.quote)}</blockquote><figcaption><i class="initial" aria-hidden="true">${esc(String(t.name || '?').charAt(0))}</i>${tx('strong', k + '.name', t.name)}${tx('span', k + '.note', t.note)}</figcaption></figure>`;
const faq = (f, k) => `<details class="card faq" data-group="${esc(f.group)}"><summary>${tx('span', k + '.title', f.title)}</summary>${tx('p', k + '.description', f.description)}</details>`;
const faqs = (c, sel) => (c.items || []).map((f, i) => !sel || (f.group || 'Other') === sel ? faq(f, 'items.' + i) : '').join('');
const shot = (g, k) => `<figure class="shot">${im(k + '.image', g.image, g.title)}${tx('figcaption', k + '.title', g.title)}</figure>`;
const map = c => `<div class="map"><iframe title="Map" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery || '')}&output=embed"></iframe></div>`;
const place = (b, k) => `<div class="place">${tx('h3', k + '.title', b.title)}<p>${ic('pin')}${tx('span', k + '.address', b.address)}</p><p>${ic('phone')}${tx('span', k + '.phone', b.phone)}</p>${tx('p', k + '.hours', b.hours, 'muted')}</div>`;
const form = () => `<form class="card form" data-demo><label>Name<input required autocomplete="name"></label><label>Phone<input required type="tel" autocomplete="tel"></label><label>Message<textarea rows="3"></textarea></label><button class="btn" type="submit">Send enquiry</button><p class="muted" role="status"></p></form>`;
const contact = c => `<div>${tx('p', 'phone', c.phone)}${tx('p', 'address', c.address)}${tx('p', 'hours', c.hours)}</div>`;
const social = c => `<div class="social">${list(c, (s, k) => `<a ${href(s.url)} data-k="${k}.label">${esc(s.label)}</a>`, 'social')}</div>`;
const legal = c => `<div class="legal">${tx('span', 'copyright', c.copyright)}</div>`;
const actions = c => `<div class="actions">${btn('cta', c.cta, c.ctaLink)}${btn('cta2', c.cta2, c.cta2Link, 'ghost')}</div>`;
const heroCopy = c => `<div class="copy">${tx('p', 'subheading', c.subheading, 'tag')}${tx('h1', 'heading', c.heading)}${tx('p', 'description', c.description, 'lead')}${actions(c)}${tx('p', 'note', c.note, 'muted')}</div>`;
const menuBtn = '<button type="button" class="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>';

/* ---------- variations: each a different composition over the same content ---------- */
const V = {
  header: [
    c => wrap(`<div class="bar">${logo(c)}<nav>${navLinks(c)}</nav>${btn('cta', c.cta, c.ctaLink, 'sm')}${menuBtn}</div>`),
    c => wrap(`<div class="bar centred">${tx('span', 'phone', c.phone, 'muted')}${logo(c)}${btn('cta', c.cta, c.ctaLink, 'sm')}${menuBtn}</div><nav>${navLinks(c)}</nav>`),
    c => `<div class="topbar">${wrap(`${tx('span', 'phone', c.phone)}<span data-k="name">${esc(c.name)}</span>`)}</div>` + wrap(`<div class="bar">${logo(c)}<nav>${navLinks(c)}</nav>${btn('cta', c.cta, c.ctaLink, 'sm')}${menuBtn}</div>`)
  ],
  hero: [
    c => wrap(grid('split', heroCopy(c) + `<div class="media">${im('image', c.image, c.heading)}</div>`)),
    c => `<div class="bg">${im('image', c.image, c.heading)}</div>${wrap(heroCopy(c))}`,
    c => wrap(heroCopy(c) + `<div class="media wide">${im('image', c.image, c.heading)}</div>`),
    c => wrap(grid('split dochero', `<div class="media portrait">${im('image2', c.image2, 'Doctor')}<span class="float">${tx('span', 'note', c.note)}</span></div><div class="copy">${tx('p', 'subheading', c.subheading, 'tag')}${tx('h1', 'heading', c.heading)}${tx('p', 'description', c.description, 'lead')}${actions(c)}</div>`)),
    c => wrap(`<div class="asym">${heroCopy(c)}<div class="stack">${im('image', c.image, c.heading, 'main')}${im('image2', c.image2, 'Doctor', 'over')}</div></div>`)
  ],
  about: [
    c => wrap(grid('split', `<div>${im('image', c.image, c.heading)}</div><div>${head(c)}${btn('cta', c.cta, c.ctaLink)}</div>`)),
    c => wrap(grid('split', `<div>${head(c)}<ul class="ticks">${list(c, (i, k) => `<li>${tx('strong', k + '.title', i.title)}${tx('span', k + '.description', i.description)}</li>`)}</ul>${btn('cta', c.cta, c.ctaLink)}</div><div>${im('image', c.image, c.heading)}</div>`)),
    c => wrap(`<div class="story">${tx('p', 'subheading', c.subheading, 'tag')}${tx('h2', 'heading', c.heading, 'big')}${im('image', c.image, c.heading, 'banner')}<div class="columns">${tx('p', 'description', c.description)}</div>${btn('cta', c.cta, c.ctaLink)}</div>`),
    c => wrap(head(c) + grid('cols3 stats', list(c, (i, k) => `<div class="card">${tx('b', k + '.stat', i.stat)}${tx('h3', k + '.title', i.title)}${tx('p', k + '.description', i.description)}</div>`)) + im('image', c.image, c.heading, 'banner')),
    c => wrap(grid('split', `<div class="sticky">${head(c)}${im('image', c.image, c.heading)}</div><ol class="timeline">${list(c, (i, k) => `<li>${tx('em', k + '.year', i.year)}${tx('h3', k + '.title', i.title)}${tx('p', k + '.description', i.description)}</li>`)}</ol>`))
  ],
  gallery: [
    c => wrap(head(c) + `<div class="masonry">${list(c, shot)}</div>`),
    c => wrap(head(c) + grid('cols3 even', list(c, shot))),
    c => wrap(head(c) + rail(list(c, shot))),
    c => wrap(head(c) + `<div class="viewer"><div class="stage">${list(c, (g, k, i) => i ? '' : shot(g, k))}</div><div class="thumbs">${list(c, (g, k) => `<button type="button" data-thumb aria-label="Show ${esc(g.title)}">${im(k + '.image', g.image, g.title)}</button>`)}</div></div>`),
    c => wrap(head(c)) + `<div class="strips">${list(c, shot)}</div>`
  ],
  specialities: [
    c => wrap(head(c) + grid('cols3', list(c, specCard))),
    c => wrap(head(c) + grid('cols3', list(c, specImg))),
    c => wrap(head(c) + rail(list(c, specCard))),
    c => wrap(grid('asymgrid', head(c) + list(c, specCard))),
    c => wrap(head(c) + groups(c).map(g => `<div class="group"><h3 class="group-name">${esc(g)}</h3><div class="rows">${list(c, (s, k) => (s.group || 'Other') === g ? specCard(s, k) : '')}</div></div>`).join(''))
  ],
  doctors: [
    c => wrap(head(c) + grid('cols4', list(c, docCard(c)))),
    c => wrap(head(c) + rail(list(c, docCard(c)))),
    c => wrap(head(c) + list(c, (d, k, i) => i ? '' : `<article class="feature">${im(k + '.image', d.image, d.name, 'face')}<div>${tx('h3', k + '.name', d.name, 'big')}<p class="meta">${docMeta(d, k)}</p>${tx('p', k + '.description', d.description, 'lead')}${btn('cta', c.cta, d.link)}</div></article>`) + grid('cols3 compact', list(c, (d, k, i) => i ? `<article class="card mini">${im(k + '.image', d.image, d.name, 'face')}<div>${tx('h3', k + '.name', d.name)}${tx('p', k + '.speciality', d.speciality)}</div></article>` : ''))),
    c => wrap(head(c) + grid('cols2', list(c, (d, k) => `<article class="card side">${im(k + '.image', d.image, d.name, 'face')}<div>${tx('h3', k + '.name', d.name)}<p class="meta">${docMeta(d, k)}</p>${btn('cta', c.cta, d.link, 'wide')}</div></article>`))),
    c => wrap(head(c) + list(c, (d, k) => `<article class="profile">${im(k + '.image', d.image, d.name, 'face')}<div>${tx('h3', k + '.name', d.name)}${tx('p', k + '.description', d.description)}</div><dl><dt>Speciality</dt>${tx('dd', k + '.speciality', d.speciality)}<dt>Qualification</dt>${tx('dd', k + '.qualification', d.qualification)}<dt>Experience</dt>${tx('dd', k + '.experience', d.experience)}</dl>${btn('cta', c.cta, d.link, 'sm')}</article>`))
  ],
  services: [
    c => wrap(head(c) + grid('cols3', list(c, (s, k) => `<article class="card svc"><span class="tile">${ic(s.icon)}</span>${tx('h3', k + '.title', s.title)}</article>`))),
    c => wrap(head(c) + grid('cols3', list(c, svcImg))),
    c => wrap(head(c) + list(c, (s, k) => `<article class="alt-row">${im(k + '.image', s.image, s.title)}<div><span class="tile">${ic(s.icon)}</span>${tx('h3', k + '.title', s.title)}${tx('p', k + '.description', s.description)}${btn('cta', c.cta, c.ctaLink, 'ghost')}</div></article>`)),
    c => wrap(head(c) + rail(list(c, (s, k, i) => `<article class="card tall"><b>${String(i + 1).padStart(2, '0')}</b><span class="tile">${ic(s.icon)}</span>${tx('h3', k + '.title', s.title)}${tx('p', k + '.description', s.description)}</article>`))),
    c => wrap(grid('catalog', `<div>${head(c)}${btn('cta', c.cta, c.ctaLink)}</div><div>${groups(c).map(g => `<div class="group"><h3 class="group-name">${esc(g)}</h3><ul>${list(c, (s, k) => (s.group || 'Other') === g ? `<li>${ic(s.icon)}<div>${tx('strong', k + '.title', s.title)}${tx('span', k + '.description', s.description)}</div></li>` : '')}</ul></div>`).join('')}</div>`))
  ],
  news: [
    c => wrap(head(c) + grid('cols3', list(c, post(c)))),
    c => wrap(head(c) + `<div class="lead-side">${list(c, (n, k, i) => i ? '' : post(c)(n, k))}<div>${list(c, (n, k, i) => i ? post(c)(n, k) : '')}</div></div>`),
    c => wrap(head(c) + rail(list(c, post(c)))),
    c => wrap(`<div class="masthead">${tx('h2', 'heading', c.heading)}${tx('p', 'subheading', c.subheading, 'tag')}</div><div class="magazine">${list(c, post(c))}</div>`),
    c => wrap(grid('catalog', `${head(c)}<div class="lines">${list(c, (n, k) => `<a ${href(n.link)}>${tx('time', k + '.date', n.date)}${tx('h3', k + '.title', n.title)}<span aria-hidden="true">&#8594;</span></a>`)}</div>`))
  ],
  testimonials: [
    c => wrap(head(c) + grid('cols3', list(c, quote))),
    c => wrap(head(c) + rail(list(c, quote))),
    c => wrap(head(c) + grid('cols3', list(c, (t, k) => `<figure class="card video"><a class="thumb" ${href(t.video)}>${im(k + '.image', t.image, t.name)}<span class="play" aria-hidden="true">&#9654;</span></a><figcaption>${tx('strong', k + '.name', t.name)}${tx('span', k + '.quote', t.quote)}</figcaption></figure>`))),
    c => wrap(tx('p', 'subheading', c.subheading, 'tag') + list(c, (t, k, i) => i ? '' : `<figure class="story-quote">${im(k + '.image', t.image, t.name)}<div><blockquote>${tx('p', k + '.quote', t.quote)}</blockquote>${tx('strong', k + '.name', t.name)}${tx('span', k + '.note', t.note)}</div></figure>`) + grid('cols2', list(c, (t, k, i) => i ? quote(t, k) : ''))),
    c => wrap(head(c) + `<div class="quotes-min">${list(c, (t, k) => `<figure><blockquote>${tx('p', k + '.quote', t.quote)}</blockquote><figcaption>${tx('strong', k + '.name', t.name)}</figcaption></figure>`)}</div>`)
  ],
  faqs: [
    c => wrap(head(c) + `<div class="narrow">${faqs(c)}</div>`),
    c => wrap(head(c) + grid('cols2 top', faqs(c))),
    c => wrap(head(c) + `<div class="narrow">${groups(c).map(g => `<div class="group"><h3 class="group-name">${esc(g)}</h3>${faqs(c, g)}</div>`).join('')}</div>`),
    c => wrap(head(c) + `<div class="narrow"><input type="search" data-faq-search placeholder="Search questions" aria-label="Search questions"><div class="chips"><button type="button" data-chip="" aria-pressed="true">All</button>${groups(c).map(g => `<button type="button" data-chip="${esc(g)}" aria-pressed="false">${esc(g)}</button>`).join('')}</div>${faqs(c)}</div>`),
    c => wrap(grid('catalog', `<div class="card panel">${head(c)}${btn('cta', c.cta, c.ctaLink)}</div><div>${faqs(c)}</div>`))
  ],
  location: [
    c => wrap(grid('split', `<div>${head(c)}${list(c, (b, k, i) => i ? '' : place(b, k))}${btn('cta', c.cta, c.ctaLink)}</div>${map(c)}`)),
    c => wrap(head(c) + grid('split', map(c) + form())),
    c => wrap(head(c) + `<div class="branches">${list(c, (b, k) => `<div class="card">${place(b, k)}</div>`)}</div>` + map(c)),
    c => wrap(head(c) + grid('cols3', list(c, (b, k) => `<div class="card loc"><span class="tile">${ic('pin')}</span>${place(b, k)}${btn('cta', c.cta, c.ctaLink, 'ghost')}</div>`))),
    c => `<div class="fullmap">${map(c)}${wrap(`<div class="card overlay">${head(c)}${list(c, (b, k, i) => i ? '' : place(b, k))}${btn('cta', c.cta, c.ctaLink)}</div>`)}</div>`
  ],
  footer: [
    c => wrap(`${grid('cols4', `<div>${logo(c)}${tx('p', 'description', c.description)}</div><div><h4>Quick links</h4><nav class="col">${navLinks(c)}</nav></div><div><h4>Contact</h4>${contact(c)}</div><div><h4>Follow</h4>${social(c)}</div>`)}${mega(c)}${legal(c)}`),
    c => wrap(`<div class="bar">${logo(c)}<nav>${navLinks(c)}</nav>${tx('span', 'phone', c.phone)}</div>${legal(c)}`),
    c => wrap(`<div class="cta-row">${tx('h2', 'heading', c.heading)}${btn('cta', c.cta, c.ctaLink)}</div>${grid('corp', `<div>${logo(c)}</div><div><h4>Visit</h4>${tx('p', 'address', c.address)}${tx('p', 'hours', c.hours)}</div><div><h4>Explore</h4><nav class="col">${navLinks(c)}</nav></div>`)}${mega(c)}<div class="legal">${tx('span', 'copyright', c.copyright)}${social(c)}</div>`),
    c => wrap(`${grid('split', `<div>${tx('h2', 'heading', c.heading)}${tx('p', 'description', c.description)}</div><form class="subscribe" data-demo><input type="email" required placeholder="Your email" aria-label="Your email"><button class="btn" type="submit">Subscribe</button><p role="status"></p></form>`)}<div class="bar"><nav>${navLinks(c)}</nav>${social(c)}</div>${legal(c)}`),
    c => wrap(`<div class="centre">${tx('h2', 'heading', c.heading)}<a class="huge" ${href(c.ctaLink)} data-k="phone">${esc(c.phone)}</a>${tx('p', 'address', c.address)}${tx('p', 'hours', c.hours)}${social(c)}${legal(c)}</div>`)
  ]
};

/* ---------- per-section style → CSS ---------- */
const DEVICE_MEDIA = { desktop: '', tablet: '@media(max-width:1024px)', mobile: '@media(max-width:640px)' };
const clean = v => String(v).replace(/[<>{};]/g, '');

function sectionCSS(s) {
  return Object.keys(DEVICE_MEDIA).map(dev => {
    const st = (s.style || {})[dev] || {};
    const id = '#' + s.id;
    const rules = {};
    const add = (sel, prop, key, unit) => {
      if (st[key] === undefined || st[key] === '') return;
      (rules[sel] = rules[sel] || []).push(`${prop}:${clean(st[key])}${unit || ''}`);
    };
    add(id, 'padding-top', 'padTop', 'px'); add(id, 'padding-bottom', 'padBottom', 'px');
    add(id, 'margin-top', 'marginTop', 'px'); add(id, 'margin-bottom', 'marginBottom', 'px');
    add(id, 'min-height', 'minHeight', 'px'); add(id, 'text-align', 'align');
    add(id, 'background-color', 'bg'); add(id, 'color', 'color'); add(id + ' :is(h1,h2,h3,h4,p)', 'color', 'color');
    add(id + ' .wrap', 'max-width', 'maxWidth', 'px');
    add(id + ' :is(.grid,.masonry,.magazine)', 'gap', 'gap', 'px'); add(id + ' .rail', 'gap', 'gap', 'px');
    if (st.cols) (rules[id + ' .grid'] = rules[id + ' .grid'] || []).push(`grid-template-columns:repeat(${parseInt(st.cols, 10) || 1},minmax(0,1fr))`);
    add(id + ' :is(h1,h2)', 'font-family', 'font'); add(id + ' :is(h1,h2)', 'font-size', 'headSize', 'px');
    add(id + ' :is(h1,h2,h3)', 'font-weight', 'headWeight'); add(id + ' p', 'font-size', 'bodySize', 'px');
    add(id + ' :is(h1,h2,p)', 'line-height', 'lineHeight');
    add(id + ' .card', 'border-radius', 'radius', 'px'); add(id + ' img', 'border-radius', 'radius', 'px');
    add(id + ' .card', 'border-width', 'borderWidth', 'px'); add(id + ' .card', 'border-color', 'borderColor');
    add(id + ' .card', 'box-shadow', 'shadow');
    add(id + ' .btn', 'background-color', 'btnBg'); add(id + ' .btn', 'border-color', 'btnBg');
    add(id + ' .btn', 'color', 'btnColor'); add(id + ' .btn', 'border-radius', 'btnRadius', 'px');
    add(id + ' img', 'object-position', 'imgPos'); add(id + ' img', 'height', 'imgHeight', 'px');
    if (st.imgSide === 'first') rules[id + ' .split > :last-child'] = ['order:-1'];
    if (st.position === 'sticky') (rules[id] = rules[id] || []).push('position:sticky', 'top:0', 'z-index:20');
    if (st.visible === 'hide') (rules[id] = rules[id] || []).push('display:none');
    if (st.visible === 'show') (rules[id] = rules[id] || []).push('display:flex');
    const body = Object.entries(rules).map(([sel, r]) => `${sel}{${r.join(';')}}`).join('');
    return body && DEVICE_MEDIA[dev] ? `${DEVICE_MEDIA[dev]}{${body}}` : body;
  }).join('');
}

function themeCSS(t) {
  return `:root{--primary:${clean(t.primary)};--accent:${clean(t.accent)};--tint:${clean(t.tint)};--ink:${clean(t.ink)};--head:${FONTS[t.head] || FONTS.Inter};--body:${FONTS[t.body] || FONTS.Inter};--r:${clean(t.radius)}px;--br:${clean(t.btnRadius)}px}`;
}

function sectionHTML(s) {
  const fn = V[s.cat] && V[s.cat][s.v];
  if (!fn) return '';
  return `<section id="${s.id}" data-sid="${s.id}" data-cat="${s.cat}" class="sec s-${s.cat} v${s.v + 1}">${fn(s.content)}</section>`;
}

/* editor=true keeps hidden sections out too: they stay listed in the layer tree */
function siteHTML(site) {
  const seen = {};
  return site.sections.filter(s => !s.hidden).map(s => {
    const anchor = seen[s.cat] ? '' : `<span class="anchor" id="${s.cat}"></span>`;
    seen[s.cat] = true;
    return anchor + sectionHTML(s);
  }).join('');
}
const siteStyles = site => themeCSS(site.theme) + SITE_CSS + site.sections.map(sectionCSS).join('');

/* runtime behaviour for preview and published pages */
function siteRuntime() {
  document.addEventListener('click', e => {
    const t = e.target.closest('a,button');
    if (!t) return;
    if (t.matches('a[href^="#"]')) {
      e.preventDefault();
      const el = document.getElementById(t.getAttribute('href').slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      const open = t.closest('.open'); if (open) open.classList.remove('open');
    } else if (t.classList.contains('burger')) {
      t.setAttribute('aria-expanded', t.closest('.sec').classList.toggle('open'));
    } else if (t.dataset.rail) {
      const r = t.closest('.rail-wrap').querySelector('.rail');
      r.scrollBy({ left: +t.dataset.rail * r.clientWidth * 0.8, behavior: 'smooth' });
    } else if (t.hasAttribute('data-thumb')) {
      const stage = t.closest('.viewer').querySelector('.stage figure');
      stage.firstElementChild.replaceWith(t.firstElementChild.cloneNode(true));
      stage.querySelector('figcaption').textContent = t.getAttribute('aria-label').replace(/^Show /, '');
    } else if (t.hasAttribute('data-chip')) {
      t.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === t));
      filter(t.closest('.sec'));
    }
  });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (!x.isIntersecting) return;
      x.target.classList.replace('reveal', 'reveal-in'); io.unobserve(x.target);
      setTimeout(() => x.target.classList.remove('reveal-in'), 900);
    }), { rootMargin: '0px 0px -40px' });
    document.querySelectorAll('.head,.card,.shot,.alt-row,.profile,.feature').forEach(el => {
      if (!el.closest('.rail') && el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); io.observe(el); }
    });
  }
  function filter(sec) {
    const q = sec.querySelector('[data-faq-search]').value.toLowerCase();
    const g = sec.querySelector('[data-chip][aria-pressed="true"]').dataset.chip;
    sec.querySelectorAll('.faq').forEach(d => { d.hidden = !(d.textContent.toLowerCase().includes(q) && (!g || d.dataset.group === g)); });
  }
  document.addEventListener('input', e => { if (e.target.matches('[data-faq-search]')) filter(e.target.closest('.sec')); });
  document.addEventListener('submit', e => {
    if (!e.target.matches('[data-demo]')) return;
    e.preventDefault();
    e.target.querySelector('[role="status"]').textContent = 'This form is not connected yet. Please call the clinic.';
  });
}
function documentHTML(site, base, still) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">${base ? `<base href="${esc(base)}">` : ''}<title>${esc(site.name)}</title><style>${siteStyles(site)}</style></head><body>${siteHTML(site)}${still ? '' : `<script>(${siteRuntime})()<\/script>`}</body></html>`;
}
