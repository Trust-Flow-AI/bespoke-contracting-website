// Checks the built site against Tyler's 2026-11-01 edit document, as amended by his Round 2 PDF/ZIPs (2026-11-28).
// node site-src/check.js
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'site');
const page = (p) => { const f = path.join(OUT, p, 'index.html'); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
const strip = (h) => h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\s+/g, ' ');
let fails = 0, passes = 0;
const has = (p, s, label) => { const h = page(p); const ok = h && strip(h).includes(s); ok ? passes++ : (fails++, console.log(`FAIL ${p}  has: ${label || s}`)); };
const hasRaw = (p, s, label) => { const h = page(p); const ok = h && h.includes(s); ok ? passes++ : (fails++, console.log(`FAIL ${p}  hasRaw: ${label || s}`)); };
const not = (p, s, label) => { const h = page(p); const ok = h && !strip(h).includes(s); ok ? passes++ : (fails++, console.log(`FAIL ${p}  must NOT have: ${label || s}`)); };
const order = (p, items, label) => { const t = strip(page(p) || ''); let i = -1; for (const it of items) { const j = t.indexOf(it, i + 1); if (j < 0) { fails++; return console.log(`FAIL ${p}  order/missing: ${it}`); } i = j; } passes++; };
const all = fs.readdirSync(OUT, { recursive: true }).filter((f) => f.endsWith('index.html')).map((f) => '/' + f.replace(/\\/g, '/').replace(/index\.html$/, ''));

// ---- Sitewide
for (const p of all) {
  if (p === '/book-estimate/' || p === '/projects/cabin-porch-rehabilitation/') continue;
  order(p, ['Decks', 'Projects', 'Service Areas', 'About Bespoke', 'FAQ', 'Blog'], 'menu order');
  has(p, 'Request a free ballpark');
  has(p, 'Crafted to Endure. Engineered to Impress. Built Bespoke.');
  has(p, 'Serving the Kansas City metro');
  order(p, ['Custom Decks', 'Covered Decks, Pergolas & Porches', 'Outdoor Living', 'Materials & Railings', 'Deck Replacement', 'Deck Repair'], 'footer service order');
  not(p, '$1 million'); not(p, '$1M'); not(p, 'CAD'); not(p, 'SketchUp'); not(p, 'licensed'); not(p, 'Free on-site estimate'); not(p, 'Book a Free Estimate');
  not(p, 'Baltimore'); not(p, 'Lowell'); not(p, 'College Avenue'); not(p, 'Brickplant'); not(p, 'Tyler Coffey');
  not(p, 'Inspection passed'); not(p, 'handyman'); not(p, 'bathroom'); not(p, 'drywall');
  not(p, '5-yr structural'); not(p, 'CAD design before we build');
}
hasRaw('/', 'href="/custom-decks/"', 'Decks link → custom-decks');

// ---- Homepage
// Round 2: opening = Tyler's heading + copy, no form at the top; service cards under "What we build".
order('/', ['Decks and outdoor living, built to last.', 'We design and build custom decks, porches, and outdoor spaces around Kansas City. Whether you’re planning a new build or wondering if your old porch can be saved, tell us what you have in mind.', 'See our projects', 'Request a free ballpark', 'Call or text 913-708-4765', 'What we build'], 'Round 2 opening');
hasRaw('/', '<a class="btn btn-gold" href="/projects/">See our projects</a>', 'primary button opens portfolio'); hasRaw('/', 'href="#request">Request a free ballpark', 'second button jumps to lower form');
{ const n = (page('/').match(/<form class="request"/g) || []).length; n === 1 ? passes++ : (fails++, console.log('FAIL / form count ' + n)); }
{ const n = (strip(page('/')).match(/Decks and outdoor living, built to last/g) || []).length; n === 1 ? passes++ : (fails++, console.log('FAIL / headline count ' + n)); }
has('/', 'Start with the project you have in mind, or compare decking and railing materials while you explore.');
has('/', 'Plan a deck around where you want to sit');
has('/', 'Compare surfaces and railings by look, upkeep, cost, and the view from your seat.');
has('/', 'What would you add?');
order('/', ['Built-in seating', 'Dry space below', 'Shade & shelter', 'Lighting', 'Decking patterns & borders', 'Privacy screens', 'Deck skirting', 'Drink rails', 'Ponds & waterfalls'], 'add-on cards');
for (const i of ['feature-drink-rail-cap', 'slat-skirting-porch-horizontal-slats', 'feature-built-in-seating', 'feature-dry-space-below', 'feature-privacy-screen']) hasRaw('/', i);
not('/', 'three-story-staircase-landing-railing-detail'); not('/', 'Design example');
has('/', 'A wide rail cap gives you somewhere to set a glass without adding another table.');
has('/', 'These are options, not items included in every build.');
order('/', ['Recent projects', 'Three-Story Staircase', 'Midtown, Kansas City, MO', 'PVC Deck Replacement', 'South Kansas City, MO', '50-Foot Front Porch Rebuild', 'Harrisonville, MO', 'Cedar-Tone Backyard Deck', 'Grandview, MO', 'Front Porch with Custom Slat Skirting'], 'showcase projects with cities');
not('/', 'Ground-Level'); not('/', 'Firepit');
has('/', 'Why homeowners hire Bespoke'); has('/', 'Design & build'); has('/', 'Built to endure'); has('/', 'Meet Tyler'); has('/', 'I’m Tyler, the owner of Bespoke.');
not('/', 'The recurring feedback'); has('/', 'His workmanship and attention to detail is top notch.'); has('/', 'Seth P.'); has('/', 'Very happy with our new deck and experience.');
hasRaw('/', '<a href="https://maps.app.goo.gl/griE3bqvJVq4U5jV8" rel="noopener">Read our Google reviews', 'Google reviews link = Contact page profile');
for (const q of ['What is included in the free ballpark?', 'What decking materials can I choose?', 'What warranty do you offer?', 'Where do you work?']) has('/', q);
has('/', 'Let’s plan your outdoor space'); has('/', 'Request a free ballpark, or call or text to discuss your project.');
has('/', 'Tell us what you’d like to build. We’ll review your project and, if a visit makes sense, send you a link to choose a time.');
// Round 2 forms (Home, Request, Contact): name, city/ZIP, description required; phone OR email; no street address.
for (const fp of ['/', '/request-a-ballpark/', '/contact/']) {
  order(fp, ['Name', 'City or ZIP code', 'How can we reach you?', 'Phone or email: either one is enough.', 'Phone', 'Email', 'Project type', 'Preferred construction start', 'Tell us about your project', 'Approximate dimensions or square footage (optional)', 'Have a budget range in mind? (Optional)', 'Send project request'], 'form fields');
  order(fp, ['Select a project type', 'New deck or porch', 'Covered deck or screened porch', 'Pergola, pavilion or gazebo', 'Complete outdoor living space', 'Deck or porch replacement', 'Deck or porch repair', 'Other outdoor project', 'Not sure yet — I’d like guidance'], 'project types');
  order(fp, ['Select a timeframe', 'As soon as scheduling allows', 'In 1–3 months', 'In 3–6 months', 'More than 6 months from now', 'Flexible / just exploring'], 'timeframes');
  order(fp, ['Not sure yet', 'Prefer to discuss', 'I have a range in mind'], 'budget options');
  hasRaw(fp, 'name="city" required'); hasRaw(fp, 'name="description" rows="4" required'); not(fp, 'Project address'); not(fp, 'Desired timeline');
  for (const f of ['email', 'phone']) { const m = page(fp).match(new RegExp('name="' + f + '"[^>]*>')); m && !m[0].includes('required') ? passes++ : (fails++, console.log(`FAIL ${fp} ${f} must not be required alone`)); }
}
for (const p of all) not(p, 'street-address');
has('/', 'A rough range helps us suggest materials and options.'); has('/', 'Send project request');
has('/', 'Thanks for telling us about your project. We’ll review the details and get back to you about the next step.');
not('/', 'Pick a Time'); not('/', 'Scheduler embed'); not('/', 'When Tyler is available');
for (const p of all) { not(p, '45-minute'); not(p, 'Sunday'); }

// ---- Services
has('/custom-decks/', 'The layout starts with where you want to step outside'); has('/custom-decks/', 'Make the deck your own'); has('/custom-decks/', 'Compare decking and railings'); has('/custom-decks/', 'Decks and porches we build');
order('/custom-decks/', ['1.', 'Site visit and free ballpark', '2.', 'Design and detailed estimate', '3.', 'Approve the plans and prepare the site', '4.', 'Build and finish'].filter((x) => !/^\d\.$/.test(x)), 'four steps');
for (const q of ['How much does a new deck cost?', 'How long does it take to build a deck?', 'Will my project need a permit?', 'What warranty do you offer?']) has('/custom-decks/', q);
has('/custom-decks/', 'Three-Story Staircase'); has('/custom-decks/', 'Cedar-Tone Backyard Deck');
has('/covered-decks-porches/', 'Do you want shade at dinner, a dry place to sit when it rains, or a screened porch for summer evenings? That helps us narrow down the right cover.'); not('/covered-decks-porches/', 'Planning a later addition'); has('/covered-decks-porches/', 'Can I add a roof or pergola later?'); has('/covered-decks-porches/', 'What affects the cost of a covered deck, porch, or pergola?'); has('/covered-decks-porches/', 'Let’s plan your shaded outdoor space');
hasRaw('/covered-decks-porches/', 'front-porch-rebuild-finished-wide', 'approved photo at top, not the render'); not('/covered-decks-porches/', 'Harrisonville roof');
has('/outdoor-living/', 'Outdoor Living Spaces in Kansas City'); hasRaw('/outdoor-living/', '<title>Outdoor Living Contractor Kansas City | Bespoke</title>'); has('/outdoor-living/', 'Ways to shape your outdoor space'); has('/outdoor-living/', 'Optional custom outdoor murals'); has('/outdoor-living/', 'A fence can give a patio privacy. A gate can give you an easier way in from the driveway or yard.'); not('/outdoor-living/', 'Privacy, enclosure, and access details'); not('/outdoor-living/', 'Ground-Level');
for (const n of ['Backyard Koi Pond & Waterfall', 'Cabin Entry Repair & Sunflower Mural', 'Historic Limestone Wall Repair & Site Clearing']) has('/outdoor-living/', n);
hasRaw('/composite-pvc-decks/', '<title>Decking &amp; Railing Options in Kansas City | Bespoke Contracting</title>'); has('/composite-pvc-decks/', 'Compare decking materials'); has('/composite-pvc-decks/', 'Deckorators'); has('/composite-pvc-decks/', 'Why the frame still matters'); has('/composite-pvc-decks/', 'joist tape'); has('/composite-pvc-decks/', 'Railing to suit your space');
for (const m of ['Pressure-treated pine', 'Cedar', 'Ipe', 'Composite', 'PVC', 'Aluminum', 'Wrought iron', 'Vinyl', 'Cable infill', 'Glass infill']) has('/composite-pvc-decks/', m);
not('/composite-pvc-decks/', '$');
order('/composite-pvc-decks/', ['Start with the upkeep: do you want real wood, or a surface that doesn’t need regular staining?', 'Decking material', 'Start with the view: do you want an open sightline, or a more traditional railing?', 'Railing option'], 'table intros'); has('/composite-pvc-decks/', 'Do you install Trex, TimberTech, or Deckorators?');
has('/deck-replacement/', 'When to consider deck replacement'); has('/deck-replacement/', 'These signs are reasons to have the structure assessed'); has('/deck-replacement/', 'If demolition reveals additional concealed damage'); has('/deck-replacement/', 'Should I repair, resurface, or replace my deck?'); has('/deck-replacement/', 'Let’s plan your replacement deck');
has('/deck-repair/', 'decks, porches, fences, and pergolas'); has('/deck-repair/', 'Wood resurfacing'); has('/deck-repair/', 'How long will my repair take?'); has('/deck-repair/', 'Let’s talk about what needs attention'); hasRaw('/deck-repair/', 'front-porch-rebuild', 'porch image at top');
has('/deck-repair/', 'We start underneath. We’ll show you what’s sound, what’s damaged, and whether it makes sense to repair the deck or start over.'); not('/deck-repair/', 'We start with the structure underneath');
has('/deck-repair/', 'What the warranty covers'); has('/deck-repair/', 'For composite, PVC, and aluminum upgrades, we build new framing.');
order('/deck-repair/', ['Let’s talk about what needs attention', 'Text us a few photos, or describe the problem in the project form.', 'Text 913-708-4765'], 'closing invitation'); hasRaw('/deck-repair/', 'href="sms:+19137084765">Text 913-708-4765');

// ---- Projects
has('/projects/', 'Explore a selection of our decks, porches, and outdoor living projects. Open a project to see how it came together.');
order('/projects/', ['Showcase Projects', 'Three-Story Staircase', 'PVC Deck Replacement', '50-Foot Front Porch Rebuild', 'Cedar-Tone Backyard Deck', 'Front Porch with Custom Slat Skirting', 'Outdoor Living & Site Work', 'Backyard Koi Pond & Waterfall', 'Cabin Entry Repair & Sunflower Mural', 'Historic Limestone Wall Repair & Site Clearing'], 'portfolio groups');
not('/projects/', 'before, progress, and after'); not('/projects/', 'Firepit');
if (fs.existsSync(path.join(OUT, 'projects', 'ground-level-deck-firepit'))) { fails++; console.log('FAIL firepit page still published'); } else passes++;
const P = {
  // Round 2: Midtown staircase ZIP replaces the earlier story and photos.
  '/projects/three-story-exterior-staircase/': { has: ['Midtown, Kansas City, MO', 'A new exterior staircase connects a Midtown driveway to a third-story loft about 30 feet above it.', 'Getting to this third-story loft used to mean climbing a rusted steel spiral staircase', 'The old route', 'Watch it go up', 'The owner hired a civil engineer to design the replacement.', '1. Concrete piers', '2. Posts and beams', '3. Flights and landings', '4. Finished staircase', 'Walk the finished route', 'wide drink rail', 'How it got its name', 'Stairway to Heaven', 'My mentor Scott', 'Trex decking', 'Metal caps with solar lights on selected posts', 'we gladly recommend Tyler and Bespoke', 'Three-story staircase client'], raw: ['three-story-staircase-finished-full-height', 'three-story-staircase-lead-full-height', 'three-story-staircase-before-original-steel-spiral', 'three-story-staircase-progress-01-concrete-piers', 'three-story-staircase-progress-02-posts-and-beams', 'three-story-staircase-progress-03-flights-and-landings', 'three-story-staircase-progress-04-finished-staircase', 'three-story-staircase-driveway-entrance', 'three-story-staircase-loft-door-approach', 'three-story-staircase-upper-deck-outlook', 'three-story-staircase-looking-down-center', 'three-story-staircase-scott-with-nameplate', 'My mentor Scott lining up the bronze nameplate at the entrance.'], not: ['historic', 'certif', 'Built in 2026', 'composite shims', 'Avenue'] },
  '/projects/front-porch-with-slat-skirting/': { has: ['Front Porch with Custom Slat Skirting', 'Location [CONFIRM city]', 'The homeowners wanted an affordable front porch where they could sit in their rocking chairs and wave to neighbors walking by.', 'Horizontal pine slats give the porch a finished face from the sidewalk.', 'Before and after', 'Before: the original concrete entry steps.', 'The concrete entry steps and gabled roof were already there.', 'we taped the tops of the joists', 'CAMO DRIVE', 'staining and sealing are planned for spring', 'The front porch is awesome.', 'Seth P.'], raw: ['slat-skirting-porch-lead', 'slat-skirting-porch-view-from-driveway-steps', 'slat-skirting-porch-before-front-entry', 'slat-skirting-porch-after-front-entry', 'slat-skirting-porch-progress-joist-tape', 'slat-skirting-porch-finished-layout', 'slat-skirting-porch-horizontal-slats'], not: ['Location Harrisonville', 'stained porch', 'google-review-screenshot'] },
  '/projects/pvc-deck-replacement/': { has: ['South Kansas City, MO', 'Folded PVC treads give the new stairs a waterfall edge.', 'We removed the entire wood deck and stairs', 'waterfall edge', 'second set of steps at the garage door', 'Cellular PVC decking and fascia', 'Dog approved.', 'Old wood deck.', 'Original stairs and rail.'], raw: ['pvc-deck-replacement-finished-deck-railing-stairs', 'pvc-deck-replacement-before-old-wood-deck', 'pvc-deck-replacement-before-original-stairs', 'pvc-deck-replacement-finished-stairs-straight-on', 'pvc-deck-replacement-overhead-layout', 'pvc-deck-replacement-surface-picture-frame-border', 'pvc-deck-replacement-dog-on-stairs'], not: ['TimberTech', 'Client review', 'Inspection passed'] },
  '/projects/front-porch-rebuild/': { has: ['50-Foot Front Porch Rebuild', 'Harrisonville, MO', 'We rebuilt the frame under this 50-foot porch and saved the original boards that were still sound.', 'existing roof', 'The homeowners wanted to keep the open porch that runs the full length of their home', 'doubled front beam', 'Locally milled cedar stair rails', 'love for God and carpentry', 'Porch reconstruction client', 'Original porch.'], raw: ['front-porch-rebuild-finished-wide', 'front-porch-rebuild-before-wide', 'front-porch-rebuild-after-far-end', 'front-porch-rebuild-after-entry-cedar-rails', 'front-porch-rebuild-after-porch-depth-posts'], not: ['cabin', 'Cabin', 'new roof', 'staining and sealing themselves', 'Brickplant'] },
  '/projects/cedar-tone-backyard-deck/': { has: ['Grandview, MO', 'We designed this low cedar-tone deck with the homeowner in 3D', 'The old patio had cracked and settled', 'Glass window-well panel', 'Very happy with our new deck and experience.', 'Backyard deck client', 'Completed deck', 'Proposed roof — design concept', 'Original cracked concrete patio.', 'Side-stair landing forms.', 'Side-yard steps.'], raw: ['cedar-tone-deck-completed-main-stairs', 'cedar-tone-deck-before-cracked-patio', 'cedar-tone-deck-progress-gravel-site-prep', 'cedar-tone-deck-progress-side-stair-landing-forms', 'cedar-tone-deck-progress-open-framing', 'cedar-tone-deck-progress-main-stair-framing', 'cedar-tone-deck-second-overview', 'cedar-tone-deck-divider-board-window-well-panel', 'cedar-tone-deck-after-side-yard-steps', 'cedar-tone-deck-proposed-roof-concept-and-completed-deck'], not: ['emergency', 'escape', 'Caleb and his family'] },
  '/projects/backyard-koi-pond-waterfall/': { has: ['A stone waterfall brings moving water to a small backyard koi pond.', 'We lined the basin', 'Pond pump'], raw: ['backyard-koi-pond-waterfall'], not: ['Before', 'After'] },
  '/projects/cabin-storm-repair-and-mural/': { has: ['Cabin Entry Repair & Sunflower Mural', 'Montauk', 'sistering new framing', 'an artist hand-painted sunflowers', 'I highly recommend his service.', 'Cabin repair client', 'Cabin entry before repairs.', 'Flashing and ledger at the cabin entrance.', 'Entry steps and handrail after the framing repair.', 'Hand-painted sunflower mural on the cabin wall.'], raw: ['cabin-entry-before-repairs', 'cabin-entry-flashing-ledger-progress', 'cabin-entry-steps-handrail-after', 'cabin-sunflower-mural'], not: ['exposed rot', 'Tyler’s wife', "Tyler's wife"] },
  '/projects/historic-stone-wall-repair/': { has: ['Historic Limestone Wall Repair & Site Clearing', 'Kansas City, MO', 'planned retaining wall extension', 'From the client', 'He meets his commitments and his work is of impeccable quality.', 'Executive Director, BIAV', 'Collapsed wall section.', 'Site before and after clearing.'], raw: ['limestone-wall-before-collapsed', 'limestone-wall-after-rebuilt', 'site-clearing-before-and-after'], not: ['Sheffield'] },
};
for (const [p, c] of Object.entries(P)) { for (const s of c.has) has(p, s); for (const s of c.raw) hasRaw(p, s); for (const s of c.not) not(p, s); }

// ---- Service areas / cities
has('/service-areas/', 'Bespoke designs and builds decks, porches, and outdoor living spaces on both sides of the Kansas City metro.'); has('/service-areas/', 'Explore our service areas'); has('/service-areas/', 'Olathe'); has('/service-areas/', 'Shawnee'); has('/service-areas/', 'Other Missouri communities');
order('/service-areas/', ['Other Missouri communities', 'Grandview', 'Parkville', 'Loch Lloyd'], 'Grandview/Parkville/Loch Lloyd under Missouri');
not('/service-areas/', 'Northland');
const C = { '/deck-builder-overland-park-ks/': ['Planning a new deck or replacing an old one in Overland Park?', 'From our portfolio', 'PVC Deck Replacement, South Kansas City, MO', 'See the South Kansas City deck rebuild'], '/deck-builder-leawood-ks/': ['start with how you move between the house and the yard', 'Cedar-Tone Backyard Deck, Grandview, MO', 'See the Grandview backyard deck'], '/deck-builder-prairie-village-ks/': ['A front porch can be as much a place to sit as a way into the house.', '50-Foot Front Porch Rebuild, Harrisonville, MO', 'See the Harrisonville porch rebuild'] };
const CP = { '/deck-builder-overland-park-ks/': 'pvc-deck-replacement', '/deck-builder-leawood-ks/': 'cedar-tone-backyard-deck', '/deck-builder-prairie-village-ks/': 'front-porch-rebuild' };
for (const [p, list] of Object.entries(C)) {
  for (const s of list) has(p, s); not(p, 'A nearby project'); not(p, 'built in or near'); not(p, 'Where this project was built');
  const n = (page(p).match(new RegExp(`href="/projects/${CP[p]}/"`, 'g')) || []).length; n === 1 ? passes++ : (fails++, console.log(`FAIL ${p} project links ${n} (want 1)`));
}

// ---- About / FAQ / Blog
hasRaw('/about/', '<title>About Bespoke | Bespoke Contracting LLC</title>'); has('/about/', 'Built by Bespoke'); has('/about/', 'Tyler owns and operates Bespoke Contracting'); has('/about/', 'Why Bespoke?'); has('/about/', 'The work you don’t see'); has('/about/', 'Materials that fit the project'); has('/about/', 'expects to graduate in 2029'); has('/about/', 'September 2023'); has('/about/', 'A certificate of insurance is available on request.'); has('/about/', 'In clients’ words'); has('/about/', 'Tell us what you have in mind');
for (const q of ['Attention to detail, impeccable execution, and love for God and carpentry!', 'I highly recommend his service.', 'His outdoor craftsmanship, particularly decks and other construction projects, is outstanding.', 'He meets his commitments and his work is of impeccable quality.', 'Very happy with our new deck and experience.', 'we gladly recommend Tyler and Bespoke.']) has('/about/', q);
not('/about/', 'on every project'); not('/about/', 'Class A'); not('/about/', 'rental house');
order('/about/', ['The work you don’t see', 'Tyler beside a Bespoke builder’s plaque.', 'Materials that fit the project'], 'Tyler photo beside the section'); hasRaw('/about/', 'about-tyler-builders-plaque');
// Privacy (Round 2): actual uses and handlers, no blanket line, no internal note.
for (const s of ['review your request, discuss a ballpark or estimate, communicate with you about your project, and arrange a site visit', 'Netlify', 'Google Workspace']) has('/privacy/', s);
for (const s of ['Webflow', 'Google Analytics', 'CONFIRM']) not('/privacy/', s);
for (const [p, n] of [['/', 'home'], ['/contact/', 'contact'], ['/request-a-ballpark/', 'ballpark']]) { hasRaw(p, `<form class="request" name="${n}" method="POST" data-netlify="true">`); not(p, 'Preview only'); }
not('/privacy/', 'We do not sell or share it'); not('/privacy/', 'CONFIRM final wording'); not('/privacy/', 'basic analytics');
has('/faq/', 'Answers to common questions about planning a deck or outdoor living project with Bespoke.');
const faqQs = ['How much does a new deck cost?', 'What is included in the free ballpark?', 'How long does it take to build a deck?', 'Can you help me visualize the design?', 'How do I get started?', 'What warranty do you offer?', 'Are you insured?', 'What decking materials can I choose?', 'Do you install Trex, TimberTech, or Deckorators?', 'What’s the difference between composite and PVC decking?', 'What framing options are available?', 'What railing options can I choose?', 'Will my project need a permit?', 'Should I repair, resurface, or replace my deck?', 'Do you stain or seal new wood decks?', 'Can I add a roof or pergola later?', 'Where do you work?', 'Can you build an elevated deck or exterior staircase?', 'Do you take on smaller projects?'];
for (const q of faqQs) has('/faq/', q);
const faqCount = (page('/faq/').match(/<details>/g) || []).length; faqCount === 19 ? passes++ : (fails++, console.log('FAIL faq count ' + faqCount));
not('/faq/', 'Who will be on site'); not('/faq/', 'Are you a licensed');
has('/blog/', 'Notes from the Job Site'); has('/blog/', 'Practical advice from Bespoke Contracting'); has('/blog/', 'Bespoke Contracting'); not('/blog/', '2026-10'); not('/blog/', 'Tyler Coffey');
has('/blog/repair-or-replace-your-deck/', 'Is the frame worth keeping?'); has('/blog/repair-or-replace-your-deck/', 'An invited site visit and preliminary ballpark are free.'); not('/blog/repair-or-replace-your-deck/', 'three or more'); not('/blog/repair-or-replace-your-deck/', 'flashlight');
has('/blog/composite-deck-cost-kansas-city/', 'Why two decks with the same square footage can have different prices'); has('/blog/composite-deck-cost-kansas-city/', 'Decking and fasteners'); not('/blog/composite-deck-cost-kansas-city/', 'a third of the budget'); not('/blog/composite-deck-cost-kansas-city/', 'pending');

// ---- Internal links resolve
let broken = 0;
for (const p of all) { const h = page(p); for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) { let t = m[1]; if (t.startsWith('/images/') || t === '/styles.css') { if (!fs.existsSync(path.join(OUT, t))) { broken++; console.log(`BROKEN ${p} → ${t}`); } continue; } if (!t.endsWith('/')) t += '/'; if (!fs.existsSync(path.join(OUT, t, 'index.html'))) { broken++; console.log(`BROKEN ${p} → ${t}`); } } }
broken ? fails++ : passes++;
console.log(`\n${passes} checks passed, ${fails} failed, ${broken} broken links`);
process.exit(fails ? 1 : 0);
