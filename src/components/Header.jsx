import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT } from '../data/content';
import { TelegramIcon } from './icons/Icons';

const NAV = [
  { href: '#models',  label: 'Техника'  },
  { href: '#contact', label: 'Контакты' },
];

export default function Header() {
  const [open,     setOpen]     = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const cb = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', cb, { passive: true });
    return () => window.removeEventListener('scroll', cb);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 backdrop-blur-xl'
            : 'py-4 lg:py-5'
        }`}
        style={scrolled
          ? { background: 'rgba(5,5,5,0.96)', borderBottom: '1px solid rgba(255,255,255,0.05)' }
          : { background: 'linear-gradient(to bottom, rgba(0,0,0,0.55), transparent)' }
        }
      >
        <div className="section-wrap flex items-center justify-between">

          {/* Logo */}
          <a
            href="#"
            className="font-display text-[1.35rem] tracking-[0.1em] text-white lg:text-[1.5rem]"
            onClick={() => setOpen(false)}
          >
            ENDURO<span style={{ color: '#D4A843' }}>PRO</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Навигация">
            {NAV.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.25em] text-white/45 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Telegram */}
          <a
            href={CONTACT.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta hidden !px-5 !py-2.5 !text-[10px] lg:inline-flex"
          >
            <TelegramIcon />
            Telegram
          </a>

          {/* Mobile burger */}
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Закрыть' : 'Меню'}
          >
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="block h-px w-5 bg-white"
                animate={
                  i === 0 ? (open ? { rotate: 45, y: 6 }    : { rotate: 0, y: 0 })
                : i === 1 ? (open ? { opacity: 0, x: -6 }   : { opacity: 1, x: 0 })
                :            (open ? { rotate: -45, y: -6 }  : { rotate: 0, y: 0 })
                }
                transition={{ duration: 0.22 }}
              />
            ))}
          </button>
        </div>
      </header>

      {/* Mobile fullscreen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mob"
            className="fixed inset-0 z-40 flex flex-col lg:hidden"
            style={{ background: '#050505' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.25 } }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
          >
            {/* Logo row */}
            <div className="section-wrap flex items-center py-4">
              <a
                href="#"
                className="font-display text-[1.35rem] tracking-[0.1em] text-white"
                onClick={() => setOpen(false)}
              >
                ENDURO<span style={{ color: '#D4A843' }}>PRO</span>
              </a>
            </div>

            {/* Nav */}
            <nav className="section-wrap flex flex-1 flex-col justify-center gap-6 pb-16">
              {NAV.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display uppercase text-white"
                  style={{ fontSize: 'clamp(2.8rem, 11vw, 4.5rem)', lineHeight: 0.9 }}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0,   opacity: 1 }}
                  transition={{ delay: 0.04 + i * 0.08, duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.a
                href={CONTACT.telegram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-cta mt-6 w-full justify-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1,  y: 0 }}
                transition={{ delay: 0.28, duration: 0.42 }}
              >
                <TelegramIcon />
                Telegram
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
