import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lightbox } from '../components/PhotoCard';
import RomanticBackground from '../components/RomanticBackground';
import { MEMORIES_PHOTOS } from '../data/memories';
import { ChevronRight, Heart, Sparkles } from 'lucide-react';

// Exactly 6 Cherished Photos on 2 Asymmetrical Fairy Light Strings (No slide change!)
const SIX_MEMORIES_PHOTOS = MEMORIES_PHOTOS.slice(0, 6);
const ROW_1_PHOTOS = SIX_MEMORIES_PHOTOS.slice(0, 3);
const ROW_2_PHOTOS = SIX_MEMORIES_PHOTOS.slice(3, 6);

// Organic Asymmetrical Hanging Parameters for each photo (Calibrated for mobile & desktop)
const ROW_1_CONFIG = [
  { left: '2%', topOffset: 2, baseRotate: -6, clipHeight: 16, swingTime: 3.8, swingDelay: 0.1 },
  { left: '36%', topOffset: -8, baseRotate: 5, clipHeight: 13, swingTime: 4.5, swingDelay: 0.4 },
  { left: '70%', topOffset: 6, baseRotate: -5, clipHeight: 20, swingTime: 3.6, swingDelay: 0.7 },
];

const ROW_2_CONFIG = [
  { left: '6%', topOffset: -6, baseRotate: 6, clipHeight: 14, swingTime: 4.2, swingDelay: 0.2 },
  { left: '39%', topOffset: 8, baseRotate: -7, clipHeight: 22, swingTime: 3.5, swingDelay: 0.5 },
  { left: '72%', topOffset: -4, baseRotate: 4, clipHeight: 15, swingTime: 4.6, swingDelay: 0.8 },
];

// Curved Fairy Light Wire with Drooping Sag & Glowing Warm Fairy Bulbs
function CurvedFairyLightWire({ curveHeight = 16, bulbOffsets = [0.08, 0.22, 0.36, 0.5, 0.64, 0.78, 0.92] }) {
  return (
    <div className="relative w-full h-[22px] overflow-visible pointer-events-none mb-1">
      {/* Curved Sagging String SVG */}
      <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="w-full h-full overflow-visible">
        <path
          d={`M 0 6 Q 500 ${curveHeight + 10} 1000 6`}
          fill="none"
          stroke="#D6B878"
          strokeWidth="1.5"
          opacity="0.85"
        />
      </svg>

      {/* Warm Glowing Fairy Light Bulbs along the curved wire */}
      {bulbOffsets.map((offset, i) => {
        const t = (offset - 0.5) * 2;
        const yPos = (1 - t * t) * curveHeight + 3;

        return (
          <div
            key={i}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: `${offset * 100}%`,
              top: `${yPos}px`,
              width: '9px',
              height: '9px',
              background: 'radial-gradient(circle, #FFFDF5 0%, #FFE082 45%, #FFB74D 100%)',
              boxShadow: '0 0 8px #FFD54F, 0 0 16px rgba(255, 213, 79, 0.75)',
              animation: `pulseGlow ${2 + (i % 4) * 0.5}s ease-in-out infinite alternate`,
            }}
          />
        );
      })}
    </div>
  );
}

// Single Asymmetrical Hanging Polaroid Clipped to Fairy Light
function AsymmetricalPolaroid({ photo, index, config, onClick }) {
  const [imageError, setImageError] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{
        opacity: 1,
        scale: 1,
        y: [0, -4, 0],
        rotate: [config.baseRotate - 2, config.baseRotate + 2, config.baseRotate - 2],
      }}
      transition={{
        opacity: { duration: 0.3, delay: index * 0.08 },
        scale: { duration: 0.3 },
        y: { repeat: Infinity, duration: config.swingTime, ease: 'easeInOut', delay: config.swingDelay },
        rotate: { repeat: Infinity, duration: config.swingTime + 0.4, ease: 'easeInOut', delay: config.swingDelay },
      }}
      whileHover={{
        scale: 1.1,
        rotate: 0,
        zIndex: 35,
        transition: { duration: 0.2 },
      }}
      onClick={() => onClick(photo)}
      className="cursor-pointer select-none flex flex-col items-center group absolute"
      style={{
        left: config.left,
        top: `${config.topOffset}px`,
        transformOrigin: 'top center',
        width: 'clamp(82px, 22vw, 130px)',
      }}
    >
      {/* Hanging String Drop Line if clip is long */}
      {config.clipHeight > 16 && (
        <div
          className="w-[1px] bg-[#D6B878]/70"
          style={{ height: `${config.clipHeight - 14}px`, marginBottom: '-2px' }}
        />
      )}

      {/* Wooden Clothespin / Clip */}
      <div
        className="w-2.5 sm:w-3 h-4 sm:h-5 z-20 rounded-2xs shadow-xs -mb-2 transition-transform group-hover:scale-110"
        style={{
          background: 'linear-gradient(180deg, #D4A373 0%, #BC6C25 100%)',
          border: '1px solid #8B4513',
          boxShadow: '0 2px 5px rgba(0,0,0,0.25)',
        }}
      >
        <div
          className="w-full h-1 my-1"
          style={{ background: '#7F8C8D', borderRadius: '1px' }}
        />
      </div>

      {/* Polaroid Card Frame (Asymmetrical Organic Look) */}
      <div
        className="bg-white rounded-lg shadow-md transition-shadow group-hover:shadow-2xl border border-rose-soft/30 overflow-hidden w-full"
        style={{
          padding: '5px 5px 12px 5px',
          boxShadow: '0 10px 24px rgba(138, 70, 86, 0.16), 0 2px 6px rgba(0,0,0,0.04)',
        }}
      >
        <div
          className="overflow-hidden rounded-md bg-[#FFF5EF] relative"
          style={{ width: '100%', aspectRatio: '1/1' }}
        >
          {!imageError ? (
            <img
              src={photo.src}
              alt={photo.caption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-2 bg-peach-light">
              <span className="text-xl">📸</span>
            </div>
          )}

          {/* Little Floating Heart Badge */}
          <div className="absolute bottom-1 right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/85 flex items-center justify-center shadow-xs">
            <Heart size={9} className="fill-rose text-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
          </div>
        </div>

        {/* Romantic Caption */}
        <p
          className="font-dancing text-center text-[0.68rem] sm:text-xs truncate mt-1 px-0.5 font-medium"
          style={{ color: '#8A4656', lineHeight: 1.2 }}
        >
          {photo.caption}
        </p>
      </div>
    </motion.div>
  );
}

export default function Memories() {
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const navigate = useNavigate();

  const handlePrevLightbox = () => {
    const idx = SIX_MEMORIES_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
    if (idx > 0) setLightboxPhoto(SIX_MEMORIES_PHOTOS[idx - 1]);
    else setLightboxPhoto(SIX_MEMORIES_PHOTOS[SIX_MEMORIES_PHOTOS.length - 1]);
  };

  const handleNextLightbox = () => {
    const idx = SIX_MEMORIES_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
    if (idx < SIX_MEMORIES_PHOTOS.length - 1) setLightboxPhoto(SIX_MEMORIES_PHOTOS[idx + 1]);
    else setLightboxPhoto(SIX_MEMORIES_PHOTOS[0]);
  };

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxPhoto) return;
    const handler = (e) => {
      if (e.key === 'ArrowLeft') handlePrevLightbox();
      if (e.key === 'ArrowRight') handleNextLightbox();
      if (e.key === 'Escape') setLightboxPhoto(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightboxPhoto]);

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF3EC 35%, #FDEAEB 70%, #FAF2EA 100%)',
        padding: 'clamp(0.5rem, 1.8vh, 1.1rem) clamp(0.6rem, 3vw, 1.25rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="medium" />

      {/* Background warm radiant glow */}
      <div
        style={{
          position: 'fixed',
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(750px, 95vw)',
          height: 'min(750px, 95vw)',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.5) 0%, rgba(251, 215, 223, 0.35) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '840px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(0.4rem, 1.4vh, 0.9rem)', // Close, natural gap without scroll
        }}
      >
        {/* Compact Header */}
        <div className="text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/80 border border-rose-soft/40 shadow-xs mb-1"
          >
            <Heart size={10} className="text-rose fill-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
            <span className="section-label text-[0.58rem] sm:text-[0.62rem] tracking-[0.2em] sm:tracking-[0.25em]">Chapter Two</span>
            <Sparkles size={10} className="text-champagne-dark" style={{ color: '#B8965A' }} />
          </div>

          <h2
            data-aos="zoom-in"
            data-aos-delay="100"
            data-aos-duration="600"
            className="text-romantic-gradient font-serif"
            style={{
              fontSize: 'clamp(1.35rem, 4vw, 2.4rem)',
              fontWeight: '700',
              lineHeight: 1.15,
              marginBottom: '0.12rem',
            }}
          >
            I Love You My Jayuu Baby ❤️
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="150"
            data-aos-duration="600"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(0.8rem, 1.8vw, 0.96rem)',
              color: '#694951',
              fontStyle: 'italic',
            }}
          >
            "Every single moment with you is my favourite story, written in soft smiles."
          </p>
        </div>

        {/* 2 Fairy Light Strings with 6 Hanging Polaroids (No slide change!) */}
        <div className="flex flex-col justify-center gap-2 sm:gap-5 w-full">
          {/* Asymmetrical Fairy Light Line 1 */}
          <div
            data-aos="fade-down"
            data-aos-delay="200"
            data-aos-duration="700"
            className="w-full relative"
            style={{ height: 'clamp(115px, 18.5vh, 155px)' }}
          >
            <CurvedFairyLightWire curveHeight={14} bulbOffsets={[0.06, 0.20, 0.35, 0.50, 0.65, 0.80, 0.94]} />
            {ROW_1_PHOTOS.map((photo, i) => (
              <AsymmetricalPolaroid
                key={photo.id}
                photo={photo}
                index={i}
                config={ROW_1_CONFIG[i]}
                onClick={setLightboxPhoto}
              />
            ))}
          </div>

          {/* Asymmetrical Fairy Light Line 2 */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="700"
            className="w-full relative"
            style={{ height: 'clamp(115px, 18.5vh, 155px)' }}
          >
            <CurvedFairyLightWire curveHeight={18} bulbOffsets={[0.10, 0.24, 0.38, 0.52, 0.66, 0.82, 0.95]} />
            {ROW_2_PHOTOS.map((photo, i) => (
              <AsymmetricalPolaroid
                key={photo.id}
                photo={photo}
                index={i + 3}
                config={ROW_2_CONFIG[i]}
                onClick={setLightboxPhoto}
              />
            ))}
          </div>
        </div>

        {/* Bottom Navigation to Chapter Three (Pushed down with ample breathing space) */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
          data-aos-duration="600"
          className="flex flex-col items-center"
          style={{ marginTop: 'clamp(1.2rem, 3.2vh, 2.4rem)' }} // Clean space away from photos!
        >
          <button
            onClick={() => navigate('/little-things')}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
            style={{ padding: '0.6rem 1.8rem' }}
          >
            <span>The Little Things</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Lightbox for Clicking Any Photo */}
      <AnimatePresence>
        {lightboxPhoto && (
          <Lightbox
            photo={lightboxPhoto}
            photos={SIX_MEMORIES_PHOTOS}
            onClose={() => setLightboxPhoto(null)}
            onPrev={handlePrevLightbox}
            onNext={handleNextLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
