 // ============================================================
// MEMORIES & PHOTOS CONFIGURATION
// Real extracted moments of Jayesh & his partner
// ============================================================

export const ALL_PHOTOS = [
  {
    id: 1,
    src: '/images/memories/mem_08_center_saree.jpg',
    caption: 'You & Me, perfectly us 🌿',
    date: 'A picture-perfect day',
    page: 'Memories',
    size: 'large',
  },
  {
    id: 2,
    src: '/images/memories/mem_11_sunset_car.jpg',
    caption: 'Golden hour with my golden person 🌅',
    date: 'Adventures on the road',
    page: 'Memories',
    size: 'large',
  },
  {
    id: 3,
    src: '/images/memories/mem_09_mirror_fairy.jpg',
    caption: 'Fairy lights & sweet selfies 💫',
    date: 'Cozy late-night laughs',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 4,
    src: '/images/memories/mem_12_vibes_sunglasses.jpg',
    caption: 'Matching vibes, always in sync 😎',
    date: 'Sunny laughter',
    page: 'Memories',
    size: 'large',
  },
  {
    id: 5,
    src: '/images/memories/mem_10_red_dress_smile.jpg',
    caption: 'Your smile lights up my world 🌹',
    date: 'Unforgettable times',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 6,
    src: '/images/memories/mem_07_temple_jayesh.jpg',
    caption: 'The handsome birthday boy ✨',
    date: 'Sacred & blessed moments',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 7,
    src: '/images/memories/mem_05_holding_hands.jpg',
    caption: 'Holding your hand, always 🤝',
    date: 'My safest place',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 8,
    src: '/images/memories/mem_01_dog_filter.jpg',
    caption: 'Playful moments with you 🐶',
    date: 'Forever my favorite smile',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 9,
    src: '/images/memories/mem_02_tongue_filter.jpg',
    caption: 'Never a dull day together 😜',
    date: 'Pure unscripted joy',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 10,
    src: '/images/memories/mem_06_black_heart.jpg',
    caption: 'My whole heart belongs to you 🖤',
    date: 'Close to each other',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 11,
    src: '/images/memories/mem_13_blue_top.jpg',
    caption: 'Every glance feels like home 💙',
    date: 'Cherished warmth',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 12,
    src: '/images/memories/mem_03_pink_strap.jpg',
    caption: 'Dressed up & by your side 🌸',
    date: 'Special date memories',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 13,
    src: '/images/memories/mem_04_dog_snout.jpg',
    caption: 'Silly giggles & warm hugs 🐾',
    date: 'Little cute memories',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 14,
    src: '/images/memories/mem_14_grey_shirt.jpg',
    caption: 'Simple days, greatest happiness 🤍',
    date: 'Just being with you',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 15,
    src: '/images/memories/mem_16_red_dress_cozy.jpg',
    caption: 'Together through all of life seasons 🍁',
    date: 'Forever by your side',
    page: 'Memories',
    size: 'medium',
  },
  {
    id: 16,
    src: '/images/memories/mem_15_hands_heart.jpg',
    caption: 'Two hearts beat as one 🫶',
    date: 'Love written in the sky',
    page: 'Memories',
    size: 'small',
  },
];

// Page-specific slices
export const OPENING_PHOTOS = [ALL_PHOTOS[0], ALL_PHOTOS[1]];
export const MEMORIES_PHOTOS = ALL_PHOTOS;
export const REASONS_PHOTOS = [ALL_PHOTOS[2], ALL_PHOTOS[3]];
export const LETTER_PHOTO = ALL_PHOTOS[4];
export const LETTER_FOUR_PHOTOS = [
  ALL_PHOTOS[6],  // mem_05_holding_hands.jpg ("Holding your hand, always 🤝")
  ALL_PHOTOS[9],  // mem_06_black_heart.jpg ("My whole heart belongs to you 🖤")
  ALL_PHOTOS[14], // mem_16_red_dress_cozy.jpg ("Together through all of life seasons 🍁")
  ALL_PHOTOS[15], // mem_15_hands_heart.jpg ("Two hearts beat as one 🫶")
];
export const BIRTHDAY_PHOTO = ALL_PHOTOS[5];

// Backwards-compatible export
export const MEMORIES = ALL_PHOTOS;
