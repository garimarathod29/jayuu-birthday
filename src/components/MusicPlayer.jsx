import { motion } from 'framer-motion';
import { Music, Volume2, VolumeX, Play, Pause, Heart } from 'lucide-react';

export default function MusicPlayer({ isPlaying, isMuted, currentSong, onTogglePlay, onToggleMute }) {
  return (
    <div className="music-player">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 flex items-center gap-1 sm:gap-1.5 cursor-pointer select-none transition-all duration-300"
        style={{
          background: 'rgba(255, 255, 255, 0.42)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border: '1px solid rgba(217, 130, 142, 0.22)',
          boxShadow: '0 2px 8px rgba(184, 91, 108, 0.05)',
        }}
        onClick={(e) => {
          if (e.target.closest('button[data-action="mute"]')) return;
          onTogglePlay?.();
        }}
      >
        {/* Subtle Animated Music / Heart Icon */}
        <motion.div
          animate={isPlaying && !isMuted ? {
            scale: [1, 1.15, 1],
          } : {
            scale: 1,
          }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          className="flex items-center justify-center w-5 h-5 flex-shrink-0 opacity-70"
        >
          {isPlaying && !isMuted ? (
            <Heart size={11} className="fill-rose text-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
          ) : (
            <Music size={11} style={{ color: '#9E7B84' }} />
          )}
        </motion.div>

        {/* Song info (Hidden on mobile, very subtle on sm: screens) */}
        <div className="hidden sm:block max-w-[110px] overflow-hidden pr-0.5">
          <p
            className="text-[0.68rem] truncate font-serif font-medium leading-tight"
            style={{ color: '#5A2A38', opacity: 0.8 }}
          >
            {isPlaying ? currentSong?.title : 'Play Music'}
          </p>
        </div>

        <div className="hidden sm:block h-2.5 w-[1px] bg-rose-soft/25" />

        {/* Play/Pause Button - minimal, subtle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onTogglePlay?.();
          }}
          className="w-5 h-5 rounded-full flex items-center justify-center transition-all hover:bg-white/60 active:scale-95 flex-shrink-0"
          style={{ color: '#5A2A38', opacity: 0.75 }}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          title={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Pause size={10} /> : <Play size={10} className="ml-0.5" />}
        </button>

        {/* Mute/Unmute Button - minimal, subtle */}
        <button
          data-action="mute"
          onClick={(e) => {
            e.stopPropagation();
            onToggleMute?.();
          }}
          className="w-5 h-5 rounded-full flex items-center justify-center transition-all hover:bg-white/60 active:scale-95 flex-shrink-0"
          style={{ color: isMuted ? '#B85B6C' : '#5A2A38', opacity: 0.75 }}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          title={isMuted ? 'Unmute music' : 'Mute music'}
        >
          {isMuted ? <VolumeX size={11} /> : <Volume2 size={11} />}
        </button>
      </motion.div>
    </div>
  );
}
