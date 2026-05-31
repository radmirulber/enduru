import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../data/content';
import { TelegramIcon, ArrowIcon } from './icons/Icons';

const GOLD = '#D4A843';
const G    = (a) => `rgba(212,168,67,${a})`;

/*
  Variable-weight headline:
  Line 1 — small, faded context label
  Line 2 — dominant white statement
  Line 3 — gold accent conclusion

  Sizes reduced ~13% from previous iteration.
  h1 lives OUTSIDE the max-w wrapper so overflow-hidden
  line clips never cut wide characters horizontally.
*/
const TITLE = [
  {
    text:  'ТАМ, ГДЕ',
    fs:    'clamp(1.5rem, 5.4vw, 4.5rem)',
    lh:    1.15,
    ls:    '0.09em',
    color: 'rgba(255,255,255,0.50)',
    ts:    '0 1px 12px rgba(0,0,0,0.5)',
  },
  {
    text:  'КОНЧАЕТСЯ',
    fs:    'clamp(2.4rem, 8.5vw, 7.3rem)',
    lh:    0.92,
    ls:    '0.005em',
    color: '#ffffff',
    ts:    '0 2px 28px rgba(0,0,0,0.6)',
  },
  {
    text:  'ДОРОГА.',
    fs:    'clamp(2.1rem, 7.3vw, 6.2rem)',
    lh:    0.96,
    ls:    '0.022em',
    color: GOLD,
    ts:    `0 0 48px ${G(0.24)}, 0 2px 20px rgba(0,0,0,0.55)`,
  },
];

const lineReveal = {
  hidden:  { y: '110%' },
  visible: (i) => ({
    y: 0,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.06 + i * 0.15 },
  }),
};

const fadeUp = {
  hidden:  { opacity: 0, y: 14 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.62 + i * 0.13 },
  }),
};

export default function Hero() {
  const reduced = useReducedMotion();
  const ref     = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY        = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '18%']);
  const ctxOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex h-[100dvh] min-h-[640px] flex-col overflow-hidden bg-void"
      aria-label="Главный экран"
    >

      {/* ── Parallax photo — pushed right so rider occupies right half ── */}
      <motion.div className="absolute inset-0 scale-[1.12]" style={{ y: bgY }}>
        <img
          src="/photo/heroblock.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: '65% center' }}
          fetchPriority="high"
          draggable="false"
        />
      </motion.div>

      {/*
        ── Overlay system — 6 layers, one div ──
        Left: ~70% effective darkness   (base 0.22 + left-gradient 0.62 composited)
        Right: ~22% effective darkness  (base only)
        Combined formula: 1 − (1−base)(1−gradient)

        Layers:
        1. Warm light spot    — subtle depth from rider zone
        2. Edge vignette      — photographic depth, 4 corners darkened
        3. Top atmospheric haze — cinematic ceiling
        4. Bottom-to-void fade — section transition
        5. Left text zone     — PRIMARY readability gradient (strong)
        6. Base global tint   — bottom layer, controls right-side darkness
      */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 40% 50% at 72% 36%, rgba(155,85,18,0.08) 0%, transparent 65%)',
            'radial-gradient(ellipse 110% 110% at 50% 50%, transparent 32%, rgba(0,0,0,0.52) 100%)',
            'linear-gradient(to bottom, rgba(8,5,3,0.45) 0%, transparent 38%)',
            'linear-gradient(to bottom, transparent 26%, rgba(5,5,5,0.82) 64%, #050505 100%)',
            'linear-gradient(to right, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.58) 22%, rgba(0,0,0,0.18) 55%, rgba(0,0,0,0.04) 78%, transparent 100%)',
            'rgba(0,0,0,0.22)',
          ].join(', '),
        }}
      />

      {/* ── Content ── */}
      <motion.div
        style={{ opacity: ctxOpacity }}
        className="relative z-10 flex flex-1 flex-col justify-end section-wrap pb-14 pt-24 sm:pb-16 lg:pb-20"
      >

        {/*
          Eyebrow + subtext + buttons stay inside max-w to anchor in dark left zone.
          h1 is OUTSIDE max-w so overflow-hidden line clips never cut wide glyphs.
        */}

        {/* Eyebrow */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
          className="mb-6 flex items-center gap-3 font-sans text-[10px] font-light uppercase"
          style={{ letterSpacing: '0.44em', color: G(0.55) }}
        >
          <span className="block h-px w-4" style={{ background: G(0.42) }} />
          Эндуро · Питбайк · 2025
        </motion.p>

        {/* Title — unconstrained width, each line clips only vertically for reveal */}
        <h1 aria-label={TITLE.map((l) => l.text).join(' ')}>
          {TITLE.map((line, i) => (
            <div
              key={line.text}
              style={{ overflow: 'hidden', lineHeight: 0 }}
            >
              <motion.span
                className="block font-display uppercase"
                style={{
                  fontSize:      line.fs,
                  lineHeight:    line.lh,
                  letterSpacing: line.ls,
                  color:         line.color,
                  textShadow:    line.ts,
                }}
                variants={lineReveal}
                initial="hidden"
                animate="visible"
                custom={i}
              >
                {line.text}
              </motion.span>
            </div>
          ))}
        </h1>

        {/* Supporting elements — kept narrow so they stay in the dark zone */}
        <div className="max-w-[480px]">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="mt-7 font-sans text-[12px] font-light leading-relaxed"
            style={{ color: 'rgba(255,255,255,0.28)', maxWidth: 210 }}
          >
            Техника для бездорожья. Подберём под вас.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="mt-7 flex flex-wrap gap-3"
          >
            <a href="#models" className="btn-cta">
              Смотреть модели
              <ArrowIcon />
            </a>
            <a
              href={CONTACT.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              <TelegramIcon />
              Telegram
            </a>
          </motion.div>
        </div>

      </motion.div>

      {/* ── Scroll indicator (desktop only) ── */}
      {!reduced && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={3}
          className="absolute bottom-7 right-7 z-10 hidden flex-col items-center gap-2 lg:flex"
        >
          <div
            className="h-10 w-px overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.06)' }}
          >
            <motion.div
              className="h-1/2 w-full"
              style={{ background: GOLD, opacity: 0.4 }}
              animate={{ y: ['-100%', '200%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', repeatDelay: 0.5 }}
            />
          </div>
          <span
            className="font-sans text-[9px] font-light uppercase tracking-[0.35em]"
            style={{ color: 'rgba(255,255,255,0.14)', writingMode: 'vertical-rl' }}
          >
            Scroll
          </span>
        </motion.div>
      )}

    </section>
  );
}
