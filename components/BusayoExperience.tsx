"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const photos = [
  { src: "/experiences/busayo/photos/1796136514219.jpg", caption: "The beginning of this little journey." },
  { src: "/experiences/busayo/photos/1796136506933.jpg", caption: "A little older, still unmistakably Ayo." },
  { src: "/experiences/busayo/photos/1796136495285.jpg", caption: "Another page in the story." },
  { src: "/experiences/busayo/photos/1796136500957.jpg", caption: "Growing into her own light." },
  { src: "/experiences/busayo/photos/1796136526337.jpg", caption: "The confidence was always there." },
  { src: "/experiences/busayo/photos/1796136518258.jpg", caption: "A collection of little moments." },
  { src: "/experiences/busayo/photos/1796136538004.jpg", caption: "Beautiful, and she knows it." },
  { src: "/experiences/busayo/photos/1796136521430.jpg", caption: "And here she is today." }
];

function AudioMemory({ title, note, src }: { title: string; note: string; src: string }) {
  return <div className="rounded-3xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl">
    <p className="text-xs uppercase tracking-[.22em] text-sky-200/65">{note}</p>
    <h3 className="mt-2 font-serif text-xl text-white">{title}</h3>
    <audio className="mt-4 w-full" controls preload="metadata" src={src}>Your browser does not support audio playback.</audio>
  </div>;
}

export default function BusayoExperience() {
  const [opened, setOpened] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  return <main className="min-h-screen overflow-hidden bg-[#071522] text-white selection:bg-sky-200 selection:text-[#071522]">
    <div className="pointer-events-none fixed inset-0 opacity-70" style={{ background: "radial-gradient(ellipse at 50% -10%, rgba(74,153,207,.24), transparent 48%), radial-gradient(ellipse at 100% 65%, rgba(139,190,221,.09), transparent 35%)" }} />
    <nav className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-10">
      <span className="font-serif text-lg tracking-wide text-sky-100">Busayo<span className="text-sky-300">.</span></span>
      <span className="text-[10px] uppercase tracking-[.25em] text-white/40">December 06 · Twenty</span>
    </nav>

    <section className="relative z-10 flex min-h-[82svh] flex-col items-center justify-center px-6 py-20 text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="mb-8 rounded-full border border-sky-200/20 bg-sky-100/[.06] px-4 py-2 text-[10px] uppercase tracking-[.3em] text-sky-100/70">A little world made for you</motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .3 }} className="text-sm tracking-[.2em] text-sky-100/55">HAPPY 20TH BIRTHDAY</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .45, duration: 1 }} className="mt-4 font-serif text-6xl font-light tracking-tight sm:text-8xl">Busayo<span className="text-sky-300">.</span></motion.h1>
      <p className="mt-5 max-w-md text-sm leading-7 text-white/55 sm:text-base">For Ayo — a collection of photographs, songs, memories and a few words from a friend who is glad your paths crossed.</p>
      <motion.button whileTap={{ scale: .97 }} onClick={() => { setOpened(true); document.getElementById("begin")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-10 rounded-full border border-sky-100/30 bg-sky-100/10 px-7 py-3 text-sm text-sky-50 transition hover:bg-sky-100/15">Open your birthday gift <span aria-hidden>↗</span></motion.button>
      <span className="mt-16 text-[10px] uppercase tracking-[.25em] text-white/25">Made with care · Nicholas</span>
    </section>

    <div id="begin" className="relative z-10 mx-auto max-w-3xl px-5 pb-24 sm:px-8">
      <section className="py-16 text-center">
        <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">01 · Ayo, through the years</p>
        <h2 className="mt-4 font-serif text-3xl font-light sm:text-5xl">Growing into your own light.</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50">A little timeline told through the pictures. From the youngest chapter to the woman celebrating twenty today.</p>
      </section>

      <div className="space-y-7">
        {photos.map((photo, i) => <motion.button key={photo.src} type="button" onClick={() => setSelected(i)} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .6 }} className="group block w-full overflow-hidden rounded-[1.7rem] border border-white/10 bg-white/[.04] text-left">
          <div className="relative overflow-hidden">
            <img src={photo.src} alt={`Busayo, memory ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} className="max-h-[72svh] w-full object-contain bg-black/20 transition duration-700 group-hover:scale-[1.015]" />
            <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[10px] tracking-[.2em] text-white/80 backdrop-blur">0{i + 1} / 08</span>
          </div>
          <p className="px-5 py-4 font-serif text-lg text-white/85">{photo.caption}</p>
        </motion.button>)}
      </div>

      <section className="py-24 text-center">
        <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">02 · Where it started</p>
        <h2 className="mt-4 font-serif text-3xl font-light sm:text-5xl">It started at a classroom window.</h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/65">I still remember meeting you in SS1 at Iganmode Grammar School. You came to my classroom window, and that small moment became the beginning of a friendship I would come to value. We spent time together at school, and life has since taken us into more calls, messages and conversations. I want you to know that I value those conversations and the friendship we have shared.</p>
      </section>

      <section className="py-16">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">03 · A little soundtrack</p>
          <h2 className="mt-4 font-serif text-3xl font-light sm:text-5xl">Your voice, in my memories.</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50">Some memories are better heard than seen. These are songs you shared by singing them.</p>
        </div>
        <div className="mt-9 space-y-4">
          <AudioMemory title="A song about friendship" note="Sung by Ayo · A song for a friend" src="/experiences/busayo/audio/PTT-20260810-WA0048.opus" />
          <AudioMemory title="A song you love" note="Sung by Ayo · One of your favourites" src="/experiences/busayo/audio/PTT-20260810-WA0050.opus" />
        </div>
        <div className="mt-5 rounded-3xl border border-dashed border-sky-100/20 p-5 text-center">
          <p className="text-xs uppercase tracking-[.2em] text-sky-200/60">A birthday song from Nicholas</p>
          <p className="mt-2 text-sm text-white/45">A special recording is on its way. This space will hold the song I sang for you.</p>
        </div>
      </section>

      <section className="py-20 text-center">
        <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">04 · A little more of us</p>
        <h2 className="mt-4 font-serif text-3xl font-light sm:text-5xl">Not enough pictures. Still a memory.</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/50">We didn't get many pictures together, so I made this one. It is an imagined composite — not an old photograph.</p>
        <img src="/experiences/busayo/together/file_00000000101881f4b779a47de8ac926f.png" alt="A deliberately created composite of Busayo and Nicholas" loading="lazy" className="mx-auto mt-8 max-h-[70svh] w-full rounded-3xl border border-white/10 object-contain" />
      </section>

      <section className="py-20">
        <div className="rounded-[2rem] border border-sky-100/15 bg-gradient-to-br from-sky-100/[.09] to-white/[.025] p-7 shadow-2xl shadow-black/20 sm:p-10">
          <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">05 · A letter from Nicholas</p>
          <h2 className="mt-4 font-serif text-3xl font-light sm:text-4xl">Dear Ayo,</h2>
          <div className="mt-7 space-y-5 text-sm leading-8 text-white/70">
            <p>I still remember when you came to my classroom window at Iganmode Grammar School. I didn't know that small moment would become the beginning of a friendship I would come to value.</p>
            <p>We haven't had as much time together physically in the last couple of years, and most of our communication happens through calls and messages now. But I want you to know that I've always valued you, our conversations and the friendship we've shared.</p>
            <p>I hope this new year brings you happiness, peace, confidence and opportunities. Keep believing in yourself, keep enjoying your beauty (because we know you never forget to remind us 😄), and don't give up on the things you dream of becoming. Whether it's modelling, hair or the path you're studying now, I hope you give yourself room to grow into all the possibilities ahead.</p>
            <p>Happy birthday, Ayo. I'm glad we met.</p>
          </div>
          <p className="mt-9 font-serif text-xl text-sky-100">— Nicholas</p>
        </div>
      </section>

      <section className="py-24 text-center">
        <p className="text-xs uppercase tracking-[.25em] text-sky-200/60">December 6, 2026</p>
        <h2 className="mt-5 font-serif text-5xl font-light leading-tight sm:text-7xl">Happy 20th,<br/><span className="text-sky-200">Busayo.</span></h2>
        <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-white/55">May twenty be kind to you. Keep dreaming, keep creating, keep becoming. And never lose the confidence to be beautifully yourself.</p>
        <div className="mt-12 text-[10px] uppercase tracking-[.3em] text-white/25">A birthday keepsake · Made by Nicholas</div>
      </section>
    </div>

    <AnimatePresence>
      {selected !== null && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 backdrop-blur-xl">
        <button type="button" aria-label="Close photograph" onClick={() => setSelected(null)} className="absolute right-5 top-5 rounded-full border border-white/20 px-4 py-2 text-sm text-white/70">Close ×</button>
        <motion.img initial={{ scale: .96 }} animate={{ scale: 1 }} src={photos[selected].src} alt={`Busayo memory ${selected + 1}`} className="max-h-[88svh] max-w-full object-contain" />
      </motion.div>}
    </AnimatePresence>
  </main>;
}
