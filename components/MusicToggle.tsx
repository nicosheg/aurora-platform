"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMusic } from "@/contexts/MusicContext";

type Stage = "opening" | "middle" | "ending";
type Props = { musicUrl?: string; musicTracks?: Partial<Record<Stage, string>>; stage?: Stage; startOnFirstInteraction?: boolean };

export default function MusicToggle({ musicUrl, musicTracks, stage = "opening", startOnFirstInteraction = true }: Props) {
  const [playing, setPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { setAudioRef, startMusic } = useMusic();
  const src = musicTracks?.[stage] || musicUrl || "";

  useEffect(() => {
    if (audioRef.current) setAudioRef(audioRef.current);
  }, [setAudioRef]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    audio.pause();
    audio.src = src;
    audio.load();
    if (hasInteracted) void startMusic();
  }, [src, hasInteracted, startMusic]);

  useEffect(() => {
    if (!startOnFirstInteraction || !src) return;
    const start = () => {
      setHasInteracted(true);
      void startMusic();
    };
    document.addEventListener("pointerdown", start, { once: true });
    return () => document.removeEventListener("pointerdown", start);
  }, [startOnFirstInteraction, src, startMusic]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const sync = () => setPlaying(!audio.paused);
    audio.addEventListener("play", sync);
    audio.addEventListener("pause", sync);
    return () => {
      audio.removeEventListener("play", sync);
      audio.removeEventListener("pause", sync);
    };
  }, []);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || !src) return;
    if (!audio.paused) {
      audio.pause();
      setPlaying(false);
      return;
    }
    setHasInteracted(true);
    setPlaying(await startMusic());
  };

  if (!src) return null;

  return (
    <>
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background music" : "Play background music"}
        className="fixed bottom-5 right-5 z-[60] flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-black/35 text-white shadow-xl backdrop-blur-xl transition hover:bg-black/50"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        {playing ? (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
        ) : (
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
        )}
      </motion.button>
      <audio ref={audioRef} src={src} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
    </>
  );
}
