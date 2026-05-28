// Single source of truth for all navigation targets and links.
// Import this in HeroNavSection, AltNavbar, Navbar, and Footer.

export const SNAP = {
  hero:     'snap-hero',
  gap:      'snap-gap',
  bqegvir:  'snap-bqegvir',
  bqegvir2: 'snap-bqegvir-2',
  madpp0:   'snap-madpp-0',
  madpp1:   'snap-madpp-1',
  madpp2:   'snap-madpp-2',
  uybpcer:  'snap-uybpcer',
  ydnlyc:   'snap-ydnlyc',
  insight:  'snap-insight',
  bpap:     'snap-bpap',
  partners: 'snap-partners',
  battery:  'snap-battery',
  footer:   'snap-footer',
} as const

export function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: 'smooth' })
}

export const NAV_LINKS = [
  { key: 'product',    label: 'Product',    target: SNAP.bpap    },
  { key: 'technology', label: 'Technology', target: SNAP.madpp0  },
  { key: 'regulation', label: 'Regulation', target: SNAP.gap     },
  { key: 'about',      label: 'About',      target: SNAP.bqegvir },
] as const

export type NavKey = typeof NAV_LINKS[number]['key']

export const NAV_DROPDOWNS: Record<NavKey, { label: string; target: string | null }[]> = {
  product: [
    { label: 'Battery Passport',      target: SNAP.bpap    },
    { label: 'Reverse Logistics',     target: SNAP.ydnlyc  },
    { label: 'Compliance Automation', target: SNAP.uybpcer },
  ],
  technology: [
    { label: 'Agentic AI Intelligence', target: SNAP.madpp0 },
    { label: 'PQ Secure Blockchain',    target: SNAP.madpp0 },
  ],
  regulation: [
    { label: 'EUBR Enters Force',      target: SNAP.gap },
    { label: 'Carbon Declarations',    target: SNAP.gap },
    { label: 'Implementation Window',  target: SNAP.gap },
    { label: 'Full DPP Mandatory',     target: SNAP.gap },
    { label: 'EU PQ Mandate',          target: SNAP.gap },
    { label: 'Circular Economy Phase', target: SNAP.gap },
  ],
  about: [
    { label: 'Our Pilots',  target: SNAP.uybpcer  },
    { label: 'Book a Demo', target: null           },
    { label: 'Awards',      target: SNAP.bqegvir2 },
    { label: 'Contact Us',  target: 'contact'      },
  ],
}

// Mobile nav — flat structure for the drawer
export const MOBILE_NAV_COLS = [
  {
    title: 'Product',
    links: [
      { label: 'Battery Passport',      target: SNAP.bpap    },
      { label: 'Reverse Logistics',     target: SNAP.ydnlyc  },
      { label: 'Compliance Automation', target: SNAP.uybpcer },
    ],
  },
  {
    title: 'Technology',
    links: [
      { label: 'Agentic AI',         target: SNAP.madpp0 },
      { label: 'PQ Blockchain',      target: SNAP.madpp0 },
    ],
  },
  {
    title: 'Regulation',
    links: [
      { label: 'EUBR enters force',      target: SNAP.gap },
      { label: 'Full DPP mandatory',     target: SNAP.gap },
      { label: 'EU PQ mandate',          target: SNAP.gap },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Pilots',  target: SNAP.uybpcer  },
      { label: 'Awards',      target: SNAP.bqegvir2 },
      { label: 'Contact Us',  target: 'contact'      },
    ],
  },
] as const
