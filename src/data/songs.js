// ============================================================
// MUSIC CONFIGURATION
// Single Romantic Background Song for the Entire Website
// ============================================================

export const SINGLE_SONG = {
  file: '/music/song.mp3',
  title: 'Mann Jogiya',
  artist: 'Arijit Singh',
};

// Fallback list
export const SONGS = {
  main: SINGLE_SONG,
};

export const PAGE_SONGS = {
  '/': 'main',
  '/memories': 'main',
  '/little-things': 'main',
  '/promises': 'main',
  '/reasons': 'main',
  '/letter': 'main',
  '/birthday': 'main',
};
