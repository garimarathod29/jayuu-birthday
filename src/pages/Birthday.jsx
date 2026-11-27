import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RomanticBackground from '../components/RomanticBackground';
import { Sparkles, RotateCcw, ChevronRight } from 'lucide-react';

const FINAL_MESSAGE = `Today the whole world feels a little brighter and sweeter because you exist in it.

Happy Birthday, Jayesh.

May this year give back to you all the kindness, beauty, and joy that you constantly pour into the world. May your dreams take flight, and may you always know that my heart is, and will always be, your home.

You are the greatest blessing of my life, today and always. ❤️`;

// Interactive "Make a Wish" Sky Lantern (Lamp Light)
function SkyLanternCeremony({ onWishMade, isWishMade }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center select-none h-full">
      {/* Floating Lantern Object */}
      <motion.div
        animate={isWishMade ? {
          y: [-5, -160],
          scale: [1, 0.85, 0.6],
          opacity: [1, 0.9, 0],
        } : {
          y: [0, -8, 0],
          rotate: [-1.5, 1.5, -1.5],
        }}
        transition={isWishMade ? {
          duration: 3,
          ease: 'easeOut',
        } : {
          repeat: Infinity,
          duration: 3.5,
          ease: 'easeInOut',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={onWishMade}
        className="cursor-pointer relative flex flex-col items-center"
        style={{ width: '150px' }}
      >
        {/* Glow halo behind lantern */}
        <div
          className="absolute inset-0 rounded-full blur-xl pointer-events-none transition-opacity duration-500"
          style={{
            background: isWishMade
              ? 'radial-gradient(circle, rgba(255, 215, 0, 0.8) 0%, rgba(253, 226, 210, 0.5) 50%, transparent 75%)'
              : isHovered
              ? 'radial-gradient(circle, rgba(243, 229, 200, 0.85) 0%, rgba(251, 215, 223, 0.4) 60%, transparent 80%)'
              : 'radial-gradient(circle, rgba(253, 226, 210, 0.5) 0%, transparent 70%)',
          }}
        />

        {/* Realistic Sky Lantern SVG */}
        <svg viewBox="0 0 160 210" className="w-[105px] h-[138px] sm:w-[135px] sm:h-[175px]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lanternPaperGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFDF9" />
              <stop offset="35%" stopColor="#FFF3E8" />
              <stop offset="70%" stopColor="#FCE2E8" />
              <stop offset="100%" stopColor="#F8CCD7" />
            </linearGradient>
            <linearGradient id="lanternGlowGrad" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FFD166" stopOpacity="0.8" />
              <stop offset="40%" stopColor="#FFB703" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#FFFDF9" stopOpacity="0" />
            </linearGradient>
            <filter id="lanternShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="3" stdDeviation="6" floodColor="#B85B6C" floodOpacity="0.2" />
            </filter>
          </defs>

          {/* Lantern Dome Body */}
          <g filter="url(#lanternShadow)">
            <path
              d="M 28 60 C 25 10 135 10 132 60 C 130 115 118 160 108 175 C 98 185 62 185 52 175 C 42 160 30 115 28 60 Z"
              fill="url(#lanternPaperGrad)"
              stroke="#E8A598"
              strokeWidth="1.5"
            />
          </g>

          {/* Internal Candle Glow */}
          <path
            d="M 32 65 C 30 20 130 20 128 65 C 126 110 115 155 105 170 C 95 180 65 180 55 170 C 45 155 34 110 32 65 Z"
            fill="url(#lanternGlowGrad)"
          />

          {/* Bamboo Ribs */}
          <ellipse cx="80" cy="45" rx="46" ry="12" fill="none" stroke="#E8A598" strokeWidth="0.8" opacity="0.6" strokeDasharray="4 2" />
          <ellipse cx="80" cy="95" rx="44" ry="11" fill="none" stroke="#E8A598" strokeWidth="0.8" opacity="0.6" strokeDasharray="4 2" />
          <ellipse cx="80" cy="140" rx="38" ry="9" fill="none" stroke="#E8A598" strokeWidth="0.8" opacity="0.6" strokeDasharray="4 2" />

          {/* Embossed Heart on Lantern Face */}
          <path
            d="M 80 108 C 73 99 65 92 65 83 C 65 76 70 71 76 71 C 79.5 71 80 73 80 73 C 80 73 80.5 71 84 71 C 90 71 95 76 95 83 C 95 92 87 99 80 108 Z"
            fill="#D9828E"
            opacity="0.75"
          />

          {/* Jayesh Name on Lantern */}
          <text x="80" y="126" textAnchor="middle" fill="#4A1525" fontSize="9" fontFamily="Playfair Display, serif" fontWeight="600" letterSpacing="2">
            JAYESH
          </text>

          {/* Candle Flame at Bottom Opening */}
          <circle cx="80" cy="178" r="4" fill="#FFE29A" filter="drop-shadow(0 0 4px #FF9F1C)" />
          <path d="M 80 169 C 78 173 78 176 80 177 C 82 176 82 173 80 169 Z" fill="#FFB703" />

          {/* Bottom Ring Collar */}
          <ellipse cx="80" cy="178" rx="28" ry="6" fill="#FDE2D2" stroke="#D6B878" strokeWidth="1.2" />
        </svg>

        {/* Floating Instruction Pill */}
        {!isWishMade && (
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="whitespace-nowrap bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-rose-soft/50 shadow-sm text-[0.7rem] font-serif text-burgundy-text flex items-center gap-1.5 mt-2"
          >
            <Sparkles size={11} className="text-rose" style={{ color: '#D9828E' }} />
            <span>Tap Lantern to Release Wish</span>
          </motion.div>
        )}
      </motion.div>

      {/* Confirmation text when wish made */}
      <AnimatePresence>
        {isWishMade && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-2 text-center max-w-[240px] p-2.5 rounded-xl bg-white/85 backdrop-blur-md border border-rose/30 shadow-xs"
          >
            <p className="font-dancing text-lg text-romantic-gradient font-bold mb-0.5">
              ✨ Wish Floating To Stars ✨
            </p>
            <p className="font-serif text-[0.68rem] italic text-mauve/80 leading-tight">
              "May every dream you hold in your heart come true this year, Jayesh."
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Birthday() {
  const [isWishMade, setIsWishMade] = useState(false);
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF2EA 30%, #FDE9EC 65%, #FAF0E8 100%)',
        padding: 'clamp(0.6rem, 2vh, 1.25rem) clamp(0.75rem, 3vw, 1.25rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="high" />

      {/* Gentle ambient glowing halo */}
      <div
        style={{
          position: 'fixed',
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(750px, 95vw)',
          height: 'min(750px, 95vw)',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.45) 0%, rgba(251, 215, 223, 0.3) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '920px',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {/* Compact Header */}
        <div className="text-center pt-0.5 sm:pt-1">
          <div
            data-aos="fade-down"
            data-aos-duration="500"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/80 border border-rose-soft/40 shadow-xs mb-1"
          >
            <Sparkles size={10} className="text-rose-deep" style={{ color: '#B85B6C' }} />
            <span className="section-label text-[0.58rem] sm:text-[0.62rem] tracking-[0.2em] sm:tracking-[0.25em]">Chapter Five • The Grand Finale</span>
          </div>

          <h1
            data-aos="zoom-in"
            data-aos-delay="50"
            data-aos-duration="500"
            className="text-romantic-gradient font-serif"
            style={{
              fontSize: 'clamp(1.4rem, 4.2vw, 2.7rem)',
              fontWeight: '700',
              lineHeight: 1.1,
            }}
          >
            Happy Birthday, Jayesh <span className="inline-block text-rose" style={{ color: '#D9828E' }}>❤️</span>
          </h1>
        </div>

        {/* Center: 2-Column Side-by-Side Layout (Sky Lantern on Left, Grand Letter on Right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 sm:gap-6 my-auto w-full items-center">
          {/* Left: Sky Lantern Ceremony (Lamp Light) */}
          <div
            data-aos="fade-right"
            data-aos-delay="100"
            data-aos-duration="500"
            className="md:col-span-4 flex flex-col items-center justify-center"
          >
            <SkyLanternCeremony
              isWishMade={isWishMade}
              onWishMade={() => setIsWishMade(true)}
            />
          </div>

          {/* Right: Grand Birthday Love Letter Card */}
          <div
            data-aos="fade-left"
            data-aos-delay="100"
            data-aos-duration="500"
            className="md:col-span-8 paper-texture rounded-2xl relative overflow-hidden"
            style={{
              padding: 'clamp(0.85rem, 2.2vh, 1.8rem) clamp(1rem, 3vw, 2.2rem)',
              background: 'linear-gradient(175deg, #FFFDF8 0%, #FFF9F2 45%, #FAF2E9 100%)',
              border: '1.5px solid rgba(214, 184, 120, 0.45)',
              boxShadow: '0 16px 45px rgba(184, 91, 108, 0.1), 0 4px 14px rgba(214, 184, 120, 0.12)',
            }}
          >
            {/* Inner decorative frame line */}
            <div
              className="absolute inset-2 sm:inset-3 rounded-xl pointer-events-none"
              style={{
                border: '1px solid rgba(232, 165, 152, 0.35)',
              }}
            />

            <div className="text-center relative z-10">
              <div style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>🌟 🌹 ✨ 🥂</div>
              <p
                style={{
                  fontFamily: 'Dancing Script, cursive',
                  fontSize: 'clamp(0.92rem, 1.6vw, 1.25rem)',
                  color: '#4A1525',
                  lineHeight: 1.55,
                  whiteSpace: 'pre-line',
                }}
              >
                {FINAL_MESSAGE}
              </p>

              <div className="romantic-divider" style={{ margin: '0.5rem auto', maxWidth: '140px' }} />

              <p
                style={{
                  fontFamily: 'Dancing Script, cursive',
                  fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
                  color: '#B85B6C',
                  fontWeight: 600,
                }}
              >
                With all my love, today and for all days ahead ❤️
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation to Final Heart Surprise */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-duration="400"
          className="flex flex-col items-center pb-0.5 sm:pb-1 gap-1"
        >
          <button
            onClick={() => navigate('/forever')}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
            style={{ padding: '0.55rem 1.6rem' }}
          >
            <span>One Last Surprise For You</span>
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
