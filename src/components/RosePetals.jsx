import { useEffect, useRef } from 'react';

const PETAL_COUNT = 18;
const PARTICLE_COUNT = 25;

function random(min, max) {
  return Math.random() * (max - min) + min;
}

export default function RosePetals({ intensity = 'medium' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const count = intensity === 'low' ? 8 : intensity === 'high' ? 28 : PETAL_COUNT;
    const particleCount = intensity === 'low' ? 10 : intensity === 'high' ? 40 : PARTICLE_COUNT;

    const elements = [];

    // Create petals
    for (let i = 0; i < count; i++) {
      const petal = document.createElement('div');
      const size = random(8, 20);
      const startX = random(0, 100);
      const duration = random(8, 16);
      const delay = random(0, 10);
      const opacity = random(0.15, 0.45);

      petal.style.cssText = `
        position: fixed;
        top: -30px;
        left: ${startX}vw;
        width: ${size}px;
        height: ${size * 0.7}px;
        background: radial-gradient(ellipse at 30% 40%, #D6B878 0%, #B87580 50%, #701D35 100%);
        border-radius: 50% 0 50% 0;
        opacity: ${opacity};
        pointer-events: none;
        z-index: 1;
        animation: petalFall ${duration}s ${delay}s linear infinite;
        transform: rotate(${random(0, 360)}deg);
      `;
      container.appendChild(petal);
      elements.push(petal);
    }

    // Create golden particles
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      const size = random(2, 5);
      const startX = random(0, 100);
      const duration = random(12, 25);
      const delay = random(0, 15);
      const opacity = random(0.1, 0.4);

      particle.style.cssText = `
        position: fixed;
        top: ${random(-10, 100)}vh;
        left: ${startX}vw;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, #E8D09A, #D6B878);
        border-radius: 50%;
        opacity: ${opacity};
        pointer-events: none;
        z-index: 1;
        animation: particleDrift ${duration}s ${delay}s ease-in-out infinite alternate;
        box-shadow: 0 0 ${size * 2}px rgba(214, 184, 120, 0.5);
      `;
      container.appendChild(particle);
      elements.push(particle);
    }

    // Inject keyframes
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes petalFall {
        0% {
          transform: translateY(0) rotate(0deg) translateX(0px);
          opacity: 0;
        }
        5% { opacity: var(--op, 0.3); }
        90% { opacity: var(--op, 0.3); }
        100% {
          transform: translateY(110vh) rotate(720deg) translateX(${random(-80, 80)}px);
          opacity: 0;
        }
      }
      @keyframes particleDrift {
        0% {
          transform: translateY(0) translateX(0) scale(1);
          opacity: 0.1;
        }
        50% {
          opacity: 0.4;
        }
        100% {
          transform: translateY(-40px) translateX(${random(-30, 30)}px) scale(1.5);
          opacity: 0.1;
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
        zIndex: 1,
      }}
    />
  );
}

