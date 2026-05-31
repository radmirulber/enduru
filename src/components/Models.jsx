import { motion, useReducedMotion } from 'framer-motion';
import { MODELS } from '../data/content';

const GOLD = '#D4A843';
const G    = (a) => `rgba(212,168,67,${a})`;

/*
  PosterCard — magazine editorial style.
  - Photo bleeds to every edge (no padding/border around it)
  - Name is large display text overlaid on photo, not a label below
  - Number index gives it editorial/issue identity
  - Hover: photo zooms (CSS transition), gold inset border, specs fade in
  - size="large" vs size="regular" adjusts typography scale
*/
function PosterCard({ model, idx, size, reduced }) {
  const large = size === 'large';

  return (
    <motion.a
      href="#contact"
      className="group relative block h-full w-full cursor-pointer overflow-hidden bg-void"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: idx * 0.09 }}
    >
      {/* Photo — fills card, zooms on hover */}
      <img
        src={model.image}
        alt={model.name}
        className={[
          'absolute inset-0 h-full w-full object-cover',
          !reduced && 'transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.055]',
        ].filter(Boolean).join(' ')}
        style={{ filter: 'contrast(1.04) saturate(0.88)' }}
        loading={idx === 0 ? 'eager' : 'lazy'}
        width={large ? 720 : 540}
        height={large ? 1080 : 400}
      />

      {/* Bottom gradient — heavier than needed so white text always reads */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.04) 68%, transparent 100%)',
        }}
      />

      {/* Gold inset border — appears on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${G(0.48)}` }}
      />

      {/* Number index — top right, editorial marker */}
      <div className="absolute right-4 top-4 z-10">
        <span
          className="font-sans text-[9px] font-light tracking-[0.18em]"
          style={{ color: 'rgba(255,255,255,0.2)' }}
        >
          {String(idx + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Category label — top left */}
      <div className="absolute left-4 top-4 z-10">
        <span
          className="font-sans text-[9px] font-medium uppercase tracking-[0.3em]"
          style={{ color: 'rgba(255,255,255,0.38)' }}
        >
          {model.type}
        </span>
      </div>

      {/* Bottom content block */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10"
        style={{ padding: large ? '1.5rem 1.75rem' : '1.1rem 1.4rem' }}
      >
        {/* Specs — hidden until hover */}
        <p
          className="mb-2 font-sans font-light uppercase tracking-[0.3em] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ fontSize: '10px', color: G(0.68), transitionDelay: '40ms' }}
        >
          {model.engine} · {model.weight}
        </p>

        {/* Model name — the "poster" element */}
        <h3
          className="font-display uppercase leading-none text-white"
          style={{
            fontSize:    large ? 'clamp(2rem, 3.8vw, 4rem)' : 'clamp(1.4rem, 2.5vw, 2.8rem)',
            letterSpacing: '0.02em',
            textShadow:  '0 1px 16px rgba(0,0,0,0.45)',
          }}
        >
          {model.name}
        </h3>

        {/* Price + arrow */}
        <div className="mt-2 flex items-center justify-between">
          <p
            className="font-display leading-none"
            style={{
              fontSize: large ? 'clamp(1.35rem, 2.4vw, 2.6rem)' : 'clamp(1rem, 1.8vw, 1.9rem)',
              color: GOLD,
            }}
          >
            {model.price}
          </p>
          <span
            className="font-sans text-[11px] text-white/18 transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#D4A843]"
            style={{ letterSpacing: '0.05em' }}
          >
            →
          </span>
        </div>
      </div>

    </motion.a>
  );
}

export default function Models() {
  const reduced            = useReducedMotion();
  const [featured, ...rest] = MODELS;

  return (
    <section
      id="models"
      className="py-14 sm:py-16 lg:py-20"
      style={{ background: '#090909' }}
      aria-labelledby="models-label"
    >
      <div className="section-wrap">

        {/*
          Section divider — editorial magazine chapter marker.
          A hairline rule with the section label centered in it.
          No big heading: the cards speak for themselves.
        */}
        <motion.div
          className="mb-10 flex items-center gap-5 lg:mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
          <span
            id="models-label"
            className="font-sans text-[10px] font-light uppercase tracking-[0.45em]"
            style={{ color: 'rgba(255,255,255,0.28)' }}
          >
            Техника
          </span>
          <div className="h-px flex-1" style={{ background: 'rgba(255,255,255,0.07)' }} />
        </motion.div>

        {/*
          Asymmetric magazine grid:
          ┌──────────────────┬─────────────────┐
          │                  │   Husqvarna     │
          │  KTM 250 EXC-F   ├─────────────────┤
          │  (featured)      │   Pit Pro 140   │
          └──────────────────┴─────────────────┘

          Mobile: all cards stacked vertically.
          Desktop: flex row, left card spans full height.
        */}
        <div className="flex flex-col gap-3 lg:h-[680px] lg:flex-row lg:gap-3.5">

          {/* Featured card — left column, full height */}
          <div className="relative aspect-[2/3] overflow-hidden lg:aspect-auto lg:flex-[1.15]">
            <PosterCard model={featured} idx={0} size="large" reduced={reduced} />
          </div>

          {/* Two regular cards — right column, stacked */}
          <div className="flex flex-col gap-3 lg:flex-[0.85] lg:gap-3.5">
            {rest.map((m, i) => (
              <div key={m.id} className="relative aspect-[3/2] overflow-hidden lg:flex-1 lg:aspect-auto">
                <PosterCard model={m} idx={i + 1} size="regular" reduced={reduced} />
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
