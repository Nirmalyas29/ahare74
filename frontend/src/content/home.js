/*
 * Homepage copy and images — edit everything here; no component changes needed.
 *  - Photos: put files in frontend/public/images/ and set `image: '/images/name.jpg'` (null keeps the placeholder).
 *  - `price: null` hides a price. `note: null` hides the band note.
 *  - Contact details and the WhatsApp number live in src/config/site.js.
 * Dish names and prices below match the printed menu (content/menu.js). Story copy is a short, general draft —
 * replace it with the cafe's own words.
 */
export const HOME = {
  hero: {
    eyebrow: 'চা, আড্ডা আর ভালো খাবার',
    title: 'Eat… Sip… Gossip.',
    text: 'Good food, good mood: tea and coffee, fries and snacks, Chinese and curries, served for long conversations.',
    image: null,
    primaryCta: 'Order on WhatsApp',
    badge: 'আহারে ৭৪ • খাও আড্ডা দাও •',
    secondaryCta: 'Peek the menu',
    stickers: ['চা + আড্ডা', 'Good food, good mood', 'Sip & gossip'],
  },
  spinner: { show: true, title: 'আজ কী খাবে?', text: 'Can’t decide? Let the cafe pick for you.', button: 'Surprise me' },
  highlights: {
    eyebrow: 'আমাদের পছন্দের',
    title: 'Cafe favourites',
    text: 'A few dishes from the menu to start with.',
    items: [
      { title: 'Chicken Lollypop', text: '4 pcs, from Fantastic Fries.', price: 145, image: null, motif: 'handi', tone: 'terracotta' },
      { title: 'Chicken Dak Bungalow', text: 'From Garam Masala.', price: 295, image: null, motif: 'leaf', tone: 'forest' },
      { title: 'Veg and Cheese Burger', text: 'From Burgers.', price: 125, image: null, motif: 'bowl', tone: 'mustard' },
    ],
  },
  weekend: {
    eyebrow: 'চায়ের আড্ডা',
    title: 'Sip and Gossip',
    text: 'Something warm or cool to keep the conversation going.',
    note: null,
    items: [
      { title: 'Darjeeling Tea', text: 'From Sip and Gossip.', price: 85, image: null, motif: 'bowl' },
      { title: 'Mint Mojito', text: 'From Sip and Gossip.', price: 95, image: null, motif: 'leaf' },
      { title: 'Blue Lagoon', text: 'From Sip and Gossip.', price: 95, image: null, motif: 'bowl' },
    ],
  },
  story: {
    eyebrow: 'আমাদের গল্প',
    title: 'A table laid for adda',
    image: null,
    paragraphs: [
      'In Bengal, adda is more than a chat: it is a cup of tea, something fried and no one in a hurry.',
      'আহারে ৭৪ is a place for exactly that: eat, sip and gossip.',
    ],
  },
  catering: {
    eyebrow: 'পার্টি ও অনুষ্ঠান',
    title: 'Planning a get-together?',
    text: 'Tell us about your occasion on WhatsApp.',
    cta: 'Enquire about an event',
    message: "Hello আহারে ৭৪, I'd like to ask about food for an occasion.",
  },
  order: {
    title: 'Ready to order?',
    text: 'Message us on WhatsApp to place your order.',
  },
}
