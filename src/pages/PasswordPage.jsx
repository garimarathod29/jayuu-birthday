import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LockKeyhole, Eye, EyeOff, Heart } from 'lucide-react';

// --- Floating particles (stars + hearts) ---
function FloatingParticles() {
  const particles = [
    { type: '✦', x: 8, y: 12, size: 1.1, delay: 0 },
    { type: '✧', x: 18, y: 78, size: 0.9, delay: 0.6 },
    { type: '♡', x: 85, y: 10, size: 1.3, delay: 1.2 },
    { type: '✦', x: 92, y: 55, size: 0.8, delay: 0.3 },
    { type: '✧', x: 75, y: 85, size: 1.0, delay: 1.8 },
    { type: '♡', x: 5, y: 60, size: 0.9, delay: 0.9 },
    { type: '✦', x: 50, y: 5, size: 0.75, delay: 2.1 },
    { type: '✧', x: 32, y: 90, size: 1.1, delay: 1.5 },
    { type: '♡', x: 68, y: 8, size: 0.85, delay: 0.4 },
    { type: '✦', x: 15, y: 40, size: 0.7, delay: 2.5 },
    { type: '✧', x: 90, y: 30, size: 1.2, delay: 1.1 },
    { type: '♡', x: 42, y: 95, size: 0.9, delay: 0.7 },
  ];

  return (
    <div className="pw-particles" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}rem`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.type}
        </span>
      ))}
    </div>
  );
}

// --- Rose SVG ---
function Rose({ size = 80, flipped = false, opacity = 1 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      style={{ opacity, transform: flipped ? 'scaleX(-1)' : undefined }}
    >
      <circle cx="50" cy="52" r="28" fill="#c8dff5" opacity="0.5" />
      <ellipse cx="50" cy="45" rx="12" ry="10" fill="#aacfed" />
      <ellipse cx="40" cy="52" rx="10" ry="12" fill="#b8d8f0" />
      <ellipse cx="60" cy="52" rx="10" ry="12" fill="#b8d8f0" />
      <ellipse cx="50" cy="60" rx="13" ry="11" fill="#a4c8e8" />
      <ellipse cx="44" cy="44" rx="8" ry="9" fill="#cce3f5" />
      <ellipse cx="56" cy="44" rx="8" ry="9" fill="#cce3f5" />
      <ellipse cx="50" cy="39" rx="7" ry="8" fill="#d8ecfb" />
      {/* Leaves */}
      <ellipse cx="28" cy="62" rx="10" ry="5" fill="#8ab8d8" opacity="0.7" transform="rotate(-30 28 62)" />
      <ellipse cx="72" cy="62" rx="10" ry="5" fill="#8ab8d8" opacity="0.7" transform="rotate(30 72 62)" />
      <line x1="50" y1="68" x2="50" y2="90" stroke="#6998bb" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// --- Butterfly SVG ---
function Butterfly({ size = 36, style: s = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 60 50" style={s}>
      <ellipse cx="20" cy="22" rx="17" ry="12" fill="#78b4e0" opacity="0.75" transform="rotate(-25 20 22)" />
      <ellipse cx="40" cy="22" rx="17" ry="12" fill="#6aadd9" opacity="0.75" transform="rotate(25 40 22)" />
      <ellipse cx="20" cy="34" rx="12" ry="8" fill="#5ba0d4" opacity="0.6" transform="rotate(20 20 34)" />
      <ellipse cx="40" cy="34" rx="12" ry="8" fill="#5ba0d4" opacity="0.6" transform="rotate(-20 40 34)" />
      <ellipse cx="30" cy="27" rx="3" ry="14" fill="#2a5a80" />
      <line x1="27" y1="14" x2="23" y2="4" stroke="#2a5a80" strokeWidth="1.2" />
      <line x1="33" y1="14" x2="37" y2="4" stroke="#2a5a80" strokeWidth="1.2" />
      <circle cx="23" cy="4" r="2" fill="#2a5a80" />
      <circle cx="37" cy="4" r="2" fill="#2a5a80" />
    </svg>
  );
}

// --- Mason Jar with fairy lights ---
function MasonJar() {
  return (
    <svg width="68" height="90" viewBox="0 0 68 90">
      {/* Jar body */}
      <rect x="14" y="20" width="40" height="50" rx="6" fill="white" opacity="0.55" stroke="#b0cde6" strokeWidth="1.5" />
      {/* Jar lid band */}
      <rect x="12" y="14" width="44" height="10" rx="3" fill="#c5dcef" stroke="#9ec0da" strokeWidth="1.2" />
      <rect x="16" y="10" width="36" height="7" rx="2" fill="#d8ebf7" stroke="#9ec0da" strokeWidth="1" />
      {/* Fairy lights glow inside */}
      <circle cx="30" cy="45" r="6" fill="#ffe97a" opacity="0.8" filter="url(#glow)" />
      <circle cx="45" cy="38" r="4" fill="#ffd54f" opacity="0.7" filter="url(#glow)" />
      <circle cx="25" cy="58" r="5" fill="#ffe082" opacity="0.75" filter="url(#glow)" />
      <circle cx="40" cy="55" r="3.5" fill="#fff3a0" opacity="0.65" filter="url(#glow)" />
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

// --- Crescent Moon ---
function Moon() {
  return (
    <svg width="52" height="58" viewBox="0 0 52 58">
      <defs>
        <filter id="moonGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d="M 32 6 A 26 26 0 1 0 32 50 A 18 18 0 1 1 32 6 Z" fill="#e8f4ff" filter="url(#moonGlow)" />
      {/* Stars near moon */}
      <text x="38" y="12" fontSize="8" fill="#c8dff5" opacity="0.9">✦</text>
      <text x="44" y="22" fontSize="6" fill="#b8d4ee" opacity="0.8">✧</text>
      <text x="40" y="30" fontSize="5" fill="#c5dcf0" opacity="0.7">✦</text>
    </svg>
  );
}

// --- Polaroid photo card ---
function PolaroidNote({ text, rotate, style: s = {}, isPhoto = false, photoSrc }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      style={{
        position: 'absolute',
        transform: `rotate(${rotate}deg)`,
        background: 'white',
        borderRadius: '4px',
        boxShadow: '0 8px 24px rgba(60, 110, 160, 0.22), 0 2px 8px rgba(80,130,180,0.14)',
        padding: isPhoto ? '7px 7px 26px' : '14px 16px',
        fontFamily: "'Playfair Display', serif",
        fontStyle: 'italic',
        color: '#3a6a9a',
        fontSize: isPhoto ? undefined : '0.78rem',
        lineHeight: 1.4,
        textAlign: 'center',
        ...s,
      }}
    >
      {isPhoto && photoSrc && (
        <div style={{ width: '80px', height: '70px', background: '#c8dff5', borderRadius: '2px', marginBottom: '4px', overflow: 'hidden' }}>
          <img src={photoSrc} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.2) saturate(0.8)' }} onError={e => { e.target.style.display = 'none'; }} />
        </div>
      )}
      {/* Washi tape */}
      <div style={{
        position: 'absolute',
        top: '-10px',
        left: '50%',
        transform: 'translateX(-50%) rotate(-2deg)',
        width: '48px',
        height: '15px',
        background: 'rgba(140, 190, 230, 0.55)',
        border: '1px solid rgba(255,255,255,0.7)',
      }} />
      {text}
    </motion.div>
  );
}

export default function PasswordPage({ onUnlock }) {
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password.trim() === '2911') {
      sessionStorage.setItem('jayesh-unlocked', 'yes');
      onUnlock();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => { setError(false); setShaking(false); }, 700);
    }
  };

  return (
    <div className="pw-screen">
      {/* ——— Animated background gradient orbs ——— */}
      <div className="pw-orb pw-orb-1" />
      <div className="pw-orb pw-orb-2" />
      <div className="pw-orb pw-orb-3" />
      <div className="pw-orb pw-orb-4" />

      {/* ——— Floating particles ——— */}
      <FloatingParticles />

      {/* ——— TOP DECORATIVE ELEMENTS ——— */}
      {/* Blue roses — corners */}
      <div className="pw-deco pw-rose-tl" aria-hidden="true"><Rose size={110} /></div>
      <div className="pw-deco pw-rose-tr" aria-hidden="true"><Rose size={95} flipped opacity={0.9} /></div>
      <div className="pw-deco pw-rose-bl" aria-hidden="true"><Rose size={85} opacity={0.75} /></div>
      <div className="pw-deco pw-rose-br" aria-hidden="true"><Rose size={100} flipped opacity={0.85} /></div>

      {/* White roses */}
      <div className="pw-deco pw-wrose-l" aria-hidden="true">
        <svg width="70" height="70" viewBox="0 0 100 100" opacity="0.7">
          <circle cx="50" cy="52" r="28" fill="#e8f3fb" opacity="0.6" />
          <ellipse cx="50" cy="45" rx="12" ry="10" fill="#f0f8ff" />
          <ellipse cx="40" cy="52" rx="10" ry="12" fill="#edf5fc" />
          <ellipse cx="60" cy="52" rx="10" ry="12" fill="#edf5fc" />
          <ellipse cx="50" cy="60" rx="13" ry="11" fill="#e5f1fa" />
          <ellipse cx="44" cy="44" rx="8" ry="9" fill="#f5fbff" />
          <ellipse cx="56" cy="44" rx="8" ry="9" fill="#f5fbff" />
          <ellipse cx="50" cy="39" rx="7" ry="8" fill="#ffffff" />
        </svg>
      </div>

      {/* Butterflies */}
      <div className="pw-deco pw-butterfly-1" aria-hidden="true">
        <motion.div animate={{ y: [0, -8, 0], rotate: [-5, 5, -5] }} transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}>
          <Butterfly size={40} />
        </motion.div>
      </div>
      <div className="pw-deco pw-butterfly-2" aria-hidden="true">
        <motion.div animate={{ y: [0, -6, 0], rotate: [5, -5, 5] }} transition={{ repeat: Infinity, duration: 4.2, ease: 'easeInOut', delay: 1.1 }}>
          <Butterfly size={30} style={{ opacity: 0.8 }} />
        </motion.div>
      </div>
      <div className="pw-deco pw-butterfly-3" aria-hidden="true">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut', delay: 0.7 }}>
          <Butterfly size={26} style={{ opacity: 0.7 }} />
        </motion.div>
      </div>

      {/* Moon + stars top-right */}
      <div className="pw-deco pw-moon" aria-hidden="true">
        <motion.div animate={{ opacity: [0.85, 1, 0.85] }} transition={{ repeat: Infinity, duration: 3.5 }}>
          <Moon />
        </motion.div>
      </div>

      {/* Mason jar — right */}
      <div className="pw-deco pw-jar" aria-hidden="true">
        <motion.div animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}>
          <MasonJar />
        </motion.div>
      </div>

      {/* Fairy lights string — top */}
      <div className="pw-fairy-string pw-fairy-top" aria-hidden="true">
        <svg viewBox="0 0 1000 40" preserveAspectRatio="none" style={{ width: '100%', height: '28px' }}>
          <path d="M 0 8 Q 500 28 1000 8" fill="none" stroke="#8aadd0" strokeWidth="1.5" opacity="0.6" />
        </svg>
        {[0.06, 0.16, 0.26, 0.37, 0.48, 0.58, 0.68, 0.78, 0.88, 0.95].map((x, i) => (
          <motion.div
            key={i}
            className="pw-bulb"
            animate={{ opacity: [0.7, 1, 0.7] }}
            transition={{ repeat: Infinity, duration: 1.5 + (i % 4) * 0.5, delay: i * 0.15 }}
            style={{ left: `${x * 100}%` }}
          />
        ))}
      </div>

      {/* Sticky notes (polaroid style) */}
      <PolaroidNote
        text={<>you are<br />so special ♡</>}
        rotate={-6}
        style={{ left: '3%', top: '32%', width: '100px' }}
      />
      <PolaroidNote
        text={<>Happy<br />Birthday<br />Jayesh ♡</>}
        rotate={5}
        style={{ right: '3%', top: '28%', width: '100px' }}
      />

      {/* Baby's breath / wildflower sprigs top */}
      <div className="pw-deco pw-sprig-l" aria-hidden="true">
        <svg width="60" height="80" viewBox="0 0 60 80" opacity="0.7">
          {[10, 20, 30, 40, 50].map((x, i) => (
            <g key={i}>
              <line x1="30" y1="75" x2={x} y2={20 + i * 8} stroke="#8abbd8" strokeWidth="1.2" />
              <circle cx={x} cy={18 + i * 8} r="4" fill="white" opacity="0.85" stroke="#a8ccdf" strokeWidth="0.8" />
              <circle cx={x - 3} cy={15 + i * 8} r="3" fill="white" opacity="0.75" stroke="#a8ccdf" strokeWidth="0.6" />
              <circle cx={x + 3} cy={16 + i * 8} r="3" fill="white" opacity="0.75" stroke="#a8ccdf" strokeWidth="0.6" />
            </g>
          ))}
        </svg>
      </div>
      <div className="pw-deco pw-sprig-r" aria-hidden="true">
        <svg width="60" height="80" viewBox="0 0 60 80" opacity="0.7" style={{ transform: 'scaleX(-1)' }}>
          {[10, 20, 30, 40, 50].map((x, i) => (
            <g key={i}>
              <line x1="30" y1="75" x2={x} y2={20 + i * 8} stroke="#8abbd8" strokeWidth="1.2" />
              <circle cx={x} cy={18 + i * 8} r="4" fill="white" opacity="0.85" stroke="#a8ccdf" strokeWidth="0.8" />
              <circle cx={x - 3} cy={15 + i * 8} r="3" fill="white" opacity="0.75" stroke="#a8ccdf" strokeWidth="0.6" />
              <circle cx={x + 3} cy={16 + i * 8} r="3" fill="white" opacity="0.75" stroke="#a8ccdf" strokeWidth="0.6" />
            </g>
          ))}
        </svg>
      </div>

      {/* ——— MAIN CARD ——— */}
      <motion.div
        className={`pw-card ${shaking ? 'pw-shake' : ''}`}
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Card torn/deckled inner border */}
        <div className="pw-card-inner-border" />

        {/* Envelope decoration top */}
        <div className="pw-envelope-deco" aria-hidden="true">
          <svg width="52" height="38" viewBox="0 0 52 38">
            <rect x="1" y="8" width="50" height="30" rx="4" fill="white" stroke="#b0cce6" strokeWidth="1.5" opacity="0.9" />
            <path d="M 1 8 L 26 24 L 51 8" fill="none" stroke="#9dbedd" strokeWidth="1.5" />
            <circle cx="26" cy="10" r="5" fill="#7aaece" opacity="0.8" />
            <Heart size={8} fill="#ffffff" color="#ffffff" style={{ position: 'absolute', top: '6px', left: '22px' }} />
          </svg>
        </div>

        {/* Ribbon bow top-center */}
        <div className="pw-bow" aria-hidden="true">
          <svg width="60" height="36" viewBox="0 0 60 36">
            <ellipse cx="18" cy="18" rx="16" ry="10" fill="#6898c8" opacity="0.75" transform="rotate(-25 18 18)" />
            <ellipse cx="42" cy="18" rx="16" ry="10" fill="#5a8bbf" opacity="0.75" transform="rotate(25 42 18)" />
            <circle cx="30" cy="18" r="6" fill="#7aaedd" />
            <line x1="30" y1="24" x2="24" y2="36" stroke="#5a8bbf" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="30" y1="24" x2="36" y2="36" stroke="#5a8bbf" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="pw-title">A Little Surprise For You <span className="pw-heart-inline">♡</span></h1>

        {/* Divider */}
        <div className="pw-divider"><span /><span className="pw-divider-heart">♡</span><span /></div>

        {/* Dear Jayesh */}
        <h2 className="pw-dear">Dear Jayesh <span className="pw-heart-inline">♡</span></h2>

        {/* Subtitle */}
        <p className="pw-subtitle">I've made something special just for you...</p>

        {/* Password form */}
        <form onSubmit={handleSubmit} className="pw-form">
          <label className="pw-field">
            <LockKeyhole size={18} className="pw-field-icon" />
            <input
              type={showPw ? 'text' : 'password'}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your secret password..."
              autoComplete="off"
              aria-label="Password"
              className="pw-input"
            />
            <button
              type="button"
              onClick={() => setShowPw(v => !v)}
              className="pw-eye-btn"
              aria-label={showPw ? 'Hide' : 'Show'}
            >
              {showPw ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </label>

          <AnimatePresence>
            {error && (
              <motion.p
                className="pw-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                That little key didn't fit — try again, birthday boy ♡
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            className="pw-btn"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            Open Your Birthday Diary &nbsp;<span>💌</span>
          </motion.button>
        </form>

        {/* Footer divider */}
        <div className="pw-footnote">
          <div className="pw-footnote-line" /><span>♡</span><div className="pw-footnote-line" />
        </div>
        <small className="pw-small">A little world made with love, just for you ♡</small>

        {/* Diamond / gem decoration bottom */}
        <div className="pw-gem" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 28 28">
            <polygon points="14,2 24,10 14,26 4,10" fill="#6aaedd" opacity="0.75" stroke="#9bcbea" strokeWidth="1" />
            <polygon points="14,2 24,10 14,14 4,10" fill="#aad4f0" opacity="0.9" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
