"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useMusic } from "@/contexts/MusicContext";

type Props = { src: string; fallbackSrc?: string; label?: string; title?: string };

export default function AudioPlayer({ src, fallbackSrc, label = "Voice Message", title }: Props) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [activeSrc, setActiveSrc] = useState(src);
  const [usedFallback, setUsedFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { lowerVolume, restoreVolume } = useMusic();

  useEffect(() => {
    setActiveSrc(src);
    setUsedFallback(false);
    setFailed(false);
    setPlaying(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);
  }, [src]);

  const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainder = Math.floor(seconds % 60);
    return `${minutes}:${remainder.toString().padStart(2, "0")}`;
  };

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio || failed) return;
    if (!audio.paused) {
      audio.pause();
      restoreVolume();
      setPlaying(false);
      return;
    }
    lowerVolume();
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      restoreVolume();
      setPlaying(false);
      if (fallbackSrc && !usedFallback) {
        setUsedFallback(true);
        setActiveSrc(fallbackSrc);
        setProgress(0);
        setCurrentTime(0);
        setDuration(0);
      } else {
        setFailed(true);
      }
    }
  };

  const handleError = () => {
    if (fallbackSrc && !usedFallback) {
      setUsedFallback(true);
      setActiveSrc(fallbackSrc);
      setPlaying(false);
      setProgress(0);
      setCurrentTime(0);
      setDuration(0);
      return;
    }
    setFailed(true);
    setPlaying(false);
    restoreVolume();
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card mx-auto w-full max-w-md p-5 sm:p-6">
      {title && <h3 className="mb-2 text-center font-serif text-xl text-white">{title}</h3>}
      <p className="mb-4 text-center text-xs uppercase tracking-[.2em] text-white/60">{label}</p>
      <div className="flex items-center gap-4">
        <motion.button
          type="button"
          onClick={toggle}
          disabled={failed}
          aria-label={playing ? "Pause voice note" : "Play voice note"}
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#d48ba0] to-[#c08090] shadow-lg shadow-[#d48ba0]/20 disabled:cursor-not-allowed disabled:opacity-40"
          whileHover={{ scale: failed ? 1 : 1.05 }}
          whileTap={{ scale: failed ? 1 : 0.95 }}
        >
          {playing ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>
          )}
        </motion.button>
        <div className="min-w-0 flex-1">
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-[#d48ba0] to-[#f0c0d0]" style={{ width: `${progress}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-xs tabular-nums text-white/45">
            <span>{formatTime(currentTime)}</span>
            <span>{duration ? formatTime(duration) : "—:—"}</span>
          </div>
          {failed && <p role="status" className="mt-2 text-xs text-rose-200/80">This recording couldn't be loaded. Please try again later.</p>}
          {usedFallback && !failed && <p className="mt-2 text-[10px] text-white/35">Using compatible audio format</p>}
        </div>
      </div>
      <audio
        ref={audioRef}
        key={activeSrc}
        src={activeSrc}
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || 0)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setCurrentTime(audio.currentTime || 0);
          setProgress(audio.duration ? (audio.currentTime / audio.duration) * 100 : 0);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); restoreVolume(); }}
        onError={handleError}
      />
    </motion.div>
  );
}
