// Content data for the Bespoke Contracting site.
// Source of every string: Tyler Coffey's "Bespoke website changes" PDF, 2026-11-01 (docs/tyler-edits-2026-11-01.txt),
// as amended by his Round 2 PDF and ZIPs of 2026-11-28 (incoming/2026-11-28-tyler-round2/).
// Wording is his, used verbatim. Anything not in those documents carries [CONFIRM].

const site = {
  name: 'Bespoke Contracting LLC',
  shortName: 'Bespoke',
  url: 'https://bespokecontractingllc.com',
  phone: '913-708-4765',
  phoneTel: '+19137084765',
  email: 'tyler@bespokecontractingllc.com',
  owner: 'Tyler',
  slogan: 'Crafted to Endure. Engineered to Impress. Built Bespoke.',
  areaLine: 'Serving the Kansas City metro',
  founded: 'September 2023',
  cta: 'Request a free ballpark',
  submit: 'Send project request',
  afterSubmit: 'Thanks for telling us about your project. We’ll review the details and get back to you about the next step.',
  badges: ['Insured', 'Free ballpark estimates', 'Design & build'],
  warranty: 'We offer one year on general workmanship and five years on structural workmanship for new deck framing. Manufacturer warranties cover materials separately. For repairs, workmanship coverage applies to the new work performed. Full terms are provided in the written project agreement.',
  description: 'Bespoke is a Kansas City outdoor living design-build company. We work with you on the layout and materials for your deck, porch, or pergola, then build it.',
  gbpUrl: 'https://maps.app.goo.gl/griE3bqvJVq4U5jV8',
  // Preview forms are not wired to email; delivery is built in Webflow at launch (decision 2026-12-11).
  formsLive: false,
  formsPreviewNote: 'Preview only: this form is not connected yet. Requests will go to Tyler by email once the site moves to Webflow.',
};

const serviceAreas = {
  johnson: ['Mission Hills', 'Leawood', 'Prairie Village', 'Overland Park', 'Olathe', 'Shawnee'],
  kcmo: ['Brookside', 'Ward Parkway', 'Sunset Hill', 'Country Club District'],
  otherMo: ['Grandview', 'Parkville', 'Loch Lloyd'], // Grandview added per Round 2 PDF
};

// Exact review excerpts and attributions (About section of Tyler's handoff). Use the same wording wherever repeated.
const testimonials = [
  { id: 'porch', name: 'Homeowner', role: 'Porch reconstruction client', quote: 'Attention to detail, impeccable execution, and love for God and carpentry!' },
  { id: 'sharon', name: 'Sharon Jeffus', role: 'Cabin repair client', quote: 'I highly recommend his service.' },
  { id: 'chaim', name: 'Chaim White', role: 'Home and small business owner', quote: 'His outdoor craftsmanship, particularly decks and other construction projects, is outstanding.' },
  { id: 'alisa', name: 'Alisa Kartch', role: 'Executive Director, BIAV', quote: 'He meets his commitments and his work is of impeccable quality.' },
  { id: 'caleb', name: 'Caleb', role: 'Backyard deck client', quote: 'Very happy with our new deck and experience.' },
  { id: 'johns', name: 'Dr. Timothy and Janet Johns', role: 'Three-story staircase client', quote: 'For homeowners who appreciate custom work, careful craftsmanship, and a collaborative relationship, we gladly recommend Tyler and Bespoke.' },
  // Round 2 porch ZIP, review.txt: exact words; Tyler asked to credit it to Seth P.
  { id: 'seth', name: 'Seth P.', role: 'Front porch client, Google review', quote: 'The front porch is awesome. Tyler worked with us from concept through final details including a few scope changes. His workmanship and attention to detail is top notch. Would definitely recommend!' },
];

// Deck add-on cards. Order and photos from Tyler's deck-feature ZIP (START-HERE.txt, 2026-11-28).
// Stock photos (Pexels/Unsplash, free licenses) carry no "Design example" label: Tyler, 2026-11-28 21:07 email.
// Text marked "adapted" was built from Tyler's own wording elsewhere on the site; flagged to him for review.
const optionalFeatures = [
  { name: 'Built-in seating', text: 'A bench along the edge leaves the middle of the deck open for the table and chairs.', img: 'feature-built-in-seating', alt: 'Wooden bench built along the edge of a deck' },
  { name: 'Dry space below', text: 'An under-deck drainage system can give you a sheltered spot for a table or a few chairs.', img: 'feature-dry-space-below', alt: 'A concrete patio with a bench beneath an elevated wood deck' },
  { name: 'Shade & shelter', text: 'Open pergolas provide shade; a solid roof provides rain protection.', img: 'feature-shade-pergola', alt: 'Wood pergola over a backyard patio' }, // Covered Decks page wording
  { name: 'Lighting', text: 'Light the treads so the way back to the house is easy to see after sunset, or hang string lights over the seating area.', img: 'feature-string-lighting', alt: 'String lights hanging from a wood-beam structure' }, // adapted
  { name: 'Decking patterns & borders', text: 'A picture-frame border finishes the edge of the deck, and a divider board can draw a line from the door to the steps.', img: 'feature-decking-border', alt: 'Mitered picture-frame border on a PVC deck and stairs, South Kansas City' }, // adapted
  { name: 'Privacy screens', text: 'Screen the seating area from a neighbor’s window while leaving the yard side open.', img: 'feature-privacy-screen', alt: 'Vertical wood privacy screen behind an outdoor dining table' },
  { name: 'Deck skirting', text: 'Lattice, slats, or solid panels hide the framing beneath a raised deck.', img: 'slat-skirting-porch-horizontal-slats', alt: 'Horizontal wood slats wrap around the porch corner beneath the trim and decking' }, // "slats" added to match the photo
  { name: 'Drink rails', text: 'A wide rail cap gives you somewhere to set a glass without adding another table.', img: 'feature-drink-rail-cap', alt: 'Wide rail cap on a black aluminum deck railing, South Kansas City' },
  { name: 'Ponds & waterfalls', text: 'Bring the sound of running water close enough to hear from your favorite seat.', img: 'backyard-koi-pond-waterfall', alt: 'Small backyard koi pond with a stone waterfall' },
];

// Projects. `group`: 'showcase' | 'outdoor'. `published:false` keeps a draft out of the build.
const projects = [
  {
    slug: 'three-story-exterior-staircase',
    name: 'Three-Story Staircase',
    location: 'Midtown, Kansas City, MO',
    group: 'showcase',
    types: ['custom-decks', 'composite-pvc-decks'],
    // Round 2: banner line from the edits PDF; story, photos and order from the Midtown staircase ZIP (replaces earlier notes).
    summary: 'A new exterior staircase connects a Midtown driveway to a third-story loft about 30 feet above it.',
    story: '',
    blocks: [
      { side: { img: 'three-story-staircase-lead-full-height', alt: 'The finished three-story staircase at full height, from the rear driveway to the upper deck rail' },
        html: '<p>Getting to this third-story loft used to mean climbing a rusted steel spiral staircase from the rear driveway. The owner needed a new way up for loft guests and a way to reach the back door of the two-story rental below.</p>' },
      { h2: 'The old route', cols: 1, narrow: true, figs: [
        { img: 'three-story-staircase-before-original-steel-spiral', alt: 'The original rusted steel spiral staircase rising from the rear driveway to the loft', caption: 'Before: the original steel spiral from the driveway to the loft.' } ] },
      { h2: 'Watch it go up', html: '<p>The owner hired a civil engineer to design the replacement. Working from that design, we cut through the concrete driveway for the footings and started the frame through the winter. The first flight brings you to the back door. From there, the stairs turn from landing to landing until you reach the loft and a Trex deck about 30 feet above the driveway.</p>', cols: 4, ratio: '3/4', figs: [
        { img: 'three-story-staircase-progress-01-concrete-piers', alt: 'New concrete piers in the rear driveway, with the small loft landing visible above the scaffold', caption: '1. Concrete piers' },
        { img: 'three-story-staircase-progress-02-posts-and-beams', alt: 'The first level of beams and tall posts stand beside the house, with snow around the piers', caption: '2. Posts and beams' },
        { img: 'three-story-staircase-progress-03-flights-and-landings', alt: 'Open framing shows where the stair flights turn from one landing to the next', caption: '3. Flights and landings' },
        { img: 'three-story-staircase-progress-04-finished-staircase', alt: 'From the same side of the driveway, the completed flights lead to the upper deck', caption: '4. Finished staircase' } ] },
      { h2: 'Walk the finished route', html: '<p>The neighborhood looks different from up there. We topped the black aluminum railing with a wide drink rail so guests have a spot to set a glass. Down below, we capped the doubled beams with deck boards to give the owner ledges for planters.</p>', cols: 2, figs: [
        { img: 'three-story-staircase-driveway-entrance', alt: 'The first flight of stairs rising from the rear driveway, with a mat at the bottom tread', caption: 'The first flight from the rear driveway.' },
        { img: 'three-story-staircase-loft-door-approach', alt: 'The last short flight leading to the loft door and the upper deck', caption: 'The last short flight, the loft door and the upper deck.' },
        { img: 'three-story-staircase-upper-deck-outlook', alt: 'The completed upper deck with black aluminum railing and a view over the neighborhood', caption: 'The completed upper deck and the neighborhood outlook.' },
        { img: 'three-story-staircase-looking-down-center', alt: 'Looking straight down through the center of the turning staircase', caption: 'Looking straight down through the center of the staircase.' } ] },
      { h2: 'How it got its name', html: '<p>The owner called it his “Stairway to Heaven” long before we set the last tread. After six months of hearing him say it, I wanted that name to stay when we packed up our tools. My mentor Scott and I had a bronze plaque made and gave it to him over dinner with our families. Now his words welcome you at the foot of the tower.</p>',
        narrow: true, cols: 1,
        // Scott okayed his photo (Elijah, 2026-12-11); Tyler's note: with Scott's okay, use this photo and caption.
        figs: [{ img: 'three-story-staircase-scott-with-nameplate', alt: 'Tyler’s mentor Scott reaching up to line up the bronze Stairway to Heaven nameplate on the beam at the foot of the staircase', caption: 'My mentor Scott lining up the bronze nameplate at the entrance.' }] },
    ],
    materials: ['Pressure-treated framing with joist tape', 'Trex decking', 'Black aluminum railings and wood posts', 'Metal caps with solar lights on selected posts'],
    testimonial: 'johns',
    hero: 'three-story-staircase-finished-full-height',
    heroAlt: 'Finished three-story exterior staircase at full height, Midtown Kansas City',
    gallery: [],
  },
  {
    slug: 'pvc-deck-replacement',
    name: 'PVC Deck Replacement',
    location: 'South Kansas City, MO',
    group: 'showcase',
    types: ['deck-replacement', 'composite-pvc-decks'],
    summary: 'Folded PVC treads give the new stairs a waterfall edge.', // Round 2 banner
    story: `
<p>We removed the entire wood deck and stairs at this South Kansas City home, along with the old concrete stair landing and post footings. We built a new pressure-treated frame, taped the tops of the joists, and laid cellular PVC decking with a mitered picture-frame border. PVC fascia finishes the perimeter beneath the black aluminum railing.</p>
<p>The main stairs have a waterfall edge. We cut a V-groove in the PVC, then heated and folded the board so the tread wraps down over the front of each step. A larger concrete landing meets the stairs at yard level.</p>
<p>Partway through the build, the homeowner asked for a second set of steps at the garage door. We cut an opening in the decking and fitted the steps there for direct access between the garage and the deck.</p>`,
    materials: ['Pressure-treated framing with joist tape', 'Cellular PVC decking and fascia', 'Black aluminum railing', 'Concrete stair landing'],
    hero: 'pvc-deck-replacement-finished-deck-railing-stairs',
    heroAlt: 'Finished cellular PVC deck with black aluminum railing and main stairs, South Kansas City',
    gallery: [
      { phase: 'Before', img: 'pvc-deck-replacement-before-old-wood-deck', alt: 'Old wood deck before removal', caption: 'Old wood deck.' },
      { phase: 'Before', img: 'pvc-deck-replacement-before-original-stairs', alt: 'Original wood stairs and railing before removal', caption: 'Original stairs and rail.' },
      { phase: 'After', img: 'pvc-deck-replacement-finished-stairs-straight-on', alt: 'Straight-on view of the finished PVC stairs and aluminum railing', caption: 'Finished stairs.' },
      { phase: 'After', img: 'pvc-deck-replacement-overhead-layout', alt: 'Overhead view of the finished deck layout', caption: 'Overhead layout.' },
      { phase: 'After', img: 'pvc-deck-replacement-surface-picture-frame-border', alt: 'PVC deck surface with mitered picture-frame border', caption: 'Surface and border.' },
      { phase: 'After', img: 'pvc-deck-replacement-dog-on-stairs', alt: 'Dog standing on the finished deck stairs', caption: 'Dog approved.' },
    ],
  },
  {
    slug: 'front-porch-rebuild',
    name: '50-Foot Front Porch Rebuild',
    location: 'Harrisonville, MO',
    group: 'showcase',
    types: ['deck-repair', 'covered-decks-porches', 'deck-replacement'],
    summary: 'We rebuilt the frame under this 50-foot porch and saved the original boards that were still sound.', // Round 2 banner
    story: `
<p>The homeowners wanted to keep the open porch that runs the full length of their home. Much of the original 2×6 decking was still sound, but the front beam had rotted and split. Sections of the porch rested on loose blocks and stacked stones, and the front edge sagged toward the yard.</p>
<p>We shored the porch, poured new concrete footings, and rebuilt the entire frame beneath the decking, including a doubled front beam and new outer joists. We trimmed the damaged ends from the boards we could keep and finished the edge with a picture-frame border. New 6×6 cedar posts wrapped in cedar trim support the existing roof.</p>
<p>Wide box steps with deep treads and low risers replaced the narrow stairs. We shaped stair rails from locally milled cedar, giving the owners a handhold at the entrance while leaving the rest of the porch open. At the top step, a small curve blends the deeper porch overhang into the shorter stair nosing.</p>`,
    materials: ['Concrete footings', 'Wood framing with joist tape', 'Retained original 2×6 decking', '6×6 cedar porch posts with cedar trim', 'Locally milled cedar stair rails'],
    testimonial: 'porch',
    hero: 'front-porch-rebuild-finished-wide',
    heroAlt: 'Wide view of the finished 50-foot front porch with new cedar posts under the existing roof, Harrisonville',
    gallery: [
      { phase: 'Before', img: 'front-porch-rebuild-before-wide', alt: 'Wide photo of the original porch before the rebuild', caption: 'Original porch.' },
      { phase: 'Before', img: 'front-porch-rebuild-before-damaged-framing', alt: 'Damaged porch framing resting on loose blocks', caption: 'Damaged framing.' },
      { phase: 'Before', img: 'front-porch-rebuild-before-front-edge', alt: 'Sagging front edge of the original porch', caption: 'Front edge before.' },
      { phase: 'After', img: 'front-porch-rebuild-after-far-end', alt: 'Far-end view of the rebuilt porch', caption: 'Far-end view.' },
      { phase: 'After', img: 'front-porch-rebuild-after-entry-cedar-rails', alt: 'Finished entry with wide box steps and cedar stair rails', caption: 'Finished entry and cedar rails.' },
      { phase: 'After', img: 'front-porch-rebuild-after-porch-depth-posts', alt: 'Porch depth and new cedar posts', caption: 'Porch depth and new posts.' },
    ],
  },
  {
    slug: 'cedar-tone-backyard-deck',
    name: 'Cedar-Tone Backyard Deck',
    location: 'Grandview, MO',
    group: 'showcase',
    types: ['custom-decks', 'covered-decks-porches'],
    summary: 'We designed this low cedar-tone deck with the homeowner in 3D, making room for three stairways and a future roof over the seating area.',
    story: `
<p>The old patio had cracked and settled toward the house, leaving rainwater to collect against the foundation. We removed the slab, brought in soil to slope the ground away from the house, and laid gravel underneath the new deck.</p>
<p>The sliding door sits low, so we set the main beam directly on concrete footings. An offset board in the cedar-tone pressure-treated decking draws a line from the door to the six-foot-wide backyard steps. That leaves the seating area to one side, where two extra footings and tall posts are in place for the proposed roof.</p>
<p>A second stair gives access from the side yard. A third meets the existing basement stairs, where we repoured the broken top step and added a landing. A glass panel set into the deck lets daylight reach the basement window.</p>`,
    materials: ['Cedar-tone pressure-treated wood', 'Joist tape', 'Concrete footings and stair landings', 'Glass window-well panel'],
    testimonial: 'caleb',
    hero: 'cedar-tone-deck-completed-main-stairs',
    heroAlt: 'Completed cedar-tone deck and six-foot-wide main stairs, Grandview',
    heroLabel: 'Completed deck',
    gallery: [
      { phase: 'Before', img: 'cedar-tone-deck-before-cracked-patio', alt: 'Original cracked concrete patio before the deck', caption: 'Original cracked concrete patio.' },
      { phase: 'Progress', img: 'cedar-tone-deck-progress-gravel-site-prep', alt: 'Gravel and site preparation after the patio was removed', caption: 'Post-demolition gravel and site preparation.' },
      { phase: 'Progress', img: 'cedar-tone-deck-progress-side-stair-landing-forms', alt: 'Forms for the side-stair landing', caption: 'Side-stair landing forms.' },
      { phase: 'Progress', img: 'cedar-tone-deck-progress-open-framing', alt: 'Open deck framing', caption: 'Open deck framing.' },
      { phase: 'Progress', img: 'cedar-tone-deck-progress-main-stair-framing', alt: 'Framing for the broad main stair', caption: 'Main stair framing.' },
      { phase: 'After', img: 'cedar-tone-deck-second-overview', alt: 'Second overview of the completed deck', caption: 'Completed deck.' },
      { phase: 'After', img: 'cedar-tone-deck-divider-board-window-well-panel', alt: 'Offset divider board and glass window-well panel in the deck', caption: 'Divider board and window-well panel.' },
      { phase: 'After', img: 'cedar-tone-deck-after-side-yard-steps', alt: 'Narrower side-yard steps', caption: 'Side-yard steps.' },
      { phase: 'Design concept', img: 'cedar-tone-deck-proposed-roof-concept-and-completed-deck', alt: 'Upper image: proposed roof design concept. Lower image: the completed, uncovered deck.', caption: 'Top: Proposed roof — design concept. Bottom: Completed deck.', full: true },
    ],
  },
  {
    // Round 2 porch ZIP (2026-11-28). Separate job from the 50-Foot Front Porch Rebuild. City not supplied yet.
    slug: 'front-porch-with-slat-skirting',
    name: 'Front Porch with Custom Slat Skirting',
    location: '[CONFIRM city]',
    group: 'showcase',
    types: ['covered-decks-porches', 'custom-decks'],
    summary: 'A low front porch in pressure-treated Southern yellow pine, finished with horizontal slat skirting.', // banner line written from Tyler's facts [flagged to Tyler]
    story: '',
    blocks: [
      { side: { img: 'slat-skirting-porch-view-from-driveway-steps', alt: 'View up the stone steps from the driveway toward the low front porch, with two rocking chairs above horizontal pine skirting' },
        html: '<p>The homeowners wanted an affordable front porch where they could sit in their rocking chairs and wave to neighbors walking by. We built it low to the ground in pressure-treated Southern yellow pine. Leaving the street-facing edge open, without a railing or a run of stairs, kept the porch from taking over the front yard.</p>' },
      { h2: 'Before and after', cols: 2, figs: [
        { img: 'slat-skirting-porch-before-front-entry', alt: 'The front of the house before the new porch, with the original concrete entry steps', caption: 'Before: the original concrete entry steps.' },
        { img: 'slat-skirting-porch-after-front-entry', alt: 'Straight-on view of the completed front porch with two black rocking chairs', caption: 'After: the new wood porch and box step. The concrete entry steps and gabled roof were already there.' } ] },
      { h2: 'The details', html: '<p>Horizontal pine slats give the porch a finished face from the sidewalk. The narrow gaps let air circulate underneath while helping keep animals out of the space below. At the entry, a new wood box step meets the original concrete steps. We carried the porch’s picture-frame border onto the tread to tie the two levels together.</p>', cols: 3, figs: [
        { img: 'slat-skirting-porch-progress-joist-tape', alt: 'Black joist tape runs along the tops of the exposed porch joists beside the original concrete steps', caption: 'Before the decking went down, we taped the tops of the joists to help keep moisture out of the framing. That gives the homeowners a better chance of keeping the frame if they ever replace the deck boards.' },
        { img: 'slat-skirting-porch-finished-layout', alt: 'Elevated view of the porch showing the divider board and the picture-frame border continuing onto the box step at the concrete entry', caption: 'The picture-frame border continues onto the new box step.' },
        { img: 'slat-skirting-porch-horizontal-slats', alt: 'Horizontal wood slats wrap around the porch corner beneath the trim and decking', caption: 'Horizontal slat skirting at the porch corner.' } ] },
    ],
    materials: ['1×6 pressure-treated Southern yellow pine decking with CAMO DRIVE hidden fasteners', 'Joist tape on the tops of the pressure-treated joists', 'Decorative black button-head screws through the step tread and the top band of the skirting', 'Natural, unstained pine for now; staining and sealing are planned for spring'],
    testimonial: 'seth',
    hero: 'slat-skirting-porch-lead',
    heroAlt: 'A low wood front porch with two rocking chairs and a walkway leading to the front door',
    gallery: [],
  },
  {
    slug: 'ground-level-deck-firepit',
    name: 'Ground-Level Platform Deck',
    location: 'Kansas City metro',
    group: 'outdoor',
    published: false, // Tyler, 2026-11-01: unpublish; keep as private draft. Bespoke built the wood platform, not the existing brick fire pit.
    types: ['outdoor-living'],
    summary: 'A low-cost ground-level wood platform deck.',
    story: '<p>Private draft.</p>',
    materials: [],
    hero: 'backyard-koi-pond-waterfall',
    heroAlt: '',
    gallery: [],
  },
  {
    slug: 'backyard-koi-pond-waterfall',
    name: 'Backyard Koi Pond & Waterfall',
    location: 'Kansas City metro',
    group: 'outdoor',
    types: ['outdoor-living'],
    summary: 'A stone waterfall brings moving water to a small backyard koi pond.',
    story: '<p>We lined the basin, set natural stone along the water’s edge, and installed a pump to recirculate water over the falls. A pond like this can stand on its own or be planned alongside a deck or patio.</p>',
    materials: ['Pond liner', 'Natural stone', 'Pond pump'],
    hero: 'backyard-koi-pond-waterfall',
    heroAlt: 'Small backyard koi pond with natural stone edging and a waterfall',
    gallery: [],
  },
  {
    slug: 'cabin-storm-repair-and-mural',
    name: 'Cabin Entry Repair & Sunflower Mural',
    location: 'Montauk',
    group: 'outdoor',
    types: ['deck-repair', 'outdoor-living'],
    summary: 'A repaired cabin entrance and a hand-painted sunflower mural.',
    story: `
<p>Storm damage and rot had weakened the cabin entry. We repaired a damaged floor joist by sistering new framing alongside it. We replaced the affected siding, flashed the connection, and installed a new ledger for the pressure-treated porch and stairs.</p>
<p>At the owner’s request, an artist hand-painted sunflowers across the cabin wall.</p>`,
    materials: ['Pressure-treated pine', 'Flashing', 'Exterior mural'],
    testimonial: 'sharon',
    hero: 'cabin-sunflower-mural',
    heroAlt: 'Hand-painted sunflower mural on the cabin wall',
    gallery: [
      { phase: 'Before', img: 'cabin-entry-before-repairs', alt: 'Cabin entry and original steps before repairs', caption: 'Cabin entry before repairs.' },
      { phase: 'Progress', img: 'cabin-entry-flashing-ledger-progress', alt: 'New flashing and ledger at the cabin entrance after the floor-joist repair', caption: 'Flashing and ledger at the cabin entrance.' },
      { phase: 'After', img: 'cabin-entry-steps-handrail-after', alt: 'Entry steps and handrail back in place after the framing repair', caption: 'Entry steps and handrail after the framing repair.' },
      { phase: 'After', img: 'cabin-sunflower-mural', alt: 'Hand-painted sunflower mural on the cabin wall', caption: 'Hand-painted sunflower mural on the cabin wall.' },
    ],
  },
  {
    slug: 'historic-stone-wall-repair',
    name: 'Historic Limestone Wall Repair & Site Clearing',
    location: 'Kansas City, MO',
    group: 'outdoor',
    types: ['outdoor-living'],
    summary: 'Limestone repair and hillside clearing for a planned retaining wall extension.',
    story: '<p>We rebuilt a collapsed section of the existing limestone wall. On the same site, we removed trees and mulched the hillside to prepare the ground for a planned retaining wall extension.</p>',
    materials: ['Historic limestone', 'Mortar'],
    testimonial: 'alisa',
    testimonialHeading: 'From the client',
    hero: 'limestone-wall-after-rebuilt',
    heroAlt: 'Rebuilt section of the historic limestone wall',
    gallery: [
      { phase: 'Before', img: 'limestone-wall-before-collapsed', alt: 'Collapsed section of the limestone wall', caption: 'Collapsed wall section.' },
      { phase: 'After', img: 'limestone-wall-after-rebuilt', alt: 'The matching rebuilt wall section', caption: 'Rebuilt wall section.' },
      { phase: 'Site clearing', img: 'site-clearing-before-and-after', alt: 'Roadside hillside before and after tree clearing and mulching', caption: 'Site before and after clearing.', full: true },
    ],
  },
];

// Services, in Tyler's order. `faqs` are ids from the FAQ list; `extraFaq` is the service-specific question.
const services = [
  {
    slug: 'custom-decks',
    nav: 'Custom Decks',
    card: 'Plan a deck around where you want to sit, how you’ll get to the yard, and what you want to see.',
    metaTitle: 'Custom Deck Builder in Kansas City | Bespoke Contracting',
    metaDesc: 'We design and build decks and porches across the Kansas City metro. Compare decking and railings, place the stairs, and plan the cover with Bespoke. Request a free ballpark.',
    h1: 'Custom Deck Builder in Kansas City',
    intro: 'We design and build decks and porches across the Kansas City metro. The layout starts with where you want to step outside, how you’ll use the space, and how it connects to the rest of your yard.',
    hero: 'cedar-tone-deck-completed-main-stairs',
    heroAlt: 'Completed cedar-tone backyard deck built by Bespoke, Grandview, Missouri',
    body: `
<h2>Make the deck your own</h2>
<div class="grid grid-3">
<div><h3>Decking</h3><p>Choose from pressure-treated pine, cedar, hardwoods such as ipe, composite, PVC, or aluminum. We’ll help you compare appearance, upkeep, and cost.</p></div>
<div><h3>Stairs and railings</h3><p>Place the stairs where they give you the best access. Railing options include all-wood and all-aluminum systems, steel, vinyl, composite, and custom ironwork, including cast-iron details. Cable or glass infill can keep a view open.</p></div>
<div><h3>Cover and finishing touches</h3><p>A roof, pergola, or screened porch can be part of the initial build. Built-in seating, lighting, a drink rail, or skirting can help finish the space.</p></div>
</div>
<p><a class="btn btn-dark" href="/composite-pvc-decks/">Compare decking and railings</a></p>
<h2>Decks and porches we build</h2>
<p>A front porch facing the street, a side deck off a bedroom or sunroom, or a backyard deck with room to gather are all possibilities. The layout can sit low to the yard, rise to an upper floor, or connect several levels. We’ll work from your home and your ideas.</p>
<h2>How the process works</h2>
<ol class="steps">
<li><strong>Site visit and free ballpark.</strong> Send us a few details about your project. If it looks like a fit, we’ll invite you to a free site visit to walk the space and discuss a preliminary price range.</li>
<li><strong>Design and detailed estimate.</strong> Design work and detailed estimates are paid services. We agree on the scope and fee before starting each one. For a new custom deck, we work through the layout and material choices with you in a 3D model.</li>
<li><strong>Approve the plans and prepare the site.</strong> Once you approve the design, we put the construction scope and price in writing. After the construction contract is signed, we coordinate any required permits, order materials, and get the crew and site ready for the build.</li>
<li><strong>Build and finish.</strong> We build the framing, install the decking and agreed features, then walk the finished project with you. Your proposal spells out any staining or sealing and when it will be done.</li>
</ol>`,
    projects: ['three-story-exterior-staircase', 'cedar-tone-backyard-deck'],
    faqs: ['cost', 'how-long', 'permit', 'warranty'],
    ctaHead: 'Let’s plan your outdoor space',
    ctaText: 'Request a free ballpark to discuss your ideas, an initial budget range, and the next steps. Call or text 913-708-4765.',
    schemaName: 'Custom Deck Construction',
  },
  {
    slug: 'covered-decks-porches',
    nav: 'Covered Decks, Pergolas & Porches',
    card: 'Choose the filtered shade of a pergola, shelter under a roof, or a screened spot for dinner.',
    metaTitle: 'Covered Decks, Pergolas & Porches in Kansas City | Bespoke Contracting',
    metaDesc: 'Covered decks, porches, screened spaces, and pergolas across the Kansas City metro. Bespoke helps plan the style, materials, and details around your home.',
    h1: 'Covered Decks, Pergolas & Porches',
    intro: 'Do you want shade at dinner, a dry place to sit when it rains, or a screened porch for summer evenings? That helps us narrow down the right cover.', // Round 2 opening
    hero: 'front-porch-rebuild-finished-wide',
    heroAlt: 'Rebuilt full-length front porch with new cedar posts under the existing roof, Harrisonville, Missouri',
    body: `
<h2>Shade, shelter, and more ways to enjoy the outdoors</h2>
<p>Explore options for shade, rain protection, and privacy, with the design coordinated with your home and the supporting structure.</p>
<div class="grid grid-2">
<div><h3>Covered decks</h3><p>Attached or freestanding covers with roof styles such as shed or gable. Explore asphalt shingles, metal roofing, or translucent polycarbonate panels where appropriate for the selected design.</p></div>
<div><h3>Porches</h3><p>New porch construction, including full-length layouts planned around the home.</p></div>
<div><h3>Screened spaces</h3><p>Screened porches and seating areas that help reduce insects while allowing airflow. Enclosed-room additions are assessed as a separate project.</p></div>
<div><h3>Pergolas</h3><p>Wood or metal structures for filtered shade, with options for string lighting or climbing plants. Open pergolas provide shade; a solid roof provides rain protection.</p></div>
<div><h3>Finishing details</h3><p>Privacy walls, lighting, and built-in seating can make a covered space more comfortable. Skirting or lattice can screen the framing below.</p></div>
</div>`, // Round 2: later additions live in the FAQ only
    projects: ['front-porch-rebuild', 'cedar-tone-backyard-deck'],
    extraFaq: { q: 'What affects the cost of a covered deck, porch, or pergola?', a: 'Cost depends on the size, roof or shade structure, materials, screening, site conditions, and any changes needed to the supporting structure. We discuss your options and an initial ballpark budget during the consultation. If you want a detailed estimate, we agree on the estimating fee and scope before preparing it.' },
    faqs: ['roof-later', 'visualize', 'permit'],
    ctaHead: 'Let’s plan your shaded outdoor space',
    ctaText: 'Tell us how you want to use the space. We\'ll explore suitable shade or shelter options and discuss the next steps and an initial ballpark budget.',
    schemaName: 'Covered Decks, Porches and Pergolas',
  },
  {
    slug: 'outdoor-living',
    nav: 'Outdoor Living',
    card: 'Connect a patio, walkway, or water feature to the rest of your yard.',
    metaTitle: 'Outdoor Living Contractor Kansas City | Bespoke',
    metaDesc: 'Bespoke creates outdoor spaces for gathering, cooking, relaxing, and enjoying your yard: pavilions, outdoor kitchens, patios, ponds, fire features, fencing, and retaining walls.',
    h1: 'Outdoor Living Spaces in Kansas City',
    intro: 'Bespoke Contracting creates outdoor spaces for gathering, cooking, relaxing, and enjoying your yard. Whether you are starting with a patio, porch, deck, or an open space, we help bring the layout, materials, and features together around your home and how you want to use it.',
    hero: 'backyard-koi-pond-waterfall',
    heroAlt: 'Backyard koi pond with a stone waterfall built by Bespoke',
    body: `
<h2>Ways to shape your outdoor space</h2>
<div class="grid grid-2">
<div><h3>Pavilions, gazebos, and screened spaces</h3><p>Covered or screened gathering areas planned around the way you want to spend time outdoors.</p></div>
<div><h3>Outdoor kitchens and grill islands</h3><p>Cooking and serving spaces with a layout and finishes suited to your home and plans.</p></div>
<div><h3>Patios and walkways</h3><p>Stone or paver patios create seating areas at yard level. Walkways can connect them to the house, a deck, or another part of the yard.</p></div>
<div><h3>Ponds and water features</h3><p>A stone waterfall or a small koi pond can be a project on its own or part of a larger outdoor space.</p></div>
<div><h3>Firepit gathering areas and platform decks</h3><p>Seating and gathering spaces arranged around a fire feature, with materials and layout chosen for the project.</p></div>
<div><h3>Fencing and gates</h3><p>A fence can give a patio privacy. A gate can give you an easier way in from the driveway or yard.</p></div>
<div><h3>Retaining walls and stone wall repair</h3><p>Changes to the landscape and repairs to existing walls, based on the site and condition of the structure.</p></div>
<div><h3>Optional custom outdoor murals</h3><p>A custom mural can be designed as part of a larger outdoor project.</p></div>
</div>`,
    projects: ['backyard-koi-pond-waterfall', 'cabin-storm-repair-and-mural', 'historic-stone-wall-repair'],
    faqs: ['ballpark', 'visualize', 'where'],
    ctaHead: 'Let’s plan your outdoor space',
    ctaText: 'Tell us what you would like to create. We\'ll discuss the space, your priorities, an initial ballpark budget, and the next steps.',
    schemaName: 'Outdoor Living Construction',
  },
  {
    slug: 'composite-pvc-decks',
    nav: 'Materials & Railings',
    card: 'Compare surfaces and railings by look, upkeep, cost, and the view from your seat.',
    metaTitle: 'Decking & Railing Options in Kansas City | Bespoke Contracting',
    metaDesc: 'Compare decking and railing options by look, upkeep, and cost. Pressure-treated, cedar, ipe, composite, PVC, aluminum; wood, aluminum, steel, cable, and glass railings.',
    h1: 'Decking & Railing Options',
    intro: 'Explore decking and railing options that suit your home, your budget, and the way you want to use the space. Bespoke helps you compare appearance, upkeep, and cost, then brings the details together in a practical plan for your project.',
    hero: 'pvc-deck-replacement-surface-picture-frame-border',
    heroAlt: 'Cellular PVC decking with a mitered picture-frame border and black aluminum railing',
    body: `
<h2>Compare decking materials</h2>
<p>There is no single best decking material for every project. Compare the look, care requirements, and upfront cost, then narrow the choices around your priorities. We can discuss product lines from Trex, TimberTech, and Deckorators alongside other suitable options.</p>
<p class="table-q">Start with the upkeep: do you want real wood, or a surface that doesn’t need regular staining?</p>
<div class="table-wrap"><table class="compare">
<thead><tr><th>Decking material</th><th>Look and typical fit</th><th>Routine care</th><th>Main tradeoff</th><th>What affects material cost</th></tr></thead>
<tbody>
<tr><td data-l="Material">Pressure-treated pine</td><td data-l="Look and typical fit">Natural wood grain; a practical choice for a tighter budget</td><td data-l="Routine care">Clean and inspect; renew the protective finish as needed</td><td data-l="Main tradeoff">More ongoing finishing and weathering upkeep</td><td data-l="What affects material cost">Board size, grade, and finish</td></tr>
<tr><td data-l="Material">Cedar</td><td data-l="Look and typical fit">Warm natural wood for a traditional outdoor space</td><td data-l="Routine care">Clean; maintain the finish or allow natural weathering</td><td data-l="Main tradeoff">Color changes outdoors; care is still needed when unfinished</td><td data-l="What affects material cost">Grade, board length, and finish</td></tr>
<tr><td data-l="Material">Ipe</td><td data-l="Look and typical fit">Rich, dense hardwood with a premium natural appearance</td><td data-l="Routine care">Clean; oil to retain brown color or allow a gray patina</td><td data-l="Main tradeoff">Higher initial cost; retaining the original color takes care</td><td data-l="What affects material cost">Board size, length, and availability</td></tr>
<tr><td data-l="Material">Composite</td><td data-l="Look and typical fit">Wood-look colors and textures across many collections</td><td data-l="Routine care">Clean according to product instructions</td><td data-l="Main tradeoff">Price, heat response, and performance vary by product</td><td data-l="What affects material cost">Product collection and board profile</td></tr>
<tr><td data-l="Material">PVC</td><td data-l="Look and typical fit">Wood-look or contemporary finishes; wood-free decking</td><td data-l="Routine care">Routine cleaning without regular wood-style refinishing</td><td data-l="Main tradeoff">Compare the actual product, color, and initial cost</td><td data-l="What affects material cost">Product line, color, and profile</td></tr>
<tr><td data-l="Material">Aluminum</td><td data-l="Look and typical fit">Coated metal finish; an alternative to wood and wood-look boards</td><td data-l="Routine care">Routine cleaning and coating care</td><td data-l="Main tradeoff">Appearance, detailing, availability, and price depend on the system</td><td data-l="What affects material cost">Panel system, finish, and detailing</td></tr>
</tbody></table></div>
<p>Surface materials are only part of the project price. Framing, railings, stairs, and labor also affect the total. For a sunny location, compare individual products and colors: surface temperatures can vary.</p>
<h2>Why the frame still matters</h2>
<p>Before the decking goes down, we recommend covering the tops of the wood joists with joist tape. It helps limit water entry around the decking fasteners. We also plan the flashing and drainage to suit the way the deck meets the house.</p>
<h2>Railing to suit your space</h2>
<p>Railing helps define the look of your deck. Explore natural wood, slim metal profiles, traditional composite or vinyl styles, and cable or glass options that keep the view open. Lighting, drink rails, and custom details can help complete the design. We review the chosen system, installation requirements, and budget together.</p>
<p class="table-q">Start with the view: do you want an open sightline, or a more traditional railing?</p>
<div class="table-wrap"><table class="compare">
<thead><tr><th>Railing option</th><th>Look and typical fit</th><th>Routine care</th><th>Main tradeoff</th><th>What affects material cost</th></tr></thead>
<tbody>
<tr><td data-l="Railing">Wood</td><td data-l="Look and typical fit">Natural, traditional, and adaptable to custom details</td><td data-l="Routine care">Cleaning and periodic finishing</td><td data-l="Main tradeoff">Upkeep and price depend on wood species and design</td><td data-l="What affects material cost">Wood species and amount of custom work</td></tr>
<tr><td data-l="Railing">Aluminum</td><td data-l="Look and typical fit">Slim profiles with contemporary or traditional styles</td><td data-l="Routine care">Cleaning and finish inspections</td><td data-l="Main tradeoff">Colors and profiles depend on the product line</td><td data-l="What affects material cost">Rail system, finish, and post spacing</td></tr>
<tr><td data-l="Railing">Steel</td><td data-l="Look and typical fit">Slender metal pickets or a more substantial metal design</td><td data-l="Routine care">Clean; inspect the coating and maintain it as specified</td><td data-l="Main tradeoff">Finish and fabrication method affect upkeep and price</td><td data-l="What affects material cost">Prefabricated or custom fabrication, plus finish</td></tr>
<tr><td data-l="Railing">Wrought iron / ornamental metal</td><td data-l="Look and typical fit">Decorative patterns and individually designed details</td><td data-l="Routine care">Care for the selected metal and protective finish</td><td data-l="Main tradeoff">Custom fabrication and finish maintenance</td><td data-l="What affects material cost">Design, fabrication, and finish</td></tr>
<tr><td data-l="Railing">Vinyl</td><td data-l="Look and typical fit">Clean, traditional profiles with little routine finishing</td><td data-l="Routine care">Routine cleaning</td><td data-l="Main tradeoff">Product-specific color and profile choices</td><td data-l="What affects material cost">Profile, color, and rail system</td></tr>
<tr><td data-l="Railing">Composite</td><td data-l="Look and typical fit">Traditional proportions and coordinated finishes</td><td data-l="Routine care">Cleaning without routine wood refinishing</td><td data-l="Main tradeoff">Product lines vary in profile, options, and price</td><td data-l="What affects material cost">Product line, post sleeves, and infill</td></tr>
<tr><td data-l="Railing">Cable infill</td><td data-l="Look and typical fit">Open sightlines and a contemporary appearance</td><td data-l="Routine care">Clean and check the system as specified, including tension</td><td data-l="Main tradeoff">Post design, hardware, and layout affect the complete system</td><td data-l="What affects material cost">Post system, hardware, and cable runs</td></tr>
<tr><td data-l="Railing">Glass infill</td><td data-l="Look and typical fit">Clear views and a contemporary appearance</td><td data-l="Routine care">Glass cleaning and hardware care</td><td data-l="Main tradeoff">Panel and mounting choices affect price and detailing</td><td data-l="What affects material cost">Panel sizes and mounting hardware</td></tr>
</tbody></table></div>
<p>Cable and glass are infill options within a compatible railing system. Posts, rails, infill, hardware, and stair layout all contribute to the finished price.</p>`,
    projects: ['pvc-deck-replacement', 'three-story-exterior-staircase'],
    faqs: ['materials', 'brands', 'cost', 'how-long', 'warranty'],
    ctaHead: 'Let’s plan your outdoor space',
    ctaText: 'Request a free ballpark to discuss your ideas, an initial budget range, and the next steps. Call or text 913-708-4765.',
    schemaName: 'Decking and Railing Installation',
  },
  {
    slug: 'deck-replacement',
    nav: 'Deck Replacement',
    card: 'Start fresh with a layout that suits your home when it’s time to replace the old deck.',
    metaTitle: 'Deck Replacement in Kansas City | Bespoke Contracting',
    metaDesc: 'Replace an aging deck with a space designed around your home. Bespoke handles deck removal and rebuilding across the Kansas City metro. Request a free ballpark.',
    h1: 'Deck Replacement in Kansas City',
    intro: 'Replace an aging deck with a space designed around your home and the way you want to use it. Bespoke Contracting handles deck removal and rebuilding across the Kansas City metro, with layout, material, stair, and railing options tailored to your project.',
    hero: 'pvc-deck-replacement-finished-stairs-straight-on',
    heroAlt: 'Finished PVC deck replacement with straight stair run and black aluminum railing, South Kansas City',
    body: `
<h2>When to consider deck replacement</h2>
<p>These signs are reasons to have the structure assessed:</p>
<ul>
<li>Supports that have settled or moved</li>
<li>Cracked or deteriorated footings</li>
<li>Decay or termite damage in posts, beams, joists, or at the house connection</li>
<li>A deck pulling away from the house, or moisture damage behind the ledger</li>
<li>Sagging framing or failing connections</li>
<li>Unusually long spans or concerns about how the original deck was built</li>
</ul>
<p>We assess the structure and explain whether a targeted repair or a complete rebuild makes sense for its condition and your plans. A replacement also gives you the opportunity to rethink the layout, improve access, and choose new decking and railing materials.</p>
<h2>What a replacement includes</h2>
<p>The replacement scope is planned around your site and selected design: removal of the old deck, new footings and framing, appropriate connections and moisture protection, and your choice of decking, stairs, and railings. For attached decks, we address the ledger and flashing at the house connection. Any affected house framing, such as a damaged rim joist, is assessed and included in the agreed repair scope. If demolition reveals additional concealed damage, we discuss the required work and cost before proceeding with those repairs.</p>`,
    projects: ['pvc-deck-replacement', 'front-porch-rebuild'],
    faqs: ['repair-or-replace', 'cost', 'how-long', 'permit', 'warranty'],
    ctaHead: 'Let’s plan your replacement deck',
    ctaText: 'Tell us what you would like to change. We\'ll review the existing deck, discuss your options, and work through an initial ballpark budget.',
    schemaName: 'Deck Replacement',
  },
  {
    slug: 'deck-repair',
    nav: 'Deck Repair',
    card: 'Find out what can stay and what needs attention before you decide to rebuild.',
    metaTitle: 'Deck Repair & Restoration in Kansas City | Bespoke Contracting',
    metaDesc: 'Bespoke repairs and restores decks, porches, fences, and pergolas across the Kansas City metro: structural repairs, resurfacing, stairs, railings, storm damage.',
    h1: 'Deck Repair & Restoration in Kansas City',
    intro: 'Bespoke Contracting repairs and restores decks, porches, fences, and pergolas across the Kansas City metro. We assess the condition of the structure and recommend a defined scope of work, from targeted structural repairs to new decking, stairs, or railings. Our workmanship warranty covers the new work we perform.',
    hero: 'front-porch-rebuild-after-entry-cedar-rails',
    heroAlt: 'Rebuilt porch entry with wide box steps and cedar stair rails',
    body: `
<h2>Repairs we do</h2>
<div class="grid grid-2">
<div><h3>Structural repairs</h3><p>Footing and post repairs, appropriate reinforcement or replacement of joists and beams, and corrections to connections and ledger details where a defined repair is suitable.</p></div>
<div><h3>Wood resurfacing</h3><p>Pressure-treated or cedar decking may be an option when the existing frame is sound. For composite, PVC, and aluminum upgrades, we build new framing.</p></div>
<div><h3>Stairs and railings</h3><p>Repair or replacement of damaged stairs, landings, and railing components where the supporting structure is suitable.</p></div>
<div><h3>Storm and moisture damage</h3><p>Assessment and repair of damaged components, with related house-framing work included when needed and agreed in the scope.</p></div>
<div><h3>Finishing</h3><p>Staining or sealing when appropriate for the selected material and included in the proposal.</p></div>
</div>
<h2>How we scope a repair</h2>
<p>We start underneath. We’ll show you what’s sound, what’s damaged, and whether it makes sense to repair the deck or start over.</p>
<h2>What the warranty covers</h2>
<p>For repairs and rehabilitation, our workmanship warranty applies to the new work we perform. It does not extend coverage to retained portions of the existing structure. The covered work and full terms are set out in the written project agreement.</p>`,
    projects: ['front-porch-rebuild', 'cabin-storm-repair-and-mural'],
    extraFaq: { q: 'How long will my repair take?', a: 'Timing depends on the extent of the repair, site conditions, materials, and current availability. We discuss the expected schedule once the repair scope is defined. Concealed damage or changes to the agreed work can affect that schedule.' },
    faqs: ['repair-or-replace', 'warranty', 'ballpark'],
    ctaHead: 'Let’s talk about what needs attention',
    ctaText: 'Text us a few photos, or describe the problem in the project form.', // Round 2
    ctaSms: true, // closing invitation shows a "Text 913-708-4765" button (texting needs no photo upload)
    schemaName: 'Deck Repair and Restoration',
  },
];

const cities = [
  { slug: 'deck-builder-overland-park-ks', city: 'Overland Park', state: 'Kansas', st: 'KS', metaTitle: 'Decks and Outdoor Living in Overland Park, Kansas | Bespoke Contracting', metaDesc: 'Planning a new deck or replacing an old one in Overland Park? Bespoke helps you compare decking and railing options, plan the stairs, and decide which details are worth investing in.',
    intro: 'Planning a new deck or replacing an old one in Overland Park? We can help you compare decking and railing options, plan the stairs, and decide which details are worth investing in.',
    project: 'pvc-deck-replacement', projectLocation: 'South Kansas City, Missouri', projectLink: 'See the South Kansas City deck rebuild' },
  { slug: 'deck-builder-leawood-ks', city: 'Leawood', state: 'Kansas', st: 'KS', metaTitle: 'Decks and Outdoor Living in Leawood, Kansas | Bespoke Contracting', metaDesc: 'Planning a deck in Leawood? Start with how you move between the house and the yard. Bespoke designs and builds decks, porches, and outdoor living spaces across the Kansas City metro.',
    intro: 'If you’re planning a deck in Leawood, start with how you move between the house and the yard. The location of a stair or the choice of where to put a roof can make a difference in how much space is left for a table and chairs.',
    project: 'cedar-tone-backyard-deck', projectLocation: 'Grandview, Missouri', projectLink: 'See the Grandview backyard deck' },
  { slug: 'deck-builder-prairie-village-ks', city: 'Prairie Village', state: 'Kansas', st: 'KS', metaTitle: 'Decks and Outdoor Living in Prairie Village, Kansas | Bespoke Contracting', metaDesc: 'In Prairie Village, Bespoke can help you plan a new porch or take a closer look at an existing deck to see what can stay and what needs rebuilding.',
    intro: 'A front porch can be as much a place to sit as a way into the house. In Prairie Village, we can help you plan a new porch or take a closer look at an existing deck to see what can stay and what needs rebuilding.',
    project: 'front-porch-rebuild', projectLocation: 'Harrisonville, Missouri', projectLink: 'See the Harrisonville porch rebuild' },
];

// The nineteen FAQ answers, Tyler's wording. Same wording wherever a question is repeated.
const faqs = [
  { id: 'cost', cat: 'Cost and design', q: 'How much does a new deck cost?', a: 'Size, height, materials, stairs, railings, and site conditions all affect the price. We build larger custom decks and outdoor living spaces, and we also welcome smaller porches and deck repairs. Tell us what you have in mind and we can discuss a free ballpark for your project.' },
  { id: 'ballpark', cat: 'Cost and design', q: 'What is included in the free ballpark?', a: 'The ballpark is a free, preliminary price range. We review your project first. If we invite you to meet on site, there’s no charge for that visit. A detailed estimate or design work is a separate service; we agree on the scope and fee before starting.' },
  { id: 'how-long', cat: 'Cost and design', q: 'How long does it take to build a deck?', a: 'The schedule depends on the size, complexity, materials, approvals, and current availability. We discuss the expected timing during planning and include the project schedule in the proposal. Weather and changes to the scope can affect that schedule.' },
  { id: 'visualize', cat: 'Cost and design', q: 'Can you help me visualize the design?', a: 'Yes. For a new custom deck, we review the layout with you in a 3D model as part of paid design. For other projects, ask us whether a drawing or concept view would help; a small repair may not need one. We agree on the design scope and fee before we start.' },
  { id: 'start', cat: 'Cost and design', q: 'How do I get started?', a: 'Use the project form, call or text 913-708-4765, or email tyler@bespokecontractingllc.com. Tell us what you have in mind. We’ll review the details and let you know whether a site visit is the next step.' },
  { id: 'warranty', cat: 'Warranty and materials', q: 'What warranty do you offer?', a: 'We offer one year on general workmanship and five years on structural workmanship for new deck framing. Manufacturer warranties cover materials separately. For repairs, workmanship coverage applies to the new work performed. Full terms are provided in the written project agreement.' },
  { id: 'insured', cat: 'Warranty and materials', q: 'Are you insured?', a: 'Yes. Bespoke Contracting carries general liability insurance. A certificate of insurance is available on request.' },
  { id: 'materials', cat: 'Warranty and materials', q: 'What decking materials can I choose?', a: 'Options to explore include pressure-treated wood, cedar, hardwoods such as ipe, composite, PVC, and aluminum. The right choice depends on the look you want, your budget, and the upkeep you prefer. Wood generally needs more routine finishing and maintenance, while composite and PVC offer finishes with less routine upkeep. We help you compare suitable products and their installation and care requirements.' },
  { id: 'brands', cat: 'Warranty and materials', q: 'Do you install Trex, TimberTech, or Deckorators?', a: 'Yes. We install Trex, TimberTech, and Deckorators. We compare individual product lines for color, texture, scratch resistance, how hot the surface can feel in the sun, expansion and contraction, and price.' },
  { id: 'composite-vs-pvc', cat: 'Warranty and materials', q: 'What’s the difference between composite and PVC decking?', a: 'Many composite boards combine plastic with wood fiber; some use a mineral filler instead. PVC decking contains no wood fiber. Both come in a range of colors and textures, and price, care, and performance vary by product line.' },
  { id: 'framing', cat: 'Framing, rails and repairs', q: 'What framing options are available?', a: 'We usually frame decks with pressure-treated pine. Depending on the design and site, we can also explore steel, aluminum, or a composite system specifically rated for structural framing.' },
  { id: 'railing', cat: 'Framing, rails and repairs', q: 'What railing options can I choose?', a: 'Options include wood, aluminum, steel, vinyl, and composite railings; steel cable or glass infill; and custom designs with wrought-iron or decorative cast-iron details. Lighting and drink rails are options, too. If you prefer an open edge, we’ll check where guards or handrails are required before planning a layout without them.' },
  { id: 'permit', cat: 'Framing, rails and repairs', q: 'Will my project need a permit?', a: 'It depends on your project and its address. We check with the city or county, coordinate the permitting process, and confirm in writing who will obtain any required permit before construction.' },
  { id: 'repair-or-replace', cat: 'Framing, rails and repairs', q: 'Should I repair, resurface, or replace my deck?', a: 'We assess the framing, supports, footings, connections, and signs of damage before recommending an approach. Targeted repairs may be appropriate when the retained structure is sound or can be made suitable within a defined repair scope. For composite, PVC, or aluminum upgrades, Bespoke replaces existing wood framing rather than installing a new surface over it. Reusing sound framing may be an option for pressure-treated or cedar decking after assessment. The goal is a repair or rebuild that makes sense for the structure and your long-term investment.' },
  { id: 'stain', cat: 'Framing, rails and repairs', q: 'Do you stain or seal new wood decks?', a: 'Yes, when appropriate for the wood and the project. Your proposal will say whether staining or sealing is included and when the wood will be ready for that finish.' },
  { id: 'roof-later', cat: 'Future work and service area', q: 'Can I add a roof or pergola later?', a: 'Sometimes. If a roof or pergola is part of your longer-term plan, tell us during the initial design discussion. We can consider the future addition and review the support requirements before confirming what is feasible. Additional design work and approvals may be needed.' },
  { id: 'where', cat: 'Future work and service area', q: 'Where do you work?', a: 'We serve the Kansas City metro, including Prairie Village, Leawood, Overland Park, Olathe, Shawnee, Kansas City, Parkville, and Loch Lloyd. Contact us with your project address to confirm availability in your area.' },
  { id: 'elevated', cat: 'Future work and service area', q: 'Can you build an elevated deck or exterior staircase?', a: 'Yes. We can build second- and third-story decks and exterior stairs.' },
  { id: 'smaller', cat: 'Future work and service area', q: 'Do you take on smaller projects?', a: 'Yes. We welcome smaller porches and deck repairs. Tell us what you’d like to build or what needs attention.' },
];

const posts = [
  {
    slug: 'repair-or-replace-your-deck',
    title: 'Should You Repair or Replace Your Deck? How We Decide',
    metaDesc: 'Five things we check underneath a deck to decide what can be repaired and what needs to be replaced.',
    takeaways: ['Start underneath: footings, posts, ledger, beams, joists, and hardware.', 'Isolated damage on an otherwise sound frame may be repairable.', 'The surface boards tell only part of the story. The supporting structure matters most.'],
    body: `
<p>Homeowners usually call us about what they can see: gray boards, a wobbly railing, a soft step. Those are symptoms. The decision to repair or replace is made underneath, and it comes down to five checks.</p>
<h2>1. What are the posts standing on?</h2>
<p>We look for settled or cracked footings, leaning posts, and makeshift supports such as loose blocks. New footings can sometimes correct a support problem. We also check what the movement has done to the structure above.</p>
<h2>2. Is the ledger rotting?</h2>
<p>The ledger is the board that connects an attached deck to the house. If water has gotten behind it, we check the house framing too. Knowing how far the damage extends helps us decide whether a repair makes sense.</p>
<h2>3. How much of the framing has failed?</h2>
<p>A damaged joist can sometimes be reinforced, and a damaged beam can sometimes be replaced. When rot or splitting is widespread, we compare the scope of those repairs with rebuilding the frame.</p>
<h2>4. Is the hardware rusted or missing?</h2>
<p>Missing or corroded hardware can often be corrected on a sound frame. If the surrounding wood has also deteriorated, replacing a fastener alone won’t fix the connection.</p>
<h2>5. Is the frame worth keeping?</h2>
<p>Decking is the easiest part to change. For pressure-treated or cedar decking, reusing the frame may be an option after we assess its condition. When we upgrade a wood-framed deck to composite, PVC, or aluminum decking, we build a new frame for that surface.</p>
<h2>What we do on the visit</h2>
<p>We look underneath and show you what we find. Then we tell you which parts can stay, what needs attention, and why. Send us a few details about the deck; we’ll review them and let you know whether a visit makes sense. An invited site visit and preliminary ballpark are free.</p>`,
  },
  {
    slug: 'composite-deck-cost-kansas-city',
    title: 'What Drives the Cost of a Composite Deck in Kansas City?',
    metaDesc: 'Why two decks with the same square footage can have different prices, and which choices are worth comparing first.',
    takeaways: ['Decking, stairs, and railing are often the biggest choices a homeowner can make about cost.', 'Height and layout affect the structure and the amount of railing and stair work.', 'Fasteners, site access, and optional features also belong in the comparison.'],
    body: `
<p>A low deck with a few steps into the yard and an upper deck with a full flight of stairs can have the same square footage. The upper deck can need more framing, railing, hardware, and labor even if the surface boards are identical. Here’s what we consider when we price a project.</p>
<h2>1. Square footage and layout</h2>
<p>A bigger deck takes more boards and framing. Shape matters, too: a simple rectangle and a layout with several levels or changes in board direction take different amounts of cutting and fitting.</p>
<h2>2. Height above the yard</h2>
<p>The height of the door and the slope of the yard affect the supports, access, and stair layout. An elevated deck may also require more time to move materials and work above the ground.</p>
<h2>3. Stairs and railing</h2>
<p>A wider staircase, an extra flight or landing, or a longer run of railing adds work. The railing system matters as much as its length: compare the actual materials, fittings, and labor for the design you want.</p>
<h2>4. Decking and fasteners</h2>
<p>The product line you choose affects the price of the boards and the fastening system. Clips, screws, and hardware add up across an entire deck. Compare the installed costs of the products you like, rather than assuming one brand or material always costs more.</p>
<h2>5. Site conditions</h2>
<p>Removing an old deck and hauling the debris away, working on a slope, or carrying materials through a narrow gate adds labor. Access to power and water, weather, and limits on working hours can also affect the price.</p>
<h2>6. Design extras</h2>
<p>Picture-frame borders, built-in seating, lighting, and a roof or pergola each add to the scope. If your plans also include an outdoor kitchen, a water feature, or a stone or paver walkway, tell us early so we can price those choices separately.</p>
<h2>Getting a number for your project</h2>
<p>Tell us about the size, height, and features you have in mind. We’ll review your request and discuss a free ballpark if the project is a fit. A detailed estimate is a paid service; we agree on the scope and fee before preparing it.</p>`,
  },
];

const request = {
  heading: 'Request a free ballpark',
  text: 'Tell us what you’d like to build. We’ll review your project and, if a visit makes sense, send you a link to choose a time. A visit takes about an hour and helps us put together a free ballpark range.',
  // Round 2 PDF, page 2: options in Tyler's order, each list opens with an empty prompt.
  projectTypePrompt: 'Select a project type',
  projectTypes: ['New deck or porch', 'Covered deck or screened porch', 'Pergola, pavilion or gazebo', 'Complete outdoor living space', 'Deck or porch replacement', 'Deck or porch repair', 'Other outdoor project', 'Not sure yet — I’d like guidance'],
  timelineLabel: 'Preferred construction start',
  timelinePrompt: 'Select a timeframe',
  timelines: ['As soon as scheduling allows', 'In 1–3 months', 'In 3–6 months', 'More than 6 months from now', 'Flexible / just exploring'],
  budgetHelp: 'A rough range helps us suggest materials and options. It’s fine if you’re still figuring that out.',
  budgetRange: 'I have a range in mind',
  budgets: ['Not sure yet', 'Prefer to discuss', 'I have a range in mind'],
  contactHint: 'Phone or email: either one is enough.',
  sizeUnknown: 'Not sure yet',
  // Scheduler rules (private invitation only, never public): 60-min visits, 45-min buffer, 24 h notice, Central time, busy events block.
};

module.exports = { site, serviceAreas, testimonials, optionalFeatures, projects, services, cities, faqs, posts, request };
