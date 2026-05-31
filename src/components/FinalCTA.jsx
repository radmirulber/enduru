import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../data/content';
import { TelegramIcon } from './icons/Icons';

const GOLD = '#D4A843';
const G    = (a) => `rgba(212,168,67,${a})`;

const appear = (delay = 0) => ({
  initial:     { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: '-80px' },
  transition:  { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay },
});

export default function FinalCTA() {
  const reduced = useReducedMotion();
  const ref     = useRef(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%']);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative flex min-h-[100dvh] flex-col overflow-hidden"
      style={{ background: '#050505' }}
      aria-label="Финальный блок"
    >

      {/* ── Background photo — different crop from hero ── */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: 1.1 }}>
        <img
          src="/photo/heroblock.jpg"
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: 'center 35%' }}
          loading="lazy"
          draggable="false"
        />
      </motion.div>

      {/*
        ── Overlay — covers the full center where headline lives ──
        Bottom: very heavy (void transition)
        Center: strong enough to guarantee headline contrast
        Top: moderate (keeps some photo atmosphere)
        Vignette: edges, photographic depth
      */}
      <div
        className="absolute inset-0"
        style={{
          background: [
            'radial-gradient(ellipse 110% 110% at 50% 50%, transparent 28%, rgba(0,0,0,0.52) 100%)',
            'linear-gradient(to top, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.82) 45%, rgba(5,5,5,0.52) 100%)',
          ].join(', '),
        }}
      />

      {/* ── Content — centred, confident ── */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-14">

        {/* Slogan — two-line stack, ТРАССА in gold */}
        <motion.h2
          {...appear(0)}
          className="font-display uppercase text-white"
          style={{
            fontSize:     'clamp(3.2rem, 11vw, 10rem)',
            lineHeight:   0.88,
            letterSpacing:'0.016em',
            textShadow:   '0 2px 48px rgba(0,0,0,0.65)',
          }}
        >
          ТВОЯ{' '}
          <span style={{ color: GOLD }}>ТРАССА</span>
          <br />
          ЖДЁТ.
        </motion.h2>

        {/* One-line descriptor */}
        <motion.p
          {...appear(0.14)}
          className="mt-7 font-sans text-[12px] font-light"
          style={{ color: 'rgba(255,255,255,0.35)', letterSpacing: '0.02em', maxWidth: 220 }}
        >
          Пиши напрямую — подберём технику.
        </motion.p>

        {/* Single primary button */}
        <motion.div {...appear(0.24)} className="mt-9">
          <a
            href={CONTACT.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta"
          >
            <TelegramIcon />
            Написать в Telegram
          </a>
        </motion.div>

      </div>

      {/* ── Footer ── */}
      <div
        className="relative z-10"
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <div className="section-wrap flex flex-col items-center justify-between gap-3 py-5 sm:flex-row">
          <a href="#" className="font-display text-[1.05rem] tracking-[0.1em] text-white">
            ENDURO<span style={{ color: GOLD }}>PRO</span>
          </a>
          <p className="font-sans text-[10px] font-light" style={{ color: 'rgba(255,255,255,0.18)' }}>
            © 2025 EnduroPro
          </p>
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-sans text-[10px] font-light transition-colors hover:text-accent"
            style={{ color: 'rgba(255,255,255,0.25)' }}
          >
            {CONTACT.email}
          </a>
        </div>
      </div>

    </section>
  );
}
