import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Heart } from 'lucide-react';

// Elegant Warm & Romantic Envelope SVG
function EnvelopeSVG({ isOpen }) {
  return (
    <svg viewBox="0 0 400 280" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
      <defs>
        <linearGradient id="envBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF9F5" />
          <stop offset="60%" stopColor="#FDEFE7" />
          <stop offset="100%" stopColor="#F9DFD5" />
        </linearGradient>
        <linearGradient id="envFlapGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF4EE" />
          <stop offset="70%" stopColor="#FADFD6" />
          <stop offset="100%" stopColor="#F3CBC0" />
        </linearGradient>
        <linearGradient id="sealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5998A" />
          <stop offset="50%" stopColor="#D9828E" />
          <stop offset="100%" stopColor="#B85B6C" />
        </linearGradient>
        <filter id="sealShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#8A4656" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* Envelope body */}
      <rect x="10" y="60" width="380" height="210" rx="10" fill="url(#envBodyGrad)" stroke="#E8A598" strokeWidth="1.5" />

      {/* Decorative inner liner lines */}
      <rect x="18" y="68" width="364" height="194" rx="6" fill="none" stroke="#F6D3C8" strokeWidth="1" strokeDasharray="4 3" opacity="0.8" />

      {/* Back flap closed */}
      <AnimatePresence>
        {!isOpen && (
          <motion.path
            d="M 10 60 L 200 170 L 390 60 Z"
            fill="url(#envFlapGrad)"
            stroke="#E8A598"
            strokeWidth="1.5"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>

      {/* Open flap */}
      <AnimatePresence>
        {isOpen && (
          <motion.path
            d="M 10 60 L 200 170 L 390 60 Z"
            fill="url(#envFlapGrad)"
            stroke="#E8A598"
            strokeWidth="1.5"
            initial={{ rotateX: 0, originY: '0%' }}
            animate={{ rotateX: -180 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>

      {/* Bottom fold foldlines */}
      <line x1="10" y1="270" x2="200" y2="175" stroke="#E8A598" strokeWidth="1" opacity="0.45" />
      <line x1="390" y1="270" x2="200" y2="175" stroke="#E8A598" strokeWidth="1" opacity="0.45" />

      {/* Romantic Wax Seal */}
      <g filter="url(#sealShadow)">
        <circle cx="200" cy="170" r="23" fill="url(#sealGrad)" stroke="#FFF5F0" strokeWidth="1" />
        <circle cx="200" cy="170" r="18" fill="none" stroke="#FFF0EA" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.7" />
        <path
          d="M 200 178 C 193 172 189 167 189 162 C 189 158 192 155 196 155 C 198 155 200 157 200 157 C 200 157 202 155 204 155 C 208 155 211 158 211 162 C 211 167 207 172 200 178 Z"
          fill="#FFFBF8"
        />
      </g>

      {/* Delicate vintage rose-gold corner filigree */}
      <path d="M 24 74 L 48 74 L 48 76 L 26 76 L 26 98 L 24 98 Z" fill="#D6B878" opacity="0.6" />
      <path d="M 376 74 L 352 74 L 352 76 L 374 76 L 374 98 L 376 98 Z" fill="#D6B878" opacity="0.6" />
      <path d="M 24 256 L 48 256 L 48 254 L 26 254 L 26 232 L 24 232 Z" fill="#D6B878" opacity="0.6" />
      <path d="M 376 256 L 352 256 L 352 254 L 374 254 L 374 232 L 376 232 Z" fill="#D6B878" opacity="0.6" />
    </svg>
  );
}

export default function Envelope({ onOpen, enableMusic }) {
  const [phase, setPhase] = useState('idle'); // idle, opening, revealed
  const navigate = useNavigate();

  const handleOpen = () => {
    if (phase !== 'idle') return;
    setPhase('opening');
    enableMusic?.();

    setTimeout(() => {
      setPhase('revealed');
    }, 1100);

    setTimeout(() => {
      onOpen?.();
      navigate('/memories');
    }, 3100);
  };

  return (
    <div className="flex flex-col items-center gap-2.5 sm:gap-4">
      {/* Envelope */}
      <motion.div
        className="relative"
        style={{ width: 'min(280px, 78vw)', cursor: phase === 'idle' ? 'pointer' : 'default' }}
        animate={{
          y: phase === 'idle' ? [0, -8, 0] : phase === 'revealed' ? [0, -35] : 0,
          scale: phase === 'opening' ? [1, 1.04, 1] : 1,
        }}
        transition={{
          y: phase === 'idle'
            ? { repeat: Infinity, duration: 3.2, ease: 'easeInOut' }
            : { duration: 0.8, ease: 'easeOut' },
          scale: { duration: 0.6 },
        }}
        onClick={handleOpen}
        whileHover={phase === 'idle' ? { scale: 1.025 } : {}}
      >
        {/* Soft glowing ambient halo behind envelope */}
        <div
          style={{
            position: 'absolute',
            inset: '-25px',
            background: 'radial-gradient(ellipse, rgba(251, 215, 223, 0.6) 0%, rgba(253, 226, 210, 0.4) 50%, transparent 75%)',
            borderRadius: '50%',
            filter: 'blur(25px)',
            zIndex: -1,
          }}
        />

        <EnvelopeSVG isOpen={phase !== 'idle'} />

        {/* Letter peeking out when opened */}
        <AnimatePresence>
          {phase === 'revealed' && (
            <motion.div
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: -75, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                position: 'absolute',
                bottom: '30%',
                left: '10%',
                right: '10%',
                height: '85px',
                background: 'linear-gradient(to bottom, #FFFDF8, #FAF2E8)',
                border: '1px solid rgba(232, 165, 152, 0.4)',
                borderRadius: '8px 8px 0 0',
                boxShadow: '0 -4px 20px rgba(184, 91, 108, 0.15)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 5,
              }}
            >
              <Heart size={16} className="text-rose fill-rose mb-1" style={{ color: '#D9828E', fill: '#D9828E' }} />
              <p
                style={{
                  fontFamily: 'Dancing Script, cursive',
                  color: '#4A1525',
                  fontSize: '1.15rem',
                  textAlign: 'center',
                  padding: '0 1rem',
                  lineHeight: 1.2,
                }}
              >
                For you, Jayesh, with all my love ❤️
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* CTA Button */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15, scale: 0.9 }}
            transition={{ delay: 1, duration: 0.6 }}
            onClick={handleOpen}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-widest font-serif"
            style={{ padding: '0.75rem 2rem' }}
          >
            <Sparkles size={16} className="text-rose-soft" />
            <span>Open Your Surprise</span>
            <Sparkles size={16} className="text-rose-soft" />
          </motion.button>
        )}
      </AnimatePresence>

      {phase === 'revealed' && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            color: '#8A4656',
            fontSize: '1.15rem',
            fontStyle: 'italic',
            letterSpacing: '0.04em',
            textAlign: 'center',
          }}
        >
          Unfolding something beautiful for you... ✨
        </motion.p>
      )}
    </div>
  );
}
