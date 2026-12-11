/**
 * Everything business-specific lives here. Edit the values – no component changes needed.
 * All details are PLACEHOLDERS: replace them before launch.
 */
export const site = {
  name: 'Hinata',
  nameJp: '日向',
  descriptor: 'Café & Roastery',
  tagline: 'A quiet room for slow coffee, good bread and unhurried mornings.',
  description:
    'Hinata is an independent café and roastery: small-batch coffee, ceremonial matcha and bread baked every morning. Demo website.',
  url: 'https://example.com',
  established: 'Est. 20XX',

  address: {
    lines: ['00 Placeholder Lane', 'Your City, 000-0000'],
    /** Used for the map embed + directions link. Replace with your real address. */
    mapQuery: 'Shibuya, Tokyo',
  },
  phone: { display: '+00 000 000 0000', href: 'tel:+000000000000' },
  email: 'hello@example.com',

  /**
   * The "Reserve" buttons open a small booking planner. When the guest sends it, the request goes:
   *  - 'email'    → opens their mail app addressed to `email`
   *  - 'whatsapp' → opens a WhatsApp chat with `whatsapp` (international number, digits only)
   * Slots run every 30 minutes from opening until `lastSeating` hours before close (see `week` below).
   */
  reservation: {
    label: 'Reserve a table',
    via: 'email' as 'email' | 'whatsapp',
    email: 'hello@example.com',
    whatsapp: '000000000000',
    maxParty: 8,
    lastSeating: 1,
    daysAhead: 14,
  },

  social: {
    instagram: { handle: '@hinata.cafe', href: 'https://www.instagram.com/' },
  },

  hours: [
    { days: 'Monday', time: 'Closed' },
    { days: 'Tuesday – Friday', time: '08:00 – 18:00' },
    { days: 'Saturday', time: '08:00 – 19:00' },
    { days: 'Sunday', time: '09:00 – 17:00' },
  ],

  currency: '$',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/#story' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Visit Us', to: '/#visit' },
]

export const mapsDirections = () =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.address.mapQuery)}`
export const reservationLink = (message: string) =>
  site.reservation.via === 'whatsapp'
    ? `https://wa.me/${site.reservation.whatsapp}?text=${encodeURIComponent(message)}`
    : `mailto:${site.reservation.email}?subject=${encodeURIComponent('Table reservation')}&body=${encodeURIComponent(message)}`
export const mapsEmbed = () =>
  `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapQuery)}&output=embed`

/**
 * Powers the live "Open now / Closed" badge. Index 0 = Sunday … 6 = Saturday.
 * [open, close] in 24h decimal time (8.5 = 08:30), or null when closed.
 * Keep in step with `site.hours` above.
 */
export const week: ([number, number] | null)[] = [[9, 17], null, [8, 18], [8, 18], [8, 18], [8, 18], [8, 19]]
export const timeZone = 'Asia/Tokyo' // your café's time zone, so visitors abroad see the right status
