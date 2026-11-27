import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useMemo } from 'react';

const pageVariants = {
  initial: { opacity: 0, y: 10, filter: 'blur(2px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -10, filter: 'blur(2px)' },
};

const pageTransition = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
};

// Classy, subtle hearts that flutter up when opening any new page
function PageHeartBurst({ pageKey }) {
  const hearts = useMemo(() => {
    return Array.from({ length: 7 }).map((_, i) => ({
      id: `${pageKey}-${i}`,
      left: 18 + i * 11 + ((i * 17) % 6 - 3),
      delay: i * 0.07,
      size: 14 + (i % 3) * 5,
      rotate: ((i * 37) % 30) - 15,
      drift: (i % 2 === 0 ? 1 : -1) * (15 + ((i * 19) % 20)),
      color: i % 2 === 0 ? 'rgba(232, 165, 152, 0.7)' : 'rgba(217, 130, 142, 0.65)',
    }));
  }, [pageKey]);

  return (
    <div
      key={pageKey}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 998,
        overflow: 'hidden',
      }}
      aria-hidden="true"
    >
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{
            opacity: 0,
            y: '70vh',
            x: 0,
            scale: 0.5,
            rotate: h.rotate,
          }}
          animate={{
            opacity: [0, 0.85, 0.7, 0],
            y: '18vh',
            x: h.drift,
            scale: [0.5, 1.15, 0.9],
            rotate: h.rotate + (h.drift > 0 ? 15 : -15),
          }}
          transition={{
            duration: 1.8,
            delay: h.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            position: 'absolute',
            left: `${h.left}%`,
            width: `${h.size}px`,
            height: `${h.size}px`,
          }}
        >
          <svg viewBox="0 0 24 24" width="100%" height="100%" fill={h.color}>
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
      style={{ minHeight: '100vh', position: 'relative' }}
    >
      {/* Soft, warm pearlescent veil on transition */}
      <motion.div
        initial={{ opacity: 0.35 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'radial-gradient(circle at center, rgba(255, 240, 235, 0.6) 0%, rgba(253, 226, 210, 0.3) 100%)',
          pointerEvents: 'none',
          zIndex: 997,
        }}
      />

      {/* Elegant heart burst when entering a page */}
      <PageHeartBurst pageKey={location.pathname} />

      {children}
    </motion.div>
  );
}
