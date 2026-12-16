/**
 * SITE SETTINGS
 * siteUrl: the public address of the site, no trailing slash.
 *   Set VITE_SITE_URL at build time, or edit the fallback below.
 * formEndpoint: a form service URL (e.g. Formspree "https://formspree.io/f/xxxxxxx").
 *   Set VITE_FORM_ENDPOINT at build time (GitHub → Settings → Secrets and variables → Actions → Variables).
 */
export const site = {
  siteUrl: (import.meta.env?.VITE_SITE_URL as string | undefined) || 'https://jeddausan.github.io/jed-dausan-portfolio',
  formEndpoint: (import.meta.env?.VITE_FORM_ENDPOINT as string | undefined) || null,
  defaultTitle: 'Jed Dausan — Warehouse Operations & IT Systems Specialist | Software Developer',
  defaultDescription:
    'John Edward “Jed” Dausan combines warehouse and inventory operations with software development — building ERP, manufacturing and process-automation systems that turn operational challenges into practical digital solutions.',
};

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'approach', label: 'How I work' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Stock photos (Pexels License: free to use, no attribution required).
 * Served from Pexels' CDN. Replace any value with a local path such as
 * "images/my-photo.webp" to use your own photo instead.
 */
const px = (id: number, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
export const photos = {
  hero: px(4487364, 2000), // warehouse with orange racking
  aboutPanel: px(25437425, 2000), // warm-lit developer desk
  aboutSide: px(33349204, 1200), // programmer workspace with orange glow
  projectsPanel: px(30341205), // warehouse aisle
  emsWeb: px(577210, 1200), // laptop showing a web dashboard
  pda: px(4483942, 1200), // handheld scanner in a warehouse
  refilo: px(37933299, 1200), // water gallons
};
