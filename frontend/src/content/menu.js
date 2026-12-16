/*
 * Menu data — the single source for the Menu page. Shaped so an admin panel / API can replace it later
 * (same fields, loaded from a service instead of imported).
 *
 * Source: the আহারে ৭৪ printed menu. Names and prices below are copied from it as printed, including its
 * playful section names (Sip and Gossip, Knotty Noodles, Filthy-fish, Garam Masala…). Descriptions only repeat
 * what the menu itself says (piece counts, which menu section a dish belongs to) — nothing is invented.
 * Photos are not set yet; dishes show a decorative placeholder until an image is uploaded from Admin → Menu.
 *
 * dish fields
 *   id            unique, stable string
 *   categoryId    one of categories[].id
 *   nameBn/nameEn names shown on the card
 *   description   one short line
 *   price         number, or null to show "Price to be announced"   (never invented here)
 *   availability  'available' | 'limited' | 'soldOut' | 'tbc'        (see AVAILABILITY)
 *   image         '/images/file.jpg' from frontend/public/images, or null for the placeholder
 *   weekendSpecial true to also feature the dish in the Weekend Specials section
 *   sample        true while the dish is placeholder data
 */

// [id, categoryId, nameEn, nameBn, price, description]
const ITEMS = [
  // Sip and Gossip
  ['darjeeling-tea', 'sip', 'Darjeeling Tea', 'দার্জিলিং চা', 85, 'Sip and Gossip'],
  ['tea', 'sip', 'Tea', 'চা', 25, 'Sip and Gossip'],
  ['coffee', 'sip', 'Coffee', 'কফি', 55, 'Sip and Gossip'],
  ['lassi', 'sip', 'Lassi', 'লস্যি', 65, 'Sip and Gossip'],
  ['fresh-lime-soda', 'sip', 'Fresh Lime Soda', 'ফ্রেশ লাইম সোডা', 65, 'Sip and Gossip'],
  ['cold-drinks', 'sip', 'Cold Drinks', 'কোল্ড ড্রিংকস', 45, 'Sip and Gossip'],
  ['blue-lagoon', 'sip', 'Blue Lagoon', 'ব্লু লেগুন', 95, 'Sip and Gossip'],
  ['mint-mojito', 'sip', 'Mint Mojito', 'মিন্ট মোজিতো', 95, 'Sip and Gossip'],

  // Sandwiches
  ['sandwich-veg', 'sandwiches', 'Veg Sandwich', 'ভেজ স্যান্ডউইচ', 95, 'Sandwiches'],
  ['sandwich-veg-cheese', 'sandwiches', 'Veg and Cheese Sandwich', 'ভেজ ও চিজ স্যান্ডউইচ', 125, 'Sandwiches'],
  ['sandwich-chicken', 'sandwiches', 'Chicken Sandwich', 'চিকেন স্যান্ডউইচ', 125, 'Sandwiches'],
  ['sandwich-chicken-cheese', 'sandwiches', 'Chicken Cheese Sandwich', 'চিকেন চিজ স্যান্ডউইচ', 155, 'Sandwiches'],

  // Burgers
  ['burger-veg', 'burgers', 'Veg Burger', 'ভেজ বার্গার', 95, 'Burgers'],
  ['burger-veg-cheese', 'burgers', 'Veg and Cheese Burger', 'ভেজ ও চিজ বার্গার', 125, 'Burgers'],
  ['burger-chicken', 'burgers', 'Chicken Burger', 'চিকেন বার্গার', 125, 'Burgers'],
  ['burger-chicken-cheese', 'burgers', 'Chicken Cheese Burger', 'চিকেন চিজ বার্গার', 155, 'Burgers'],

  // Fantastic Fries
  ['french-fries', 'fries', 'French Fries', 'ফ্রেঞ্চ ফ্রাইজ', 85, 'Fantastic Fries'],
  ['veg-ball', 'fries', 'Veg Ball', 'ভেজ বল', 125, '8 pcs'],
  ['veg-cheese-ball', 'fries', 'Veg and Cheese Ball', 'ভেজ ও চিজ বল', 155, '8 pcs'],
  ['veg-cutlet', 'fries', 'Veg Cutlet', 'ভেজ কাটলেট', 95, '2 pcs'],
  ['crispy-baby-corn', 'fries', 'Crispy Baby Corn', 'ক্রিস্পি বেবি কর্ন', 145, 'Fantastic Fries'],
  ['egg-devil', 'fries', 'Egg Devil', 'এগ ডেভিল', 55, '2 pcs'],
  ['special-egg-devil', 'fries', 'Special Egg Devil', 'স্পেশাল এগ ডেভিল', 125, '2 pcs'],
  ['fish-diamond-fry', 'fries', 'Fish Diamond Fry', 'ফিশ ডায়মন্ড ফ্রাই', 145, 'Fantastic Fries'],
  ['fish-finger', 'fries', 'Fish Finger', 'ফিশ ফিঙ্গার', 255, '6 pcs'],
  ['fish-cutlet', 'fries', 'Fish Cutlet', 'ফিশ কাটলেট', 125, '2 pcs'],
  ['fish-ball', 'fries', 'Fish Ball', 'ফিশ বল', 165, '8 pcs'],
  ['crispy-fish', 'fries', 'Crispy Fish', 'ক্রিস্পি ফিশ', 255, 'Fantastic Fries'],
  ['cheese-chicken-ball', 'fries', 'Cheese Chicken Ball', 'চিজ চিকেন বল', 175, '8 pcs'],
  ['chicken-lollypop', 'fries', 'Chicken Lollypop', 'চিকেন ললিপপ', 145, '4 pcs'],
  ['crispy-chicken', 'fries', 'Crispy Chicken', 'ক্রিস্পি চিকেন', 155, 'Fantastic Fries'],
  ['dragon-chicken', 'fries', 'Dragon Chicken', 'ড্রাগন চিকেন', 255, 'Fantastic Fries'],
  ['majestic-chicken', 'fries', 'Majestic Chicken', 'মেজেস্টিক চিকেন', 195, 'Fantastic Fries'],
  ['chicken-pakora', 'fries', 'Chicken Pakora', 'চিকেন পাকোড়া', 175, '8 pcs'],
  ['prawn-ball', 'fries', 'Prawn Ball', 'প্রন বল', 225, '8 pcs'],

  // Chat with China — Knotty Noodles
  ['noodles-veg', 'china', 'Veg Noodles', 'ভেজ নুডলস', 145, 'Knotty Noodles'],
  ['noodles-egg', 'china', 'Egg Noodles', 'এগ নুডলস', 155, 'Knotty Noodles'],
  ['noodles-chicken', 'china', 'Chicken Noodles', 'চিকেন নুডলস', 195, 'Knotty Noodles'],
  ['noodles-egg-chicken', 'china', 'Egg Chicken Noodles', 'এগ চিকেন নুডলস', 225, 'Knotty Noodles'],
  ['noodles-mixed', 'china', 'Mixed Noodles', 'মিক্সড নুডলস', 255, 'Knotty Noodles'],
  // Chat with China — Rising Rice
  ['rice-veg', 'china', 'Veg Rice', 'ভেজ রাইস', 135, 'Rising Rice'],
  ['rice-egg', 'china', 'Egg Rice', 'এগ রাইস', 165, 'Rising Rice'],
  ['rice-chicken', 'china', 'Chicken Rice', 'চিকেন রাইস', 195, 'Rising Rice'],
  ['rice-egg-chicken', 'china', 'Egg Chicken Rice', 'এগ চিকেন রাইস', 225, 'Rising Rice'],

  // Chirpy Chickens
  ['chilli-chicken', 'chicken', 'Chilli Chicken', 'চিলি চিকেন', 225, 'Chirpy Chickens'],
  ['hot-garlic-chicken', 'chicken', 'Hot Garlic Chicken', 'হট গার্লিক চিকেন', 255, 'Chirpy Chickens'],
  ['chicken-65', 'chicken', 'Chicken 65', 'চিকেন ৬৫', 275, 'Chirpy Chickens'],
  ['chicken-manchurian', 'chicken', 'Chicken Manchurian', 'চিকেন মাঞ্চুরিয়ান', 235, 'Chirpy Chickens'],
  ['schezwan-chicken', 'chicken', 'Schezwan Chicken', 'শেজওয়ান চিকেন', 255, 'Chirpy Chickens'],

  // Filthy-fish
  ['chilli-fish', 'fish', 'Chilli Fish', 'চিলি ফিশ', 325, 'Filthy-fish'],
  ['hot-garlic-fish', 'fish', 'Hot Garlic Fish', 'হট গার্লিক ফিশ', 345, 'Filthy-fish'],
  ['fish-65', 'fish', 'Fish 65', 'ফিশ ৬৫', 375, 'Filthy-fish'],
  ['fish-manchurian', 'fish', 'Fish Manchurian', 'ফিশ মাঞ্চুরিয়ান', 375, 'Filthy-fish'],
  ['schezwan-fish', 'fish', 'Schezwan Fish', 'শেজওয়ান ফিশ', 355, 'Filthy-fish'],

  // Garam Masala
  ['plain-pulao', 'masala', 'Plain Pulao', 'প্লেইন পোলাও', 225, 'Garam Masala'],
  ['basanti-pulao', 'masala', 'Basanti Pulao', 'বাসন্তী পোলাও', 235, 'Garam Masala'],
  ['peas-pulao', 'masala', 'Peas Pulao', 'মটর পোলাও', 255, 'Garam Masala'],
  ['paneer-pulao', 'masala', 'Paneer Pulao', 'পনির পোলাও', 295, 'Garam Masala'],
  ['paneer-do-peyaja', 'masala', 'Paneer Do Peyaja', 'পনির দো পেঁয়াজা', 235, 'Garam Masala'],
  ['matar-paneer-masala', 'masala', 'Matar Paneer Masala', 'মটর পনির মশলা', 245, 'Garam Masala'],
  ['paneer-butter-masala', 'masala', 'Paneer Butter Masala', 'পনির বাটার মশলা', 255, 'Garam Masala'],
  ['kadhai-paneer', 'masala', 'Kadhai Paneer', 'কড়াই পনির', 245, 'Garam Masala'],
  ['mix-vegetable-curry', 'masala', 'Mix Vegetable Curry', 'মিক্স ভেজিটেবল কারি', 205, 'Garam Masala'],
  ['fish-do-peyaja', 'masala', 'Fish Do Peyaja', 'ফিশ দো পেঁয়াজা', 325, 'Garam Masala'],
  ['fish-butter-masala', 'masala', 'Fish Butter Masala', 'ফিশ বাটার মশলা', 355, 'Garam Masala'],
  ['kadhai-fish', 'masala', 'Kadhai Fish', 'কড়াই ফিশ', 345, 'Garam Masala'],
  ['chicken-kosha', 'masala', 'Chicken Kosha', 'চিকেন কষা', 225, 'Garam Masala'],
  ['chicken-do-peyaja', 'masala', 'Chicken Do Peyaja', 'চিকেন দো পেঁয়াজা', 255, 'Garam Masala'],
  ['kadhai-chicken', 'masala', 'Kadhai Chicken', 'কড়াই চিকেন', 275, 'Garam Masala'],
  ['chicken-butter-masala', 'masala', 'Chicken Butter Masala', 'চিকেন বাটার মশলা', 295, 'Garam Masala'],
  ['chicken-dak-bungalow', 'masala', 'Chicken Dak Bungalow', 'চিকেন ডাক বাংলো', 295, 'Garam Masala'],
]

export const MENU = {
  hero: {
    buttonLabel: 'Check menu', // opens the popup slideshow of the menu photos below
    alt: 'The আহারে ৭৪ printed menu',
    // The two printed menu pages, shown only in the "Check menu" popup. Replace from Admin → Menu.
    photos: [{ image: '/images/menu-page-1.jpg' }, { image: '/images/menu-page-2.jpg' }],
  },
  meta: {
    title: 'Our Menu',
    weekendTitle: 'Weekend specials',
    currencySymbol: '₹', // only used once a dish has a price
    eyebrow: 'আমাদের মেনু', // small Bengali line above the /menu heading
    weekendEyebrow: 'সপ্তাহান্তের বিশেষ', // the weekend band on the menu page (hidden while no dish is flagged)
  },
  fullMenu: {
    buttonLabel: 'Download full menu',
    pages: [{ image: '/images/menu-page-1.jpg' }, { image: '/images/menu-page-2.jpg' }], // uploaded from Admin → Menu → Full menu download
  },
  categories: [
    { id: 'sip', name: 'Sip and Gossip', nameBn: 'চা-কফি ও আড্ডা', motif: 'bowl', tone: 'mustard' },
    { id: 'sandwiches', name: 'Sandwiches', nameBn: 'স্যান্ডউইচ', motif: 'leaf', tone: 'forest' },
    { id: 'burgers', name: 'Burgers', nameBn: 'বার্গার', motif: 'bowl', tone: 'terracotta' },
    { id: 'fries', name: 'Fantastic Fries', nameBn: 'ফ্রাই ও ভাজাভুজি', motif: 'handi', tone: 'clay' },
    { id: 'china', name: 'Chat with China', nameBn: 'চায়নিজ', motif: 'bowl', tone: 'mustard' },
    { id: 'chicken', name: 'Chirpy Chickens', nameBn: 'চিকেন', motif: 'handi', tone: 'terracotta' },
    { id: 'fish', name: 'Filthy-fish', nameBn: 'ফিশ', motif: 'handi', tone: 'forest' },
    { id: 'masala', name: 'Garam Masala', nameBn: 'গরম মশলা', motif: 'handi', tone: 'clay' },
  ],
  dishes: ITEMS.map(([id, categoryId, nameEn, nameBn, price, description]) => ({
    id,
    categoryId,
    nameEn,
    nameBn,
    description,
    price,
    availability: 'available',
    image: null,
    weekendSpecial: false,
    sample: false,
  })),
}

export const AVAILABILITY = {
  available: 'Available',
  limited: 'Limited',
  soldOut: 'Sold out',
  tbc: 'Availability to be confirmed',
}
