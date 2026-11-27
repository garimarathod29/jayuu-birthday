import { useState, useRef, useEffect, useCallback } from 'react';
import { SINGLE_SONG } from '../data/songs';

export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isEnabled, setIsEnabled] = useState(false);
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const volume = 0.65;

  // Fade helper
  const fadeTo = useCallback((targetVolume, duration = 600) => {
    if (!audioRef.current) return Promise.resolve();
    return new Promise((resolve) => {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      const startVolume = audioRef.current.volume;
      const steps = 15;
      const stepTime = duration / steps;
      const stepSize = (targetVolume - startVolume) / steps;
      let step = 0;
      fadeIntervalRef.current = setInterval(() => {
        step++;
        const newVol = Math.max(0, Math.min(1, startVolume + stepSize * step));
        if (audioRef.current) audioRef.current.volume = newVol;
        if (step >= steps) {
          clearInterval(fadeIntervalRef.current);
          resolve();
        }
      }, stepTime);
    });
  }, []);

  // Play audio reliably
  const startPlaying = useCallback(async () => {
    if (!audioRef.current) return;
    setIsEnabled(true);

    try {
      if (audioRef.current.paused) {
        audioRef.current.volume = isMuted ? 0 : volume;
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (err) {
      console.warn('Playback requires user gesture:', err.message);
    }
  }, [isMuted, volume]);

  // Create single audio element once & add auto-start on first user tap/click
  useEffect(() => {
    const audio = new Audio(SINGLE_SONG.file);
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = volume;
    audioRef.current = audio;

    // Try auto-play immediately (some browsers permit if muted or cached)
    audio.play().then(() => {
      setIsPlaying(true);
      setIsEnabled(true);
    }).catch(() => {
      // Autoplay blocked by browser policy until first user interaction
      const handleFirstInteraction = () => {
        if (audioRef.current && audioRef.current.paused) {
          audioRef.current.play().then(() => {
            setIsPlaying(true);
            setIsEnabled(true);
          }).catch(console.warn);
        }
        window.removeEventListener('click', handleFirstInteraction);
        window.removeEventListener('touchstart', handleFirstInteraction);
        window.removeEventListener('keydown', handleFirstInteraction);
      };

      window.addEventListener('click', handleFirstInteraction, { once: true });
      window.addEventListener('touchstart', handleFirstInteraction, { once: true });
      window.addEventListener('keydown', handleFirstInteraction, { once: true });
    });

    return () => {
      if (audio) {
        audio.pause();
        audio.src = '';
      }
    };
  }, [volume]);

  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setIsEnabled(true);
        fadeTo(isMuted ? 0 : volume);
      }).catch(console.warn);
    } else {
      fadeTo(0, 300).then(() => {
        audioRef.current.pause();
        setIsPlaying(false);
      });
    }
  }, [fadeTo, isMuted, volume]);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    if (isMuted) {
      setIsMuted(false);
      fadeTo(volume);
    } else {
      setIsMuted(true);
      fadeTo(0);
    }
  }, [isMuted, fadeTo, volume]);

  return {
    isPlaying,
    isMuted,
    currentSong: SINGLE_SONG,
    isEnabled,
    enableMusic: startPlaying,
    togglePlay,
    toggleMute,
  };
}
