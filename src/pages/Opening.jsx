import { motion } from 'framer-motion';
import RomanticBackground from '../components/RomanticBackground';
import Envelope from '../components/Envelope';
import { Heart, Sparkles } from 'lucide-react';

export default function Opening({ enableMusic }) {
  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FFFDF9 0%, #FFF5EF 35%, #FDEAEB 70%, #FAF0E8 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(0.75rem, 2.5vh, 1.5rem) clamp(0.75rem, 3vw, 1.25rem)',
      }}
    >
      {/* Floating hearts, subtle sparkles, and soft ambient light */}
      <RomanticBackground intensity="medium" />

      {/* Gentle radial glow highlights */}
      <div
        style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(650px, 90vw)',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(253, 226, 210, 0.55) 0%, rgba(251, 215, 223, 0.35) 45%, transparent 75%)',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(0.4rem, 1.4vh, 0.85rem)',
          width: '100%',
          maxWidth: '780px',
          textAlign: 'center',
        }}
      >
        {/* Top romantic badge */}
        <div
          data-aos="fade-down"
          data-aos-duration="700"
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/80 border border-rose-soft/40 shadow-xs"
        >
          <Heart size={10} className="text-rose fill-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
          <span className="section-label text-[0.58rem] sm:text-[0.64rem] tracking-[0.2em] sm:tracking-[0.22em]">
            A Love Letter For Your Birthday
          </span>
          <Sparkles size={10} className="text-champagne-dark" style={{ color: '#B8965A' }} />
        </div>

        {/* Main Headline */}
        <div
          data-aos="fade-up"
          data-aos-delay="150"
          data-aos-duration="800"
        >
          <p
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(0.88rem, 2.2vw, 1.35rem)',
              fontStyle: 'italic',
              color: '#8A4656',
              marginBottom: '0.1rem',
              letterSpacing: '0.02em',
            }}
          >
            Something Truly Special • For You,
          </p>
          <motion.h1
            data-aos="zoom-in"
            data-aos-delay="300"
            data-aos-duration="900"
            animate={{
              textShadow: [
                '0 0 15px rgba(232, 165, 152, 0.35)',
                '0 0 32px rgba(217, 130, 142, 0.55)',
                '0 0 15px rgba(232, 165, 152, 0.35)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 5.5vw, 3.8rem)',
              fontWeight: '800',
              letterSpacing: '0.03em',
              color: '#4A1525',
              lineHeight: 1.1,
            }}
          >
            Jayesh <span className="inline-block text-rose" style={{ color: '#D9828E' }}>❤️</span>
          </motion.h1>
        </div>

        {/* Decorative divider */}
        <div
          data-aos="fade-in"
          data-aos-delay="450"
          data-aos-duration="700"
          style={{
            width: '120px',
            height: '1px',
            background: 'linear-gradient(90deg, transparent, #E8A598, transparent)',
            margin: '0.05rem 0',
          }}
        />

        {/* Subtitle / Love note intro */}
        <p
          data-aos="fade-up"
          data-aos-delay="550"
          data-aos-duration="800"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(0.85rem, 1.8vw, 1.12rem)',
            fontStyle: 'italic',
            color: '#694951',
            maxWidth: '520px',
            lineHeight: 1.45,
            padding: '0 0.5rem',
          }}
        >
          A tender collection of memories, heartfelt words, and sweet little moments —
          curated with all my love, just for your birthday.
        </p>

        {/* Interactive Envelope with Surprise (Fits without scrolling) */}
        <div
          data-aos="zoom-in-up"
          data-aos-delay="700"
          data-aos-duration="900"
          style={{ width: '100%', display: 'flex', justifyContent: 'center', marginTop: '0.2rem' }}
        >
          <Envelope enableMusic={enableMusic} />
        </div>
      </div>
    </div>
  );
}
