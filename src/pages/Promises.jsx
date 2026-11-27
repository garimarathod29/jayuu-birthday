import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Heart, ChevronRight, Sparkles } from 'lucide-react';
import RomanticBackground from '../components/RomanticBackground';
import PhotoCard, { Lightbox } from '../components/PhotoCard';
import { REASONS_PHOTOS } from '../data/memories';

const PROMISES = [
  {
    id: 1,
    title: 'To Always Be Your Safe Harbor',
    text: 'Whenever life gets loud, tired, or overwhelming, you will always have my arms as a quiet space where you never have to pretend.',
    whisper: 'No matter what happens out there, you are always completely safe with me.',
    gradient: 'linear-gradient(135deg, #FFF5EE 0%, #FEE8E1 55%, #FDD9E4 100%)',
    borderColor: 'rgba(232, 165, 152, 0.5)',
    iconColor: '#D9828E',
  },
  {
    id: 2,
    title: 'To Believe In Every Dream of Yours',
    text: 'Whether you reach for the stars or take a quiet leap of faith, I will stand by your side as your biggest believer and loudest cheerleader.',
    whisper: 'Your dreams are precious to me, and watching you succeed is my favorite joy.',
    gradient: 'linear-gradient(135deg, #FFFDF8 0%, #FDEFE6 55%, #F7D7DD 100%)',
    borderColor: 'rgba(214, 184, 120, 0.5)',
    iconColor: '#B8965A',
  },
  {
    id: 3,
    title: 'To Fill Our Days With Laughter',
    text: 'Through silly inside jokes, spontaneous giggles over nothing, and teasing you just to see that irresistible smile of yours.',
    whisper: 'Making you laugh is my favorite hobby in the whole world.',
    gradient: 'linear-gradient(135deg, #FDF0F4 0%, #F7E1EB 55%, #EFE5F8 100%)',
    borderColor: 'rgba(217, 130, 142, 0.45)',
    iconColor: '#8A4656',
  },
  {
    id: 4,
    title: 'To Hold Your Hand Through Any Weather',
    text: 'Sunny celebrations or heavy stormy skies, you will never have to face a single difficult day alone. My hand will always be in yours.',
    whisper: 'We walk every path together, through thick and thin.',
    gradient: 'linear-gradient(135deg, #FFF4EE 0%, #FEE5DD 55%, #FCD8DF 100%)',
    borderColor: 'rgba(232, 165, 152, 0.5)',
    iconColor: '#D9828E',
  },
  {
    id: 5,
    title: 'To Notice All Your Quiet Little Things',
    text: 'The subtle glance when you are tired, how you like your chai, and the unspoken things you need before you even ask for them.',
    whisper: 'I love caring for you just as thoughtfully as you care for everyone else.',
    gradient: 'linear-gradient(135deg, #FAF4EB 0%, #F5EAE0 55%, #EDD8E2 100%)',
    borderColor: 'rgba(214, 184, 120, 0.45)',
    iconColor: '#B8860B',
  },
  {
    id: 6,
    title: 'To Always Make Time For Just Us',
    text: 'Late night quiet talks under the stars, cozy long drives with no destination, and moments where the rest of the world fades away.',
    whisper: 'My favorite hours in every day are the ones spent with you.',
    gradient: 'linear-gradient(135deg, #FBF0F5 0%, #F3E4EE 55%, #EBE4F6 100%)',
    borderColor: 'rgba(184, 91, 108, 0.4)',
    iconColor: '#8A4656',
  },
  {
    id: 7,
    title: 'To Choose You, Again and Again',
    text: 'On easy days, busy days, and quiet days alike. Through every mood and every season, I will choose you over and over without hesitation.',
    whisper: 'There is nobody else in this universe I would rather choose.',
    gradient: 'linear-gradient(135deg, #FFF2EC 0%, #FEE1D7 55%, #FCD5DC 100%)',
    borderColor: 'rgba(232, 165, 152, 0.48)',
    iconColor: '#D9828E',
  },
  {
    id: 8,
    title: 'To Love You More With Every Passing Year',
    text: 'To celebrate who you are today, who you were yesterday, and who you will grow to be tomorrow. My love for you only grows deeper.',
    whisper: 'Happy Birthday, my favorite person. Forever and always yours.',
    gradient: 'linear-gradient(135deg, #FFF0EC 0%, #FAD5DE 50%, #F2CAD6 100%)',
    borderColor: 'rgba(217, 130, 142, 0.65)',
    iconColor: '#B85B6C',
  },
];

function PromiseCard({ item, index, isActive, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      onClick={onClick}
      className="cursor-pointer select-none rounded-2xl relative overflow-hidden transition-all duration-300"
      style={{
        background: item.gradient,
        border: `1.5px solid ${isActive ? '#D9828E' : item.borderColor}`,
        padding: '2rem 1.75rem',
        boxShadow: isActive
          ? '0 16px 40px rgba(217, 130, 142, 0.22), 0 0 25px rgba(253, 226, 210, 0.4)'
          : '0 8px 24px rgba(138, 70, 86, 0.06)',
      }}
    >
      {/* Decorative top badge */}
      <div className="flex items-center justify-between mb-4">
        <span
          className="text-xs font-serif tracking-[0.2em] font-semibold px-2.5 py-1 rounded-full bg-white/75 shadow-xs"
          style={{ color: '#8A4656' }}
        >
          Promise 0{item.id}
        </span>
        <div className="w-8 h-8 rounded-full flex items-center justify-center bg-white/80 shadow-xs">
          <Heart
            size={16}
            style={{
              color: item.iconColor,
              fill: isActive ? item.iconColor : 'none',
              transition: 'all 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* Title */}
      <h3
        className="font-serif text-xl sm:text-2xl font-bold mb-3"
        style={{ color: '#4A1525', lineHeight: 1.25 }}
      >
        {item.title}
      </h3>

      {/* Body text */}
      <p
        className="font-serif text-sm sm:text-base leading-relaxed mb-4"
        style={{ color: '#573D43' }}
      >
        {item.text}
      </p>

      {/* Expandable Whisper note */}
      <div className="pt-3 border-t border-rose-soft/30 flex items-center justify-between">
        <span
          className="text-xs font-serif italic"
          style={{ color: '#8A4656' }}
        >
          {isActive ? '✦ My Secret Vow' : '✦ Tap to read my promise whisper'}
        </span>
        <span className="text-xs font-serif font-medium" style={{ color: '#B85B6C' }}>
          {isActive ? '−' : '+'}
        </span>
      </div>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden mt-3 pt-3 border-t border-dashed border-rose/30"
          >
            <p
              className="font-dancing text-base sm:text-lg leading-relaxed text-burgundy-text"
              style={{ color: '#4A1525' }}
            >
              "{item.whisper}"
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Promises() {
  const [activePromise, setActivePromise] = useState(null);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #FAF5EE 0%, #FFF2EB 35%, #FDE9EC 70%, #FAF0E8 100%)',
        padding: '5.5rem 1.5rem 4.5rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <RomanticBackground intensity="medium" />

      {/* Ambient glowing radial center */}
      <div
        style={{
          position: 'fixed',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          background: 'radial-gradient(circle, rgba(253, 226, 210, 0.45) 0%, rgba(251, 215, 223, 0.3) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div style={{ position: 'relative', zIndex: 5, maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/75 border border-rose-soft/40 shadow-xs mb-3">
            <Sparkles size={12} className="text-rose fill-rose" style={{ color: '#D9828E' }} />
            <span className="section-label text-[0.68rem] tracking-[0.25em]">Chapter Three</span>
          </div>

          <h2
            className="text-romantic-gradient font-serif"
            style={{
              fontSize: 'clamp(2.2rem, 5.5vw, 3.6rem)',
              fontWeight: '700',
              lineHeight: 1.2,
              marginBottom: '0.75rem',
            }}
          >
            My Promises To You
          </h2>

          <div className="romantic-divider" style={{ maxWidth: '260px', margin: '0.5rem auto 1rem' }} />

          <p
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(1.05rem, 2vw, 1.25rem)',
              color: '#694951',
              fontStyle: 'italic',
              maxWidth: '540px',
              margin: '0 auto',
              lineHeight: 1.6,
            }}
          >
            "Eight heartfelt promises made from the deepest corner of my heart, sealed just for your special day."
          </p>
        </motion.div>

        {/* First 4 Promises */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-10">
          {PROMISES.slice(0, 4).map((item, index) => (
            <PromiseCard
              key={item.id}
              item={item}
              index={index}
              isActive={activePromise === item.id}
              onClick={() => setActivePromise(activePromise === item.id ? null : item.id)}
            />
          ))}
        </div>

        {/* Romantic Photo Scrapbook Interlude (2 Photos distributed here) */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="my-12 p-6 sm:p-8 rounded-3xl bg-white/60 backdrop-blur-md border border-rose-soft/30 shadow-sm"
        >
          <div className="text-center mb-6">
            <span className="font-dancing text-2xl text-romantic-gradient font-bold">
              Moments We Cherish Together
            </span>
            <p className="font-serif text-xs italic text-mauve/70 mt-1">
              Every day with you is my favorite memory
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-[650px] mx-auto">
            {REASONS_PHOTOS.map((photo, idx) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                index={idx}
                onClick={setLightboxPhoto}
              />
            ))}
          </div>
        </motion.div>

        {/* Remaining 4 Promises */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7">
          {PROMISES.slice(4).map((item, index) => (
            <PromiseCard
              key={item.id}
              item={item}
              index={index + 4}
              isActive={activePromise === item.id}
              onClick={() => setActivePromise(activePromise === item.id ? null : item.id)}
            />
          ))}
        </div>

        {/* Navigation to next chapter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem' }}
        >
          <button
            onClick={() => navigate('/letter')}
            className="btn-romantic flex items-center gap-2 text-xs sm:text-sm tracking-wider"
          >
            <span>Read My Love Letter</span>
            <ChevronRight size={16} />
          </button>
        </motion.div>
      </div>

      {/* Lightbox for Promises Photos */}
      <AnimatePresence>
        {lightboxPhoto && (
          <Lightbox
            photo={lightboxPhoto}
            photos={REASONS_PHOTOS}
            onClose={() => setLightboxPhoto(null)}
            onPrev={() => {
              const idx = REASONS_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
              if (idx > 0) setLightboxPhoto(REASONS_PHOTOS[idx - 1]);
            }}
            onNext={() => {
              const idx = REASONS_PHOTOS.findIndex(p => p.id === lightboxPhoto.id);
              if (idx < REASONS_PHOTOS.length - 1) setLightboxPhoto(REASONS_PHOTOS[idx + 1]);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
