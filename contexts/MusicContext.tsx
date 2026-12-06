"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";

interface MusicContextType {
  startMusic: () => Promise<boolean>;
  lowerVolume: () => void;
  restoreVolume: () => void;
  setAudioRef: (ref: HTMLAudioElement) => void;
  isPlaying: boolean;
}
const MusicContext = createContext<MusicContextType | null>(null);

export function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const normalVolume = 0.25;
  const loweredVolume = 0.06;

  const setAudioRef = useCallback((ref: HTMLAudioElement) => {
    audioRef.current = ref;
  }, []);

  const startMusic = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return false;
    if (!audio.paused) return true;
    if (fadeRef.current) clearInterval(fadeRef.current);
    audio.volume = 0;
    try {
      await audio.play();
      setIsPlaying(true);
      let volume = 0;
      fadeRef.current = setInterval(() => {
        volume = Math.min(volume + 0.015, normalVolume);
        if (audioRef.current === audio) audio.volume = volume;
        if (volume >= normalVolume && fadeRef.current) {
          clearInterval(fadeRef.current);
          fadeRef.current = null;
        }
      }, 100);
      return true;
    } catch {
      audio.volume = normalVolume;
      setIsPlaying(false);
      return false;
    }
  }, []);

  const lowerVolume = useCallback(() => {
    if (audioRef.current) audioRef.current.volume = loweredVolume;
  }, []);

  const restoreVolume = useCallback(() => {
    if (audioRef.current) audioRef.current.volume = normalVolume;
  }, []);

  return (
    <MusicContext.Provider value={{ startMusic, lowerVolume, restoreVolume, setAudioRef, isPlaying }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  const context = useContext(MusicContext);
  if (!context) throw new Error("useMusic must be used within MusicProvider");
  return context;
}
