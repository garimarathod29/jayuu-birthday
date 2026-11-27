import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export default function PhotoCard({ photo, index, onClick }) {
  const [imageError, setImageError] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const rotations = [-2.5, 2, -1.2, 2.8, -2, 1.5, -2.8, 2.2, -1.5];
  const rotation = rotations[index % rotations.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: rotation - 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay: (index % 6) * 0.08, ease: 'easeOut' }}
      whileHover={{
        scale: 1.04,
        rotate: 0,
        zIndex: 20,
        transition: { duration: 0.3 },
      }}
      onClick={() => onClick(photo)}
      className="polaroid cursor-pointer select-none relative group"
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {/* Delicate Washi Tape Effect at top center */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-5 z-10 pointer-events-none rounded-sm"
        style={{
          background: 'linear-gradient(135deg, rgba(253, 226, 210, 0.75), rgba(251, 215, 223, 0.75))',
          border: '1px dashed rgba(217, 130, 142, 0.4)',
          transform: 'rotate(-1deg)',
        }}
      />

      {/* Image container */}
      <div
        className="overflow-hidden rounded-sm relative"
        style={{
          width: '100%',
          aspectRatio: photo.size === 'large' ? '4/5' : photo.size === 'small' ? '1/1' : '3/4',
          backgroundColor: '#FFF4EE',
        }}
      >
        {!imageError ? (
          <img
            src={photo.src}
            alt={photo.caption || 'Romantic memory'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={() => setImageError(true)}
            loading="lazy"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-4"
            style={{ background: 'linear-gradient(135deg, #FFF0E8 0%, #FDE2D2 50%, #FBD7DF 100%)' }}
          >
            <span className="text-3xl mb-2">📸</span>
            <p
              className="text-xs text-center font-serif"
              style={{ color: '#8A4656', lineHeight: 1.4 }}
            >
              Our Memory Here
            </p>
          </div>
        )}

        {/* Floating Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsLiked(!isLiked);
          }}
          className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center shadow-md transition-transform hover:scale-110 active:scale-95 z-10"
          aria-label="Favorite memory"
        >
          <Heart
            size={14}
            className={`transition-colors duration-300 ${isLiked ? 'fill-rose text-rose' : 'text-rose-soft'}`}
            style={{
              color: isLiked ? '#D9828E' : '#E8A598',
              fill: isLiked ? '#D9828E' : 'none',
            }}
          />
        </button>
      </div>

      {/* Caption area */}
      <div className="pt-3 pb-1 text-center">
        {photo.caption && (
          <p
            className="text-center font-dancing text-base leading-snug"
            style={{
              color: '#4A1525',
              fontSize: '1rem',
            }}
          >
            {photo.caption}
          </p>
        )}
        {photo.date && (
          <p
            className="text-center text-xs mt-1 font-serif"
            style={{
              color: '#8A4656',
              fontSize: '0.72rem',
              letterSpacing: '0.06em',
            }}
          >
            ✦ {photo.date} ✦
          </p>
        )}
      </div>
    </motion.div>
  );
}

// Lightbox component
export function Lightbox({ photo, photos, onClose, onPrev, onNext }) {
  if (!photo) return null;

  const currentIndex = photos.findIndex(p => p.id === photo.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="lightbox-backdrop"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.85, opacity: 0, y: 15 }}
        transition={{ type: 'spring', damping: 25, stiffness: 260 }}
        onClick={e => e.stopPropagation()}
        className="relative flex flex-col items-center"
        style={{ maxWidth: '92vw', maxHeight: '92vh' }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-burgundy-text flex items-center justify-center transition-all shadow-md z-20"
          style={{ color: '#4A1525' }}
          aria-label="Close photo view"
        >
          <X size={20} />
        </button>

        {/* Nav buttons */}
        {currentIndex > 0 && (
          <button
            onClick={onPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-14 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-burgundy-text flex items-center justify-center shadow-lg transition-transform hover:scale-110 z-10"
            style={{ color: '#4A1525' }}
            aria-label="Previous photo"
          >
            <ChevronLeft size={22} />
          </button>
        )}
        {currentIndex < photos.length - 1 && (
          <button
            onClick={onNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-14 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-burgundy-text flex items-center justify-center shadow-lg transition-transform hover:scale-110 z-10"
            style={{ color: '#4A1525' }}
            aria-label="Next photo"
          >
            <ChevronRight size={22} />
          </button>
        )}

        {/* Polaroid frame */}
        <div
          className="polaroid shadow-2xl"
          style={{ maxWidth: '78vw', maxHeight: '78vh', background: '#FFFDF9' }}
        >
          <img
            src={photo.src}
            alt={photo.caption}
            className="rounded-sm"
            style={{ maxHeight: '64vh', maxWidth: '72vw', objectFit: 'contain' }}
          />
          {photo.caption && (
            <p
              className="text-center mt-3 font-dancing text-lg"
              style={{
                color: '#4A1525',
                fontSize: '1.25rem',
              }}
            >
              {photo.caption}
            </p>
          )}
          {photo.date && (
            <p
              className="text-center text-xs mt-0.5 font-serif"
              style={{ color: '#8A4656' }}
            >
              {photo.date}
            </p>
          )}
        </div>

        {/* Counter */}
        <p
          className="mt-4 text-xs font-serif tracking-widest text-white/90 bg-black/25 px-3 py-1 rounded-full backdrop-blur-sm"
        >
          {currentIndex + 1} of {photos.length}
        </p>
      </motion.div>
    </motion.div>
  );
}
