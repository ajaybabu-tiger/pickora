import { Collection } from './types';

export const COLLECTIONS: Collection[] = [
  {
    id: 'col-under-999',
    slug: 'under-999',
    name: 'Best Finds Under ₹999',
    headline: 'Thoughtful Finds. Smart Budgets.',
    description: 'Useful everyday upgrades, organizers, accessories, and smart tools priced under ₹999.',
    bannerImage: 'https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&w=1200&q=80',
    productIds: ['prod-cable-organizer', 'prod-desk-pad', 'prod-milk-frother', 'prod-screen-cleaning-kit', 'prod-mini-umbrella', 'prod-keychain-multitool', 'prod-book-light'],
  },
  {
    id: 'col-desk-setup',
    slug: 'minimal-desk-setup',
    name: 'Minimal Desk Setup',
    headline: 'Focus-First Workspaces',
    description: 'Carefully selected accessories to declutter your work area, improve posture, and spark quiet productivity.',
    bannerImage: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1200&q=80',
    productIds: ['prod-desk-pad', 'prod-monitor-light-bar', 'prod-cable-organizer', 'prod-laptop-stand', 'prod-mechanical-keyboard', 'prod-vertical-mouse'],
  },
  {
    id: 'col-student-toolkit',
    slug: 'college-hostel-kit',
    name: 'Hostel & College Toolkit',
    headline: 'Smart Living in Small Spaces',
    description: 'Compact essentials that make dormitory and study life more comfortable, organized, and budget-friendly.',
    bannerImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
    productIds: ['prod-book-light', 'prod-cable-organizer', 'prod-insulated-tumbler', 'prod-backpack-raincover', 'prod-noise-cancelling-earbuds', 'prod-screen-cleaning-kit'],
  },
  {
    id: 'col-coffee-rituals',
    slug: 'morning-coffee-rituals',
    name: 'Slow Morning Coffee Rituals',
    headline: 'Artisan Brews at Home',
    description: 'Everything you need to craft rich, aromatic manual filter coffee, pour-overs, and smooth lattes.',
    bannerImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    productIds: ['prod-french-press', 'prod-milk-frother', 'prod-electric-kettle', 'prod-coffee-grinder'],
  },
];
