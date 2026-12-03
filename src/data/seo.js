import { COMPANY, PRODUCTS } from './products.js';

export const SITE_URL = COMPANY.url;
const DEFAULT_IMAGE = `${SITE_URL}/images/yarva-logo.jpg`;

function setMetaTag(selector, attr, value) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (selector.includes('property="')) {
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (prop) el.setAttribute('property', prop);
    } else if (selector.includes('name="')) {
      const name = selector.match(/name="([^"]+)"/)?.[1];
      if (name) el.setAttribute('name', name);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(url) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setDynamicJsonLd(payload) {
  if (typeof document === 'undefined') return;
  const id = 'dynamic-seo-jsonld';
  let script = document.getElementById(id);
  if (!payload) {
    if (script) script.remove();
    return;
  }
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function resolveRoute(pathname = '/') {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';

  if (cleanPath === '/products') {
    return {
      type: 'section',
      sectionId: 'products',
      path: '/products',
      title: 'Surgical & Wound Care Product Catalogue | Yarva Surgicals',
      description:
        'Browse Yarva Surgicals medical consumables in Pune: absorbent cotton rolls, gamjee rolls, cotton balls, gauze swabs, crepe bandages, gloves, surgical masks, caps, and adhesive strips.',
      canonical: `${SITE_URL}/products`,
      image: DEFAULT_IMAGE,
      imageAlt: 'Yarva Surgicals product catalogue logo',
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Products', url: `${SITE_URL}/products` },
      ],
    };
  }

  if (cleanPath.startsWith('/products/')) {
    const slug = cleanPath.slice('/products/'.length);
    const product = PRODUCTS.find((p) => p.id === slug);
    if (product) {
      const sizesSummary = product.sizes.slice(0, 4).join(', ');
      return {
        type: 'product',
        sectionId: 'products',
        product,
        path: `/products/${product.id}`,
        title: `${product.name} — ${product.category} | Yarva Surgicals`,
        description: `${product.description} Available in ${sizesSummary}. Supplied by Yarva Surgicals in Pirangut, Pune, Maharashtra.`,
        canonical: `${SITE_URL}/products/${product.id}`,
        image: `${SITE_URL}${product.image}`,
        imageAlt: `${product.name} — ${product.category} by Yarva Surgicals`,
        breadcrumbs: [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Products', url: `${SITE_URL}/products` },
          { name: product.name, url: `${SITE_URL}/products/${product.id}` },
        ],
      };
    }
  }

  if (cleanPath === '/about') {
    return {
      type: 'section',
      sectionId: 'about',
      path: '/about',
      title: 'About Yarva Surgicals | Healthcare & Surgical Supplies, Pune',
      description:
        'Learn about Yarva Surgicals — a healthcare-focused surgical and wound care supplier in Pirangut, Pune serving hospitals, clinics, pharmacies, and distributors across Maharashtra.',
      canonical: `${SITE_URL}/about`,
      image: DEFAULT_IMAGE,
      imageAlt: 'Yarva Surgicals logo',
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'About Us', url: `${SITE_URL}/about` },
      ],
    };
  }

  if (cleanPath === '/contact') {
    return {
      type: 'section',
      sectionId: 'address',
      path: '/contact',
      title: 'Contact Yarva Surgicals | Pirangut, Mulshi, Pune',
      description: `Contact Yarva Surgicals at ${COMPANY.address}, phone ${COMPANY.phone}, or email ${COMPANY.email} for surgical and wound care supply enquiries.`,
      canonical: `${SITE_URL}/contact`,
      image: DEFAULT_IMAGE,
      imageAlt: 'Yarva Surgicals contact details',
      breadcrumbs: [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Contact', url: `${SITE_URL}/contact` },
      ],
    };
  }

  return {
    type: 'home',
    sectionId: null,
    path: '/',
    title: 'Yarva Surgicals | Surgical & Wound Care Supplies in Pune, Maharashtra',
    description:
      'Official website of Yarva Surgicals (Yarva Surgicals LLP, Pune) — supplying surgical and wound care essentials in Pirangut, Mulshi, Pune, Maharashtra: absorbent cotton rolls, gamjee rolls, gauze swabs, crepe bandages, gloves, and masks.',
    canonical: `${SITE_URL}/`,
    image: DEFAULT_IMAGE,
    imageAlt: 'Yarva Surgicals logo — Quality, Care, Better Tomorrow',
    breadcrumbs: [{ name: 'Home', url: `${SITE_URL}/` }],
  };
}

export function applySeoForRoute(route) {
  if (typeof document === 'undefined') return;

  document.title = route.title;
  setMetaTag('meta[name="description"]', 'content', route.description);
  setCanonical(route.canonical);

  setMetaTag('meta[property="og:title"]', 'content', route.title);
  setMetaTag('meta[property="og:description"]', 'content', route.description);
  setMetaTag('meta[property="og:url"]', 'content', route.canonical);
  setMetaTag('meta[property="og:image"]', 'content', route.image);
  setMetaTag('meta[property="og:image:alt"]', 'content', route.imageAlt);
  setMetaTag('meta[property="og:type"]', 'content', route.type === 'product' ? 'product' : 'website');

  setMetaTag('meta[name="twitter:title"]', 'content', route.title);
  setMetaTag('meta[name="twitter:description"]', 'content', route.description);
  setMetaTag('meta[name="twitter:image"]', 'content', route.image);
  setMetaTag('meta[name="twitter:image:alt"]', 'content', route.imageAlt);

  if (route.type === 'home') {
    setDynamicJsonLd(null);
    return;
  }

  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${route.canonical}#webpage`,
      url: route.canonical,
      name: route.title,
      description: route.description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${route.canonical}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${route.canonical}#breadcrumb`,
      itemListElement: route.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
  ];

  if (route.type === 'product' && route.product) {
    const p = route.product;
    graph.push({
      '@type': 'Product',
      '@id': `${route.canonical}#product`,
      name: p.name,
      category: p.category,
      description: p.description,
      image: `${SITE_URL}${p.image}`,
      url: route.canonical,
      brand: {
        '@type': 'Brand',
        name: COMPANY.name,
      },
      manufacturer: { '@id': `${SITE_URL}/#organization` },
      additionalProperty: [
        {
          '@type': 'PropertyValue',
          name: p.sizesLabel,
          value: p.sizes.join(', '),
        },
        ...(p.variants
          ? [
              {
                '@type': 'PropertyValue',
                name: 'Variants',
                value: p.variants.join(', '),
              },
            ]
          : []),
      ],
    });
  }

  setDynamicJsonLd({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
