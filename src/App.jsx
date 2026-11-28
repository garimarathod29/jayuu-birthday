import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, LockKeyhole, Gift, ChevronRight, X, RotateCcw, Star, Eye, EyeOff, ArrowLeft, ArrowRight } from 'lucide-react';
import { ALL_PHOTOS } from './data/memories';

const wishes = [
  { title: 'A memory to keep', text: 'You make even the ordinary days feel like something worth remembering.', photo: ALL_PHOTOS[0], stamp: 'OUR FIRST PAGE' },
  { title: 'A pocket-sized love note', text: 'Your smile is one of my favourite places. I hope it finds a reason to show up every day.', photo: ALL_PHOTOS[6], stamp: 'OPEN WHEN YOU NEED A SMILE' },
  { title: 'A promise for every year', text: 'I will keep choosing you, celebrating you, and cheering for every dream you chase.', photo: ALL_PHOTOS[15], stamp: 'GOOD FOR FOREVER' },
];

function Button({ children, onClick, secondary = false, type = 'button', disabled = false }) {
  return <button type={type} onClick={onClick} disabled={disabled} className={`action ${secondary ? 'action-secondary' : ''}`}>{children}</button>;
}

function Decor() {
  return <div className="decor" aria-hidden="true">{Array.from({ length: 18 }, (_, i) => <span key={i} style={{ left: `${(i * 37 + 8) % 100}%`, top: `${(i * 53 + 4) % 100}%`, animationDelay: `${(i % 7) * -.7}s`, fontSize: `${10 + (i % 4) * 4}px` }}>{i % 3 === 0 ? '✦' : i % 3 === 1 ? '♡' : '·'}</span>)}</div>;
}

function Heading({ eyebrow, title, children }) {
  return <header className="page-heading"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1>{children && <p>{children}</p>}</header>;
}

function PhotoWall({ onOpen }) {
  const pagePhotos = ALL_PHOTOS.slice(0, 5);
  const leftPhotos = pagePhotos.slice(0, 4);
  const rightPhoto = pagePhotos[4] || pagePhotos[0];
  const scrapPhoto = (photo, className, i) => photo && <motion.button key={photo.id} className={`scrap-photo ${className}`} onClick={() => onOpen(photo)} initial={{ opacity: 0, y: 14, rotate: i % 2 ? 3 : -3 }} animate={{ opacity: 1, y: 0, rotate: i % 2 ? 2 : -2 }} transition={{ delay: i * .08 }} whileHover={{ y: -5, rotate: 0, scale: 1.025 }}><span className="scrap-tape"/><img src={photo.src} alt={photo.caption} loading="lazy"/><span className="scrap-caption">{photo.caption}</span></motion.button>;
  return <div className="diary-book"><div className="scrapbook-spread"><section className="scrapbook-page scrapbook-left"><div className="scrap-page-wash"/><div className="scrap-title"><span>Our story, in little pieces</span><strong>You &amp; Me, Always ♡</strong><i>A collection of moments that I'll<br/> cherish forever...</i></div><div className="left-photo-collage">{leftPhotos.map((photo, i) => scrapPhoto(photo, `left-photo left-photo-${i + 1}`, i))}</div><span className="scrap-heart heart-left">♡</span><span className="scrap-ribbon ribbon-left">always together ♡</span></section><div className="scrapbook-rings" aria-hidden="true">{Array.from({ length: 7 }, (_, i) => <i key={i}/>)}</div><section className="scrapbook-page scrapbook-right"><div className="scrap-page-wash"/><div className="right-top">{scrapPhoto(rightPhoto, 'right-featured', 4)}<div className="together-list"><span>♡ Laugh together</span><span>♡ Dream together</span><span>♡ Grow together</span><span>♡ Stay together</span><span>♡ Forever... ♡</span></div></div><div className="right-love-note">Thank you for<br/> being in my life,<br/><strong>Jayesh ♡</strong><i>⌣̈</i></div><span className="scrap-flower right-flower" aria-hidden="true">✿</span><span className="scrap-ribbon ribbon-right">right here, right now</span></section></div><div className="diary-footer"><span>our first memory spread</span></div></div>;
}

export default function App() {
  const [page, setPage] = useState(() => sessionStorage.getItem('jayesh-unlocked') === 'yes' ? 1 : 0);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [opened, setOpened] = useState([]);
  const [letterOpen, setLetterOpen] = useState(false);
  const [photo, setPhoto] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [page]);
const unlock = (event) => {
    event.preventDefault();
    if (password.trim() === '2911') { sessionStorage.setItem('jayesh-unlocked', 'yes'); setError(false); setPage(1); }
    else { setError(true); window.setTimeout(() => setError(false), 700); }
  };
  const reset = () => { sessionStorage.removeItem('jayesh-unlocked'); setPage(0); setPassword(''); setOpened([]); setLetterOpen(false); };
  const advance = () => {
    if (page === 1 && opened.length < wishes.length) return;
    setPage(p => Math.min(4, p + 1));
  };
  const pages = [
    <main className="welcome-screen" key="lock" aria-label="Birthday surprise password screen">

      {/* ── Fairy-light string at the top ── */}
      <div className="fairy-string" aria-hidden="true">
        {[8,16,24,33,42,51,60,69,78,88].map((left, i) => (
          <span key={i} className="fairy-bulb" style={{ left: `${left}%` }}/>
        ))}
      </div>

      {/* ── SVG Roses — four corners ── */}
      <svg className="ws-rose ws-rose-tl" aria-hidden="true" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="90" r="38" fill="#c8def5cc"/>
        <ellipse cx="100" cy="90" rx="30" ry="34" fill="#daeafaff"/>
        <ellipse cx="84" cy="82" rx="22" ry="26" fill="#e8f3fb" transform="rotate(-20 84 82)"/>
        <ellipse cx="116" cy="80" rx="20" ry="25" fill="#dff0fb" transform="rotate(18 116 80)"/>
        <ellipse cx="100" cy="72" rx="18" ry="22" fill="#f0f8ff" transform="rotate(-5 100 72)"/>
        <ellipse cx="100" cy="88" rx="12" ry="14" fill="#ffffffcc"/>
        <ellipse cx="100" cy="92" rx="7" ry="8" fill="#d6ebf9"/>
        {/* leaves */}
        <ellipse cx="62" cy="118" rx="22" ry="10" fill="#8bbfd4aa" transform="rotate(-35 62 118)"/>
        <ellipse cx="140" cy="122" rx="20" ry="9" fill="#7ab2ccaa" transform="rotate(30 140 122)"/>
        {/* stem */}
        <line x1="100" y1="128" x2="100" y2="180" stroke="#6a9bb5" strokeWidth="4" strokeLinecap="round"/>
        <ellipse cx="78" cy="155" rx="18" ry="8" fill="#7fb8d0aa" transform="rotate(-40 78 155)"/>
        <ellipse cx="122" cy="162" rx="16" ry="7" fill="#6aacc8aa" transform="rotate(38 122 162)"/>
        {/* baby's breath */}
        {[55,75,130,148,42,160].map((x,i)=>(<circle key={i} cx={x} cy={[140,132,135,145,165,160][i]} r="4" fill="#d8edf8cc"/>))}
      </svg>

      <svg className="ws-rose ws-rose-tr" aria-hidden="true" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="90" r="38" fill="#b8d2eccc"/>
        <ellipse cx="100" cy="90" rx="30" ry="34" fill="#cce4f8ff"/>
        <ellipse cx="84" cy="82" rx="22" ry="26" fill="#dff0fb" transform="rotate(-20 84 82)"/>
        <ellipse cx="116" cy="80" rx="20" ry="25" fill="#d4ebf8" transform="rotate(18 116 80)"/>
        <ellipse cx="100" cy="72" rx="18" ry="22" fill="#eaf6ff" transform="rotate(-5 100 72)"/>
        <ellipse cx="100" cy="88" rx="12" ry="14" fill="#ffffffcc"/>
        <ellipse cx="100" cy="92" rx="7" ry="8" fill="#c4dff4"/>
        <ellipse cx="62" cy="118" rx="22" ry="10" fill="#7ab2ccaa" transform="rotate(-35 62 118)"/>
        <ellipse cx="140" cy="122" rx="20" ry="9" fill="#6aacc8aa" transform="rotate(30 140 122)"/>
        <line x1="100" y1="128" x2="100" y2="180" stroke="#5990a8" strokeWidth="4" strokeLinecap="round"/>
        <ellipse cx="78" cy="155" rx="18" ry="8" fill="#6aacc8aa" transform="rotate(-40 78 155)"/>
        {[55,75,130,148].map((x,i)=>(<circle key={i} cx={x} cy={[140,132,135,145][i]} r="4" fill="#cce8f6cc"/>))}
      </svg>

      <svg className="ws-rose ws-rose-bl" aria-hidden="true" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="80" r="34" fill="#aec9e2cc"/>
        <ellipse cx="100" cy="80" rx="27" ry="31" fill="#c2dcf5"/>
        <ellipse cx="86" cy="73" rx="20" ry="24" fill="#d8edfb" transform="rotate(-18 86 73)"/>
        <ellipse cx="114" cy="71" rx="18" ry="22" fill="#cfe8f8" transform="rotate(16 114 71)"/>
        <ellipse cx="100" cy="64" rx="16" ry="20" fill="#e5f4ff" transform="rotate(-4 100 64)"/>
        <ellipse cx="100" cy="78" rx="10" ry="12" fill="#ffffffcc"/>
        <ellipse cx="62" cy="110" rx="20" ry="9" fill="#7ab2ccaa" transform="rotate(-35 62 110)"/>
        <ellipse cx="136" cy="114" rx="18" ry="8" fill="#6aacc8aa" transform="rotate(28 136 114)"/>
        <line x1="100" y1="114" x2="100" y2="175" stroke="#5990a8" strokeWidth="3.5" strokeLinecap="round"/>
        {[52,70,128,145].map((x,i)=>(<circle key={i} cx={x} cy={[128,122,126,138][i]} r="3.5" fill="#c0e2f4cc"/>))}
      </svg>

      <svg className="ws-rose ws-rose-br" aria-hidden="true" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="82" r="36" fill="#b4cde8cc"/>
        <ellipse cx="100" cy="82" rx="28" ry="32" fill="#c8e0f7"/>
        <ellipse cx="85" cy="74" rx="21" ry="25" fill="#daeefb" transform="rotate(-20 85 74)"/>
        <ellipse cx="115" cy="72" rx="19" ry="24" fill="#d2eaf8" transform="rotate(17 115 72)"/>
        <ellipse cx="100" cy="66" rx="17" ry="21" fill="#e8f6ff" transform="rotate(-5 100 66)"/>
        <ellipse cx="100" cy="80" rx="11" ry="13" fill="#ffffffcc"/>
        <ellipse cx="63" cy="114" rx="21" ry="10" fill="#7ab2ccaa" transform="rotate(-36 63 114)"/>
        <ellipse cx="137" cy="118" rx="19" ry="9" fill="#6aacc8aa" transform="rotate(29 137 118)"/>
        <line x1="100" y1="118" x2="100" y2="178" stroke="#5a8fa5" strokeWidth="3.5" strokeLinecap="round"/>
        {[54,72,130,147].map((x,i)=>(<circle key={i} cx={x} cy={[132,124,130,142][i]} r="3.5" fill="#c8e5f6cc"/>))}
      </svg>

      {/* ── Moon ── */}
      <span className="ws-moon" aria-hidden="true">🌙</span>

      {/* ── Stars cluster ── */}
      <div className="ws-stars" aria-hidden="true">
        {[{t:'8%',r:'22%',s:'.85rem',d:'0s'},{t:'18%',r:'8%',s:'1.1rem',d:'-.7s'},{t:'5%',r:'40%',s:'.7rem',d:'-1.3s'},{t:'28%',r:'18%',s:'.65rem',d:'-.5s'},{t:'12%',r:'32%',s:'.55rem',d:'-2s'},{t:'35%',r:'6%',s:'.8rem',d:'-1s'}].map((st,i)=>(
          <span key={i} className="ws-star" style={{top:st.t,right:st.r,fontSize:st.s,animationDelay:st.d}}>✦</span>
        ))}
        {[{t:'22%',r:'28%',d:'-.4s'},{t:'10%',r:'14%',d:'-1.6s'},{t:'32%',r:'38%',d:'-.9s'}].map((st,i)=>(
          <span key={i} className="ws-star" style={{top:st.t,right:st.r,fontSize:'.5rem',animationDelay:st.d}}>✧</span>
        ))}
      </div>

      {/* ── Mason jar ── */}
      <svg className="ws-jar" aria-hidden="true" viewBox="0 0 80 130" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="10" width="40" height="6" rx="3" fill="#c8dfeebb"/>
        <rect x="16" y="16" width="48" height="88" rx="10" fill="#d8eef8cc"/>
        <rect x="16" y="16" width="48" height="88" rx="10" stroke="#a0c8e0" strokeWidth="1.5" fill="none"/>
        <rect x="22" y="22" width="6" height="40" rx="3" fill="#ffffff44"/>
        {/* fairy lights inside jar */}
        {[{cx:30,cy:60},{cx:45,cy:70},{cx:38,cy:80},{cx:52,cy:62},{cx:28,cy:82}].map((p,i)=>(
          <circle key={i} cx={p.cx} cy={p.cy} r="4" fill="#ffe87a" opacity=".85" filter="url(#glow)"/>
        ))}
        <defs><filter id="glow"><feGaussianBlur stdDeviation="2" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
        <rect x="24" y="104" width="32" height="8" rx="4" fill="#b8d8ecaa"/>
        <rect x="20" y="10" width="40" height="6" rx="3" fill="#b0d2e8cc"/>
      </svg>

      {/* ── Butterflies ── */}
      <span className="ws-butterfly ws-butterfly-1" aria-hidden="true">🦋</span>
      <span className="ws-butterfly ws-butterfly-2" aria-hidden="true">🦋</span>
      <span className="ws-butterfly ws-butterfly-3" aria-hidden="true">🦋</span>

      {/* ── Baby's breath sprigs ── */}
      <span className="ws-sprig ws-sprig-l" aria-hidden="true">✿</span>
      <span className="ws-sprig ws-sprig-r" aria-hidden="true">✿</span>
      <span className="ws-sprig ws-sprig-tl" aria-hidden="true">✾</span>

      {/* ── Sparkle dust ── */}
      <div className="ws-sparkles" aria-hidden="true">
        {[
          {l:'12%',t:'18%',s:'1rem',d:'0s'},{l:'28%',t:'8%',s:'.65rem',d:'-.5s'},{l:'62%',t:'14%',s:'.8rem',d:'-1s'},
          {l:'78%',t:'62%',s:'.7rem',d:'-1.5s'},{l:'88%',t:'38%',s:'.55rem',d:'-.8s'},{l:'5%',t:'55%',s:'.9rem',d:'-2s'},
          {l:'40%',t:'92%',s:'.6rem',d:'-.3s'},{l:'72%',t:'88%',s:'.75rem',d:'-1.2s'},{l:'50%',t:'6%',s:'.55rem',d:'-.9s'},
          {l:'18%',t:'78%',s:'.7rem',d:'-1.7s'},{l:'92%',t:'18%',s:'.5rem',d:'-2.3s'},{l:'33%',t:'48%',s:'.45rem',d:'-.6s'},
        ].map((sp,i)=>(
          <span key={i} className="ws-spark" style={{left:sp.l,top:sp.t,fontSize:sp.s,animationDelay:sp.d}}>
            {i%3===0?'✦':i%3===1?'✧':'·'}
          </span>
        ))}
      </div>

      {/* ── Polaroid sticky notes ── */}
      <span className="side-note side-note-left">you are<br/>so special ♡</span>
      <span className="side-note side-note-right">Happy<br/>Birthday<br/>Jayesh ♡</span>

      {/* ── Centre parchment card ── */}
      <motion.div className={`welcome-card ${error ? 'shake' : ''}`} initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .55, ease: [.2,.8,.2,1] }}>

        {/* Envelope + bow at top */}
        <span className="envelope-deco" aria-hidden="true">✉️</span>
        <span className="bow-deco" aria-hidden="true">🎀</span>

        <div className="seal"><Heart size={20} fill="currentColor"/></div>
        <span className="eyebrow">A birthday surprise</span>

        <h1>A Little Surprise <em>For You ♡</em></h1>

        <div className="welcome-divider"><span/>♡<span/></div>

        <h2>Dear Jayesh ♡</h2>
        <p className="welcome-subtitle">I've made something special just for you...</p>

        <form onSubmit={unlock}>
          <label className="password-field">
            <LockKeyhole size={18}/>
            <input
              type="text"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your secret password..."
              aria-label="Password"
              autoComplete="off"
            />
          </label>
          {error && <p className="error-message">That little key didn't fit. Try again, birthday boy ♡</p>}
          <Button type="submit">Open Your Birthday Diary <span>💌</span></Button>
        </form>

        <div className="welcome-footnote"><i/> ♡ <i/></div>
        <small>A little world made with love, just for you ♡</small>

        {/* Crystal gem decoration */}
        <span className="ws-gem-card" aria-hidden="true">💎</span>
      </motion.div>
    </main>,
    <main className="page-wrap gifts-page" key="welcome"><Heading eyebrow="Chapter one · made with love" title="Happy Birthday, Jayesh!">I made three little keepsakes just for you. Open all three to unlock the next chapter.</Heading><div className="gift-grid">{wishes.map((gift, i) => <motion.button className={`gift-card keepsake-card keepsake-${i + 1} ${opened.includes(i) ? 'is-open' : ''}`} key={gift.title} onClick={() => setOpened(a => a.includes(i) ? a : [...a, i])} whileHover={{ y: -7, rotate: opened.includes(i) ? 0 : (i === 1 ? 1.5 : -1.5) }}><span className="gift-number">0{i + 1}</span>{opened.includes(i) ? <span className="keepsake-reveal"><span className="gift-stamp">{gift.stamp}</span><img src={gift.photo.src} alt={gift.photo.caption}/><b>{gift.title}</b><p>{gift.text}</p><span className="gift-hint">saved in my heart ♡</span></span> : <span className="gift-closed"><span className="gift-icon"><Gift size={35}/><i/></span><b>{['A memory from us', 'A note for your pocket', 'A promise to keep'][i]}</b><p>Sealed with love, just for you</p><span className="gift-hint">Pull the ribbon to open ↗</span></span>}</motion.button>)}</div><div className="center"><Button onClick={advance} disabled={opened.length < wishes.length}>Next surprise <ChevronRight size={17}/></Button></div></main>,
    <main className="page-wrap page-wide" key="memories"><Heading eyebrow="Chapter two · our story" title="Some Memories, Forever Special">Little snapshots of a love that feels like home. Tap any photo to see it up close.</Heading><PhotoWall onOpen={setPhoto}/><div className="center"><Button onClick={advance}>Keep going <ChevronRight size={17}/></Button></div></main>,
    <main className="page-wrap" key="letter"><Heading eyebrow="Chapter three · from my heart" title="A Letter From My Heart">There are a few things I always want you to know.</Heading><div className="letter-stage"><motion.button className={`envelope ${letterOpen ? 'envelope-open' : ''}`} onClick={() => setLetterOpen(true)} whileHover={{ scale: 1.025 }} aria-label="Open birthday letter"><div className="letter-paper"><span>My dearest Jayesh,</span><p>Happy birthday to the person who makes my world softer, brighter, and so much more fun. Thank you for every laugh, every little kindness, and every memory we keep making.</p><p>I hope this new year brings you the same joy you bring to everyone around you. I am always in your corner, cheering for you and loving you exactly as you are.</p><span className="signature">Forever yours ♡</span></div><div className="envelope-back"/><div className="envelope-front"><span>{letterOpen ? 'With all my love' : 'Tap to open your letter ♡'}</span></div><span className="envelope-seal"><Heart size={20} fill="currentColor"/></span></motion.button></div>{!letterOpen && <p className="center subtle">A little letter, sealed just for you</p>}<div className="center"><Button onClick={advance}>One more surprise <ChevronRight size={17}/></Button></div></main>,
<main className="page-wrap final-page" key="final"><div className="final-orbit"><span>♡</span><span>✦</span><span>♡</span></div><Heading eyebrow="Chapter five · always and forever" title="You Are My Favourite Person, Jayesh!">You make life sweeter just by being in it.</Heading><div className="final-note"><Heart size={28} fill="currentColor"/><p>Forever grateful to have you in my life. I hope you always remember how loved, admired, and deeply celebrated you are—today and every day.</p><span>Happy birthday, my favourite person ♡</span></div><div className="center"><Button onClick={reset}><RotateCcw size={16}/> Replay surprise</Button></div></main>,
  ];

  return <div className={`app-shell${page > 0 ? ' has-dock' : ''}${page === 1 ? ' gifts-screen' : ''}`}><Decor/>{page > 0 && <div className="progress-track"><div style={{ width: `${page / 4 * 100}%` }}/></div>}{page > 0 && <div className="page-count">{page} <span>/ 4</span></div>}<AnimatePresence mode="wait"><motion.div key={page} className="page-frame" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .32 }}>{pages[page]}</motion.div></AnimatePresence>{page > 0 && <nav className="mobile-dock" aria-label="Next chapter">{page < 4 ? <button className="dock-button dock-next" onClick={advance} disabled={page === 1 && opened.length < wishes.length} aria-label="Next chapter"><ArrowRight size={21}/></button> : <button className="dock-button dock-next" onClick={reset} aria-label="Replay surprise"><RotateCcw size={19}/></button>}</nav>}<AnimatePresence>{photo && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setPhoto(null)}><button className="lightbox-close" onClick={() => setPhoto(null)} aria-label="Close"><X/></button><motion.figure initial={{ scale: .92 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}><img src={photo.src} alt={photo.caption}/><figcaption>{photo.caption}</figcaption></motion.figure></motion.div>}</AnimatePresence><div className="ambient-mark"><Star size={12} fill="currentColor"/> made with love <Heart size={12} fill="currentColor"/></div></div>;
}
