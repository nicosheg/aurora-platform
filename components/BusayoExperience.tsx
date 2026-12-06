"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const root = "/experiences/busayo";
const photos = [
  { src: "1796136514219.jpg", caption: "The earliest chapter" },
  { src: "1796136506933.jpg", caption: "A little more of the story" },
  { src: "1796136495285.jpg", caption: "Growing, one memory at a time" },
  { src: "1796136500957.jpg", caption: "Finding her own kind of glow" },
  { src: "1796136526337.jpg", caption: "Confidence looks good on you" },
  { src: "1796136518258.jpg", caption: "A moment worth keeping" },
  { src: "1796136538004.jpg", caption: "Still very much Ayo" },
  { src: "1796136521430.jpg", caption: "The beautiful now" }
];

function Sparkle({ className = "" }: { className?: string }) {
  return <span aria-hidden className={`pointer-events-none absolute text-sky-100/80 ${className}`}>✦</span>;
}

function AudioMemory({ title, note, src, number }: { title: string; note: string; src: string; number: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="audio-memory group relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-white/[.075] p-5 shadow-[0_18px_55px_rgba(0,0,0,.18)] backdrop-blur-2xl">
    <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full bg-sky-200/10 blur-2xl transition group-hover:bg-sky-200/20" />
    <div className="relative flex items-start gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-sky-100/25 to-indigo-200/10 font-serif text-lg text-sky-50 shadow-inner">{number}</div>
      <div className="min-w-0 flex-1">
        <p className="text-[9px] uppercase tracking-[.24em] text-sky-100/65">{note}</p>
        <h3 className="mt-1 font-serif text-xl text-white">{title}</h3>
      </div>
    </div>
    <audio className="relative mt-5 block w-full" controls preload="none" src={src} onError={() => setFailed(true)}>
      Your browser does not support audio playback.
    </audio>
    {failed && <p className="mt-2 text-xs text-rose-200">This recording could not load. Please refresh and try again.</p>}
  </div>;
}

export default function BusayoExperience() {
  const [selected, setSelected] = useState<number | null>(null);
  const [compositeFailed, setCompositeFailed] = useState(false);
  const [musicFailed, setMusicFailed] = useState(false);

  return <main className="busayo-page relative min-h-screen overflow-hidden text-white selection:bg-sky-100 selection:text-[#101b38]">
    <div className="busayo-backdrop pointer-events-none fixed inset-0" aria-hidden />
    <div className="pointer-events-none fixed inset-0 z-[1] opacity-50" aria-hidden>
      {Array.from({ length: 18 }, (_, i) => <Sparkle key={i} className={`sparkle sparkle-${i + 1}`} />)}
    </div>

    <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-9">
      <a href="#top" className="font-serif text-xl tracking-wide text-white">Busayo<span className="text-sky-200"> ✧</span></a>
      <span className="rounded-full border border-white/20 bg-white/[.08] px-3 py-2 text-[9px] uppercase tracking-[.22em] text-sky-50/80 backdrop-blur-xl">06 · 12 · 2026</span>
    </nav>

    <section id="top" className="hero relative z-10 mx-auto flex min-h-[88svh] max-w-6xl flex-col items-center justify-center px-6 pb-20 pt-12 text-center">
      <div className="hero-halo pointer-events-none absolute left-1/2 top-1/2 h-[min(82vw,680px)] w-[min(82vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9 }} className="relative mb-8 flex items-center gap-3 rounded-full border border-white/20 bg-white/[.09] px-5 py-2.5 text-[9px] uppercase tracking-[.32em] text-sky-50/80 shadow-xl backdrop-blur-xl">
        <span className="text-sky-200">✧</span> A birthday world made for Ayo <span className="text-sky-200">✧</span>
      </motion.div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }} className="relative text-[11px] uppercase tracking-[.42em] text-sky-100/75">A beautiful new chapter begins</motion.p>
      <motion.h1 initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: .35, duration: 1.1 }} className="relative mt-5 font-serif text-[clamp(4.3rem,17vw,9.5rem)] font-normal leading-[.9] tracking-[-.065em]">
        Busayo<span className="title-star">✧</span>
      </motion.h1>
      <motion.div initial={{ width: 0 }} animate={{ width: 112 }} transition={{ delay: .9, duration: .8 }} className="relative mt-8 h-px bg-gradient-to-r from-transparent via-sky-100 to-transparent" />
      <motion.h2 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }} className="relative mt-7 font-serif text-3xl font-light italic text-sky-100 sm:text-5xl">Happy 20th Birthday, Ayo</motion.h2>
      <p className="relative mx-auto mt-6 max-w-lg text-sm leading-8 text-white/70 sm:text-base">A little celebration of your light, your voice, your memories, and the lovely person you are becoming.</p>
      <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }} href="#memories" className="relative mt-10 inline-flex items-center gap-3 rounded-full border border-sky-100/45 bg-gradient-to-r from-sky-100/20 via-white/15 to-indigo-100/20 px-7 py-4 text-xs tracking-[.12em] text-white shadow-[0_12px_50px_rgba(133,190,255,.2)] backdrop-blur-xl">Step into your birthday gift <span className="text-sky-100">↓</span></motion.a>
      <span className="relative mt-14 text-[9px] uppercase tracking-[.28em] text-white/35">Made with love and friendship · Nicholas</span>
      <Sparkle className="left-[12%] top-[28%] text-2xl" /><Sparkle className="right-[13%] top-[34%] text-lg" /><Sparkle className="bottom-[19%] left-[22%] text-sm" />
    </section>

    <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 sm:px-9">
      <section id="memories" className="section-shell py-16 sm:py-24">
        <div className="section-heading">
          <p className="eyebrow">01 · Ayo, through the years</p>
          <h2 className="section-title">Every year, a little more <em>radiant.</em></h2>
          <p className="section-copy">Eight snapshots, in the order you grew through them. A little gallery for the girl who knows how to show up beautifully.</p>
        </div>
        <div className="photo-grid mt-12">
          {photos.map((photo, i) => <motion.button key={photo.src} type="button" onClick={() => setSelected(i)} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .65, delay: (i % 2) * .08 }} className={`photo-card photo-card-${i + 1} group text-left`}>
            <div className="photo-frame">
              <img src={`${root}/photos/${photo.src}`} alt={`Busayo, photograph ${i + 1}`} loading={i < 2 ? "eager" : "lazy"} />
              <span className="photo-index">0{i + 1}</span>
              <span className="photo-open">View ✧</span>
            </div>
            <p>{photo.caption}</p>
          </motion.button>)}
        </div>
      </section>

      <section className="story-panel relative my-14 overflow-hidden rounded-[2.3rem] px-7 py-16 text-center sm:px-16 sm:py-24">
        <Sparkle className="left-[12%] top-[15%] text-xl" /><Sparkle className="right-[14%] bottom-[18%] text-2xl" />
        <p className="eyebrow">02 · The beginning</p>
        <h2 className="section-title mx-auto mt-5 max-w-3xl">It all began at a <em>classroom window.</em></h2>
        <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/75 sm:text-base">I still remember meeting you in SS1 at Iganmode Grammar School. You came to my classroom window, and that small moment became the beginning of a friendship I would come to value. We spent time together at school, and life has since taken us into more calls, messages and conversations. I want you to know that I value those conversations and the friendship we have shared.</p>
        <div className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-sky-100/80 to-transparent" />
        <p className="mt-5 font-serif text-xl italic text-sky-100">Funny how a little hello can become a story.</p>
      </section>

      <section className="section-shell py-16 sm:py-24">
        <div className="section-heading">
          <p className="eyebrow">03 · A little soundtrack</p>
          <h2 className="section-title">Some memories sound like <em>you.</em></h2>
          <p className="section-copy">Three recordings, kept here so you can press play whenever you want to hear them.</p>
        </div>
        <div className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <AudioMemory number="01" title="A song Ayo loves" note="Sung by Ayo · A song close to her heart" src={`${root}/audio/PTT-20260810-WA0048.mp3`} />
          <AudioMemory number="02" title="A song for friendship" note="Sung by Ayo · The song she sang for me" src={`${root}/audio/PTT-20260810-WA0050.mp3`} />
          <div className="md:col-span-2"><AudioMemory number="03" title="A birthday song for you" note="Sung by Nicholas · A little birthday gift" src={`${root}/audio/nicholas-birthday-song.mp3`} /></div>
        </div>
      </section>

      <section className="music-panel my-14 grid items-center gap-7 rounded-[2.2rem] p-7 sm:p-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow">04 · Set the mood</p>
          <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">A birthday song to set the mood.</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/65">Tap play when you're ready. This is the birthday song Nicholas made for you; it won't start unexpectedly.</p>
        </div>
        <div className="music-disc" aria-hidden>♫</div>
        <div className="md:col-span-2">
          <audio className="music-audio block w-full" controls preload="none" src={`${root}/audio/nicholas-birthday-song.mp3`} onError={() => setMusicFailed(true)}>Your browser does not support audio playback.</audio>
          {musicFailed && <p className="mt-2 text-xs text-rose-200">The soundtrack could not load. The other recordings are separate.</p>}
        </div>
      </section>

      <section className="section-shell py-16 text-center sm:py-24">
        <p className="eyebrow">05 · A little more of us</p>
        <h2 className="section-title mx-auto mt-5 max-w-3xl">Not enough pictures. <em>Still a memory.</em></h2>
        <p className="section-copy">We didn't get many pictures together, so I made this one. It is an imagined composite — not an old photograph.</p>
        {!compositeFailed ? <div className="composite-wrap mx-auto mt-10 max-w-3xl">
          <img src={`${root}/together/file_00000000101881f4b779a47de8ac926f.png`} alt="An intentionally created composite of Busayo and Nicholas" loading="lazy" onError={() => setCompositeFailed(true)} />
          <span>AN IMAGINED MOMENT · MADE WITH CARE</span>
        </div> : <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/15 bg-white/[.06] p-8 text-sm text-white/70">This created picture couldn't be loaded. The original memories remain in the gallery above.</div>}
      </section>

      <section className="letter-panel mx-auto my-12 max-w-4xl rounded-[2.4rem] p-7 sm:p-12 md:p-16">
        <p className="eyebrow">06 · A letter from Nicholas</p>
        <h2 className="mt-5 font-serif text-4xl font-light text-white sm:text-5xl">Dear Ayo,</h2>
        <div className="mt-8 space-y-5 text-sm leading-8 text-white/75 sm:text-base">
          <p>I still remember when you came to my classroom window at Iganmode Grammar School. I didn't know that small moment would become the beginning of a friendship I would come to value.</p>
          <p>We haven't had as much time together physically in the last couple of years, and most of our communication happens through calls and messages now. But I want you to know that I've always valued you, our conversations and the friendship we've shared.</p>
          <p>I hope this new year brings you happiness, peace, confidence and opportunities. Keep believing in yourself, keep enjoying your beauty (because we know you never forget to remind us 😄), and don't give up on the things you dream of becoming. Whether it's modelling, hair or the path you're studying now, I hope you give yourself room to grow into all the possibilities ahead.</p>
          <p>Happy birthday, Ayo. I'm glad we met.</p>
        </div>
        <p className="mt-10 font-serif text-2xl italic text-sky-100">— Nicholas</p>
      </section>

      <section className="finale relative overflow-hidden py-24 text-center sm:py-32">
        <div className="finale-orb" />
        <p className="eyebrow relative">December 6, 2026 · Your twentieth year</p>
        <h2 className="relative mt-7 font-serif text-[clamp(3.5rem,12vw,7rem)] font-light leading-[.98] tracking-tight">Happy 20th,<br/><em className="text-sky-100">Busayo.</em></h2>
        <p className="relative mx-auto mt-7 max-w-lg text-sm leading-8 text-white/70 sm:text-base">May twenty be kind to you. Keep dreaming, keep creating, keep becoming. And never lose the confidence to be beautifully yourself.</p>
        <div className="relative mx-auto mt-10 flex items-center justify-center gap-3 text-xl text-sky-100/80"><span>✧</span><span className="text-sm">♡</span><span>✧</span></div>
        <p className="relative mt-12 text-[9px] uppercase tracking-[.32em] text-white/35">A birthday keepsake · Made by Nicholas</p>
      </section>
    </div>

    <AnimatePresence>
      {selected !== null && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-[#050b18]/95 p-4 backdrop-blur-2xl">
        <button type="button" aria-label="Close photograph" onClick={() => setSelected(null)} className="absolute right-5 top-5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-white">Close ×</button>
        <motion.img initial={{ scale: .94, y: 12 }} animate={{ scale: 1, y: 0 }} src={`${root}/photos/${photos[selected].src}`} alt={`Busayo memory ${selected + 1}`} className="max-h-[88svh] max-w-full rounded-2xl object-contain shadow-2xl" />
      </motion.div>}
    </AnimatePresence>

    <style jsx global>{`
      .busayo-page{background:#08172d;font-family:Inter,ui-sans-serif,sans-serif}
      .busayo-backdrop{z-index:0;background:radial-gradient(ellipse at 50% 0%,rgba(99,169,230,.35),transparent 38%),radial-gradient(ellipse at 4% 38%,rgba(102,120,213,.23),transparent 32%),radial-gradient(ellipse at 100% 72%,rgba(157,202,255,.18),transparent 30%),linear-gradient(145deg,#071326 0%,#10284a 42%,#111d42 72%,#071426 100%)}
      .hero-halo{background:radial-gradient(circle,rgba(162,208,255,.14),rgba(124,165,231,.06) 45%,transparent 70%);border:1px solid rgba(221,239,255,.12);box-shadow:0 0 100px rgba(123,180,245,.12),inset 0 0 90px rgba(191,222,255,.06)}
      .title-star{display:inline-block;margin-left:.12em;font-size:.38em;vertical-align:top;color:#c8e7ff;text-shadow:0 0 24px #a8d8ff}
      .eyebrow{font-size:9px;letter-spacing:.3em;text-transform:uppercase;color:rgba(202,231,255,.72)}
      .section-heading{text-align:center}
      .section-title{margin-top:1rem;font-family:Georgia,serif;font-size:clamp(2.2rem,6vw,4rem);font-weight:400;line-height:1.12;letter-spacing:-.035em;color:#fff}
      .section-title em{color:#c7e5ff;font-weight:400}
      .section-copy{margin:1rem auto 0;max-width:34rem;font-size:.88rem;line-height:1.9;color:rgba(238,246,255,.6)}
      .photo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}
      .photo-card{min-width:0;padding:.55rem;border:1px solid rgba(230,244,255,.15);border-radius:1.45rem;background:linear-gradient(145deg,rgba(255,255,255,.13),rgba(255,255,255,.035));box-shadow:0 18px 45px rgba(0,0,0,.18);backdrop-filter:blur(18px);transition:transform .4s,border-color .4s,box-shadow .4s}
      .photo-card:hover{transform:translateY(-5px);border-color:rgba(204,232,255,.48);box-shadow:0 24px 55px rgba(0,0,0,.26),0 0 28px rgba(148,201,255,.12)}
      .photo-frame{position:relative;overflow:hidden;border-radius:1.05rem;background:rgba(0,0,0,.2)}
      .photo-frame img{display:block;width:100%;height:clamp(190px,42vw,390px);object-fit:cover;transition:transform .8s}
      .photo-card:hover img{transform:scale(1.045)}
      .photo-index{position:absolute;left:.7rem;top:.7rem;padding:.35rem .55rem;border:1px solid rgba(255,255,255,.24);border-radius:99px;background:rgba(5,15,32,.42);font-size:9px;letter-spacing:.15em;backdrop-filter:blur(12px)}
      .photo-open{position:absolute;right:.7rem;bottom:.7rem;padding:.4rem .65rem;border:1px solid rgba(255,255,255,.22);border-radius:99px;background:rgba(5,15,32,.5);font-size:9px;opacity:0;transition:opacity .3s}
      .photo-card:hover .photo-open{opacity:1}
      .photo-card p{padding:.8rem .45rem .35rem;font-family:Georgia,serif;font-size:clamp(.8rem,2.3vw,1rem);color:rgba(247,251,255,.86)}
      .story-panel{border:1px solid rgba(220,240,255,.2);background:radial-gradient(ellipse at 50% 0%,rgba(178,218,255,.19),transparent 55%),linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.035));box-shadow:0 30px 90px rgba(0,0,0,.22),inset 0 1px rgba(255,255,255,.14);backdrop-filter:blur(28px)}
      .music-panel{border:1px solid rgba(219,238,255,.2);background:linear-gradient(120deg,rgba(148,196,244,.17),rgba(255,255,255,.06));box-shadow:0 25px 70px rgba(0,0,0,.2);backdrop-filter:blur(24px)}
      .music-disc{display:flex;width:5rem;height:5rem;align-items:center;justify-content:center;border:1px solid rgba(225,240,255,.35);border-radius:50%;background:radial-gradient(circle at 35% 30%,#d9efff,#799cc9 55%,#293f70);box-shadow:0 0 35px rgba(166,210,255,.3);font-size:2rem;color:#15284a}
      .music-audio{accent-color:#b9ddff}
      .composite-wrap{overflow:hidden;border:1px solid rgba(224,240,255,.24);border-radius:1.8rem;background:rgba(255,255,255,.06);padding:.6rem;box-shadow:0 25px 70px rgba(0,0,0,.25),0 0 45px rgba(153,202,255,.1)}
      .composite-wrap img{display:block;width:100%;max-height:70svh;object-fit:contain;border-radius:1.3rem}
      .composite-wrap span{display:block;padding:.85rem .5rem .45rem;font-size:8px;letter-spacing:.24em;color:rgba(214,235,255,.6)}
      .letter-panel{border:1px solid rgba(221,239,255,.2);background:radial-gradient(ellipse at 100% 0%,rgba(154,199,245,.16),transparent 38%),linear-gradient(145deg,rgba(255,255,255,.105),rgba(255,255,255,.035));box-shadow:0 28px 90px rgba(0,0,0,.24),inset 0 1px rgba(255,255,255,.12);backdrop-filter:blur(26px)}
      .finale-orb{position:absolute;left:50%;top:50%;width:min(90vw,620px);aspect-ratio:1;transform:translate(-50%,-50%);border:1px solid rgba(207,232,255,.14);border-radius:50%;background:radial-gradient(circle,rgba(149,200,255,.13),rgba(137,166,231,.05) 48%,transparent 70%);box-shadow:0 0 100px rgba(135,185,255,.1),inset 0 0 90px rgba(194,224,255,.07)}
      .sparkle{animation:busayo-twinkle 3.8s ease-in-out infinite}
      .sparkle-1{left:8%;top:18%;font-size:12px}.sparkle-2{left:18%;top:72%;font-size:18px}.sparkle-3{left:83%;top:22%;font-size:14px}.sparkle-4{left:91%;top:60%;font-size:10px}.sparkle-5{left:46%;top:12%;font-size:10px}.sparkle-6{left:72%;top:84%;font-size:18px}.sparkle-7{left:5%;top:48%;font-size:9px}.sparkle-8{left:58%;top:66%;font-size:12px}.sparkle-9{left:34%;top:88%;font-size:10px}.sparkle-10{left:94%;top:40%;font-size:16px}.sparkle-11{left:27%;top:26%;font-size:8px}.sparkle-12{left:65%;top:31%;font-size:9px}.sparkle-13{left:12%;top:91%;font-size:14px}.sparkle-14{left:78%;top:10%;font-size:11px}.sparkle-15{left:49%;top:94%;font-size:17px}.sparkle-16{left:2%;top:80%;font-size:9px}.sparkle-17{left:87%;top:88%;font-size:12px}.sparkle-18{left:39%;top:5%;font-size:8px}
      @keyframes busayo-twinkle{0%,100%{opacity:.22;transform:scale(.75) rotate(0)}50%{opacity:.95;transform:scale(1.25) rotate(35deg)}}
      @media(max-width:420px){.photo-grid{gap:.7rem}.photo-card{padding:.4rem;border-radius:1.1rem}.photo-frame img{height:clamp(180px,55vw,260px)}.photo-card p{padding:.65rem .35rem .3rem;font-size:.78rem}}
      @media(prefers-reduced-motion:reduce){.sparkle{animation:none}.photo-card,.photo-frame img{transition:none}}
    `}</style>
  </main>;
}
