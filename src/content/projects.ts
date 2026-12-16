import type { Project } from './types';

/**
 * PROJECTS
 * - Set hidden: true to remove a project from the site without deleting it.
 * - images: add screenshots to /public/images/projects/ and list their paths.
 *   Never add screenshots of confidential employer systems or data.
 * - After adding/removing a project, the build automatically creates its page.
 */
export const projects: Project[] = [
  {
    slug: 'ems-web-application',
    title: 'EMS Web Application',
    summary: 'Modernizing legacy business applications into centralized, web-based systems.',
    description:
      'Modernization of legacy business applications into web-based systems, focusing on usability, accessibility, centralized functionality, and performance.',
    category: 'Professional',
    context:
      'Professional work for an employer. Details are described at a high level only; no proprietary code, data or screenshots are shared.',
    status: 'In development',
    technologies: ['Web Technologies', 'Responsive UI', 'Database Integration'],
    features: [
      'Browser-based access to existing business functions',
      'Centralized functionality in one application',
      'Improved usability and accessibility',
      'Performance-focused modernization',
    ],
    images: [],
    cover: 'images/art/cover-ems-web.webp',
    accent: 'cyan',
    featured: true,
  },
  {
    slug: 'pda-rack-location-management',
    title: 'PDA & Rack Location Management',
    summary: 'Mobile warehouse solution for rack locations, picking and stock allocation.',
    description:
      'A warehouse inventory solution designed to support rack location tracking, material picking, stock allocation, and inventory accuracy using mobile devices.',
    category: 'Professional',
    context:
      'Professional work for an employer. No proprietary code, data or screenshots are shared.',
    status: 'Completed',
    technologies: ['Handheld PDA Devices', 'Mobile Workflows', 'Inventory Database'],
    features: [
      'Rack location tracking',
      'Material picking',
      'Stock allocation',
      'Inventory accuracy on handheld devices',
    ],
    images: [],
    cover: 'images/art/cover-pda.webp',
    accent: 'emerald',
    featured: true,
  },
  {
    slug: 'krive',
    title: 'KRIVÉ',
    summary: 'A pregnancy companion app for food safety, cravings and meal planning, for Android and iPhone.',
    description:
      'KRIVÉ answers “Can I eat this?” for everyday Filipino foods and drinks, plans meals by trimester and allergies, and follows the baby’s growth week by week. It is available as a test version for Android and iPhone.',
    category: 'Personal',
    context:
      'Personal product, currently in testing. The food guidance is general information, not medical advice. Health details stay on the user’s phone.',
    status: 'Beta testing',
    technologies: ['Next.js', 'Progressive Web App', 'Android app', 'Google sign-in'],
    features: [
      'Food safety check: safe, limit or avoid',
      'Meal planner by trimester and allergies',
      'Grocery list from the meal plan',
      'Cravings, made safe',
      'Baby growth week by week',
      'Contraction timer with 5-1-1 alert',
      'Appointments and reminders',
      'Partner sharing',
      'Light, dark and AMOLED themes',
    ],
    images: [
      'images/projects/krive/krive-3.webp',
      'images/projects/krive/krive-15.webp',
      'images/projects/krive/krive-30.webp',
      'images/projects/krive/krive-50.webp',
      'images/projects/krive/krive-70.webp',
    ],
    links: [{ label: 'Try the test version', href: 'https://jeddausan.github.io/krive-app/' }],
    accent: 'violet',
    featured: true,
  },
  {
    slug: 'refilo',
    title: 'Refilo',
    summary: 'A multi-tenant management system for water refilling stations.',
    description:
      'Refilo helps water refilling stations run their day: taking orders, managing deliveries and keeping track of gallons. It is multi-tenant, so many stations can use one system while each keeps its own data.',
    category: 'Personal',
    context: 'Personal product, currently in development.',
    status: 'In development',
    technologies: ['Web Application', 'Multi-tenant architecture'],
    features: ['Order management', 'Delivery management', 'Gallon tracking', 'Multi-tenant: separate data for each station'],
    images: [],
    cover: 'images/art/cover-refilo.webp',
    accent: 'cyan',
    featured: true,
  },
];

export const visibleProjects = projects.filter((p) => !p.hidden);

export const projectCategories = ['All', ...Array.from(new Set(visibleProjects.map((p) => p.category)))] as const;

export function getProject(slug: string | undefined) {
  return visibleProjects.find((p) => p.slug === slug);
}
