import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';

const PAGES = [
  { path: '/', label: 'Opening', num: '01' },
  { path: '/memories', label: 'Memories', num: '02' },
  { path: '/reasons', label: 'Why I Love You', num: '03' },
  { path: '/letter', label: 'Love Letter', num: '04' },
  { path: '/birthday', label: 'Birthday', num: '05' },
];

export default function Navbar({ isVisible }) {
  const navigate = useNavigate();
  const location = useLocation();

  if (!isVisible) return null;

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center px-3 sm:px-6 py-2.5 sm:py-3"
      style={{
        background: 'linear-gradient(to bottom, rgba(255, 253, 249, 0.92) 0%, rgba(255, 248, 242, 0.85) 75%, rgba(255, 248, 242, 0) 100%)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(232, 165, 152, 0.25)',
      }}
    >
      <div className="flex items-center gap-1 sm:gap-2.5 max-w-full overflow-x-auto no-scrollbar py-1 px-2 rounded-full bg-white/70 border border-peach/50 shadow-sm">
        {PAGES.map((page) => {
          const isActive = location.pathname === page.path;
          return (
            <button
              key={page.path}
              onClick={() => navigate(page.path)}
              className="relative px-3 sm:px-4 py-1.5 flex items-center gap-1.5 rounded-full transition-all duration-300"
              style={{
                background: isActive
                  ? 'linear-gradient(135deg, rgba(253, 226, 210, 0.8) 0%, rgba(251, 215, 223, 0.8) 100%)'
                  : 'transparent',
                boxShadow: isActive ? '0 2px 10px rgba(217, 130, 142, 0.18)' : 'none',
              }}
            >
              {isActive && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <Heart size={11} className="fill-rose text-rose" style={{ color: '#D9828E', fill: '#D9828E' }} />
                </motion.span>
              )}
              <span
                style={{
                  fontFamily: 'Cinzel, serif',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  color: isActive ? '#B85B6C' : '#9E7B84',
                  fontWeight: 600,
                }}
              >
                {page.num}
              </span>
              <span
                className="text-[0.72rem] sm:text-xs font-serif whitespace-nowrap"
                style={{
                  color: isActive ? '#4A1525' : '#75525B',
                  fontWeight: isActive ? 600 : 400,
                  letterSpacing: '0.04em',
                }}
              >
                {page.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-nav-underline"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full"
                  style={{
                    background: 'linear-gradient(90deg, #D9828E, #E8A598)',
                    boxShadow: '0 0 6px rgba(217, 130, 142, 0.6)',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
