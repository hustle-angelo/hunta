// Hunta — Main Application Entry
import './style.css';
import { BRAND, CONTACT, NAV_LINKS } from './data.js';
import { FEATURED, MENU_CATEGORIES, MENU_ITEMS, PARTY_TRAYS, NOMAD } from './data.js';
import { placeholderDataUri, placeholderSrcSet, placeholderInline, heroPlaceholder } from './placeholders.js';

// ============================================================
// DOM Helpers
// ============================================================
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function createEl(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => {
    if (k === 'class') el.className = v;
    else if (k === 'dataset') Object.entries(v).forEach(([dk, dv]) => el.dataset[dk] = dv);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else el.setAttribute(k, v);
  });
  children.flat().forEach(c => {
    if (c instanceof Node) el.appendChild(c);
    else if (c != null) el.appendChild(document.createTextNode(String(c)));
  });
  return el;
}

function svgIcon(name, size = 20) {
  const icons = {
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><polyline points="6 9 12 15 18 9"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><polyline points="20 6 9 17 4 12"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 6.91 8.26 12 2"/></svg>`,
    house: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="${size}" height="${size}"><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></svg>`,
  };
  return icons[name] || '';
}

// ============================================================
// State
// ============================================================
const state = {
  activeMenuTab: MENU_CATEGORIES[0],
  traySize: 'small', // 'small' | 'regular'
  orderDialog: { open: false, trayId: null, qty: 1 },
  scrollY: 0,
};

// ============================================================
// Render Functions
// ============================================================

// --- Navigation ---
function renderNav() {
  const nav = createEl('nav', { class: 'nav', role: 'navigation', 'aria-label': 'Main navigation' }, [
    createEl('div', { class: 'nav__inner' }, [
      createEl('a', { class: 'nav__brand', href: '#', 'aria-label': `${BRAND.name} - Home` }, [
        createEl('span', { class: 'nav__brand-mark' }, BRAND.name.charAt(0)),
        BRAND.name,
      ]),
      createEl('div', { class: 'nav__links', role: 'menubar' }, NAV_LINKS.map(link =>
        createEl('a', {
          class: 'nav__link' + (link.id === 'visit' ? ' nav__link--cta' : ''),
          href: link.href,
          role: 'menuitem',
          'aria-current': link.id === 'menu' ? 'page' : undefined,
        }, link.label)
      )),
      createEl('div', { class: 'nav__actions' }, [
        createEl('a', { class: 'btn btn--primary nav__cta', href: '#party-trays' }, 'Order Now'),
        createEl('button', {
          class: 'nav__menu-btn',
          'aria-label': 'Open menu',
          'aria-expanded': 'false',
          'aria-controls': 'nav-drawer',
          onclick: toggleDrawer,
        }, svgIcon('menu', 24)),
      ]),
    ]),
    // Mobile drawer
    createEl('div', { id: 'nav-drawer', class: 'nav__drawer', role: 'dialog', 'aria-label': 'Navigation menu', hidden: '' }, [
      ...NAV_LINKS.map(link =>
        createEl('a', { class: 'nav__drawer-link', href: link.href, onclick: closeDrawer }, link.label)
      ),
      createEl('a', { class: 'btn btn--primary nav__drawer-cta', href: '#party-trays', onclick: closeDrawer }, 'Order Party Tray'),
    ]),
  ]);
  return nav;
}

let drawerOpen = false;
function toggleDrawer() {
  const drawer = $('#nav-drawer');
  const btn = $('.nav__menu-btn');
  drawerOpen = !drawerOpen;
  drawer.hidden = !drawerOpen;
  drawer.classList.toggle('open', drawerOpen);
  btn.setAttribute('aria-expanded', drawerOpen);
  btn.innerHTML = svgIcon(drawerOpen ? 'close' : 'menu', 24);
  document.body.style.overflow = drawerOpen ? 'hidden' : '';
}
function closeDrawer() {
  if (!drawerOpen) return;
  drawerOpen = false;
  const drawer = $('#nav-drawer');
  const btn = $('.nav__menu-btn');
  drawer.classList.remove('open');
  setTimeout(() => { drawer.hidden = true; }, 250);
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = svgIcon('menu', 24);
  document.body.style.overflow = '';
}

// --- Hero ---
function renderHero() {
  const section = createEl('section', { class: 'section section--hero hero banig-bg', id: 'hero', 'aria-labelledby': 'hero-title' }, [
    createEl('div', { class: 'container hero__inner' }, [
      createEl('div', { class: 'hero__copy' }, [
        createEl('p', { class: 'hero__eyebrow' }, 'Heritage Home Cooking'),
        createEl('h1', { id: 'hero-title', class: 'hero__title' }, [
          'Lutong Pamana, ',
          createEl('em', {}, 'shared at your table.'),
        ]),
        createEl('p', { class: 'hero__sub' }, BRAND.subline),
        createEl('div', { class: 'hero__actions' }, [
          createEl('a', { class: 'btn btn--primary btn--lg', href: '#menu' }, 'View Menu'),
          createEl('a', { class: 'btn btn--forest-outline btn--lg', href: '#party-trays' }, 'Order Party Tray'),
        ]),
        createEl('div', { class: 'hero__trust' }, [
          createEl('span', { class: 'hero__trust-item' }, [createEl('span', { class: 'hero__trust-dot' }), ' Award-winning Minukmok']),
          createEl('span', { class: 'hero__trust-item' }, [createEl('span', { class: 'hero__trust-dot' }), ' Cooked after ordering']),
          createEl('span', { class: 'hero__trust-item' }, [createEl('span', { class: 'hero__trust-dot' }), ' Party trays 1–2 days ahead']),
        ]),
      ]),
      createEl('div', { class: 'hero__visual' }, [
        createEl('div', { class: 'hero__visual-img' }, [
          createEl('img', { src: heroPlaceholder(), alt: '', loading: 'eager', fetchpriority: 'high', decoding: 'async' }),
        ]),
        createEl('div', { class: 'hero__chip' }, '₱488'),
      ]),
    ]),
  ]);
  return section;
}

// --- Featured ---
function renderFeatured() {
  const { minukmok, setMeals } = FEATURED;
  const section = createEl('section', { class: 'section section--lg featured', id: 'featured', 'aria-labelledby': 'featured-title' }, [
    createEl('div', { class: 'container' }, [
      createEl('header', { class: 'featured__header' }, [
        createEl('p', { class: 'featured__eyebrow badge badge--heritage' }, 'Featured'),
        createEl('h2', { id: 'featured-title', class: 'featured__title' }, 'House Specialties'),
        createEl('p', { class: 'featured__lead' }, 'Our award-winning DIY Minukmok and curated set meals for family gatherings.'),
      ]),
      createEl('div', { class: 'featured__grid' }, [
        // Minukmok spotlight
        createEl('article', { class: 'card minukmok' }, [
          createEl('div', { class: 'card__media minukmok__media' }, [
            createEl('img', { src: placeholderDataUri({ category: 'featured', itemId: 'minukmok', width: 800, height: 450 }), alt: '', loading: 'lazy' }),
            createEl('span', { class: 'badge badge--award minukmok__badge' }, minukmok.badge),
          ]),
          createEl('div', { class: 'minukmok__content' }, [
            createEl('h3', { class: 'minukmok__name' }, minukmok.name),
            createEl('p', { class: 'minukmok__price' }, `₱${minukmok.price.toLocaleString()}`),
            createEl('p', { class: 'minukmok__desc' }, minukmok.desc),
          ]),
        ]),
        // Set meals
        ...setMeals.map(meal => createEl('article', { class: 'card set-meal' }, [
          createEl('div', { class: 'card__media set-meal__media' }, [
            createEl('img', { src: placeholderDataUri({ category: 'featured', itemId: meal.id, width: 400, height: 300 }), alt: '', loading: 'lazy' }),
            createEl('span', { class: 'badge badge--serves card__badges', style: 'top:1rem; right:1rem; left:auto' }, `Serves ${meal.serves}`),
          ]),
          createEl('div', { class: 'card__content set-meal__content' }, [
            createEl('p', { class: 'set-meal__serves badge badge--heritage' }, 'Set Meal'),
            createEl('h3', { class: 'set-meal__name' }, meal.name),
            createEl('p', { class: 'set-meal__price' }, `₱${meal.price.toLocaleString()}`),
            createEl('ul', { class: 'set-meal__includes' }, meal.includes.map(item => createEl('li', {}, item))),
            createEl('button', { class: 'btn btn--forest set-meal__btn', onclick: () => openOrderDialog(meal.id, meal.name, meal.price) }, 'Order This Set'),
          ]),
        ])),
      ]),
    ]),
  ]);
  return section;
}

// --- Menu ---
function renderMenu() {
  const section = createEl('section', { class: 'section section--lg menu', id: 'menu', 'aria-labelledby': 'menu-title' }, [
    createEl('div', { class: 'container' }, [
      createEl('header', { class: 'menu__header' }, [
        createEl('h2', { id: 'menu-title', class: 'menu__title' }, 'Our Menu'),
        createEl('p', { class: 'menu__subtitle' }, 'Lutong pamana classics, comfort favorites, and daily brews — all cooked to order.'),
      ]),
      // Tabs
      createEl('div', { class: 'menu__tabs', role: 'tablist', 'aria-label': 'Menu categories' }, MENU_CATEGORIES.map((cat, i) =>
        createEl('button', {
          class: 'menu__tab' + (i === 0 ? ' active' : ''),
          role: 'tab',
          'aria-selected': i === 0,
          'aria-controls': `panel-${cat.toLowerCase()}`,
          id: `tab-${cat.toLowerCase()}`,
          dataset: { category: cat },
          onclick: (e) => switchMenuTab(cat, e.currentTarget),
        }, cat)
      )),
      // Panels
      createEl('div', { class: 'menu__panels' }, MENU_CATEGORIES.map((cat, i) =>
        createEl('div', {
          class: 'menu__panel' + (i === 0 ? ' active' : ''),
          role: 'tabpanel',
          'aria-labelledby': `tab-${cat.toLowerCase()}`,
          id: `panel-${cat.toLowerCase()}`,
        }, renderMenuCategory(cat))
      )),
    ]),
  ]);
  return section;
}

function renderMenuCategory(category) {
  const items = MENU_ITEMS[category] || [];
  return items.map(item => createEl('article', { class: 'card', dataset: { id: item.id } }, [
    createEl('div', { class: 'card__media' }, [
      createEl('img', {
        src: placeholderDataUri({ category, itemId: item.id, width: 400, height: 300 }),
        srcset: placeholderSrcSet({ category, itemId: item.id, baseWidth: 400 }),
        sizes: '(max-width: 480px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw',
        alt: '',
        loading: 'lazy',
        decoding: 'async',
      }),
      item.badges.length > 0 && createEl('div', { class: 'card__badges' }, item.badges.map(b =>
        createEl('span', { class: `badge badge--${b}` }, badgeLabel(b))
      )),
    ]),
    createEl('div', { class: 'card__content' }, [
      createEl('h3', { class: 'card__name' }, item.name),
      createEl('p', { class: 'card__desc' }, item.desc),
      createEl('div', { class: 'card__footer' }, [
        createEl('span', { class: 'card__price price-range' }, `₱${formatPrice(item.price)}`),
        createEl('button', { class: 'btn btn--primary btn--sm', onclick: () => addToOrder(item) }, 'Add'),
      ]),
    ]),
  ])).join('');
}

function badgeLabel(badge) {
  const labels = { heritage: 'Lutong Pamana', bestseller: 'Best Seller', musttry: 'Must Try' };
  return labels[badge] || badge;
}

function formatPrice(price) {
  if (typeof price === 'object' && price.min && price.max) return `${price.min.toLocaleString()}–${price.max.toLocaleString()}`;
  return price.toLocaleString();
}

function switchMenuTab(category, tabEl) {
  state.activeMenuTab = category;
  $$('.menu__tab').forEach(t => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });
  tabEl.classList.add('active');
  tabEl.setAttribute('aria-selected', 'true');
  $$('.menu__panel').forEach(p => p.classList.remove('active'));
  $(`#panel-${category.toLowerCase()}`).classList.add('active');
  // Smooth scroll to panel on mobile
  if (window.innerWidth < 768) {
    $(`#panel-${category.toLowerCase()}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// --- Party Trays ---
function renderPartyTrays() {
  const section = createEl('section', { class: 'section section--lg trays', id: 'party-trays', 'aria-labelledby': 'trays-title' }, [
    createEl('div', { class: 'container' }, [
      createEl('header', { class: 'trays__header' }, [
        createEl('p', { class: 'trays__eyebrow badge badge--heritage' }, 'Party Trays'),
        createEl('h2', { id: 'trays-title', class: 'trays__title' }, 'Feed the Barkada'),
        createEl('p', { class: 'trays__lead' }, 'Generous trays for celebrations, meetings, or family weekends. Order 1–2 days ahead.'),
      ]),
      // Size toggle
      createEl('div', { class: 'trays__toggle', role: 'radiogroup', 'aria-label': 'Tray size' }, [
        ['small', 'Small (6–9 pax)'], ['regular', 'Regular (10–15 pax)'].map(([val, label]) =>
          createEl('button', {
            class: 'trays__toggle-btn' + (val === state.traySize ? ' active' : ''),
            role: 'radio',
            'aria-checked': val === state.traySize,
            dataset: { size: val },
            onclick: (e) => setTraySize(val, e.currentTarget),
          }, label)
        ),
      ]),
      // Tray grid
      createEl('div', { class: 'trays__grid', role: 'list' }, PARTY_TRAYS.trays.map(tray =>
        createEl('article', { class: 'tray-card', role: 'listitem', dataset: { id: tray.id } }, [
          createEl('div', { class: 'tray-card__media' }, [
            createEl('img', { src: placeholderDataUri({ category: 'tray', itemId: tray.id, width: 400, height: 300 }), alt: '', loading: 'lazy' }),
          ]),
          createEl('div', { class: 'tray-card__content' }, [
            createEl('h3', { class: 'tray-card__name' }, tray.name),
            createEl('p', { class: 'tray-card__desc' }, tray.desc),
            createEl('div', { class: 'tray-card__footer' }, [
              createEl('span', { class: 'tray-card__price', id: `price-${tray.id}` }, `₱${getTrayPrice(tray).toLocaleString()}`),
              createEl('button', { class: 'btn btn--primary btn--sm tray-card__btn', onclick: () => openOrderDialog(tray.id, tray.name, getTrayPrice(tray)) }, 'Order'),
            ]),
          ]),
        ])
      )),
      // Policy
      createEl('div', { class: 'trays__policy' }, PARTY_TRAYS.policy.map((p, i) =>
        createEl('span', { class: 'trays__policy-item' }, [
          createEl('span', { class: 'trays__policy-dot' }), p
        ])
      )),
    ]),
  ]);
  return section;
}

function getTrayPrice(tray) {
  const mult = PARTY_TRAYS[state.traySize].multiplier;
  return Math.round(tray.basePrice * mult);
}

function setTraySize(size, btnEl) {
  state.traySize = size;
  $$('.trays__toggle-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-checked', 'false');
  });
  btnEl.classList.add('active');
  btnEl.setAttribute('aria-checked', 'true');
  // Update all prices
  PARTY_TRAYS.trays.forEach(tray => {
    const priceEl = $(`#price-${tray.id}`);
    if (priceEl) priceEl.textContent = `₱${getTrayPrice(tray).toLocaleString()}`;
  });
}

// --- Nomad Spirits ---
function renderNomad() {
  const section = createEl('section', { class: 'section section--lg nomad', id: 'nomad-spirits', 'aria-labelledby': 'nomad-title' }, [
    createEl('div', { class: 'container nomad__inner' }, [
      createEl('div', { class: 'nomad__brand' }, [
        createEl('p', { class: 'nomad__label' }, 'Nomad Spirits'),
        createEl('h2', { id: 'nomad-title', class: 'nomad__title' }, 'Craft Cocktails'),
        createEl('p', { class: 'nomad__desc' }, 'Seven signature cocktails at ₱250 each. Bold, playful, made for sharing.'),
        createEl('a', { class: 'nomad__ig', href: NOMAD.instagram, target: '_blank', rel: 'noopener' }, [
          svgIcon('instagram', 20), NOMAD.handle
        ]),
      ]),
      createEl('div', { class: 'nomad__cocktails', role: 'list' }, NOMAD.cocktails.map(cocktail =>
        createEl('article', { class: 'cocktail', role: 'listitem' }, [
          createEl('h3', { class: 'cocktail__name' }, [
            cocktail.name,
            createEl('span', { class: 'cocktail__price' }, `₱${NOMAD.cocktailPrice}`)
          ]),
          createEl('div', { class: 'cocktail__tags' }, cocktail.tags.map(tag =>
            createEl('span', { class: 'cocktail__tag' }, tag)
          )),
        ])
      )),
      // Beer promo
      createEl('div', { class: 'nomad__beer' }, [
        createEl('h3', { class: 'nomad__beer-title' }, NOMAD.beerPromo.title),
        createEl('p', { class: 'nomad__beer-desc' }, NOMAD.beerPromo.desc),
        createEl('p', { class: 'nomad__beer-price' }, NOMAD.beerPromo.price),
      ]),
    ]),
  ]);
  return section;
}

// --- Footer ---
function renderFooter() {
  const footer = createEl('footer', { class: 'footer', id: 'footer', role: 'contentinfo' }, [
    createEl('div', { class: 'container footer__main' }, [
      // Brand column
      createEl('div', { class: 'footer__brand' }, [
        createEl('p', { class: 'footer__motto' }, '"All dishes are cooked after ordering."'),
        createEl('p', { class: 'footer__desc' }, BRAND.subline),
      ]),
      // Hours
      createEl('div', { class: 'footer__col' }, [
        createEl('h3', { class: 'footer__col-title' }, 'Hours'),
        createEl('ul', { class: 'footer__list' }, [
          createEl('li', {}, `Weekdays: ${CONTACT.hours.weekdays}`),
          createEl('li', {}, `Weekends: ${CONTACT.hours.weekends}`),
        ]),
      ]),
      // Contact
      createEl('div', { class: 'footer__col' }, [
        createEl('h3', { class: 'footer__col-title' }, 'Contact'),
        createEl('ul', { class: 'footer__list' }, [
          createEl('li', {}, createEl('a', { class: 'footer__contact-item', href: `tel:${CONTACT.phone}` }, [
            svgIcon('phone', 20), CONTACT.phone
          ])),
          createEl('li', {}, createEl('a', { class: 'footer__contact-item', href: `mailto:${CONTACT.email}` }, [
            svgIcon('email', 20), CONTACT.email
          ])),
        ]),
      ]),
      // Map / Find us
      createEl('div', { class: 'footer__col' }, [
        createEl('h3', { class: 'footer__col-title' }, 'Find Us'),
        createEl('div', { class: 'footer__map' }, [
          createEl('a', { class: 'footer__map-link', href: CONTACT.mapsUrl, target: '_blank', rel: 'noopener' }, [
            svgIcon('mapPin', 48),
            createEl('span', { class: 'footer__map-text' }, 'Get Directions'),
            createEl('span', { class: 'footer__map-address' }, CONTACT.address),
          ]),
        ]),
      ]),
    ]),
    createEl('div', { class: 'container footer__bottom' }, [
      createEl('p', {}, `© ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.`),
      createEl('div', { class: 'footer__socials' }, [
        createEl('a', { class: 'footer__social', href: CONTACT.socials.instagram, target: '_blank', rel: 'noopener', 'aria-label': 'Instagram' }, svgIcon('instagram', 20)),
        createEl('a', { class: 'footer__social', href: CONTACT.socials.facebook, target: '_blank', rel: 'noopener', 'aria-label': 'Facebook' }, svgIcon('facebook', 20)),
      ]),
    ]),
  ]);
  return footer;
}

// --- Order Dialog ---
function renderOrderDialog() {
  const overlay = createEl('div', { class: 'dialog-overlay', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'dialog-title', hidden: '' }, [
    createEl('div', { class: 'dialog' }, [
      createEl('header', { class: 'dialog__header' }, [
        createEl('h2', { id: 'dialog-title', class: 'dialog__title' }, 'Order Party Tray'),
        createEl('button', { class: 'dialog__close', onclick: closeOrderDialog, 'aria-label': 'Close' }, svgIcon('close', 24)),
      ]),
      createEl('div', { class: 'dialog__body' }, [
        createEl('div', { class: 'dialog__section' }, [
          createEl('label', { class: 'dialog__label', for: 'dialog-tray' }, 'Tray'),
          createEl('select', { id: 'dialog-tray', class: 'dialog__select', onchange: updateOrderSummary }, PARTY_TRAYS.trays.map(t =>
            createEl('option', { value: t.id, selected: false }, `${t.name} — ₱${getTrayPrice(t).toLocaleString()} (${PARTY_TRAYS[state.traySize].serves})`)
          )),
        ]),
        createEl('div', { class: 'dialog__section' }, [
          createEl('label', { class: 'dialog__label', for: 'dialog-size' }, 'Size'),
          createEl('select', { id: 'dialog-size', class: 'dialog__select', onchange: (e) => { state.traySize = e.target.value; updateOrderSummary(); } }, [
            createEl('option', { value: 'small', selected: state.traySize === 'small' }, `Small — serves ${PARTY_TRAYS.small.serves}`),
            createEl('option', { value: 'regular', selected: state.traySize === 'regular' }, `Regular — serves ${PARTY_TRAYS.regular.serves}`),
          ]),
        ]),
        createEl('div', { class: 'dialog__section' }, [
          createEl('label', { class: 'dialog__label' }, 'Quantity'),
          createEl('div', { class: 'dialog__qty' }, [
            createEl('button', { class: 'qty-btn', type: 'button', onclick: () => changeQty(-1), 'aria-label': 'Decrease' }, '−'),
            createEl('span', { class: 'qty-value', id: 'qty-value' }, '1'),
            createEl('button', { class: 'qty-btn', type: 'button', onclick: () => changeQty(1), 'aria-label': 'Increase' }, '+'),
          ]),
        ]),
        createEl('div', { class: 'dialog__summary', 'aria-live': 'polite' }, [
          createEl('div', { class: 'summary-row' }, [createEl('span', { class: 'label' }, 'Subtotal'), createEl('span', { class: 'value', id: 'summary-subtotal' }, '₱0')]),
          createEl('div', { class: 'summary-row' }, [createEl('span', { class: 'label' }, 'Downpayment (50%)'), createEl('span', { class: 'value', id: 'summary-downpayment' }, '₱0')]),
          createEl('div', { class: 'summary-row total' }, [createEl('span', { class: 'label' }, 'Total Due Now'), createEl('span', { class: 'value', id: 'summary-total' }, '₱0')]),
        ]),
        createEl('p', { class: 'dialog__policy' }, 'Order 1–2 days in advance. 50% downpayment confirms your order. Delivery fees apply based on location.'),
        createEl('div', { class: 'dialog__actions' }, [
          createEl('button', { class: 'btn btn--ghost', onclick: closeOrderDialog }, 'Cancel'),
          createEl('button', { class: 'btn btn--primary', onclick: submitOrder }, 'Send Order'),
        ]),
      ]),
    ]),
  ]);
  return overlay;
}

function openOrderDialog(trayId = null, trayName = '', trayPrice = 0) {
  state.orderDialog = { open: true, trayId, qty: 1 };
  const overlay = $('.dialog-overlay');
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add('open'));
  document.body.style.overflow = 'hidden';
  // Pre-select tray if provided
  if (trayId) {
    const select = $('#dialog-tray');
    select.value = trayId;
    $('#dialog-size').value = state.traySize;
    updateOrderSummary();
  }
}

function closeOrderDialog() {
  const overlay = $('.dialog-overlay');
  overlay.classList.remove('open');
  setTimeout(() => { overlay.hidden = true; document.body.style.overflow = ''; }, 250);
  state.orderDialog.open = false;
}

function changeQty(delta) {
  state.orderDialog.qty = Math.max(1, state.orderDialog.qty + delta);
  $('#qty-value').textContent = state.orderDialog.qty;
  updateOrderSummary();
}

function updateOrderSummary() {
  const trayId = $('#dialog-tray').value;
  const tray = PARTY_TRAYS.trays.find(t => t.id === trayId);
  if (!tray) return;
  const price = getTrayPrice(tray);
  const subtotal = price * state.orderDialog.qty;
  const downpayment = Math.round(subtotal * 0.5);
  $('#summary-subtotal').textContent = `₱${subtotal.toLocaleString()}`;
  $('#summary-downpayment').textContent = `₱${downpayment.toLocaleString()}`;
  $('#summary-total').textContent = `₱${downpayment.toLocaleString()}`;
}

function submitOrder() {
  const trayId = $('#dialog-tray').value;
  const tray = PARTY_TRAYS.trays.find(t => t.id === trayId);
  if (!tray) return;
  const price = getTrayPrice(tray);
  const subtotal = price * state.orderDialog.qty;
  const downpayment = Math.round(subtotal * 0.5);
  const sizeLabel = PARTY_TRAYS[state.traySize].label;
  const serves = PARTY_TRAYS[state.traySize].serves;

  const message = encodeURIComponent(
    `HUNTA PARTY TRAY ORDER\n` +
    `------------------------\n` +
    `Tray: ${tray.name} (${sizeLabel}, serves ${serves})\n` +
    `Qty: ${state.orderDialog.qty}\n` +
    `Unit: ₱${price.toLocaleString()}\n` +
    `Subtotal: ₱${subtotal.toLocaleString()}\n` +
    `Downpayment (50%): ₱${downpayment.toLocaleString()}\n` +
    `------------------------\n` +
    `Name: [Your Name]\n` +
    `Contact: [Phone/Email]\n` +
    `Delivery/Pickup: [Address or Pickup]\n` +
    `Preferred Date: [Date]\n` +
    `Notes: [Any dietary requests]`
  );

  // Try Viber first, fallback to mailto
  const viberUrl = `viber://forward?text=${message}`;
  const mailtoUrl = `mailto:${CONTACT.email}?subject=Hunta Party Tray Order&body=${message}`;

  // Open Viber (will fallback if not installed)
  window.location.href = viberUrl;
  setTimeout(() => { window.location.href = mailtoUrl; }, 500);

  showToast('Order details copied! Opening Viber/Email...', 'success');
  closeOrderDialog();
}

// --- Toast ---
function showToast(message, type = 'default') {
  let container = $('.toast-container');
  if (!container) {
    container = createEl('div', { class: 'toast-container' });
    document.body.appendChild(container);
  }
  const toast = createEl('div', { class: `toast toast--${type}` }, [
    message,
    createEl('button', { class: 'toast__close', onclick: (e) => e.target.closest('.toast').remove() }, svgIcon('close', 16)),
  ]);
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 5000);
}

// --- Scroll Top ---
function renderScrollTop() {
  const btn = createEl('button', { class: 'scroll-top', 'aria-label': 'Scroll to top', onclick: () => window.scrollTo({ top: 0, behavior: 'smooth' }) }, svgIcon('arrowUp', 24));
  return btn;
}

// ============================================================
// Main Init
// ============================================================
function init() {
  const app = $('#app');
  app.innerHTML = '';
  app.append(
    renderNav(),
    renderHero(),
    renderFeatured(),
    renderMenu(),
    renderPartyTrays(),
    renderNomad(),
    renderFooter(),
    renderOrderDialog(),
    renderScrollTop()
  );

  // Scroll handlers
  const nav = $('.nav');
  const scrollTop = $('.scroll-top');
  let ticking = false;
  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        state.scrollY = y;
        nav.classList.toggle('scrolled', y > 20);
        scrollTop.classList.toggle('visible', y > 400);
        // Update active nav link based on scroll
        updateActiveNavLink();
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // Smooth scroll for anchor links
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = $(href);
      if (target) {
        e.preventDefault();
        closeDrawer();
        const offset = nav.offsetHeight;
        const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: targetPos, behavior: 'smooth' });
        // Update URL without scroll jump
        history.pushState(null, '', href);
      }
    });
  });

  // Keyboard navigation for menu tabs
  document.addEventListener('keydown', e => {
    if (e.target.matches('.menu__tab')) {
      const tabs = $$('.menu__tab');
      const idx = tabs.indexOf(e.target);
      let nextIdx = idx;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    }
    if (e.key === 'Escape' && state.orderDialog.open) closeOrderDialog();
    if (e.key === 'Escape' && drawerOpen) closeDrawer();
  });

  // Close drawer on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 769 && drawerOpen) closeDrawer();
  });

  // Initial active nav
  updateActiveNavLink();
}

function updateActiveNavLink() {
  const sections = ['menu', 'party-trays', 'nomad-spirits', 'footer'];
  const navHeight = $('.nav').offsetHeight;
  let current = sections[0];
  sections.forEach(id => {
    const el = $(`#${id}`);
    if (el && el.getBoundingClientRect().top <= navHeight + 100) current = id;
  });
  $$('.nav__link, .nav__drawer-link').forEach(link => {
    const href = link.getAttribute('href')?.slice(1);
    link.setAttribute('aria-current', href === current ? 'page' : 'false');
  });
}

// Start
document.addEventListener('DOMContentLoaded', init);

// Hot module replacement for Vite
if (import.meta.hot) {
  import.meta.hot.accept('./data.js', () => { location.reload(); });
  import.meta.hot.accept('./style.css', () => { /* CSS HMR handled by Vite */ });
  import.meta.hot.accept('./placeholders.js', () => { location.reload(); });
}