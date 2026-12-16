/*
 * Contact & Occasion page (/contact) — copy, occasions and FAQs.
 * Phone, email, address, hours and the WhatsApp number are edited in src/config/site.js.
 * The FAQ answers deliberately state no policy. Replace them once your terms are decided.
 */
export const CONTACT = {
  hero: {
    bn: 'যোগাযোগ',
    title: 'Contact us',
    text: 'Food for your own table, or for a day you are celebrating with friends: tell us which, and we will talk it through.',
  },
  food: {
    eyebrow: 'প্রশ্ন ও অর্ডার',
    title: 'Food enquiries',
    text: 'Ask about a dish, check what is available, or talk about an order.',
    cta: 'Ask on WhatsApp',
    message: "Hello Cafe Adda 18, I have a question about your food.",
  },
  catering: {
    eyebrow: 'পার্টি ও অনুষ্ঠান',
    title: 'Party and event orders',
    text: 'Tell us about the day, the people and the place.',
    confirm: 'Sending an enquiry does not make a booking. Menu, price, delivery and availability will be confirmed with you personally.',
    message: "Hello Cafe Adda 18, I'd like to ask about food for an occasion.",
  },
  occasions: [
    { id: 'birthday', label: 'Birthday', bn: 'জন্মদিন' },
    { id: 'anniversary', label: 'Anniversary', bn: 'বিবাহবার্ষিকী' },
    { id: 'friends', label: 'Friends and family get-together', bn: 'বন্ধু ও পরিবারের আড্ডা' },
    { id: 'office', label: 'Office party', bn: 'অফিস পার্টি' },
    { id: 'other', label: 'Other occasion', bn: 'অন্যান্য' },
  ],
  faqHeading: {
    eyebrow: 'প্রশ্নোত্তর',
    title: 'Common questions',
  },
  faqs: [
    { q: 'How far in advance should I book?', a: 'No fixed notice period has been published yet. Please ask as early as you can, with your date, and we will confirm personally whether it is possible.' },
    { q: 'Can the menu be changed to suit us?', a: 'Tell us what you have in mind, including any foods your guests avoid or are allergic to. We will confirm personally what can and cannot be done.' },
    { q: 'Do you deliver, or can I pick up?', a: 'Share your location and which you would prefer. Delivery and pickup options, and any charges, will be confirmed for your enquiry.' },
    { q: 'Does an enquiry confirm my event?', a: 'No. An enquiry only starts the conversation. Nothing is booked until the details have been agreed with you directly.' },
    { q: 'What should I include in an event enquiry?', a: 'The date, the occasion, roughly how many guests, the location and anything you would like served. Estimates are fine to begin with.' },
  ],
}
