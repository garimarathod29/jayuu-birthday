import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Heart, Sparkles } from 'lucide-react';
import RomanticBackground from '../components/RomanticBackground';
import { Lightbox } from '../components/PhotoCard';
import { ALL_PHOTOS, LETTER_FOUR_PHOTOS } from '../data/memories';

// Exactly 4 Cherished Photos placed at the 4 corners of the letter (Unique, not repeated from Chapter 2's start)
const FOUR_PHOTOS = LETTER_FOUR_PHOTOS;

// Heartfelt, concise love letter paragraphs (fits on single screen without scrolling)
const LETTER_PARAGRAPHS = [
  'From the quiet moment you walked into my life, everything became softer, warmer, and full of wonder. You have shown me that love is showing up, holding hands through every storm, and laughing together until our cheeks hurt.',
  'You are the most beautiful soul I have ever known — your calm patience, gentle warmth, and the way you always make me feel so safe and cherished mean the absolute world to me.',
  'On your birthday, I wish you endless happiness, joy, and every dream your heart holds. May you always know that my heart is, and will forever be, your home. Happy Birthday, my love!',
];

// 4 Corner Slots around the love letter (Calibrated for mobile & desktop):
// Slot 0: Top-Left
// Slot 1: Top-Right
// Slot 2: Bottom-Right
// Slot 3: Bottom-Left
const CORNER_SLOTS = [
  { left: '-12px', top: '-10px', rotate: -7, zIndex: 32 },
  { left: 'calc(100% - clamp(62px, 13vw, 92px))', top: '-10px', rotate: 7, zIndex: 31 },
  { left: 'calc(100% - clamp(62px, 13vw, 92px))', top: 'calc(100% - clamp(72px, 15vw, 102px))', rotate: -6, zIndex: 30 },
  { left: '-12px', top: 'calc(100% - clamp(72px, 15vw, 102px))', rotate: 6, zIndex: 29 },
];

// Cross-movement sequence:
// State 0: [0, 1, 2, 3] -> TL, TR, BR, BL
// State 1: [2, 3, 0, 1] -> Diagonals cross over letter! (TL <-> BR, TR <-> BL)
// State 2: [1, 0, 3, 2] -> Cross adjacent corners
// State 3: [3, 2, 1, 0] -> Diagonals cross over letter again!
const CROSS_PATTERNS = [
  [0, 1, 2, 3],
  [2, 3, 0, 1],
  [1, 0, 3, 2],
  [3, 2, 1, 0],
];

// Compact 3D Romantic Wax Seal Stamp
function RealisticWaxSeal() {
  return (
    <div className="relative inline-flex items-center justify-center scale-80 sm:scale-100 flex-shrink-0 origin-right">
      {/* Decorative Ribbon Tails */}
      <div
        style={{
          position: 'absolute',
          bottom: '-8px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '3px',
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: '8px',
            height: '18px',
            background: 'linear-gradient(180deg, #A8324A 0%, #7D1D32 100%)',
            transform: 'rotate(-15deg)',
            borderRadius: '2px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
          }}
        />
        <div
          style={{
            width: '8px',
            height: '18px',
            background: 'linear-gradient(180deg, #B83A52 0%, #8A2238 100%)',
            transform: 'rotate(15deg)',
            borderRadius: '2px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
          }}
        />
      </div>

      {/* Wax Medallion */}
      <div
        className="relative flex items-center justify-center select-none"
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 32%, #E06579 0%, #B8324A 45%, #7A192D 85%, #59101E 100%)',
          boxShadow: '0 6px 18px rgba(122, 25, 45, 0.35), inset 0 2px 4px rgba(255,255,255,0.4), inset 0 -2px 4px rgba(0,0,0,0.35)',
          border: '1.5px solid rgba(255, 235, 230, 0.8)',
          zIndex: 2,
        }}
      >
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            width: '40px',
            height: '40px',
            border: '1px dashed rgba(255, 230, 220, 0.55)',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.3)',
          }}
        >
          <Heart size={17} className="fill-white text-white drop-shadow-sm" style={{ fill: '#FFFDF9', color: '#FFFDF9' }} />
        </div>
      </div>
    </div>
  );
}

// Single Polaroid Item (Crosses over letter)
function FloatingCornerPolaroid({ photo, onClick }) {
  return (
    <div
      onClick={() => onClick(photo)}
      className="cursor-pointer select-none transition-transform hover:scale-110 active:scale-95"
      style={{
        background: '#FFFFFF',
        padding: '5px 5px 12px 5px',
        borderRadius: '10px',
        boxShadow: '0 12px 28px rgba(138, 70, 86, 0.22), 0 3px 8px rgba(0,0,0,0.08)',
        border: '1.5px solid rgba(232, 165, 152, 0.45)',
      }}
    >
      {/* Decorative Washi Tape on top */}
      <div
        style={{
          width: '26px',
          height: '7px',
          background: 'rgba(232, 165, 152, 0.65)',
          margin: '-9px auto 3px',
          borderRadius: '2px',
        }}
      />

      <div className="overflow-hidden rounded-md bg-cream-deep/40 aspect-4/3">
        <img
          src={photo.src}
          alt={photo.caption}
          className="w-full h-full object-cover pointer-events-none"
          loading="lazy"
        />
      </div>

      <p
        className="font-dancing text-center text-[0.68rem] truncate mt-1 px-0.5"
        style={{ color: '#8A4656', maxWidth: '120px' }}
      >
        {photo.caption}
      </p>
    </div>
  );
}

export default function LoveLetter() {
  const navigate = useNavigate();
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [patternIndex, setPatternIndex] = useState(0);

  // Auto-cross photos diagonally over the letter every 3.8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setPatternIndex((prev) => (prev + 1) % CROSS_PATTERNS.length);
    }, 3800);

    return () => clearInterval(timer);
  }, []);

  const currentPattern = CROSS_PATTERNS[patternIndex];

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF2EA 35%, #FDE9EC 70%, #FAF1E8 100%)',
        padding: 'clamp(0.5rem, 1.8vh, 1.5rem) clamp(0.75rem, 3vw, 1.5rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="medium" />

      {/* Ambient background glow */}
      <div
        style={{
          position: 'fixed',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(750px, 95vw)',
          height: 'min(750px, 95vw)',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.45) 0%, rgba(251, 215, 223, 0.3) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 5, maxWidth: '920px', margin: '0 auto', width: '100%' }}>
        {/* Compact Header */}
        <div className="text-center mb-1.5 sm:mb-3">
          <div
            data-aos="fade-down"
            data-aos-duration="700"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/80 border border-rose-soft/40 shadow-xs mb-1"
          >
            <Heart size={10} className="text-rose fill-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
            <span className="section-label text-[0.58rem] sm:text-[0.62rem] tracking-[0.2em] sm:tracking-[0.25em]">Chapter Four</span>
          </div>

          <h2
            data-aos="zoom-in"
            data-aos-delay="150"
            data-aos-duration="800"
            className="text-romantic-gradient font-serif"
            style={{
              fontSize: 'clamp(1.3rem, 3.8vw, 2.4rem)',
              fontWeight: '700',
              lineHeight: 1.15,
              marginBottom: '0.15rem',
            }}
          >
            A Letter From My Heart
          </h2>

          <div
            data-aos="fade-in"
            data-aos-delay="250"
            className="romantic-divider"
            style={{ maxWidth: '140px', margin: '0.15rem auto 0.25rem' }}
          />

          <p
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="800"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(0.8rem, 1.8vw, 0.98rem)',
              color: '#694951',
              fontStyle: 'italic',
            }}
          >
            "Written with every ounce of love I hold for you."
          </p>
        </div>

        {/* Central Love Letter with 4 Corner Photos Crossing Over the Letter */}
        <div style={{ position: 'relative', maxWidth: '640px', margin: '0 auto', width: '100%' }}>
          {/* 4 Corner Photos that smoothly cross diagonally over the letter */}
          {FOUR_PHOTOS.map((photo, photoIndex) => {
            const slotIndex = currentPattern[photoIndex];
            const slot = CORNER_SLOTS[slotIndex];

            return (
              <motion.div
                key={photo.id}
                animate={{
                  left: slot.left,
                  top: slot.top,
                  rotate: slot.rotate,
                }}
                transition={{
                  duration: 1.8,
                  ease: [0.34, 1.2, 0.64, 1], // gentle bouncy spring glide over letter
                }}
                style={{
                  position: 'absolute',
                  width: 'clamp(70px, 14vw, 120px)',
                  zIndex: 35, // Floats high above the letter
                }}
              >
                <FloatingCornerPolaroid
                  photo={photo}
                  onClick={setLightboxPhoto}
                />
              </motion.div>
            );
          })}

          {/* Centered Vintage Parchment Love Letter */}
          <div
            data-aos="zoom-in"
            data-aos-delay="350"
            data-aos-duration="900"
            className="paper-texture rounded-2xl relative overflow-hidden"
            style={{
              padding: 'clamp(0.85rem, 2.2vh, 2rem) clamp(1rem, 3.5vw, 2.5rem)',
              background: 'linear-gradient(175deg, #FFFDF8 0%, #FFF9F2 45%, #FAF2E9 100%)',
              border: '1.5px solid rgba(214, 184, 120, 0.45)',
              boxShadow: '0 16px 45px rgba(184, 91, 108, 0.1), 0 4px 14px rgba(214, 184, 120, 0.12)',
              position: 'relative',
              zIndex: 10,
            }}
          >
            {/* Inner vintage decorative frame */}
            <div
              className="absolute inset-2 sm:inset-3.5 rounded-xl pointer-events-none"
              style={{
                border: '1px solid rgba(232, 165, 152, 0.35)',
              }}
            />

            {/* Corner flourish accents */}
            <span className="absolute top-2 left-2 text-[0.6rem] font-serif text-rose-soft/60 select-none">✦</span>
            <span className="absolute top-2 right-2 text-[0.6rem] font-serif text-rose-soft/60 select-none">✦</span>
            <span className="absolute bottom-2 left-2 text-[0.6rem] font-serif text-rose-soft/60 select-none">✦</span>
            <span className="absolute bottom-2 right-2 text-[0.6rem] font-serif text-rose-soft/60 select-none">✦</span>

            {/* Letterhead Vintage Stamp */}
            <div className="flex justify-between items-center mb-1.5 sm:mb-2.5 pb-1.5 sm:pb-2 border-b border-rose-soft/25 relative z-10">
              <div className="flex items-center gap-1.5">
                <Sparkles size={11} style={{ color: '#B8965A' }} />
                <span className="font-serif text-[0.58rem] sm:text-[0.65rem] tracking-[0.18em] sm:tracking-[0.22em] uppercase font-semibold" style={{ color: '#8A4656' }}>
                  Private & Cherished
                </span>
              </div>
              <span
                className="font-dancing text-base sm:text-lg"
                style={{ color: '#B85B6C', fontWeight: 600 }}
              >
                For Jayesh ❤️
              </span>
            </div>

            {/* Letter Salutation */}
            <h3
              className="font-dancing text-lg sm:text-2xl font-bold mb-1 sm:mb-2"
              style={{ color: '#B85B6C' }}
            >
              My dearest Jayesh,
            </h3>

            {/* Letter Body Paragraphs */}
            <div className="relative z-10 space-y-1.5 sm:space-y-2.5">
              {LETTER_PARAGRAPHS.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  style={{
                    color: '#3E1822',
                    fontFamily: 'Cormorant Garamond, Georgia, serif',
                    fontSize: 'clamp(0.76rem, 2vw, 1.05rem)',
                    lineHeight: 1.5,
                    letterSpacing: '0.01em',
                  }}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Letter Sign-off & Royal Wax Seal */}
            <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-rose-soft/25 flex items-center justify-between relative z-10">
              <div>
                <p
                  className="font-dancing text-xs sm:text-base"
                  style={{ color: '#8A4656', fontStyle: 'italic' }}
                >
                  With all of my heart and forever yours,
                </p>
                <p
                  className="font-dancing text-lg sm:text-2xl font-bold"
                  style={{ color: '#B85B6C' }}
                >
                  Always ❤️
                </p>
              </div>

              <RealisticWaxSeal />
            </div>
          </div>
        </div>

        {/* Navigation to Grand Finale */}
        <div
          data-aos="fade-up"
          data-aos-delay="700"
          data-aos-duration="800"
          style={{ display: 'flex', justifyContent: 'center', marginTop: 'clamp(0.6rem, 1.6vh, 1.4rem)' }}
        >
          <button
            onClick={() => navigate('/birthday')}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
            style={{ padding: '0.55rem 1.6rem' }}
          >
            <span>The Birthday Celebration</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Lightbox for Clicking Any of the Photos */}
      <AnimatePresence>
        {lightboxPhoto && (
          <Lightbox
            photo={lightboxPhoto}
            photos={FOUR_PHOTOS}
            onClose={() => setLightboxPhoto(null)}
            onPrev={() => {
              const idx = FOUR_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
              if (idx > 0) setLightboxPhoto(FOUR_PHOTOS[idx - 1]);
            }}
            onNext={() => {
              const idx = FOUR_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
              if (idx < FOUR_PHOTOS.length - 1) setLightboxPhoto(FOUR_PHOTOS[idx + 1]);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
