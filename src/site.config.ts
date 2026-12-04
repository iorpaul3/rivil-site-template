/** What differs from one site to another. The data (pages, menus, settings) comes from the ERP, not from here. */
export const site = {
  /** Used when the site settings in the ERP have no name. */
  name: 'Site Rivil',
  /** The first one has no URL prefix. They must be active languages of the site in the ERP. */
  locales: ['ro', 'en'] as const,
  /** The first path segment in the other languages (`/programare` -> `/en/booking`). `rivil add` tells you what to add here. */
  segments: { en: {} } as Record<string, Record<string, string>>,
  /** The home page: the entry with this slug, of this type. */
  home: { type: 'page', slug: 'acasa' },
  /** Entries per list page (`/blog`). */
  perPage: 12,
  /** Menu keys in the ERP (Site, Menus). */
  menus: { header: 'header', footer: 'footer' },
  /** The contact form key in the ERP (Site, Forms). */
  contactForm: 'contact',
}

export type Locale = (typeof site.locales)[number]
