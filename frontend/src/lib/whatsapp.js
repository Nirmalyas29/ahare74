import { SITE } from '@/config/site'

const DEFAULT_NUMBER = '917044220289'

/** The number saved in the admin panel; the cafe's number if that field was saved empty. */
export const whatsappNumber = () => (SITE.contact.whatsappNumber || '').replace(/\D/g, '') || DEFAULT_NUMBER

/** wa.me link for the number in config/site.js. With no number set it opens WhatsApp's contact picker. */
export function whatsappUrl(message = SITE.contact.whatsappMessage) {
  const number = whatsappNumber()
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
