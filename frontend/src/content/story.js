/*
 * "Our Story" page (/about) — all copy and photographs are edited here.
 *
 * text: null  -> the page shows a marked "To be added" box with the prompt.
 * src: null   -> the page shows a labelled photo space. To fill it, put the file in
 *                frontend/public/images/ and set src: '/images/file.jpg'.
 * name: null  -> the page shows "Name, to be added".
 * Only general, true-to-the-menu copy is written for the cafe. Please add the real story: who started it, when, and why.
 * (The keys keep their original names — hands, traditions, recipes, philosophy, message, meal — so the page code is unchanged.)
 */
export const STORY = {
  name: null, // the founder's name, or how the team signs off

  hero: {
    titleBn: 'আড্ডার গল্প',
    title: 'The story of Cafe Adda 18',
    lede: 'Eat… Sip… Gossip. A table, a cup of tea and good company.',
    intro: null,
    introPrompt: 'Who started the cafe and why, in two or three sentences.',
    portrait: { src: null, alt: 'The Cafe Adda 18 team', label: 'Founder or team photo', hint: 'Upright photo, 4:5, soft daylight' },
  },

  hands: {
    eyebrow: 'আমাদের রান্নাঘর',
    title: 'Our kitchen',
    intro: 'Tea brewed, snacks fried, plates sent out: the small jobs behind every table.',
    text: null,
    prompt: 'What happens in the kitchen every day that guests do not see.',
    photos: [
      { src: null, alt: 'Tea being prepared', label: 'Brewing', hint: 'Tea or coffee being made' },
      { src: null, alt: 'Food being cooked', label: 'Cooking', hint: 'Frying or stir-frying' },
      { src: null, alt: 'Food being served', label: 'Serving', hint: 'A plate reaching the table' },
    ],
  },

  traditions: {
    title: 'What we are known for',
    intro: 'Three parts of the menu, with room for your own words about each.',
    // Keep only the items that are truly part of the cafe.
    items: [
      { bn: 'চা-আড্ডা', en: 'Sip and Gossip', about: 'Tea, coffee, lassi and cool drinks to keep the conversation going.', note: null, photo: { src: null, alt: 'Tea and coffee', label: 'Tea and coffee', hint: 'Square photo' } },
      { bn: 'ফ্রাই ও ভাজাভুজি', en: 'Fantastic Fries', about: 'Fries, cutlets, devils, balls and crispy chicken and fish.', note: null, photo: { src: null, alt: 'Fries and snacks', label: 'Fries and snacks', hint: 'Square photo' } },
      { bn: 'গরম মশলা', en: 'Garam Masala', about: 'Pulao and rich curries with paneer, fish and chicken.', note: null, photo: { src: null, alt: 'Curries and pulao', label: 'Curries', hint: 'Square photo' } },
    ],
    notePrompt: 'Why it is a favourite here, in your words',
  },

  recipes: {
    eyebrow: 'আমাদের সেরা',
    title: 'House favourites',
    intro: 'Three places for the dishes guests come back for, each with a line about it.',
    items: [1, 2, 3].map((n) => ({
      id: `recipe-${n}`,
      title: null,
      note: null,
      photo: { src: null, alt: `House favourite ${n}`, label: `Dish photo ${n}`, hint: 'Landscape photo, 4:3' },
    })),
    titlePrompt: 'Name of the dish',
    notePrompt: 'What makes it a favourite, and when guests order it.',
  },

  philosophy: {
    title: 'What adda means to us',
    quote: null,
    quotePrompt: 'The cafe’s belief about food and good company, in the owner’s own words (Bengali is welcome).',
    questions: [
      { heading: 'Ingredients', text: null, prompt: 'How the kitchen chooses what to cook.' },
      { heading: 'Time', text: null, prompt: 'What the kitchen will not hurry.' },
      { heading: 'The table', text: null, prompt: 'How guests are made to feel at home.' },
    ],
  },

  message: {
    title: 'A message from us',
    paragraphs: null, // array of strings, e.g. ['First paragraph.', 'Second paragraph.']
    prompt: 'A short note to the people who will eat here, in the owner’s own words.',
    photo: { src: null, alt: 'Inside Cafe Adda 18', label: 'The cafe', hint: 'A relaxed, candid photo, 4:5' },
  },

  meal: {
    title: 'How a table at Cafe Adda 18 usually goes',
    intro: 'A rough guide to the menu, from the first cup to the last plate. Every table does it a little differently.',
    courses: [
      { bn: 'চুমুক', en: 'Sip', about: 'Tea, coffee, lassi, lime soda or a mojito while you settle in.', family: null },
      { bn: 'হালকা কিছু', en: 'Something light', about: 'A sandwich or a burger.', family: null },
      { bn: 'ভাজাভুজি', en: 'Something fried', about: 'Fries, cutlets, lollypop or fish fingers to share.', family: null },
      { bn: 'চায়নিজ', en: 'Chat with China', about: 'Noodles or fried rice, with chilli chicken or fish on the side.', family: null },
      { bn: 'গরম মশলা', en: 'Something rich', about: 'Pulao with a curry: kosha, do peyaja or butter masala.', family: null },
      { bn: 'আড্ডা', en: 'Stay a while', about: 'One more round of tea.', family: null },
    ],
  },

  closing: {
    bn: 'আসুন, আড্ডা দিই',
    title: 'Come and sit with us',
    text: 'Browse the menu, or send us a message to order.',
  },
}
