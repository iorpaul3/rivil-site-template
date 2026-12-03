/** Ce se schimbă de la un site la altul. Datele (pagini, meniuri, setări) vin din ERP, nu de aici. */
export const site = {
  /** Numele, când setările site-ului din ERP nu au unul. */
  name: 'Site Rivil',
  /** Limbile site-ului, prima fără prefix în adresă. Trebuie să fie limbi active pe site în ERP. */
  locales: ['ro', 'en'] as const,
  /** Primul segment al adresei în celelalte limbi (`/programare` -> `/en/booking`). `rivil add` spune ce să adaugi aici. */
  segments: { en: {} } as Record<string, Record<string, string>>,
  /** Prima pagină: intrarea cu acest slug din tipul dat. */
  home: { type: 'page', slug: 'acasa' },
  /** Câte intrări pe o pagină de listă (`/blog`). */
  perPage: 12,
  /** Cheile meniurilor din ERP (Site, Meniuri). */
  menus: { header: 'header', footer: 'footer' },
  /** Formularul de contact din ERP (Site, Formulare). */
  contactForm: 'contact',
}

export type Locale = (typeof site.locales)[number]
