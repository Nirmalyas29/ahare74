import { ROUTES } from '@/constants/routes'

/** Brand + site-wide content. Edit here, not inside components. */
export const SITE = {
  name: {
    en: 'আহারে ৭৪',
    bn: 'আহারে ৭৪',
  },
  // From the menu artwork: "Eat... Sip... Gossip" and "Good Food Good Mood".
  taglineBn: 'খাও, চুমুক দাও, আড্ডা দাও',
  tagline: 'Eat… Sip… Gossip. Good food, good mood.',
  offer: null,
  showSocial: true,
  nav: { home: 'Home', menu: 'Menu', about: 'About', contact: 'Contact' },
  footer: { explore: 'Explore', touch: 'Get in touch', follow: 'Follow us' },
  marquee: ['Eat… Sip… Gossip', 'গরম চা, জমাটি আড্ডা', 'Good food, good mood'],
  description:
    'আহারে ৭৪ — eat, sip, gossip. Tea, coffee, sandwiches, fries, Chinese, chicken, fish and curries.',
  // Contact details and social links. While a value is empty (''), the footer shows "To be added".
  contact: {
    whatsappNumber: '', // TODO: add the cafe's WhatsApp number. Digits only, with country code and no "+" (e.g. 91XXXXXXXXXX)
    whatsappMessage: "Hello আহারে ৭৪, I'd like to place an order.",
    phone: '',
    email: '',
    address: '',
    hours: '',
  },
  social: { instagram: '', facebook: '' }, // full https:// URLs
}

/** Primary navigation, shared by the header, mobile menu and footer. */
export const NAV_LINKS = [
  { get label() { return SITE.nav.home }, to: ROUTES.home, end: true },
  { get label() { return SITE.nav.menu }, to: ROUTES.menu },
  { get label() { return SITE.nav.about }, to: ROUTES.about },
  { get label() { return SITE.nav.contact }, to: ROUTES.contact },
]
