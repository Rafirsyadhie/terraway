export const site = {
  name: 'TERRAWAY',
  tagline: 'Beyond the ordinary, closer to nature.',
  description:
    'TERRAWAY curates small-group adventure and exploration journeys across Indonesia, from the karst lagoons of Raja Ampat to the highland villages of Flores and Toraja.',
  /** Demo address on a reserved domain: it cannot receive mail, and the site says so wherever it appears. */
  demoEmail: 'hello@terraway.example',
};

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Destinations', href: '/destinations' },
  { label: 'Journeys', href: '/journeys' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Journal', href: '/journal' },
];

export const contactNav: NavItem = { label: 'Get in Touch', href: '/contact' };

/** True when `path` is the item's page or one of its children (so detail pages light up their section). */
export function isActive(item: NavItem, path: string): boolean {
  const clean = path.replace(/\/+$/, '') || '/';
  return clean === item.href || clean.startsWith(`${item.href}/`);
}
