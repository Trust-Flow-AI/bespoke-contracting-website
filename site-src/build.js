// Static site generator for the Bespoke Contracting site.
// node site-src/build.js  → writes /site
// Structure and wording follow Tyler's 2026-11-01 edit document (docs/tyler-edits-2026-11-01.txt)
// and his Round 2 PDF + ZIPs of 2026-11-28 (incoming/2026-11-28-tyler-round2/).
const fs = require('fs');
const path = require('path');
const D = require('./data');
const { site, serviceAreas, testimonials, optionalFeatures, projects, services, cities, faqs, posts, request } = D;

const OUT = path.join(__dirname, '..', 'site');
const byId = (arr, id) => arr.find((x) => x.id === id || x.slug === id);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const mark = (s) => String(s).replace(/\[CONFIRM[^\]]*\]/g, (m) => `<span class="confirm">${m}</span>`);
const img = (name, alt, cls = '', lazy = true) =>
  `<img src="/images/${name}-800.jpg" srcset="/images/${name}-800.jpg 800w, /images/${name}.jpg 1800w" sizes="(max-width: 700px) 100vw, 50vw" alt="${esc(alt)}" ${cls ? `class="${cls}"` : ''} ${lazy ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async">`;
const jsonld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`;
const pub = projects.filter((p) => p.published !== false);
const proj = (slug) => pub.find((p) => p.slug === slug);
// Locations can carry [CONFIRM city] until Tyler names the city: shown flagged on pages, left out of schema and llms.txt.
const locText = (p) => p.location.replace(/\s*\[CONFIRM[^\]]*\]/g, '').trim();
const locHtml = (p) => mark(p.location);

// Request form behaviour: phone OR email is enough; budget "range" reveals a free-text field. No calendar, ever.
// Opens the visitor's own email app with the request filled in, addressed to site.email. Works on any host, no form service.
const formScript = `<script>
document.querySelectorAll('form.request').forEach(function (f) {
  var b = f.querySelector('select[name=budget]'), r = f.querySelector('.budget-range');
  if (b && r) b.addEventListener('change', function () { r.hidden = b.value !== ${JSON.stringify(request.budgetRange)}; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = f.querySelector('[name=email]'), ph = f.querySelector('[name=phone]'), msg = f.querySelector('.reach-error');
    if (!em.value.trim() && !ph.value.trim()) { msg.hidden = false; ph.focus(); return; }
    msg.hidden = true;
    var val = function (n) { return (f.elements[n] && f.elements[n].value.trim()) || ''; };
    var lines = [['Name', 'name'], ['City or ZIP', 'city'], ['Phone', 'phone'], ['Email', 'email'], ['Project type', 'type'], ['Preferred start', 'timeline'], ['Size', 'size'], ['Budget', 'budget'], ['Budget range', 'budget_range'], ['About the project', 'description']]
      .filter(function (x) { return val(x[1]); }).map(function (x) { return x[0] + ': ' + val(x[1]); });
    f.querySelector('.after').hidden = false;
    window.location.href = 'mailto:${site.email}?subject=' + encodeURIComponent('Project request from ' + val('name')) + '&body=' + encodeURIComponent(lines.join('\\r\\n'));
  });
});
</script>`;

// ---------- shared blocks ----------
const navItems = [
  ['/custom-decks/', 'Decks'],
  ['/projects/', 'Projects'],
  ['/service-areas/', 'Service Areas'],
  ['/about/', 'About Bespoke'],
  ['/faq/', 'FAQ'],
  ['/blog/', 'Blog'],
];

const areaServed = [
  ...serviceAreas.johnson.map((n) => ({ '@type': 'City', name: n, containedInPlace: { '@type': 'State', name: 'Kansas' } })),
  { '@type': 'City', name: 'Kansas City', containedInPlace: { '@type': 'State', name: 'Missouri' } },
  ...serviceAreas.otherMo.map((n) => ({ '@type': 'Place', name: n })),
];

const businessSchema = {
  '@context': 'https://schema.org',
  '@type': ['HomeAndConstructionBusiness', 'LocalBusiness'],
  '@id': `${site.url}/#business`,
  name: site.name,
  url: site.url,
  telephone: site.phoneTel,
  email: site.email,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/three-story-staircase-finished-full-height.jpg`,
  description: site.description,
  slogan: site.slogan,
  foundingDate: '2023-09',
  areaServed,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Deck & Outdoor Living Services',
    itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.schemaName, url: `${site.url}/${s.slug}/` } })),
  },
  sameAs: [site.gbpUrl],
};

function layout({ title, desc, path: p, body, schema = [], ogImage, noindex }) {
  const crumbs = p === '/' ? null : p.split('/').filter(Boolean);
  const breadcrumb = crumbs
    ? { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' }].concat(crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 2, name: c.replace(/-/g, ' '), item: `${site.url}/${crumbs.slice(0, i + 1).join('/')}/` }))) }
    : null;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${site.url}${p}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${site.url}${p}">
<meta property="og:image" content="${site.url}/images/${ogImage || 'three-story-staircase-finished-full-height'}.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Source+Sans+3:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
${jsonld(businessSchema)}
${breadcrumb ? jsonld(breadcrumb) : ''}
${schema.filter(Boolean).map(jsonld).join('\n')}
</head>
<body>
<div class="topbar"><div class="wrap"><span>${site.areaLine} · Insured · Free ballpark estimates</span><span>Call or text <a href="tel:${site.phoneTel}">${site.phone}</a></span></div></div>
<header class="site"><div class="wrap">
  <a class="logo" href="/" aria-label="${site.name} home"><img src="/images/Bespoke_Logo_White_Gold.svg" alt="${site.name}" width="277" height="72"></a>
  <button class="menu-toggle" aria-expanded="false" aria-controls="nav" onclick="var n=document.getElementById('nav');n.classList.toggle('open');this.setAttribute('aria-expanded',n.classList.contains('open'))">Menu</button>
  <nav class="main" id="nav" aria-label="Main">
    ${navItems.map(([h, l]) => `<a href="${h}" ${p.startsWith(h) ? 'aria-current="page"' : ''}>${l}</a>`).join('')}
    <a class="btn btn-gold" href="/request-a-ballpark/">${site.cta}</a>
  </nav>
</div></header>
<main>
${body}
</main>
<footer class="site"><div class="wrap">
  <div class="cols">
    <div class="brand"><a class="logo" href="/"><img src="/images/Bespoke_Logo_White_Gold.svg" alt="" width="308" height="80"></a>
      <p class="slogan">${site.slogan}</p>
      <p>${site.name}<br>${site.areaLine}</p>
      <p><a href="tel:${site.phoneTel}">${site.phone}</a><br><a href="mailto:${site.email}">${site.email}</a></p></div>
    <div><h3>Services</h3><ul>${services.map((s) => `<li><a href="/${s.slug}/">${s.nav}</a></li>`).join('')}</ul></div>
    <div><h3>Service Areas</h3><ul>${cities.map((c) => `<li><a href="/${c.slug}/">${c.city}, ${c.state}</a></li>`).join('')}<li><a href="/service-areas/">All areas</a></li></ul></div>
    <div><h3>Company</h3><ul><li><a href="/projects/">Projects</a></li><li><a href="/about/">About Bespoke</a></li><li><a href="/faq/">FAQ</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li><li><a href="/request-a-ballpark/">${site.cta}</a></li></ul></div>
  </div>
  <div class="legal"><span>© ${new Date().getFullYear()} ${site.name}. Insured. ${site.areaLine}.</span><span><a href="/privacy/">Privacy</a></span></div>
</div></footer>
<div class="sticky-call"><a href="tel:${site.phoneTel}">Call</a><a href="sms:${site.phoneTel}">Text</a><a href="/request-a-ballpark/">Request</a></div>
${body.includes('class="request"') ? formScript : ''}
</body></html>`;
}

const trustStrip = () => `<div class="trust"><div class="wrap"><ul>${site.badges.map((b) => `<li>${b}</li>`).join('')}</ul></div></div>`;

// `sms`: add a Text button (Deck Repair: "Text us a few photos", no photo upload needed).
const ctaBand = (head = 'Let’s plan your outdoor space', text = 'Request a free ballpark, or call or text to discuss your project.', sms = false) => `<div class="cta-band"><div class="wrap">
<div><h2>${head}</h2><p>${text}</p></div>
<div class="cta-btns">${sms ? `<a class="btn btn-outline-dark" href="sms:${site.phoneTel}">Text ${site.phone}</a>` : ''}<a class="btn btn-dark" href="/request-a-ballpark/">${site.cta}</a></div></div></div>`;

const hero = ({ h1, kicker, answer, image, alt, short, ctas = true, ctaHtml = '', after = '', cls = '', label = '' }) => `<section class="hero ${short ? 'short' : ''} ${cls}">
${img(image, alt, 'bg', false)}
${label ? `<span class="img-label">${label}</span>` : ''}
<div class="wrap">
<div class="hero-text">
${kicker ? `<div class="kicker">${kicker}</div>` : ''}
<h1>${h1}</h1>
<p class="answer">${mark(answer)}</p>
${ctaHtml ? `<div class="cta">${ctaHtml}</div>` : ctas ? `<div class="cta"><a class="btn btn-gold" href="/request-a-ballpark/">${site.cta}</a><a class="btn btn-outline" href="tel:${site.phoneTel}">Call or text ${site.phone}</a></div>` : ''}
${after}
</div>
</div></section>${trustStrip()}`;

const tBlock = (id, heading) => {
  const t = byId(testimonials, id);
  if (!t) return '';
  return `${heading ? `<h3 class="t-head">${heading}</h3>` : ''}<blockquote class="t"><p>“${t.quote}”</p><footer><strong>${t.name}</strong> · ${t.role}</footer></blockquote>`;
};

const projectCard = (p) => `<a class="card" href="/projects/${p.slug}/">${img(p.hero, p.heroAlt)}<div class="body"><h3>${p.name}</h3><div class="meta">${locHtml(p)}</div><span class="more">View project →</span></div></a>`;

// Story layout (Round 2 staircase and porch): a tall photo beside the opening text, then headed blocks of uncropped photos.
const fig = (f, cls = '') => `<figure${cls ? ` class="${cls}"` : ''}>${img(f.img, f.alt)}${f.caption ? `<figcaption>${mark(f.caption)}</figcaption>` : ''}</figure>`;
const storyBlocks = (blocks) => blocks.map((b) => b.side
  ? `<div class="story-side">${fig(b.side, 'tall')}<div class="prose">${b.html}</div></div>`
  : `<div class="story-block${b.narrow ? ' narrow-block' : ''}">${b.h2 ? `<h2>${b.h2}</h2>` : ''}${b.html ? `<div class="prose">${b.html}</div>` : ''}${b.inset ? fig(b.inset, 'inset') : ''}${b.figs ? `<div class="figs cols-${b.cols || 2}${b.ratio ? ' fixed' : ''}"${b.ratio ? ` style="--ratio:${b.ratio}"` : ''}>${b.figs.map((f) => fig(f)).join('')}</div>` : ''}</div>`).join('');
const blockImages = (blocks = []) => blocks.flatMap((b) => [b.side, b.inset, ...(b.figs || [])].filter(Boolean));
const projectLinks = (ids) => `<ul class="service-list">${ids.map((id) => proj(id)).filter(Boolean).map((p) => `<li><a href="/projects/${p.slug}/">${p.name}</a></li>`).join('')}</ul>`;

const faqSection = (ids, extra, heading = 'Questions homeowners ask') => {
  const list = [].concat(extra ? [extra] : [], ids.map((id) => byId(faqs, id)).filter(Boolean));
  if (!list.length) return { html: '', schema: null };
  const html = `<section class="alt"><div class="wrap narrow"><h2>${heading}</h2>${list.map((f) => `<details><summary>${f.q}</summary><p>${mark(f.a)}</p></details>`).join('')}<p style="margin-top:1.5em"><a href="/faq/">See all questions →</a></p></div></section>`;
  const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/\s*\[CONFIRM[^\]]*\]/g, '') } })) };
  return { html, schema };
};

// Galleries: one heading per stage that has photos, in Before · Progress · After order; other stages after.
const galleryByStage = (items) => {
  const order = ['Before', 'Progress', 'After'];
  const stages = [...new Set(items.map((g) => g.phase))].sort((a, b) => (order.indexOf(a) === -1 ? 99 : order.indexOf(a)) - (order.indexOf(b) === -1 ? 99 : order.indexOf(b)));
  return stages.map((st) => `<h3 class="stage">${st}</h3><div class="gallery">${items.filter((g) => g.phase === st).map((g) => `<figure class="${g.full ? 'full' : ''}">${img(g.img, g.alt)}<figcaption>${mark(g.caption)}</figcaption></figure>`).join('')}</div>`).join('');
};

// Request form (Round 2 rules, same on Home, Request a Free Ballpark, and Contact): required name, city or ZIP,
// short description, and phone OR email. No street address up front. Ends with a project request, never a calendar.
const opts = (prompt, list) => `<option value="">${prompt}</option>${list.map((t) => `<option>${t}</option>`).join('')}`;
const requestForm = (id) => `
<form class="request">
<div class="row"><div><label for="${id}-name">Name</label><input id="${id}-name" name="name" required autocomplete="name"></div><div><label for="${id}-city">City or ZIP code</label><input id="${id}-city" name="city" required autocomplete="address-level2"></div></div>
<fieldset class="reach"><legend>How can we reach you?</legend><p class="hint">${request.contactHint}</p>
<div class="row"><div><label for="${id}-phone">Phone</label><input id="${id}-phone" name="phone" type="tel" autocomplete="tel"></div><div><label for="${id}-email">Email</label><input id="${id}-email" name="email" type="email" autocomplete="email"></div></div>
<p class="reach-error notice" role="alert" hidden>Please add a phone number or an email address so we can get back to you.</p></fieldset>
<div class="row"><div><label for="${id}-type">Project type</label><select id="${id}-type" name="type">${opts(request.projectTypePrompt, request.projectTypes)}</select></div><div><label for="${id}-timeline">${request.timelineLabel}</label><select id="${id}-timeline" name="timeline">${opts(request.timelinePrompt, request.timelines)}</select></div></div>
<div class="row"><div><label for="${id}-desc">Tell us about your project</label><textarea id="${id}-desc" name="description" rows="4" required></textarea></div></div>
<div class="row"><div><label for="${id}-size">Approximate dimensions or square footage (optional)</label><input id="${id}-size" name="size" placeholder="${request.sizeUnknown}"></div>
<div><label for="${id}-budget">Have a budget range in mind? (Optional)</label><select id="${id}-budget" name="budget">${opts('Select an option', request.budgets)}</select>
<div class="budget-range" hidden><label for="${id}-range">Amount or range</label><input id="${id}-range" name="budget_range"></div><div class="hint">${request.budgetHelp}</div></div></div>
<button class="btn btn-gold" type="submit">${site.submit}</button>
<p class="after notice" hidden>${site.afterSubmit}${site.formsLive ? '' : `<br><span class="confirm">${site.formsPreviewNote}</span>`}</p>
</form>`;

const areasBlock = () => `<section class="dark"><div class="wrap"><h2>Communities we serve</h2>
<div class="areas">
<div><h3>Johnson County, Kansas</h3><ul>${serviceAreas.johnson.map((n) => { const c = cities.find((c) => c.city === n); return `<li>${c ? `<a href="/${c.slug}/">${n}</a>` : n}</li>`; }).join('')}</ul></div>
<div><h3>Kansas City, Missouri</h3><ul>${serviceAreas.kcmo.map((n) => `<li>${n}</li>`).join('')}</ul></div>
<div><h3>Other Missouri communities</h3><ul>${serviceAreas.otherMo.map((n) => `<li>${n}</li>`).join('')}</ul></div>
</div></div></section>`;

// ---------- pages ----------
const pages = [];
const add = (p, html) => pages.push({ path: p, html });

// Home
{
  const faq = faqSection(['ballpark', 'materials', 'warranty', 'where'], null, 'Homeowner questions');
  const showcase = pub.filter((p) => p.group === 'showcase');
  add('/', layout({
    title: 'Custom Deck Builder Kansas City | Bespoke Contracting LLC',
    desc: site.description,
    path: '/',
    schema: [faq.schema],
    body: `
${hero({ cls: 'home', kicker: site.slogan, h1: 'Decks and outdoor living, built to last.', answer: 'We design and build custom decks, porches, and outdoor spaces around Kansas City. Whether you’re planning a new build or wondering if your old porch can be saved, tell us what you have in mind.', image: 'three-story-staircase-finished-full-height', alt: 'Finished three-story exterior staircase and upper deck built by Bespoke in Midtown Kansas City',
    ctaHtml: `<a class="btn btn-gold" href="/projects/">See our projects</a><a class="btn btn-outline" href="#request">${site.cta}</a>`,
    after: `<p class="hero-call">Call or text <a href="tel:${site.phoneTel}">${site.phone}</a></p>` })}
<section><div class="wrap">
<h2>What we build</h2>
<p class="lead">Start with the project you have in mind, or compare decking and railing materials while you explore.</p>
<div class="grid grid-3 svc-cards">${services.map((s) => `<a class="card" href="/${s.slug}/"><div class="body"><h3>${s.nav}</h3><p>${s.card}</p><span class="more">Learn more →</span></div></a>`).join('')}</div>
</div></section>
<section class="alt features"><div class="wrap">
<h2>What would you add?</h2>
<div class="grid grid-3">${optionalFeatures.map((f) => `<div class="card feat">${f.img ? img(f.img, f.alt) : ''}<div class="body"><h3>${f.name}</h3><p>${f.text}</p></div></div>`).join('')}</div>
<p class="hint">These are options, not items included in every build.</p>
</div></section>
<section><div class="wrap">
<h2>Recent projects</h2>
<div class="grid grid-2">${showcase.map((p) => projectCard(p)).join('')}</div>
<p style="margin-top:1.5em"><a class="btn btn-dark" href="/projects/">See the full portfolio</a></p>
</div></section>
<section class="alt"><div class="wrap">
<h2>Why homeowners hire Bespoke</h2>
<div class="grid grid-3">
<div><h3>Design &amp; build</h3><p>Where should the stairs land? How much room do you need around the table? We work through those choices with you. When it helps, we use drawings or a 3D model so you can see the layout before construction.</p></div>
<div><h3>Built to endure</h3><p>We choose materials for Kansas City summers, wet springs, and freezing winters. Our workmanship is covered for one year, and our structural workmanship on new deck framing for five years.</p></div>
<div><h3>Meet Tyler</h3><p>I’m Tyler, the owner of Bespoke. What I enjoy most is figuring out how you want to use your space, then building the details that make it yours.</p></div>
</div>
</div></section>
<section class="dark"><div class="wrap">
<h2>Customer reviews</h2>
<div class="grid grid-2">${tBlock('seth')}${tBlock('caleb')}</div>
<p style="margin-top:1.2em"><a href="${site.gbpUrl}" rel="noopener">Read our Google reviews →</a> &nbsp;·&nbsp; <a href="/about/#reviews">More client reviews →</a></p>
</div></section>
${faq.html}
<section id="request"><div class="wrap narrow">
<div class="kicker-dark">Free ballpark</div>
<h2 style="margin-top:0">${request.heading}</h2>
<p class="lead">${request.text}</p>
${requestForm('home')}
</div></section>
${ctaBand('Let’s plan your outdoor space', 'Request a free ballpark, or call or text to discuss your project.')}
${areasBlock()}`,
  }));
}

// Service pages
for (const s of services) {
  const faq = faqSection(s.faqs, s.extraFaq);
  const serviceSchema = { '@context': 'https://schema.org', '@type': 'Service', name: s.schemaName, serviceType: s.schemaName, provider: { '@id': `${site.url}/#business` }, areaServed, url: `${site.url}/${s.slug}/`, description: s.intro };
  const related = s.projects.map(proj).filter(Boolean);
  add(`/${s.slug}/`, layout({
    title: s.metaTitle, desc: s.metaDesc, path: `/${s.slug}/`, ogImage: s.hero, schema: [serviceSchema, faq.schema],
    body: `
${hero({ kicker: 'Services', h1: s.h1, answer: s.intro, image: s.hero, alt: s.heroAlt, short: true })}
<section><div class="wrap prose">${mark(s.body)}</div></section>
<section class="alt"><div class="wrap"><h2>Related projects</h2><div class="grid grid-2">${related.map((p) => projectCard(p)).join('')}</div></div></section>
${faq.html}
${ctaBand(s.ctaHead, s.ctaText, s.ctaSms)}
<section><div class="wrap"><h2>Other services</h2><ul class="service-list">${services.filter((x) => x.slug !== s.slug).map((x) => `<li><a href="/${x.slug}/">${x.nav}</a></li>`).join('')}</ul></div></section>`,
  }));
}

// Projects index
add('/projects/', layout({
  title: 'Projects | Decks, Porches & Outdoor Living | Bespoke Contracting',
  desc: 'Explore a selection of our decks, porches, and outdoor living projects. Open a project to see how it came together.',
  path: '/projects/',
  body: `
${hero({ kicker: 'Portfolio', h1: 'Projects', answer: 'Explore a selection of our decks, porches, and outdoor living projects. Open a project to see how it came together.', image: 'three-story-staircase-finished-second-view', alt: 'Finished three-story exterior staircase, Midtown Kansas City', short: true })}
<section><div class="wrap"><h2>Showcase Projects</h2><div class="grid grid-2">${pub.filter((p) => p.group === 'showcase').map((p) => projectCard(p)).join('')}</div></div></section>
<section class="alt"><div class="wrap"><h2>Outdoor Living &amp; Site Work</h2><div class="grid grid-3">${pub.filter((p) => p.group === 'outdoor').map((p) => `<a class="card" href="/projects/${p.slug}/">${img(p.hero, p.heroAlt)}<div class="body"><h3>${p.name}</h3><div class="meta">${locHtml(p)}</div><p>${p.summary}</p><span class="more">View project →</span></div></a>`).join('')}</div></div></section>
${ctaBand()}`,
}));

// Project pages
for (const p of pub) {
  const t = p.testimonial ? byId(testimonials, p.testimonial) : null;
  const imgSchema = [{ '@type': 'ImageObject', contentUrl: `${site.url}/images/${p.hero}.jpg`, description: p.heroAlt }].concat(p.gallery.concat(blockImages(p.blocks)).map((g) => ({ '@type': 'ImageObject', contentUrl: `${site.url}/images/${g.img}.jpg`, ...(g.caption ? { caption: g.caption } : {}), description: g.alt })));
  const schema = [{ '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.name, description: p.summary, creator: { '@id': `${site.url}/#business` }, ...(locText(p) ? { locationCreated: { '@type': 'Place', name: locText(p) } } : {}), material: p.materials.join(', '), image: imgSchema }];
  if (t) schema.push({ '@context': 'https://schema.org', '@type': 'Review', itemReviewed: { '@id': `${site.url}/#business` }, author: { '@type': 'Person', name: t.name }, reviewBody: t.quote });
  const svcLinks = p.types.map((id) => byId(services, id)).filter(Boolean);
  add(`/projects/${p.slug}/`, layout({
    title: `${p.name} | Bespoke Contracting`, desc: p.summary.slice(0, 155), path: `/projects/${p.slug}/`, ogImage: p.hero, schema,
    body: `
${hero({ kicker: locHtml(p), h1: p.name, answer: p.summary, image: p.hero, alt: p.heroAlt, short: true, label: p.heroLabel || '' })}
${p.blocks ? `<section class="story"><div class="wrap">${storyBlocks(p.blocks)}</div></section>` : ''}
<section${p.blocks ? ' class="story-facts"' : ''}><div class="wrap narrow prose">${mark(p.story)}
${p.materials.length ? `<h2>Materials</h2><ul class="facts materials">${p.materials.map((m) => `<li>${m}</li>`).join('')}</ul>` : ''}
<ul class="facts">${p.location ? `<li><strong>Location</strong>${locHtml(p)}</li>` : ''}<li><strong>Services</strong>${svcLinks.map((s) => `<a href="/${s.slug}/">${s.nav}</a>`).join(' · ')}</li></ul>
</div></section>
${p.gallery.length ? `<section class="alt"><div class="wrap">${galleryByStage(p.gallery)}</div></section>` : ''}
${t ? `<section><div class="wrap narrow">${tBlock(p.testimonial, p.testimonialHeading || 'Client review')}</div></section>` : ''}
<section class="${t ? 'alt' : ''}"><div class="wrap"><h2>More projects</h2><div class="grid grid-3">${pub.filter((x) => x.slug !== p.slug).slice(0, 3).map((x) => projectCard(x)).join('')}</div></div></section>
${ctaBand()}`,
  }));
}

// Service areas index
add('/service-areas/', layout({
  title: 'Service Areas | Kansas City Metro | Bespoke Contracting',
  desc: 'Bespoke designs and builds decks, porches, and outdoor living spaces on both sides of the Kansas City metro.',
  path: '/service-areas/',
  body: `
${hero({ kicker: 'Service areas', h1: 'Where We Build', answer: 'Bespoke designs and builds decks, porches, and outdoor living spaces on both sides of the Kansas City metro. If you don’t see your community listed, send us your project address and we’ll let you know whether we serve it.', image: 'cedar-tone-deck-second-overview', alt: 'Completed cedar-tone backyard deck, Grandview, Missouri', short: true })}
<section><div class="wrap"><h2>Explore our service areas</h2><div class="grid grid-3">${cities.map((c) => `<a class="card" href="/${c.slug}/"><div class="body"><h3>${c.city}, ${c.state}</h3><p>Decks and outdoor living in ${c.city}</p><span class="more">Learn more →</span></div></a>`).join('')}</div></div></section>
${areasBlock()}
${ctaBand()}`,
}));

// City pages
for (const c of cities) {
  const fp = proj(c.project);
  const schema = [{ '@context': 'https://schema.org', '@type': 'Service', name: `Decks and Outdoor Living in ${c.city}, ${c.state}`, provider: { '@id': `${site.url}/#business` }, areaServed: { '@type': 'City', name: c.city, containedInPlace: { '@type': 'State', name: c.state } }, url: `${site.url}/${c.slug}/`, description: c.intro }];
  add(`/${c.slug}/`, layout({
    title: c.metaTitle, desc: c.metaDesc, path: `/${c.slug}/`, ogImage: fp.hero, schema,
    body: `
${hero({ kicker: `${c.city}, ${c.state}`, h1: `Decks and Outdoor Living in ${c.city}, ${c.state}`, answer: c.intro, image: fp.hero, alt: fp.heroAlt, short: true })}
<section><div class="wrap"><h2>From our portfolio</h2>
<div class="grid grid-2"><figure class="portfolio-pick">${img(fp.hero, fp.heroAlt)}<figcaption>${fp.name}, ${fp.location}</figcaption></figure>
<div><p>${fp.summary}</p><p><a class="btn btn-dark" href="/projects/${fp.slug}/">${c.projectLink}</a></p></div></div>
</div></section>
<section class="alt"><div class="wrap"><h2>What we build in ${c.city}</h2><ul class="service-list">${services.map((s) => `<li><a href="/${s.slug}/">${s.nav}</a></li>`).join('')}</ul></div></section>
${ctaBand()}
<section><div class="wrap"><h2>Other areas</h2><ul class="service-list">${cities.filter((x) => x.slug !== c.slug).map((x) => `<li><a href="/${x.slug}/">${x.city}, ${x.state}</a></li>`).join('')}<li><a href="/service-areas/">All service areas</a></li></ul></div></section>`,
  }));
}

// About
add('/about/', layout({
  title: 'About Bespoke | Bespoke Contracting LLC', desc: 'Tyler owns and operates Bespoke Contracting, a Kansas City outdoor living design-build company. We design and build custom decks, porches, and pergolas.', path: '/about/', ogImage: 'front-porch-rebuild-finished-wide',
  schema: [{ '@context': 'https://schema.org', '@type': 'Person', name: 'Tyler', jobTitle: 'Owner', worksFor: { '@id': `${site.url}/#business` }, url: `${site.url}/about/` }],
  body: `
${hero({ kicker: 'About Bespoke', h1: 'Built by Bespoke', answer: 'Tyler owns and operates Bespoke Contracting, a Kansas City outdoor living design-build company. We design and build custom decks, porches, and pergolas.', image: 'front-porch-rebuild-finished-wide', alt: 'Rebuilt full-length front porch, Harrisonville, Missouri', short: true })}
<section><div class="wrap narrow prose">
<h2>Why Bespoke?</h2>
<p>Bespoke means made to order. We start by asking what you want to do outside: have coffee on the front porch, share a meal in the shade, or step out the back door and walk straight into the yard. Those answers shape the layout.</p>
<h2>How we build</h2>
<div class="about-split"><div><h3>The work you don’t see</h3><p>Footings, framing, flashing, and hardware get as much attention as the boards you walk on. By the time you see the finished deck, much of that work is hidden.</p></div>
<figure class="about-photo">${img('about-tyler-builders-plaque', 'Tyler, the owner of Bespoke, beside a Bespoke builder’s plaque under a deck')}<figcaption>Tyler beside a Bespoke builder’s plaque.</figcaption></figure></div>
<h3>Materials that fit the project</h3><p>We aren’t tied to one decking brand. We help you compare what you like, how much upkeep you want, and what fits your budget.</p>
<h3>Civil engineering studies</h3><p>Tyler studies civil engineering with a focus on structural engineering and expects to graduate in 2029.</p>
<h2>Quick facts</h2>
<ul class="facts">
<li><strong>Business</strong>${site.name}</li>
<li><strong>Owner</strong>Tyler</li>
<li><strong>Founded</strong>${site.founded}</li>
<li><strong>Insurance</strong>Insured. A certificate of insurance is available on request.</li>
<li><strong>Warranty</strong>One year on general workmanship and five years on structural workmanship for new deck framing. For repairs, coverage applies to the new work we perform. Manufacturer warranties cover materials separately; full terms are in the written project agreement.</li>
<li><strong>Estimates</strong>The preliminary ballpark and an invited site visit are free. Design work and detailed estimates are paid services, with scope and fee agreed before work starts.</li>
<li><strong>Decking materials</strong>Decking options include pressure-treated wood with an optional stain, cedar, hardwoods such as ipe, capped composite, PVC, and aluminum.</li>
<li><strong>Railings</strong>Wood, aluminum, and steel are among the railing options. Cable or glass infill can keep a view open.</li>
<li><strong>Service area</strong>Kansas City metro</li>
<li><strong>Phone</strong><a href="tel:${site.phoneTel}">${site.phone}</a></li>
<li><strong>Email</strong><a href="mailto:${site.email}">${site.email}</a></li>
</ul>
</div></section>
<section class="dark" id="reviews"><div class="wrap"><h2>In clients’ words</h2><div class="grid grid-2">${testimonials.map((t) => tBlock(t.id)).join('')}</div></div></section>
${ctaBand('Tell us what you have in mind', 'Share a few details about your outdoor project. We’ll review them and get back to you about the next step.')}`,
}));

// FAQ
{
  const cats = [...new Set(faqs.map((f) => f.cat))];
  const schema = [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }];
  add('/faq/', layout({
    title: 'Frequently Asked Questions | Bespoke Contracting', desc: 'Answers to common questions about planning a deck or outdoor living project with Bespoke.', path: '/faq/', schema,
    body: `
${hero({ kicker: 'FAQ', h1: 'Frequently asked questions', answer: 'Answers to common questions about planning a deck or outdoor living project with Bespoke.', image: 'pvc-deck-replacement-finished-stairs-straight-on', alt: 'Finished PVC deck and stairs', short: true })}
<section><div class="wrap narrow">${cats.map((c) => `<h2>${c}</h2>${faqs.filter((f) => f.cat === c).map((f) => `<details><summary>${f.q}</summary><p>${mark(f.a)}</p></details>`).join('')}`).join('')}</div></section>
${ctaBand()}`,
  }));
}

// Blog
add('/blog/', layout({
  title: 'Notes from the Job Site | Bespoke Contracting Blog', desc: 'Practical advice from Bespoke Contracting on planning, repairing, and building decks in the Kansas City metro.', path: '/blog/',
  body: `
${hero({ kicker: 'Blog', h1: 'Notes from the Job Site', answer: 'Practical advice from Bespoke Contracting on planning, repairing, and building decks in the Kansas City metro.', image: 'cedar-tone-deck-progress-open-framing', alt: 'Open deck framing in progress', short: true })}
<section><div class="wrap"><div class="grid grid-2">${posts.map((p) => `<a class="card" href="/blog/${p.slug}/"><div class="body"><h3>${p.title}</h3><p>${p.metaDesc}</p><div class="meta">Bespoke Contracting</div><span class="more">Read →</span></div></a>`).join('')}</div></div></section>`,
}));
for (const p of posts) {
  const schema = [{ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: p.metaDesc, author: { '@type': 'Organization', name: site.name }, publisher: { '@id': `${site.url}/#business` }, mainEntityOfPage: `${site.url}/blog/${p.slug}/` }];
  add(`/blog/${p.slug}/`, layout({
    title: `${p.title} | Bespoke Contracting`, desc: p.metaDesc, path: `/blog/${p.slug}/`, schema,
    body: `<section><div class="wrap narrow prose"><div class="breadcrumb"><a href="/blog/">Blog</a></div><h1>${p.title}</h1><p class="lead">${p.metaDesc}</p><p class="meta">By Bespoke Contracting</p>
<div class="takeaways"><h3>Key takeaways</h3><ul>${p.takeaways.map((t) => `<li>${t}</li>`).join('')}</ul></div>
${mark(p.body)}
<p><a class="btn btn-gold" href="/request-a-ballpark/">${site.cta}</a></p></div></section>`,
  }));
}

// Request a free ballpark (replaces the old /book-estimate/ page; no public calendar)
add('/request-a-ballpark/', layout({
  title: 'Request a Free Ballpark | Bespoke Contracting Kansas City', desc: request.text, path: '/request-a-ballpark/',
  body: `
${hero({ kicker: 'Free ballpark', h1: request.heading, answer: request.text, image: 'cedar-tone-deck-completed-main-stairs', alt: 'Completed cedar-tone backyard deck', short: true, ctas: false })}
<section><div class="wrap narrow">${requestForm('req')}
<p style="margin-top:1.5em">Prefer to talk? Call or text <a href="tel:${site.phoneTel}">${site.phone}</a> or email <a href="mailto:${site.email}">${site.email}</a>.</p></div></section>`,
}));
add('/book-estimate/', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/request-a-ballpark/"><link rel="canonical" href="${site.url}/request-a-ballpark/"><meta name="robots" content="noindex"><title>Request a Free Ballpark</title></head><body><p>Moved to <a href="/request-a-ballpark/">Request a free ballpark</a>.</p></body></html>`);

// Old porch project address → new one (Tyler, 2026-11-01: rename the page; redirect the old address)
add('/projects/cabin-porch-rehabilitation/', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0; url=/projects/front-porch-rebuild/"><link rel="canonical" href="${site.url}/projects/front-porch-rebuild/"><meta name="robots" content="noindex"><title>50-Foot Front Porch Rebuild</title></head><body><p>Moved to <a href="/projects/front-porch-rebuild/">50-Foot Front Porch Rebuild</a>.</p></body></html>`);

// Contact
add('/contact/', layout({
  title: 'Contact Bespoke Contracting | Kansas City', desc: `Call or text ${site.phone}, email ${site.email}, or send a project request. ${site.areaLine}.`, path: '/contact/',
  body: `
${hero({ kicker: 'Contact', h1: 'Get in Touch', answer: `Call or text ${site.phone}, email ${site.email}, or send us a project request. ${site.areaLine}.`, image: 'front-porch-rebuild-after-porch-depth-posts', alt: 'Rebuilt porch with new cedar posts', short: true, ctas: false })}
<section><div class="wrap"><div class="grid grid-2">
<div><h2>Reach Bespoke</h2><ul class="facts"><li><strong>Call or text</strong><a href="tel:${site.phoneTel}">${site.phone}</a></li><li><strong>Email</strong><a href="mailto:${site.email}">${site.email}</a></li><li><strong>Project request</strong><a href="/request-a-ballpark/">${site.cta}</a></li><li><strong>Google</strong><a href="${site.gbpUrl}" rel="noopener">Business profile and reviews</a></li><li><strong>Service area</strong>Kansas City metro</li></ul></div>
<div><h2>${request.heading}</h2>${requestForm('contact')}</div>
</div></div></section>
${areasBlock()}`,
}));

// Privacy
add('/privacy/', layout({
  title: 'Privacy Policy | Bespoke Contracting LLC', desc: 'How Bespoke Contracting LLC handles information submitted through this website.', path: '/privacy/', noindex: true,
  // Forms open the visitor's email app; nothing is stored by the site. If Google Analytics is added later, add a paragraph about it here.
  body: `<section><div class="wrap narrow prose"><h1>Privacy Policy</h1>
<p>This page explains what happens to the information you send ${site.name} through this website.</p>
<h2>What we collect</h2>
<p>When you send a project request, we receive what you enter: your name, your city or ZIP code, your phone number or email address, and what you tell us about your project, including any size, timing, or budget you choose to share. The form doesn’t ask for your street address. If we invite you to a site visit, we’ll ask for it then.</p>
<h2>How we use it</h2>
<p>We use your information to review your request, discuss a ballpark or estimate, communicate with you about your project, and arrange a site visit if we invite you to one. Scheduling invitations are sent privately, by email or another way we agree on with you.</p>
<h2>Who handles it</h2>
<p>This website doesn’t store what you type in the form. When you send a request, your own email app opens with it filled in, and you send it to our business email, which runs on Google Workspace. We don’t sell your information, and we don’t share it with anyone else for marketing.</p>
<h2>Questions</h2>
<p>Email <a href="mailto:${site.email}">${site.email}</a> or call or text <a href="tel:${site.phoneTel}">${site.phone}</a>.</p></div></section>`,
}));

// ---------- write ----------
fs.mkdirSync(OUT, { recursive: true });
for (const e of fs.readdirSync(OUT)) { if (e === 'images') continue; fs.rmSync(path.join(OUT, e), { recursive: true, force: true }); }
for (const { path: p, html } of pages) { const dir = path.join(OUT, p); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), html); }
fs.copyFileSync(path.join(__dirname, 'styles.css'), path.join(OUT, 'styles.css'));

fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /privacy/\n\nUser-agent: GPTBot\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: Applebot-Extended\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !['/privacy/', '/book-estimate/', '/projects/cabin-porch-rehabilitation/'].includes(p.path)).map((p) => `<url><loc>${site.url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'llms.txt'), `# ${site.name}

> ${site.description}

- Owner: Tyler
- Phone: ${site.phone} (call or text)
- Email: ${site.email}
- Website: ${site.url}
- Founded: ${site.founded}
- Insurance: insured; certificate of insurance available on request
- Warranty: ${site.warranty}
- Estimates: the preliminary ballpark and an invited site visit are free; design work and detailed estimates are paid services, with scope and fee agreed before work starts
- Service area: Kansas City metro, including ${serviceAreas.johnson.join(', ')} (Kansas); ${serviceAreas.kcmo.join(', ')} (Kansas City, Missouri); ${serviceAreas.otherMo.join(', ')} (Missouri)
- Slogan: ${site.slogan}

## Services
${services.map((s) => `- [${s.nav}](${site.url}/${s.slug}/): ${s.intro}`).join('\n')}

## Projects
${pub.map((p) => `- [${p.name}](${site.url}/projects/${p.slug}/)${locText(p) ? ` (${locText(p)})` : ''}: ${p.summary}`).join('\n')}

## FAQ
${faqs.map((f) => `- Q: ${f.q} A: ${f.a}`).join('\n')}

## Other pages
- [About Bespoke](${site.url}/about/)
- [Request a free ballpark](${site.url}/request-a-ballpark/)
- [Contact](${site.url}/contact/)
- [Blog](${site.url}/blog/)
`);
fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'images', 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="8" fill="#0b0b0b"/><text x="32" y="46" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="42" fill="#d4af37">B</text></svg>`);

// sanity: every referenced image exists
const missing = new Set();
for (const { html } of pages) for (const m of html.matchAll(/\/images\/([a-z0-9-]+)\.jpg/g)) if (!fs.existsSync(path.join(OUT, 'images', m[1] + '.jpg'))) missing.add(m[1]);
if (missing.size) console.log('MISSING IMAGES:', [...missing].join(', '));
console.log(`built ${pages.length} pages → ${OUT}`);
