import { diagram } from "./diagrams.mjs";
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { categories, commonQuestions, company, products } from './catalog.mjs';

const vercelEnvironment = process.env.VERCEL_ENV;
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'lotus-engineering.vercel.app';
const defaultOrigin = vercelEnvironment
  ? 'https://' + vercelProductionHost
  : 'https://lotus-engineering.woollycamellia128.chatgpt.site';
const origin = process.env.LOTUS_SITE_ORIGIN || defaultOrigin;
const indexing = process.env.LOTUS_SITE_INDEXING ?? (vercelEnvironment === 'production' ? 'enabled' : 'disabled');
const noindex = (Boolean(vercelEnvironment) && vercelEnvironment !== 'production') || indexing !== 'enabled';
const out = new URL('./dist/', import.meta.url);
const catalog = '/products/';
const enquiry = '/enquiries/';
const productPath = product => catalog + product.slug + '/';
const quotePath = product => enquiry + (product ? '?product=' + product.slug : '');
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const maps = 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(company.name + ', ' + company.street + ', ' + company.locality + ' ' + company.pin);
const svgPaths = {
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  diagonal: '<path d="M6 18 18 6M8 6h10v10"/>',
  chevron: '<path d="m9 18 6-6-6-6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/>',
  fan: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="1.5"/><path d="M12 10.5c-5-5 3-8 4.2-2.5.4 1.5-1.4 2.5-2.8 3M13.3 12.8c6.8-1.8 5.4 6.7 0 5.1-1.6-.5-1.4-2.5-1.4-4.2M10.8 12.8c-1.8 6.8-8.4 1.3-4.3-2.5 1.1-1 2.8.2 4.2 1"/>',
  pin: '<path d="M19 10c0 5.2-7 10-7 10S5 15.2 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M8 3H5c-1 0-2 1-2 2 0 8 8 16 16 16 1 0 2-1 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 6 9 7 9-7"/>',
  duct: '<path d="M3 4h6v7a4 4 0 0 0 4 4h7v6h-7A10 10 0 0 1 3 11zm0 3h6m8 8v6"/>',
  filter: '<path d="M3 4h18v4l-7 6v5l-4 2v-7L3 8Z"/><path d="M3 8h18"/>',
  tank: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 13c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  steel: '<path d="M4 4h16v4h-6v8h6v4H4v-4h6V8H4z"/>',
  drawing: '<path d="M5 3h10l4 4v14H5zM14 3v6h5M8 13h8m-8 4h6"/>',
  tools: '<path d="m13 8 3 3a6 6 0 0 0 5-7l-4 3-2-2 3-4a6 6 0 0 0-7 7L3 16a2.8 2.8 0 0 0 4 4l8-8"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
};
const icon = (name, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svgPaths[name]}</svg>`;
const brand = `<a class="brand" href="/" aria-label="Lotus Engineering home">${esc(company.name)}</a>`;
const nav = [
  ['Home', '/'],
  ['Products', catalog],
  ['Services', '/services/'],
  ['About', '/about/'],
  ['Enquiries', enquiry],
];
const line = (label, link, iconName = 'diagonal') => `<a class="text-link" href="${link}">${label} ${icon(iconName)}</a>`;
const button = (label, link, style = 'primary', iconName = 'arrow') => `<a class="button ${style}" href="${link}">${label} ${icon(iconName)}</a>`;
const kicker = label => `<p class="kicker">${label}</p>`;
const sections = new Map();
const fanFront = 'lotus-centrifugal-fan-hero';
const imageAlt = {
  [fanFront]: 'Front view of a Lotus Engineering centrifugal blower with a circular inlet and rectangular outlet',
  'lotus-axial-fans': 'Two white axial flow fans with cylindrical housings and exposed silver blades',
  'lotus-industrial-scrubber': 'Full-height Lotus Engineering industrial scrubber with a cylindrical housing and upper duct connection',
  fan: 'Illustration of a centrifugal exhaust fan in a steel scroll housing',
  duct: 'Illustrative industrial steel duct installation',
  fabrication: 'Illustrative welding work on a steel assembly',
};
const visual = (image, opts = {}) => {
  const assets = '/assets/' + image;
  const fullWidth = image === fanFront ? 1200 : 1440;
  const width = opts.width ?? (opts.small ? 720 : fullWidth);
  const height = opts.height ?? (image === fanFront ? (opts.small ? 658 : 1097) : (opts.small ? 480 : 960));
  const responsiveSources = opts.sizes ? ` srcset="${assets}-small.webp 720w, ${assets}.webp ${opts.width ?? fullWidth}w" sizes="${opts.sizes}"` : '';
  return `<img class="${opts.className || ''}" src="${assets}${opts.small ? '-small' : ''}.webp"${responsiveSources} alt="${esc(opts.alt ?? imageAlt[image])}" width="${width}" height="${height}" ${opts.eager ? 'fetchpriority="high"' : `loading="${opts.loading ?? 'lazy'}"`} decoding="async">`;
};
const header = active => `<a href="#main" class="skip">Skip to content</a>
<header class="site-header"><div class="wrap header-inner">${brand}
  <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="main-nav" hidden>${icon('menu')}<span>Menu</span></button>
  <nav class="main-nav" id="main-nav" aria-label="Main navigation">${nav.map(([name, href]) => `<a href="${href}"${active === href ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
  ${button('Request a quote', enquiry, 'primary header-quote', 'diagonal')}
</div></header>`;
const footer = `<footer class="site-footer"><div class="wrap">
  <div class="footer-grid">
    <div>${brand}<p>Industrial airflow equipment and mild steel fabrication in Bengaluru.</p></div>
    <div><h2>Explore</h2>${nav.slice(1).map(([name, href]) => `<a href="${href}">${name}</a>`).join('')}</div>
    <div><h2>Products</h2><a href="${productPath(products[0])}">Centrifugal fans</a><a href="${productPath(products[2])}">Bag filters</a><a href="${productPath(products[5])}">Mild steel tanks</a><a href="${catalog}">All products</a></div>
    <div><h2>Get in touch</h2><address><a href="tel:${company.tel}">${company.phone}</a><a href="mailto:${company.email}">${company.email}</a><a href="${maps}">Machohalli, Bengaluru 560091 ${icon('diagonal')}</a></address></div>
  </div>
  <div class="footer-bottom"><span>© 2026 Lotus Engineering</span><nav class="policy-links" aria-label="Legal"><a href="/privacy-policy/">Privacy Policy</a><a href="/terms-and-conditions/">Terms &amp; Conditions</a></nav></div>
</div></footer>`;
const breadcrumbs = crumbs => `<nav aria-label="Breadcrumb" class="crumbs"><ol><li><a href="/">Home</a></li>${crumbs.map(([name, path], i) => `<li>${icon('chevron')}${i === crumbs.length - 1 ? `<span aria-current="page">${esc(name)}</span>` : `<a href="${path}">${esc(name)}</a>`}</li>`).join('')}</ol></nav>`;
const intro = ({ heading, label, copy, crumbs, extra = '' }) => `<section class="page-intro"><div class="wrap">${breadcrumbs(crumbs)}<div class="intro-inner">${kicker(label)}<h1>${heading}</h1><p>${copy}</p>${extra}</div></div></section>`;
const faq = (questions, heading = 'Buyer questions') => `<section class="section faq-section"><div class="wrap faq-grid"><div>${kicker('QUESTIONS & ANSWERS')}<h2>${heading}</h2></div><div class="faq-list">${questions.map(([q, a]) => `<details><summary>${esc(q)}<span class="plus" aria-hidden="true"></span></summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>`;
const quoteBand = (heading, copy, product) => `<section class="quote-band"><div class="wrap quote-inner"><div>${kicker('PROJECT ENQUIRIES')}<h2>${heading}</h2><p>${copy}</p></div>${button('Request a quote', quotePath(product), 'primary', 'diagonal')}</div></section>`;
const productCard = (product, useImage = false, search = false) => `<article class="product-card"${search ? ` data-product data-category="${esc(product.category)}" data-search="${esc([product.name, product.category, product.summary, product.application, product.slug === 'centrifugal-fans' ? 'blower centrifugal blower exhaust pressure CFM' : ''].join(' ').toLowerCase())}"` : ''}>
  ${useImage ? `<a class="card-media" tabindex="-1" aria-hidden="true" href="${productPath(product)}">${visual(product.image, { small: true, alt: '' })}</a>` : ''}
  <div class="product-card-body"><p class="card-kind">${icon(product.icon)} ${esc(product.category)}</p>
  <h3><a href="${productPath(product)}">${esc(product.name)}</a></h3><p>${esc(product.summary)}</p>
  ${line('View details', productPath(product), 'arrow')}</div>
</article>`;
const productPhotos = {
  'axial-flow-fans': { width: 960, height: 760, caption: 'Lotus Engineering axial flow fans' },
  'industrial-scrubbers': { width: 640, height: 960, caption: 'Lotus Engineering industrial scrubber' },
};
const homeTiles = [
  ['centrifugal-fans', 'Centrifugal fans', 'Choose a fan around the airflow and pressure your system needs.', 'Explore fans'],
  ['axial-flow-fans', 'Axial Flow Fans', 'Air movement for general ventilation and short duct runs.', 'Explore axial fans'],
  ['industrial-scrubbers', 'Industrial Scrubbers', 'Scrubber fabrication for ducted industrial exhaust projects.', 'Explore scrubbers'],
];
const homeCards = homeTiles.map(([slug, heading, copy, action]) => {
  const product = products.find(item => item.slug === slug);
  const href = productPath(product);
  const photo = productPhotos[slug] ?? {small: true};
  return `<article class="product-card home-card"><a class="card-media cutout-card-media" tabindex="-1" aria-hidden="true" href="${href}">${visual(product.image, {...photo, alt: ''})}</a><div class="product-card-body">
  <p class="card-kind">${icon(product.icon)} ${esc(product.category)}</p><h3><a href="${href}">${heading}</a></h3><p>${copy}</p>${line(action, href, 'arrow')}
  </div></article>`;
}).join('');

sections.set('/', {
  title: 'Industrial Fans & MS Fabrication in Bengaluru',
  description: 'Lotus Engineering manufactures centrifugal fans, industrial exhaust equipment and custom mild steel fabrication in Machohalli, Bengaluru. Browse products and request a quote.',
  active: '/',
  image: fanFront,
  questions: commonQuestions,
  body: `
  <section class="hero" aria-labelledby="home-heading">
    <div class="wrap hero-inner">
      <h1 id="home-heading"><span>Industrial<br> airflow.</span> <span>Precision<br> fabrication.</span></h1>
      <div class="hero-copy">
        ${kicker('INDUSTRIAL MANUFACTURING · BENGALURU')}
        <p>Lotus Engineering makes centrifugal fans, industrial exhaust systems and custom mild steel parts for manufacturing facilities.</p>
      </div>
      <div class="actions hero-actions">
        ${button('Request a quote', enquiry, 'primary hero-quote', 'diagonal')}
        ${line('Explore products', catalog, 'arrow')}
        <a class="text-link" href="${catalog}centrifugal-fans/#fan-viewer">View fan from different angles</a>
      </div>
      <figure class="hero-equipment">
        ${visual(fanFront, {
          eager: true,
          sizes: '(max-width: 467px) 92vw, (min-width: 661px) and (max-width: 1130px) 38vw, 430px',
        })}
      </figure>
    </div>
  </section>
  <div class="capability-bar"><div class="wrap capability-inner"><span>${icon('fan')} Centrifugal &amp; axial fans</span><span>${icon('duct')} Industrial exhaust systems</span><span>${icon('steel')} Mild steel fabrication</span><span>${icon('pin')} Machohalli, Bengaluru</span></div></div>

  <section class="section home-products"><div class="wrap"><div class="section-head"><div>${kicker('PRODUCT RANGE')}<h2>Find the right equipment</h2><p>Compare applications and see what to include in your enquiry.</p></div>${line('View all products', catalog)}</div>
    <div class="cards-three">${homeCards}</div>
  </div></section>

  <section class="section split-section"><div class="wrap split">
    <div class="split-image">${visual('fabrication', {small: true})}</div>
    <div class="split-copy">${kicker('MANUFACTURING & SITE WORK')}<h2>From drawing to fabrication</h2><p>Request a quote for mild steel assemblies, an exhaust connection or an alteration to existing equipment. Share your dimensions and installation constraints so Lotus Engineering can review the scope.</p>${line('Explore our services', '/services/')}</div>
  </div></section>
  ${faq(commonQuestions)}
  ${quoteBand('Have an application or drawing?', 'Share the duty point, drawing or site details to get a project-specific quote.')}
  `,
});

const productCrumb = [['Products', catalog]];
sections.set(catalog, {
  title: 'Industrial Product Catalogue', description: 'Explore centrifugal and axial fans, bag filters, roof extractors, kitchen exhaust systems, mild steel tanks and drawing-led fabrication from Lotus Engineering.',
  active: catalog, crumbs: productCrumb,
  body: `
  ${intro({heading: 'Industrial products', label: 'PRODUCT CATALOGUE', copy: 'Explore Lotus Engineering’s fan, exhaust and fabrication range. Each page covers typical applications and the information needed for a quote.', crumbs: productCrumb})}
  <section class="section catalogue"><div class="wrap">
    <div id="product-controls" class="product-controls" hidden>
      <div class="search-field">${icon('search')}<label class="visually-hidden" for="product-search">Search products</label><input type="search" id="product-search" maxlength="100" placeholder="Search fans, tanks, exhaust…"></div>
      <div class="filter-row" role="group" aria-label="Filter products by category">${['All products', ...categories].map((cat, i) => `<button type="button" class="filter-button" data-filter="${i ? esc(cat) : ''}" aria-pressed="${!i}">${esc(cat)}</button>`).join('')}</div>
      <p id="results-count" class="results-count" aria-live="polite"></p>
    </div>
    <div class="cards-three" id="product-results">${products.map(product => productCard(product, false, true)).join('')}</div>
    <div id="no-products" class="empty-state" hidden><h2>No matching products</h2><p>Try a different product name or clear the filters.</p><button class="button secondary" id="clear-filters" type="button">Clear filters</button></div>
  </div></section>
  ${quoteBand('Need a custom specification?', 'Send your application, drawing or existing equipment details for review.')}
  `,
});

const techTable = inputs => `<dl class="spec-list">${inputs.map(([label, text]) => `<div><dt>${esc(label)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>`;
const fanAngles = [
  { label: 'Front', image: fanFront, small: true, alt: imageAlt[fanFront] },
  { label: 'Casing side', image: 'lotus-centrifugal-fan-casing-side-cutout', width: 720, alt: 'Side profile of the blower scroll casing, inlet flange and base' },
  { label: 'Belt guard', image: 'lotus-centrifugal-fan-belt-guard-cutout', width: 720, alt: 'Drive side of the blower with a yellow mesh belt guard' },
  { label: 'Motor side', image: 'lotus-centrifugal-fan-motor-side-cutout', width: 720, alt: 'View of the blower housing alongside the electric motor and belt cover' },
];
const fanViewer = `<section id="fan-viewer" class="fan-viewer" aria-labelledby="fan-viewer-title">
  <h2 id="fan-viewer-title">Explore the blower</h2>
  <p id="fan-viewer-help" hidden>Drag or swipe the photo, or choose an angle below. Use the arrow keys when the photo is focused.</p>
  <div class="fan-viewer-stage">
    ${fanAngles.map(({image, small, width, alt}, index) => `<div class="fan-viewer-frame"${index ? ' hidden' : ''}>
      ${visual(image, {small, width, alt, loading: 'eager'})}
    </div>`).join('')}
  </div>
  <div class="fan-viewer-controls" role="group" aria-label="Select a viewing angle" hidden>
    ${fanAngles.map(({label}, index) => `<button type="button" aria-pressed="${index === 0}">${label}</button>`).join('')}
  </div>
  <p class="visually-hidden" role="status"></p>
</section>`;
const fanDetails = [
  { image: 'lotus-centrifugal-fan-belt-guard-cutout', width: 720, height: 960, alt: 'Side view of the blower with a yellow mesh belt guard', caption: 'Belt drive and mesh guard' },
  { image: 'lotus-centrifugal-fan-motor-cutout', width: 960, height: 720, alt: 'Electric motor bolted to the blower mounting frame', caption: 'Motor and mounting frame' },
  { image: 'lotus-centrifugal-fan-casing-cutout', width: 960, height: 720, alt: 'Bolted casing joint with triangular reinforcing ribs', caption: 'Bolted casing and reinforcing ribs' },
];
const fanGallery = `<section class="section fan-gallery" aria-labelledby="fan-gallery-heading"><div class="wrap">
  <div class="section-head"><h2 id="fan-gallery-heading">Centrifugal blower details</h2></div>
  <div class="fan-gallery-grid">${fanDetails.map(({image, width, height, alt, caption}) =>
    `<figure>${visual(image, {width, height, alt})}<figcaption>${caption}</figcaption></figure>`
  ).join('')}</div>
</div></section>`;
const scrubberDetails = [
  { image: 'lotus-scrubber-outlet', width: 720, height: 960, alt: 'Upper scrubber housing with a curved outlet and rectangular duct flange', caption: 'Upper outlet and duct flange' },
  { image: 'lotus-scrubber-piping', width: 960, height: 822, alt: 'Lower scrubber housing with white piping and a red-handled valve', caption: 'Lower piping and valve' },
];
const scrubberGallery = `<section class="section scrubber-gallery" aria-labelledby="scrubber-details-heading"><div class="wrap">
  <div class="section-head"><h2 id="scrubber-details-heading">Scrubber details</h2></div>
  <div class="cards-two">${scrubberDetails.map(({image, width, height, alt, caption}) =>
    `<figure class="product-photo">${visual(image, {width, height, alt})}<figcaption>${caption}</figcaption></figure>`
  ).join('')}</div>
</div></section>`;
const fanExamples = `<section class="section duty-section"><div class="wrap">
  <div class="section-head"><div>${kicker('QUOTED DUTY POINT EXAMPLES')}<h2>Airflow, pressure and motor size</h2><p>These past quote examples included a motor cover and top cowl. Confirm the duty, fan curve and scope for your own installation.</p></div></div>
  <table class="duty-table"><caption class="visually-hidden">Examples of previously quoted fan duty points</caption><thead><tr><th scope="col">Motor</th><th scope="col">Airflow</th><th scope="col">Water column</th></tr></thead>
  <tbody><tr><th scope="row">3 HP</th><td>3,500 CFM</td><td>70 mm</td></tr><tr><th scope="row">5 HP</th><td>5,600 CFM</td><td>90 mm</td></tr></tbody></table>
  <p class="technical-source">Technical reference: <a href="https://content.greenheck.com/public/DAMProd/Original/10002/FanFundamentals.pdf">Greenheck’s introduction to fan selection ${icon('diagonal')}</a></p>
</div></section>`;

for (const product of products) {
  const crumbs = [...productCrumb, [product.name, productPath(product)]];
  const isCentrifugalFan = product.slug === 'centrifugal-fans';
  const photo = productPhotos[product.slug];
  const schematic = diagram(product);
  const overviewVisual = isCentrifugalFan ? fanViewer
    : photo ? `<figure class="product-photo">${visual(product.image, photo)}<figcaption>${photo.caption}</figcaption></figure>`
    : schematic ||
      `<figure>${visual(product.image, { small: true })}<figcaption>Illustrative image</figcaption></figure>`;
  const related = products.filter(item => item !== product).sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category)).slice(0, 2);
  sections.set(productPath(product), {
    title: product.title, description: product.summary + ' Request a project-specific quote from Lotus Engineering, Bengaluru.',
    active: catalog, crumbs, product, image: schematic ? undefined : product.image, questions: product.questions,
    body: `
      ${intro({heading: esc(product.name), label: 'PRODUCTS / ' + esc(product.category.toUpperCase()), copy: esc(product.summary), crumbs, extra: `<div class="actions">${button('Enquire about this product', quotePath(product), 'primary', 'diagonal')}${button('Compare products', catalog, 'outline')}</div>`})}
      <section class="section product-overview"><div class="wrap split product-split"><div class="split-copy">
        ${kicker('APPLICATION')}<h2>Where it fits</h2><p>${esc(product.introduction)}</p>
        <div class="application"><strong>Typical applications</strong><p>${esc(product.application)}</p></div>
        </div>
        ${overviewVisual}
      </div></section>
      ${isCentrifugalFan ? fanGallery : ''}
      ${product.slug === 'industrial-scrubbers' ? scrubberGallery : ''}
      <section class="section specs-section" id="quote-specifications"><div class="wrap specs-grid"><div>${kicker('QUOTE CHECKLIST')}<h2>What to send us</h2><p>Send the values you know. A drawing, layout or nameplate photo can help fill in missing details.</p></div>${techTable(product.inputs)}</div></section>
      ${isCentrifugalFan ? fanExamples : ''}
      ${faq(product.questions)}
      <section class="section related-section"><div class="wrap"><div class="section-head"><h2>Related products</h2>${line('All products', catalog)}</div><div class="cards-two">${related.map(item => productCard(item)).join('')}</div></div></section>
      ${quoteBand('Request a project-specific quote', 'Include quantities, site location and the application or drawings you have.', product)}
    `,
  });
}

const serviceCrumb = [['Services', '/services/']];
const serviceItems = [
  ['drawing', 'Mild steel fabrication', 'Quote for tanks, support frames, steel stands, plates and other made-to-drawing components.', 'Share the latest drawing, quantities, material grade, finish and delivery location.', productPath(products[6])],
  ['duct', 'Exhaust connections & integration', 'Discuss fan inlet and outlet connections and how equipment interfaces with existing ducts, hoods or filters.', 'Send the layout, existing flange sizes and the equipment duty. Indicate whether supply and connection work are both needed.', productPath(products[0])],
  ['tools', 'Site erection & alterations', 'Request a scope review for exhaust erection, stand alterations and related fit-up work.', 'Explain the required alteration, site access, work area constraints and when the site is available.', enquiry],
];
sections.set('/services/', {
  title: 'MS Fabrication & Industrial Exhaust Services in Bengaluru',
  description: 'Discuss drawing-led mild steel fabrication, exhaust connections, site erection and alterations with Lotus Engineering in Machohalli, Bengaluru.',
  active: '/services/', crumbs: serviceCrumb, image: 'fabrication',
  body: `
    ${intro({heading: 'Fabrication & site services', label: 'SERVICES', copy: 'Discuss mild steel fabrication, exhaust connections or modifications to existing equipment. Start with a drawing, a layout or measurements from your site.', crumbs: serviceCrumb})}
    <section class="section"><div class="wrap cards-three service-cards">
      ${serviceItems.map(([ico, label, summary, requirements, href]) => `<article class="service-card">${icon(ico)}<h2>${esc(label)}</h2><p>${esc(summary)}</p><h3>What to share</h3><p>${esc(requirements)}</p>${line(href === enquiry ? 'Discuss your project' : 'Explore related products', href, 'arrow')}</article>`).join('')}
    </div></section>
    <section class="section process-section"><div class="wrap">${kicker('HOW TO ENQUIRE')}<h2>From requirement to quote</h2><ol class="process-steps">
    <li><h3>Share the job</h3><p>Tell us the application, project location, required quantities and target date.</p></li>
    <li><h3>Review the scope</h3><p>Discuss dimensions, interfaces, material, finish and which site tasks to include.</p></li>
    <li><h3>Confirm the quote</h3><p>Check the agreed scope, schedule, delivery and any work to be handled by your site team.</p></li>
    </ol></div></section>
    ${quoteBand('Have a scope to discuss?', 'Send a short brief and add your drawings to the enquiry email.')}
  `,
});

const aboutCrumb = [['About', '/about/']];
sections.set('/about/', {
  title: 'MS Fabricators in Bangalore | Machohalli',
  description: 'Established in 2008, Lotus Engineering is a mild steel fabricator in Machohalli, Bangalore, making industrial blowers, exhaust systems and custom steel parts.',
  active: '/about/', crumbs: aboutCrumb, image: 'fabrication',
  body: `
    ${intro({heading: 'About Lotus Engineering', label: 'THE COMPANY', copy: 'Established in 2008, Lotus Engineering provides mild steel (MS) fabrication and industrial airflow equipment from Machohalli, off Magadi Main Road in Bangalore.', crumbs: aboutCrumb})}
    <section class="section"><div class="wrap split">
      <div class="split-copy">${kicker('WHAT WE MAKE')}<h2>Airflow equipment and steel fabrication</h2>
        <p>Our mild steel fabrication work includes tanks, support structures and custom parts made to customer drawings. We also manufacture industrial blowers, centrifugal and axial fans, bag filters, dust collectors, roof extractors and kitchen fume exhaust systems.</p>
        <p>Our wider business categories include machinery manufacturing, commercial chimney manufacturing, construction material supply and drilling machine sales.</p>
        <p>Manufacturing, maintenance and engineering teams can enquire about an individual component, an exhaust connection or fabrication work for an existing site.</p>${line('Browse the product range', catalog)}
      </div><figure>${visual('fabrication', {small: true})}<figcaption>Illustrative workshop image</figcaption></figure>
    </div></section>
    <section class="section"><div class="wrap specs-grid">
      <div><h2>Serving customers across Bangalore</h2></div>
      <div><p>From our workshop in Machohalli, we serve customers in the surrounding area and across Bangalore. Our team works with customers to understand their requirements, from a replacement blower to a custom fabrication project. Customer satisfaction guides how we work, and we aim to expand our product and service range as we serve more clients.</p></div>
    </div></section>
    <section class="section specs-section"><div class="wrap specs-grid"><div>${kicker('LOCATION')}<h2>Visit our Machohalli workshop</h2><p>Find us near Sai Baba Temple in Annapoorneshwari Industrial Estate. Reach Kachohalli Main Road from Magadi Main Road in west Bengaluru. Contact us to discuss your project or arrange a visit.</p></div><div class="address-panel">
    ${icon('pin')}<address><strong>${company.name}</strong><br>${company.street}<br>${company.locality} – ${company.pin}<br>${company.region}, India</address>
    <div class="actions">${line('Get directions', maps)}${line('View on Justdial', company.justdial)}</div>
    </div></div></section>
    ${quoteBand('Talk through your requirements', 'Start with the equipment, drawings or existing installation you need help with.')}
  `,
});

function policyPage(path, title, description, topics, contact) {
  const crumbs = [[title, path]];
  sections.set(path, {
    title, description, crumbs,
    body: `
      ${intro({heading: esc(title), label: path === '/privacy-policy/' ? 'LAST UPDATED · 25 DECEMBER 2026' : 'LAST UPDATED · 22 DECEMBER 2026', copy: esc(description), crumbs})}
      <div class="wrap section policy-layout">
        <article aria-label="${esc(title)}">
          ${topics.map(([heading, text]) => `<section><h2>${esc(heading)}</h2><p>${text}</p></section>`).join('')}
        </article>
        <aside class="address-panel">
          ${icon('mail')}<h2>Contact us</h2>
          <p>${contact}</p>
          <address>Lotus Engineering<br>${esc(company.street)}, ${esc(company.locality)}, ${company.region} ${company.pin}</address>
          <a class="contact-line" href="mailto:${company.email}">${icon('mail')} ${company.email}</a>
          <a class="contact-line" href="tel:${company.tel}">${icon('phone')} ${company.phone}</a>
          ${path === '/privacy-policy/' ? line('Terms &amp; Conditions', '/terms-and-conditions/') : line('Privacy Policy', '/privacy-policy/')}
        </aside>
      </div>`,
  });
}

policyPage('/privacy-policy/', 'Privacy Policy',
  'How Lotus Engineering handles your details when you browse our website or request a quotation.', [
    ['Preparing an enquiry', 'The form uses your name, selected product or service and requirements to prepare an editable draft in your browser. Email enquiries also require your email address. You can include your company, phone number and project location. Preparing the draft does not send it to us.'],
    ['Photos and drawings', 'A photo selected on the form is previewed locally. To share it, attach it in WhatsApp or Gmail. Please remove personal details, faces and confidential site information that we do not need for your quote.'],
    ['Opening and sending your draft', 'Opening Gmail shares the subject and message with Google. Opening WhatsApp shares the message with WhatsApp. Both links may appear in your browser history. These services handle information under their own privacy policies. If you copy the draft, it goes to your device’s clipboard.'],
    ['How we use your information', 'When you send an enquiry, we receive your message, contact details and any attachments. We use them to understand the project, clarify specifications, prepare a quotation and follow up. People involved in estimating or fulfilling your request may need relevant details. We may also disclose information where required by law.'],
    ['Website security and hosting', 'This site uses HTTPS to protect traffic between your browser and the website. Our hosting provider, Vercel, may process technical information such as your IP address, browser type and requested pages to deliver and secure the site. The enquiry form does not save drafts in a website database.'],
    ['Records and privacy requests', 'Sent enquiries may remain in email, WhatsApp and project records for follow-up, order support or legal recordkeeping. You can ask us to review, correct or delete your details, or to stop following up. Some records may need to be kept to meet legal obligations.'],
  ], 'For a privacy request or complaint, include the date of your enquiry and the email address or phone number you used.');

policyPage('/terms-and-conditions/', 'Terms & Conditions',
  'These terms cover the Lotus Engineering website, product information and requests for quotations.', [
    ['Product information', 'Photos and descriptions show examples of our equipment and fabrication work. Dimensions, materials, finishes and performance can vary by application. Check the specifications in your quotation and approved drawings before placing an order.'],
    ['Enquiries and quotations', 'Preparing or sending an enquiry does not place an order or reserve equipment. Please confirm the quantity, site conditions and technical requirements with us. Changes to these details may affect pricing and delivery estimates.'],
    ['Order details', 'Refer to the written quotation and agreed order documents for the scope of supply, taxes, payment terms, delivery, installation and any warranty. If a website description differs from the agreed order documents, the agreed documents apply to that order.'],
    ['Information you share', 'Please provide accurate contact and project details. Share only photos, specifications and drawings you have permission to send. Our <a href="/privacy-policy/">Privacy Policy</a> explains how we handle enquiry details.'],
    ['Website content and external links', 'Please ask permission before republishing our original photos, drawings or text, except where the law allows reuse. External services such as WhatsApp and Google Maps have their own terms and privacy policies.'],
  ], 'For questions about a quotation or order, include its reference number if you have one.');

const enquiryCrumb = [['Enquiries', enquiry]];
const whatsapp = 'https://wa.me/' + company.tel.replace(/\D/g, '');
sections.set(enquiry, {
  title: 'Request a Quote for Industrial Fans or MS Fabrication',
  description: 'Contact Lotus Engineering in Bengaluru. Prepare a project enquiry for centrifugal fans, industrial exhaust systems or mild steel fabrication.',
  active: enquiry, crumbs: enquiryCrumb,
  body: `
    ${intro({heading: 'Request a project quote', label: 'ENQUIRIES', copy: 'Describe the equipment or work you need and choose to send your enquiry by WhatsApp or email.', crumbs: enquiryCrumb})}
    <section class="section enquiry-section"><div class="wrap enquiry-grid">
      <div class="enquiry-card">
        <h2>Project details</h2>
        <p>Fields marked with an asterisk are required.</p>
        <noscript><p>Contact Lotus Engineering by <a href="mailto:${company.email}">email</a> or <a href="${whatsapp}">WhatsApp</a> with the product, quantity, application and site location.</p></noscript>
        <form id="quote-form" data-email="${company.email}" data-whatsapp="${whatsapp}" hidden>
          <div class="form-grid">
            <label>Your name <span>*</span><input name="name" autocomplete="name" required maxlength="100"></label>
            <label>Company<input name="company" autocomplete="organization" maxlength="120"></label>
            <label>Work email <span id="quote-email-required">*</span><input type="email" name="email" autocomplete="email" required maxlength="160"></label>
            <label>Phone<input type="tel" name="phone" autocomplete="tel" maxlength="35"></label>
            <label>Product or service <span>*</span><select id="quote-product" name="product" required><option value="">Select a product or service</option>${products.map(product => `<option value="${product.slug}">${esc(product.name)}</option>`).join('')}<option value="site-services">Site erection or exhaust integration</option><option value="other">Other or unsure</option></select></label>
            <label>Project location<input name="location" maxlength="120" placeholder="Area or city"></label>
            <label class="full-width">Requirements <span>*</span><textarea name="requirements" rows="5" required minlength="10" maxlength="1200" aria-describedby="quote-hint" placeholder="Application, quantity, specifications and target date"></textarea></label>
            <div class="full-width">
              <label for="quote-photo">Photo (optional)</label>
              <input type="file" id="quote-photo" name="photo" accept="image/jpeg,image/png,image/webp" aria-describedby="quote-photo-hint quote-photo-status">
              <p class="form-hint" id="quote-photo-hint">Choose a JPG, PNG or WebP photo up to 10 MB. Attach it in WhatsApp or Gmail before sending.</p>
              <p id="quote-photo-status" role="status" aria-live="polite"></p>
              <button id="remove-photo" class="button secondary" type="button" hidden>Remove photo</button>
              <img class="quote-photo-preview" id="quote-photo-preview" alt="Selected enquiry photo" hidden>
            </div>
            <label class="full-width">Send via <span>*</span><select name="channel" required><option value="email">Email (Gmail)</option><option value="whatsapp">WhatsApp</option></select></label>
          </div>
          <p class="form-hint" id="quote-hint">Include the application, quantity and any measurements you have.</p>
          <p class="form-hint privacy-note" id="privacy-note">Opening WhatsApp or Gmail shares the draft with that service. We receive it when you send it. <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer">Privacy Policy<span class="visually-hidden"> (opens in a new tab)</span> ${icon('diagonal')}</a></p>
          <button class="button primary" type="submit" aria-describedby="privacy-note">Prepare enquiry ${icon('arrow')}</button>
        </form>
        <div class="draft-panel" id="quote-draft" hidden>
          <h3 tabindex="-1" id="draft-heading">Review your draft</h3>
          <p id="quote-draft-instructions"></p>
          <p class="quote-attachment-note" id="quote-attachment-note" hidden></p>
          <label id="draft-subject-field">Subject<input type="text" id="draft-subject" maxlength="200"></label>
          <label>Message<textarea id="draft-text" rows="12" required></textarea></label>
          <div class="actions"><a class="button primary" id="open-quote-draft" target="_blank" rel="noopener noreferrer">Open Gmail</a><button class="button secondary" id="copy-enquiry" type="button">Copy enquiry</button></div>
          <p class="copy-status" id="copy-status" role="status"></p>
        </div>
      </div>
      <aside class="enquiry-aside"><div class="address-panel">
        ${kicker('CONTACT LOTUS ENGINEERING')}<h2>Call or email us</h2>
        <a class="contact-line" href="tel:${company.tel}">${icon('phone')} ${company.phone}</a>
        <a class="contact-line" href="mailto:${company.email}">${icon('mail')} ${company.email}</a>
        <address>${company.street}<br>${company.locality} – ${company.pin}<br>${company.region}, India</address>
        ${line('Get directions', maps)}
      </div><div class="quote-note"><h3>Useful attachments</h3><ul><li>Fan or motor nameplate photos</li><li>Duct layout or dimensioned drawings</li><li>Material, finish or inspection specifications</li></ul></div></aside>
    </div></section>
  `,
});

const organization = {
  '@type': 'Organization', '@id': origin + '/#organization', name: company.name,
  image: origin + '/assets/' + fanFront + '.webp',
  url: origin + '/', email: company.email, telephone: company.tel, sameAs: [company.justdial],
  address: {'@type': 'PostalAddress', streetAddress: company.street, addressLocality: 'Bengaluru', addressRegion: company.region, postalCode: company.pin, addressCountry: 'IN'},
};
const schema = (path, page) => {
  const site = {'@type': 'WebSite', '@id': origin + '/#website', name: company.name, url: origin + '/', publisher: {'@id': organization['@id']}};
  const pageData = {
    '@type': path === '/about/' ? 'AboutPage' : path === enquiry ? 'ContactPage' : path === catalog ? 'CollectionPage' : page.questions ? 'FAQPage' : 'WebPage',
    '@id': origin + path + '#webpage', name: page.title, url: origin + path,
    description: page.description, inLanguage: 'en-IN', isPartOf: {'@id': site['@id']}, about: {'@id': organization['@id']},
  };
  const graph = [organization, site, pageData];
  if (page.crumbs) {
    const breadcrumbId = origin + path + '#breadcrumb';
    pageData.breadcrumb = {'@id': breadcrumbId};
    graph.push({'@type': 'BreadcrumbList', '@id': breadcrumbId, itemListElement: [['Home', '/'], ...page.crumbs].map(([name, href], i) => ({'@type': 'ListItem', position: i + 1, name, item: origin + href}))});
  }
  if (page.questions) {
    pageData.mainEntity = page.questions.map(([name, answer]) => ({'@type':'Question', name, acceptedAnswer:{'@type':'Answer', text:answer}}));
  }
  if (page.product) {
    const p = page.product;
    const entity = {'@type': 'Product', '@id': origin + path + '#product', name: p.name, description: p.summary, url: origin + path, category: p.category, manufacturer: {'@id': organization['@id']}};
    graph.push(entity);
    pageData.about = {'@id': entity['@id']};
  }
  if (path === catalog) {
    pageData.mainEntity = {'@type': 'ItemList', itemListElement: products.map((p, i) => ({'@type':'ListItem', position:i + 1, name:p.name, url:origin + productPath(p)}))};
  }
  return JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
};

const render = (path, page) => {
  const title = page.title + ' | Lotus Engineering';
  const photo = page.image ? origin + '/assets/' + page.image + '.webp' : '';
  return `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${noindex || page.notFound ? '<meta name="robots" content="noindex, nofollow">' : ''}
  ${page.notFound ? '' : `<link rel="canonical" href="${esc(origin + path)}">`}
  ${path === '/' && origin === 'https://lotus-engineering.vercel.app' ? '<meta name="google-site-verification" content="jznYEGG9kk0uZKgHmG3Yo2PD54LyX7ceNhM5JTMgX70">' : ''}
  <meta name="theme-color" content="#10161d">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Lotus Engineering">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:url" content="${esc(origin + path)}">
  <meta property="og:locale" content="en_IN">
  ${photo ? `<meta property="og:image" content="${esc(photo)}"><meta property="og:image:alt" content="${esc(imageAlt[page.image])}">` : ''}
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16'/%3E" type="image/svg+xml">
  <link rel="stylesheet" href="/assets/site.css">
  <script src="/assets/site.js" defer></script>
  ${page.notFound ? '' : `<script type="application/ld+json">${schema(path, page)}</script>`}
</head>
<body>
  ${header(page.active)}
  <main id="main">${page.body}</main>
  ${footer}
</body>
</html>`;
};

await rm(out, {recursive:true, force:true});
await mkdir(out, {recursive:true});
await cp(new URL('./web/', import.meta.url), out, {recursive:true});
const paths = [...sections.keys()];
for (const [path, page] of sections) {
  const directory = join(out.pathname, path);
  await mkdir(directory, {recursive:true});
  await writeFile(join(directory, 'index.html'), render(path, page));
}
const missingPage = {
  notFound: true,
  title: 'Page unavailable',
  description: 'Find your way back to Lotus Engineering’s product catalogue.',
  body: `<section class="page-intro"><div class="wrap intro-inner"><h1>Page unavailable</h1><p>Explore the catalogue or return to the home page.</p><div class="actions">${button('Browse products', catalog)}${button('Home', '/', 'outline')}</div></div></section>`,
};
await writeFile(new URL('404.html', out), render('/404.html', missingPage));
const robots = 'User-agent: *\nAllow: /\n';
await writeFile(new URL('robots.txt', out), noindex ? robots : robots + 'Sitemap: ' + origin + '/sitemap.xml\n');
await writeFile(new URL('sitemap.xml', out), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => '  <url><loc>' + esc(origin + path) + '</loc></url>').join('\n')}\n</urlset>\n`);
console.log('Built ' + paths.length + ' pages.');
