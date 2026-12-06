"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AudioPlayer from "@/components/AudioPlayer";
import MusicToggle from "@/components/MusicToggle";
import { useMusic } from "@/contexts/MusicContext";

type Props = { config?: { musicUrl?: string } };

const photos = [
  { src: "/experiences/busayo/photos/1796136514219.jpg", caption: "The beginning of this little journey." },
  { src: "/experiences/busayo/photos/1796136506933.jpg", caption: "A little older, still unmistakably Ayo." },
  { src: "/experiences/busayo/photos/1796136495285.jpg", caption: "Another page in the story." },
  { src: "/experiences/busayo/photos/1796136500957.jpg", caption: "Growing into your own light." },
  { src: "/experiences/busayo/photos/1796136526337.jpg", caption: "The confidence was always there." },
  { src: "/experiences/busayo/photos/1796136518258.jpg", caption: "A collection of little moments." },
  { src: "/experiences/busayo/photos/1796136538004.jpg", caption: "Beautiful, and she knows it." },
  { src: "/experiences/busayo/photos/1796136521430.jpg", caption: "And here you are today." }
];

const pages = ["Welcome", "Memories", "Our story", "Your voice", "Together", "A letter"];

function PageFrame({ children, eyebrow, title, onNext, onBack, nextLabel = "Continue" }: {
  children: React.ReactNode;
  eyebrow: string;
  title: string;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
}) {
  return (
    <section className="relative flex h-[100svh] min-h-[620px] w-screen flex-col items-center overflow-y-auto overflow-x-hidden px-5 pb-8 pt-16 text-center sm:px-8">
      <div className="mb-3 text-[10px] uppercase tracking-[.3em] text-sky-100/60">{eyebrow}</div>
      <h2 className="max-w-3xl font-serif text-3xl font-light leading-tight text-white sm:text-5xl">{title}</h2>
      <div className="my-auto flex w-full max-w-3xl flex-col items-center py-7">{children}</div>
      <div className="flex w-full max-w-3xl items-center justify-between gap-4 pb-2">
        {onBack ? <button type="button" onClick={onBack} className="rounded-full border border-white/15 px-5 py-2.5 text-xs text-white/60 transition hover:bg-white/10">← Back</button> : <span />}
        {onNext && <button type="button" onClick={onNext} className="rounded-full border border-sky-100/30 bg-sky-100/10 px-6 py-2.5 text-xs text-sky-50 transition hover:bg-sky-100/20">{nextLabel} →</button>}
      </div>
    </section>
  );
}

export default function BusayoExperience({ config }: Props) {
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [photoPaused, setPhotoPaused] = useState(false);
  const photoTouchStart = useRef<{ x: number; y: number } | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (page !== 1 || photoPaused) return;
    const interval = window.setInterval(() => setPhotoIndex(index => (index + 1) % photos.length), 4800);
    return () => window.clearInterval(interval);
  }, [page, photoPaused]);
  const { startMusic } = useMusic();
  const musicUrl = config?.musicUrl || "";
  const goTo = (nextPage: number) => {
    setDirection(nextPage > page ? 1 : -1);
    setPage(Math.max(0, Math.min(pages.length - 1, nextPage)));
  };

  const enterGift = () => {
    if (musicUrl) void startMusic();
    goTo(1);
  };

  const variants = {
    enter: (move: number) => ({ x: move > 0 ? "100%" : "-100%", opacity: 0.7 }),
    center: { x: "0%", opacity: 1 },
    exit: (move: number) => ({ x: move > 0 ? "-100%" : "100%", opacity: 0.7 })
  };

  return (
    <main className="relative h-[100svh] w-screen overflow-hidden bg-[#08172d] text-white selection:bg-sky-200 selection:text-[#170d17]">
      <div className="pointer-events-none fixed inset-0" aria-hidden style={{ background: "radial-gradient(ellipse at 50% 0%,rgba(99,169,230,.35),transparent 38%),radial-gradient(ellipse at 4% 38%,rgba(102,120,213,.23),transparent 32%),radial-gradient(ellipse at 100% 72%,rgba(157,202,255,.18),transparent 30%),linear-gradient(145deg,#071326 0%,#10284a 42%,#111d42 72%,#071426 100%)" }} />
      <div className="pointer-events-none fixed inset-0 opacity-45" aria-hidden style={{ backgroundImage: "radial-gradient(circle at 8% 18%,rgba(235,248,255,.95) 0 1px,transparent 1.7px),radial-gradient(circle at 82% 22%,rgba(205,231,255,.9) 0 1px,transparent 1.8px),radial-gradient(circle at 58% 78%,rgba(255,255,255,.85) 0 1px,transparent 1.6px),radial-gradient(circle at 24% 67%,rgba(190,220,255,.8) 0 1px,transparent 1.8px),radial-gradient(circle at 92% 86%,rgba(255,255,255,.7) 0 1px,transparent 1.6px)", backgroundSize: "170px 170px,230px 230px,190px 190px,260px 260px,210px 210px" }} />
      {musicUrl && <MusicToggle musicUrl={musicUrl} startOnFirstInteraction={false} />}

      <header className="absolute left-0 right-0 top-0 z-40 flex items-center justify-between px-5 py-4 sm:px-9">
        <span className="font-serif text-lg tracking-wide text-sky-50">Busayo<span className="text-sky-300">.</span></span>
        <span className="text-[9px] uppercase tracking-[.24em] text-white/45">December 06 · Twenty</span>
      </header>

      <div className="absolute bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/25 px-3 py-2 backdrop-blur-xl">
        {pages.map((name, index) => (
          <button key={name} type="button" onClick={() => goTo(index)} aria-label={`Go to ${name}`} aria-current={page === index ? "step" : undefined} className={`h-1.5 rounded-full transition-all duration-300 ${page === index ? "w-7 bg-sky-200" : "w-1.5 bg-white/35 hover:bg-white/70"}`} />
        ))}
        <span className="ml-1 text-[9px] tabular-nums text-white/45">{page + 1}/06</span>
      </div>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={page}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ x: { type: "spring", stiffness: 230, damping: 28 }, opacity: { duration: 0.22 } }}
          className="absolute inset-0 z-10"
          style={{ touchAction: "pan-y" }}
          onTouchStart={(event) => { const touch = event.touches[0]; touchStart.current = { x: touch.clientX, y: touch.clientY }; }}
          onTouchEnd={(event) => {
            if (!touchStart.current) return;
            const touch = event.changedTouches[0];
            const dx = touch.clientX - touchStart.current.x;
            const dy = touch.clientY - touchStart.current.y;
            touchStart.current = null;
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) goTo(page + (dx < 0 ? 1 : -1));
          }}
        >
          {page === 0 && (
            <section className="flex h-[100svh] min-h-[620px] w-screen flex-col items-center justify-center px-6 text-center">
              <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="mb-7 rounded-full border border-sky-100/25 bg-sky-100/[.07] px-5 py-2 text-[9px] uppercase tracking-[.34em] text-sky-50/75">A little world made for you</motion.div>
              <p className="text-xs tracking-[.3em] text-sky-100/65">HAPPY 20TH BIRTHDAY</p>
              <h1 className="mt-4 font-serif text-6xl font-light tracking-tight text-white sm:text-8xl">Busayo<span className="text-sky-300">.</span></h1>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/60 sm:text-base">For Ayo — a collection of photographs, songs, memories and a few words from a friend who is glad your paths crossed.</p>
              <motion.button type="button" whileTap={{ scale: .96 }} onClick={enterGift} className="mt-10 rounded-full border border-sky-100/35 bg-gradient-to-r from-sky-200/20 via-indigo-200/15 to-indigo-100/20 px-8 py-4 text-sm text-white shadow-[0_0_45px_rgba(244,166,196,.16)] backdrop-blur-xl transition hover:border-sky-100/60 hover:bg-sky-100/20">Step into ur birthday gift <span aria-hidden>↗</span></motion.button>
              <span className="absolute bottom-12 text-[9px] uppercase tracking-[.28em] text-white/30">Made with care · Nicholas</span>
            </section>
          )}

          {page === 1 && (
            <PageFrame eyebrow="01 · Ayo, through the years" title="Growing into your own light." onBack={() => goTo(0)} onNext={() => goTo(2)} nextLabel="Our story">
              <div className="w-full max-w-lg">
                <div
                  className="overflow-hidden rounded-[2rem] border border-white/15 bg-white/[.07] p-2 shadow-2xl shadow-blue-950/30 backdrop-blur-xl"
                  onMouseEnter={() => setPhotoPaused(true)}
                  onMouseLeave={() => setPhotoPaused(false)}
                  onTouchStart={(event) => {
                    event.stopPropagation();
                    const touch = event.touches[0];
                    photoTouchStart.current = { x: touch.clientX, y: touch.clientY };
                    setPhotoPaused(true);
                  }}
                  onTouchEnd={(event) => {
                    event.stopPropagation();
                    if (!photoTouchStart.current) { setPhotoPaused(false); return; }
                    const touch = event.changedTouches[0];
                    const dx = touch.clientX - photoTouchStart.current.x;
                    const dy = touch.clientY - photoTouchStart.current.y;
                    photoTouchStart.current = null;
                    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                      setPhotoIndex(index => (index + (dx < 0 ? 1 : photos.length - 1)) % photos.length);
                    }
                    setPhotoPaused(false);
                  }}
                >
                  <div className="relative h-[42svh] min-h-[230px] w-full overflow-hidden rounded-[1.5rem] bg-black/20">
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.img key={photos[photoIndex].src} src={photos[photoIndex].src}
                        alt={`Busayo memory ${photoIndex + 1}`} loading="eager" draggable={false}
                        initial={{ opacity: 0, scale: 1.025 }} animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: .99 }} transition={{ duration: .55, ease: "easeInOut" }}
                        className="absolute inset-0 h-full w-full select-none rounded-[1.5rem] object-contain" />
                    </AnimatePresence>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-3 py-4 text-left">
                    <p className="font-serif text-base text-white/85">{photos[photoIndex].caption}</p>
                    <span className="shrink-0 text-[10px] tracking-widest text-sky-100/55">{String(photoIndex + 1).padStart(2, "0")} / 08</span>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-center gap-1.5" aria-label="Photo progress">
                  {photos.map((photo, index) => <span key={photo.src} className={`h-1 rounded-full transition-all duration-500 ${photoIndex === index ? "w-7 bg-sky-200" : "w-1.5 bg-white/30"}`} />)}
                </div>
              </div>
            </PageFrame>
          )}

          {page === 2 && (
            <PageFrame eyebrow="02 · Where it started" title="It started at a classroom window." onBack={() => goTo(1)} onNext={() => goTo(3)} nextLabel="Hear the memories">
              <div className="max-w-xl rounded-[2rem] border border-white/10 bg-white/[.055] p-7 text-left shadow-2xl backdrop-blur-2xl sm:p-9">
                <p className="font-serif text-lg leading-8 text-white/85 sm:text-xl">I still remember meeting you in SS1 at Iganmode Grammar School. You came to my classroom window, and that small moment became the beginning of a friendship I would come to value.</p>
                <p className="mt-5 text-sm leading-8 text-white/60">We spent time together at school, and life has since taken us into more calls, messages and conversations. I want you to know that I value those conversations and the friendship we have shared.</p>
              </div>
            </PageFrame>
          )}

          {page === 3 && (
            <PageFrame eyebrow="03 · A little soundtrack" title="Your voice, in my memories." onBack={() => goTo(2)} onNext={() => goTo(4)} nextLabel="A memory of us">
              <div className="w-full max-w-xl space-y-4">
                <p className="mx-auto mb-5 max-w-lg text-sm leading-7 text-white/55">Some memories are better heard than seen. These are songs you shared by singing them.</p>
                <AudioPlayer title="A song Ayo loves" src="/experiences/busayo/audio/PTT-20260810-WA0048.mp3" label="Sung by Ayo · A song close to her heart" />
                <AudioPlayer title="A song for friendship" src="/experiences/busayo/audio/PTT-20260810-WA0050.mp3" label="Sung by Ayo · A song she sang for me" />
                <AudioPlayer title="A birthday song for you" src="/experiences/busayo/audio/nicholas-birthday-song.mp3" label="Sung by Nicholas · A little birthday gift" />
              </div>
            </PageFrame>
          )}

          {page === 4 && (
            <PageFrame eyebrow="04 · A little more of us" title="Not enough pictures. Still a memory." onBack={() => goTo(3)} onNext={() => goTo(5)} nextLabel="Read my letter">
              <div className="w-full max-w-2xl rounded-[2rem] border border-sky-100/20 bg-gradient-to-br from-sky-100/[.11] via-white/[.04] to-indigo-100/[.08] p-3 shadow-[0_25px_90px_rgba(0,0,0,.38)] backdrop-blur-xl sm:p-5">
                <img src="/experiences/busayo/together/file_00000000101881f4b779a47de8ac926f.png" alt="A deliberately created composite of Busayo and Nicholas" loading="eager" decoding="async" className="mx-auto max-h-[58svh] min-h-[220px] w-full rounded-[1.5rem] object-contain" />
                <p className="px-3 pb-2 pt-4 text-xs leading-6 text-white/55">We didn't get many pictures together, so I made this one. It is an imagined composite — not an old photograph.</p>
              </div>
            </PageFrame>
          )}

          {page === 5 && (
            <PageFrame eyebrow="05 · A letter from Nicholas" title="Dear Ayo," onBack={() => goTo(4)} nextLabel="Back to the beginning" onNext={() => goTo(0)}>
              <div className="max-w-xl rounded-[2rem] border border-sky-100/15 bg-gradient-to-br from-sky-100/[.10] to-white/[.035] p-7 text-left shadow-2xl backdrop-blur-2xl sm:p-10">
                <div className="space-y-4 text-sm leading-8 text-white/75">
                  <p>I still remember when you came to my classroom window at Iganmode Grammar School. I didn't know that small moment would become the beginning of a friendship I would come to value.</p>
                  <p>We haven't had as much time together physically in the last couple of years, and most of our communication happens through calls and messages now. But I want you to know that I've always valued you, our conversations and the friendship we've shared.</p>
                  <p>I hope this new year brings you happiness, peace, confidence and opportunities. Keep believing in yourself, keep enjoying your beauty (because we know you never forget to remind us 😄), and don't give up on the things you dream of becoming. Whether it's modelling, hair or the path you're studying now, I hope you give yourself room to grow into all the possibilities ahead.</p>
                  <p>Happy birthday, Ayo. I'm glad we met.</p>
                </div>
                <p className="mt-8 font-serif text-xl text-sky-100">— Nicholas</p>
              </div>
              <p className="mt-5 font-serif text-3xl text-sky-100 sm:text-4xl">Happy 20th, Busayo.</p>
            </PageFrame>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
