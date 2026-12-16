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
  { label: 'Home', to: ROUTES.home, end: true },
  { label: 'Menu', to: ROUTES.menu },
  { label: 'About', to: ROUTES.about },
  { label: 'Contact', to: ROUTES.contact },
]
