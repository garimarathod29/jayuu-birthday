import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ChevronRight, Coffee, Heart, Smile, Shield, HeartHandshake, MessageCircleHeart } from 'lucide-react';
import RomanticBackground from '../components/RomanticBackground';

const LITTLE_THINGS = [
  {
    id: 1,
    title: 'Your Sleepy Morning Voice',
    tag: 'Sweetest morning sound',
    desc: 'That soft, half-awake raspy voice on the phone and your gentle laughter before your first sip of morning tea.',
    memory: 'Even when your eyes are barely open, you never forget to check if I slept well.',
    icon: Coffee,
    accent: '#D9828E',
  },
  {
    id: 2,
    title: 'Ear-Holding Apologies & Kisses',
    tag: 'Whenever I get upset',
    desc: 'Holding your ears on video calls with that cute puppy face to say sorry, blowing kisses, and catching mine mid-air.',
    memory: 'The adorable way you catch my flying kisses melts away all my anger in a heartbeat.',
    icon: Smile,
    accent: '#B85B6C',
  },
  {
    id: 3,
    title: 'Kisses in Front of Friends',
    tag: 'Love without hesitation',
    desc: 'Spontaneously kissing me in front of our friends without hesitation, calling me by cute pet names with that proud smile.',
    memory: 'You never hesitate to show the whole world how deeply and proudly you love me.',
    icon: Heart,
    accent: '#D9828E',
  },
  {
    id: 4,
    title: 'All Your Cute Nicknames For Me',
    tag: 'Just between you & me',
    desc: 'Coming up with new, silly, and sweet nicknames for me every single day — spoken in your own special way.',
    memory: 'Every nickname you give me carries a whole secret world of warmth and tenderness.',
    icon: MessageCircleHeart,
    accent: '#8A4656',
  },
  {
    id: 5,
    title: 'Your Unwavering Support & Advice',
    tag: 'Patience & guidance',
    desc: 'Standing firmly by my side through everything, listening without judgment, and always giving the best guidance.',
    memory: 'Whenever I feel lost or overwhelmed, your calm voice always guides me home.',
    icon: Shield,
    accent: '#B8860B',
  },
  {
    id: 6,
    title: 'Instant Warm Hugs & Endless Kisses',
    tag: 'The moment we meet',
    desc: 'The second we see each other, pulling me directly into a tight, comforting hug, followed by sweet endless kisses.',
    memory: 'Wrapped in your arms is the only place in the world where time completely stops.',
    icon: HeartHandshake,
    accent: '#B85B6C',
  },
];

function LittleThingCard({ item, index, isExpanded, onToggle }) {
  const IconComponent = item.icon;

  return (
    <motion.div
      data-aos="fade-up"
      data-aos-delay={200 + index * 70}
      data-aos-duration="700"
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      onClick={onToggle}
      className="cursor-pointer select-none rounded-xl sm:rounded-2xl relative transition-all duration-300 flex flex-col justify-between"
      style={{
        padding: 'clamp(8px, 1.6vh, 18px) clamp(10px, 1.8vw, 20px) clamp(6px, 1.2vh, 14px)',
        background: isExpanded ? 'linear-gradient(135deg, #FFFDF8 0%, #FFF5EF 100%)' : 'rgba(255, 253, 249, 0.95)',
        backdropFilter: 'blur(16px)',
        border: `1.5px solid ${isExpanded ? '#D9828E' : 'rgba(232, 165, 152, 0.38)'}`,
        boxShadow: isExpanded
          ? '0 12px 28px rgba(217, 130, 142, 0.2), 0 0 14px rgba(253, 226, 210, 0.4)'
          : '0 4px 16px rgba(138, 70, 86, 0.05), 0 1px 3px rgba(0,0,0,0.02)',
        height: '100%',
        minHeight: 'clamp(95px, 14vh, 195px)',
      }}
    >
      <div>
        {/* Top Header: Icon + Tag + ID Badge */}
        <div className="flex items-center justify-between mb-1 sm:mb-2">
          <div className="flex items-center gap-1 sm:gap-2">
            <div
              className="w-5 h-5 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center shadow-xs flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #FFF5EE 0%, #FDEAEB 100%)',
                border: '1px solid rgba(232, 165, 152, 0.4)',
              }}
            >
              <IconComponent className="w-3 h-3 sm:w-4 sm:h-4" style={{ color: item.accent }} />
            </div>
            <span
              className="inline-block text-[0.52rem] sm:text-[0.66rem] font-serif uppercase tracking-[0.1em] sm:tracking-[0.14em] font-semibold px-1 sm:px-2 py-0.5 rounded-xs"
              style={{
                backgroundColor: 'rgba(217, 130, 142, 0.1)',
                color: item.accent,
                border: '1px solid rgba(217, 130, 142, 0.18)',
              }}
            >
              {item.tag}
            </span>
          </div>

          <span
            className="text-[0.52rem] sm:text-[0.66rem] font-serif tracking-[0.12em] sm:tracking-[0.18em] font-semibold uppercase px-1.5 sm:px-2.5 py-0.5 rounded-full bg-white/90 border border-rose-soft/30 shadow-2xs"
            style={{ color: '#8A4656' }}
          >
            0{item.id}
          </span>
        </div>

        {/* Card Title */}
        <h3
          className="font-serif text-[0.78rem] sm:text-[1.08rem] font-bold mb-0.5 sm:mb-1.5 text-[#4A1525] leading-snug line-clamp-1 sm:line-clamp-none"
        >
          {item.title}
        </h3>

        {/* Card Body: Swaps between Description and Secret Memory in place */}
        <AnimatePresence mode="wait">
          {!isExpanded ? (
            <motion.p
              key="desc"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-cormorant leading-snug sm:leading-relaxed text-[0.7rem] sm:text-[0.98rem] text-[#5C3D46] line-clamp-3 sm:line-clamp-none"
            >
              {item.desc}
            </motion.p>
          ) : (
            <motion.div
              key="memory"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="rounded-lg sm:rounded-xl p-1 sm:p-2.5 bg-[#FFF0E8]/75 border border-rose-soft/35"
            >
              <p
                className="font-dancing text-[0.82rem] sm:text-[1.12rem] leading-snug text-[#4A1525]"
              >
                "{item.memory}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expand / Flip Trigger Footer */}
      <div className="pt-1 sm:pt-2 border-t border-rose-soft/20 flex items-center justify-between text-[0.58rem] sm:text-[0.72rem] font-serif mt-1 sm:mt-2">
        <span className="italic font-medium truncate pr-1" style={{ color: '#8A4656' }}>
          {isExpanded ? '✦ Back' : '✦ Tap to read'}
        </span>
        <span
          className="w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center font-bold text-[0.62rem] sm:text-[0.7rem] transition-colors flex-shrink-0"
          style={{
            backgroundColor: isExpanded ? '#D9828E' : 'rgba(217, 130, 142, 0.14)',
            color: isExpanded ? '#FFFFFF' : '#B85B6C',
          }}
        >
          {isExpanded ? '−' : '+'}
        </span>
      </div>
    </motion.div>
  );
}

export default function LittleThings() {
  const [expandedId, setExpandedId] = useState(null);
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: '100dvh',
        maxHeight: '100dvh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF2EB 35%, #FDE9EC 70%, #FAF0E8 100%)',
        padding: 'clamp(0.5rem, 1.8vh, 1.25rem) clamp(0.5rem, 2.5vw, 1.25rem)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center', // Vertically centered composition (like all other pages)
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="medium" />

      {/* Ambient glowing radial center */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'min(750px, 95vw)',
          height: 'min(750px, 95vw)',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.45) 0%, rgba(251, 215, 223, 0.3) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Center Group: Header, Cards Grid, and Button with tight, uniform spacing */}
      <div
        style={{
          position: 'relative',
          zIndex: 5,
          maxWidth: '1120px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(0.4rem, 1.2vh, 0.85rem)', // Close, natural gap between Header, Cards, and Button
        }}
      >
        {/* Compact Header */}
        <div className="text-center">
          <div
            data-aos="fade-down"
            data-aos-duration="700"
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/80 border border-rose-soft/40 shadow-xs mb-1"
          >
            <Sparkles size={10} className="text-rose" style={{ color: '#D9828E' }} />
            <span className="section-label text-[0.58rem] sm:text-[0.62rem] tracking-[0.2em] sm:tracking-[0.25em]">Chapter Three</span>
          </div>

          <h2
            data-aos="zoom-in"
            data-aos-delay="150"
            data-aos-duration="800"
            className="text-romantic-gradient font-serif"
            style={{
              fontSize: 'clamp(1.25rem, 3.8vw, 2.4rem)',
              fontWeight: '700',
              lineHeight: 1.15,
              marginBottom: '0.1rem',
            }}
          >
            The Little Things I Adore About You
          </h2>

          <p
            data-aos="fade-up"
            data-aos-delay="250"
            data-aos-duration="800"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(0.78rem, 1.8vw, 0.98rem)',
              color: '#694951',
              fontStyle: 'italic',
            }}
          >
            "Six sweet, everyday habits of yours that make my heart melt every single day."
          </p>
        </div>

        {/* 6 Responsive Cards Grid directly below Header */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4 w-full">
          {LITTLE_THINGS.map((item, index) => (
            <LittleThingCard
              key={item.id}
              item={item}
              index={index}
              isExpanded={expandedId === item.id}
              onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
            />
          ))}
        </div>

        {/* Bottom Navigation directly below Cards */}
        <div
          data-aos="fade-up"
          data-aos-delay="700"
          data-aos-duration="800"
          style={{ display: 'flex', justifyContent: 'center' }}
        >
          <button
            onClick={() => navigate('/letter')}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
            style={{ padding: '0.55rem 1.6rem' }}
          >
            <span>Read My Love Letter</span>
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
