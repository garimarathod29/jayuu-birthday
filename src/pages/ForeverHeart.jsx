import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import RomanticBackground from '../components/RomanticBackground';
import { Heart, Sparkles, RotateCcw } from 'lucide-react';

// Generate parametric heart coordinates forming a HUGE, spacious heart boundary
function generateHeartPoints() {
  const total = 76;
  const points = [];

  for (let i = 0; i < total; i++) {
    const t = (i / total) * Math.PI * 2;
    const sinT = Math.sin(t);
    // Smooth heart curve with softened top cleft so it never cuts into the center
    const x = 16 * Math.pow(sinT, 3);
    const y = -(13 * Math.cos(t) - 3.8 * Math.cos(2 * t) - 1.2 * Math.cos(3 * t) - 0.8 * Math.cos(4 * t));

    // Scatter start origin
    const angle = Math.random() * Math.PI * 2;
    const dist = 420 + Math.random() * 220;

    // Extra large heart perimeter
    points.push({
      id: `heart-${i}`,
      targetX: 50 + (x * 43) / 16,
      targetY: 47 + (y * 39) / 16,
      startX: Math.cos(angle) * dist,
      startY: Math.sin(angle) * dist,
      size: 15 + (i % 3) * 3,
      delay: i * 0.024,
      color: i % 3 === 0 ? '#E05368' : i % 3 === 1 ? '#D9828E' : '#B8324A',
    });
  }

  return points;
}

export default function ForeverHeart() {
  const navigate = useNavigate();
  const heartPoints = useMemo(() => generateHeartPoints(), []);

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF2EA 30%, #FDE9EC 65%, #FAF0E8 100%)',
        padding: 'clamp(0.4rem, 1.5vh, 0.85rem) clamp(0.6rem, 2.5vw, 1rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="high" />

      {/* Radiant ambient glow in center */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(850px, 98vw)',
          height: 'min(850px, 98vw)',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.7) 0%, rgba(251, 215, 223, 0.45) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Top Header Badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center pt-0.5 sm:pt-1 relative z-10"
      >
        <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/85 border border-rose-soft/40 shadow-xs">
          <Heart size={10} className="text-rose fill-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
          <span className="section-label text-[0.58rem] sm:text-[0.62rem] tracking-[0.2em] sm:tracking-[0.25em]">One Last Surprise • Forever Yours</span>
          <Sparkles size={10} className="text-champagne-dark" style={{ color: '#B8965A' }} />
        </div>
      </motion.div>

      {/* Centerpiece: Huge Beating Heart */}
      <div
        className="relative my-auto flex items-center justify-center"
        style={{
          width: 'min(760px, 98vw)',
          height: 'min(540px, 72vh)',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* Pulsing Heartbeat Outline Container */}
        <motion.div
          animate={{
            scale: [1, 1.035, 1, 1.055, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.2,
            ease: 'easeInOut',
            delay: 2.2,
          }}
          className="absolute inset-0 w-full h-full"
        >
          {/* 76 Little Hearts Outlining the Giant Heart */}
          {heartPoints.map((point) => (
            <motion.div
              key={point.id}
              initial={{
                x: point.startX,
                y: point.startY,
                opacity: 0,
                scale: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: [0, 1, 0.95],
                scale: [0, 1.3, 1],
              }}
              transition={{
                duration: 1,
                delay: point.delay,
                ease: [0.34, 1.25, 0.64, 1],
              }}
              style={{
                position: 'absolute',
                left: `${point.targetX}%`,
                top: `${point.targetY}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 5,
              }}
            >
              <Heart
                size={point.size}
                className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 drop-shadow-xs"
                style={{
                  color: point.color,
                  fill: point.color,
                  filter: `drop-shadow(0 0 6px ${point.color}88)`,
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Center Glowing Message (Completely, Deeply Inside the Giant Heart - Centered Layout) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: 1.5,
            duration: 1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative z-30 text-center select-none pointer-events-none p-2 flex flex-col items-center justify-center"
          style={{ maxWidth: 'clamp(240px, 68vw, 420px)' }}
        >
          {/* Heartfelt line placed in the center right above Jayesh's name */}
          <motion.p
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.8 }}
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(0.85rem, 2vw, 1.15rem)',
              color: '#8A4656',
              fontStyle: 'italic',
              letterSpacing: '0.02em',
              lineHeight: 1.35,
              marginBottom: '0.35rem',
            }}
          >
            "Almost three years together, and you are still my favourite person."
          </motion.p>

          <motion.div
            animate={{
              textShadow: [
                '0 0 15px rgba(232, 165, 152, 0.45)',
                '0 0 35px rgba(217, 130, 142, 0.75)',
                '0 0 15px rgba(232, 165, 152, 0.45)',
              ],
            }}
            transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
          >
            <h1
              className="font-dancing text-2xl sm:text-4xl md:text-5xl font-extrabold text-romantic-gradient leading-tight"
            >
              I Love You Jayesh ❤️
            </h1>
          </motion.div>

          <p
            className="font-serif text-[0.62rem] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] font-semibold text-[#8A4656] mt-1 sm:mt-2"
          >
            Forever & Always
          </p>

          <p
            className="font-cormorant text-[0.72rem] sm:text-sm italic text-[#694951] mt-0.5 sm:mt-1"
          >
            "You have my whole heart, for my whole life."
          </p>
        </motion.div>
      </div>

      {/* Bottom Replay Action */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.2, duration: 0.7 }}
        className="flex flex-col items-center pb-0.5 sm:pb-1 relative z-10"
      >
        <button
          onClick={() => navigate('/')}
          className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
          style={{ padding: '0.5rem 1.4rem' }}
        >
          <RotateCcw size={13} />
          <span>Relive Our Story from Chapter One</span>
        </button>
      </motion.div>
    </div>
  );
}
