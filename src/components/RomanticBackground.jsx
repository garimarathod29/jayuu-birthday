import { useEffect, useRef } from 'react';

// Delicate romantic colors: warm peach, blush pink, soft rose, champagne, cream
const HEART_COLORS = [
  'rgba(232, 165, 152, 0.62)', // soft rose
  'rgba(253, 200, 190, 0.72)', // warm peach
  'rgba(251, 215, 223, 0.75)', // blush pink
  'rgba(214, 184, 120, 0.55)', // champagne gold
  'rgba(217, 130, 142, 0.65)', // deeper soft rose
  'rgba(239, 215, 230, 0.65)', // blush lavender
];

const SPARKLE_COLORS = [
  'rgba(214, 184, 120, 0.7)',
  'rgba(243, 229, 200, 0.8)',
  'rgba(251, 215, 223, 0.7)',
  'rgba(232, 165, 152, 0.7)',
];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

export default function RomanticBackground({ intensity = 'medium' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const heartCount = intensity === 'low' ? 22 : intensity === 'high' ? 52 : 36;
    const sparkleCount = intensity === 'low' ? 20 : intensity === 'high' ? 45 : 30;
    const orbCount = intensity === 'low' ? 2 : 4;

    const elements = [];

    // 1. Create Glowing Ambient Orbs (Soft bokeh gradient lighting)
    for (let i = 0; i < orbCount; i++) {
      const orb = document.createElement('div');
      const size = random(250, 480);
      const top = random(-10, 85);
      const left = random(-10, 85);
      const color = i % 3 === 0 
        ? 'rgba(253, 226, 210, 0.35)' 
        : i % 3 === 1 
        ? 'rgba(251, 215, 223, 0.30)' 
        : 'rgba(239, 231, 248, 0.28)';

      orb.style.cssText = `
        position: fixed;
        top: ${top}vh;
        left: ${left}vw;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, ${color} 0%, transparent 70%);
        border-radius: 50%;
        filter: blur(40px);
        pointer-events: none;
        z-index: 0;
        animation: orbPulse ${random(10, 18)}s ease-in-out infinite alternate;
        animation-delay: ${random(0, 5)}s;
      `;
      container.appendChild(orb);
      elements.push(orb);
    }

    // 2. Create Floating Romantic Hearts
    for (let i = 0; i < heartCount; i++) {
      const heartWrapper = document.createElement('div');
      const size = random(12, 26);
      const startX = random(2, 96);
      const duration = random(9, 18);
      const delay = random(0, 6);
      const color = HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)];
      const blur = Math.random() > 0.7 ? 'filter: blur(0.5px);' : '';

      heartWrapper.style.cssText = `
        position: fixed;
        bottom: -40px;
        left: ${startX}vw;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
        z-index: 1;
        ${blur}
        animation: heartFloat ${duration}s ${delay}s ease-in-out infinite;
      `;

      heartWrapper.innerHTML = `
        <svg viewBox="0 0 24 24" width="100%" height="100%" fill="${color}" style="transform: rotate(${random(-20, 20)}deg);">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      `;

      container.appendChild(heartWrapper);
      elements.push(heartWrapper);
    }

    // 3. Create Tiny Sparkles & Glowing Particles
    for (let i = 0; i < sparkleCount; i++) {
      const sparkle = document.createElement('div');
      const size = random(2, 5);
      const top = random(0, 100);
      const left = random(0, 100);
      const duration = random(3, 7);
      const delay = random(0, 8);
      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];

      sparkle.style.cssText = `
        position: fixed;
        top: ${top}vh;
        left: ${left}vw;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: ${color};
        box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px rgba(255, 255, 255, 0.8);
        pointer-events: none;
        z-index: 1;
        animation: sparkleTwinkle ${duration}s ${delay}s ease-in-out infinite;
      `;

      container.appendChild(sparkle);
      elements.push(sparkle);
    }

    // Dynamic style definitions for smooth classy motion
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes heartFloat {
        0% {
          transform: translateY(0) translateX(0) scale(0.7) rotate(0deg);
          opacity: 0;
        }
        10% {
          opacity: 0.75;
        }
        50% {
          transform: translateY(-55vh) translateX(${random(-35, 35)}px) scale(1) rotate(${random(-15, 15)}deg);
          opacity: 0.8;
        }
        90% {
          opacity: 0.6;
        }
        100% {
          transform: translateY(-110vh) translateX(${random(-50, 50)}px) scale(1.1) rotate(${random(-30, 30)}deg);
          opacity: 0;
        }
      }

      @keyframes sparkleTwinkle {
        0%, 100% {
          transform: scale(0.6);
          opacity: 0.15;
        }
        50% {
          transform: scale(1.4);
          opacity: 0.9;
        }
      }

      @keyframes orbPulse {
        0% {
          transform: scale(0.9) translate(0, 0);
          opacity: 0.7;
        }
        50% {
          transform: scale(1.1) translate(${random(-20, 20)}px, ${random(-20, 20)}px);
          opacity: 1;
        }
        100% {
          transform: scale(0.95) translate(0, 0);
          opacity: 0.75;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      elements.forEach(el => el.remove());
      style.remove();
    };
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}
