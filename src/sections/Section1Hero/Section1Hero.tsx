import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from '../../components/Logo';
import StaggeredFade from './StaggeredFade';
import heroBg from '../../assets/san-carlos/hero-farmland-aerial.webp';

const NAV_LINKS = [
  { label: 'Problema', href: '#decidir' },
  { label: 'Cómo funciona', href: '#actuar' },
  { label: 'Ciencia', href: '#ciencia' },
  { label: 'Demo', href: '#equipo' },
];

const DEMO_URL = 'https://whoisdavid22.github.io/agrosentinel/';

export default function Section1Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="percibir" className="relative w-full h-screen overflow-hidden bg-[#010101]">
      <div
        className="hero-ken-burns absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" aria-hidden="true" />

      <nav className="relative z-20 flex items-center justify-between md:justify-center gap-10 px-5 sm:px-8 py-6">
        <div className="text-white uppercase font-light tracking-[0.25em] sm:tracking-[0.3em] text-sm sm:text-base">
          AgroSentinel
        </div>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 uppercase tracking-[0.2em] text-xs hover:text-white transition-colors duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="md:hidden text-white"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="mobile-menu-glass fixed top-16 left-4 right-4 z-50 md:hidden rounded-2xl py-8 flex flex-col items-center gap-5"
          >
            {NAV_LINKS.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + index * 0.06 }}
                className="text-white/90 uppercase tracking-[0.25em] font-light hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col items-center text-center px-5 sm:px-8 pt-12 sm:pt-16 md:pt-24 h-full justify-center -mt-16">
        <div className="flex items-center gap-3 mb-6 text-white/70">
          <Logo className="w-5 h-5" />
        </div>

        <h1 className="font-garamond font-normal text-white leading-[1.08] tracking-tight mb-6 sm:mb-8 text-4xl sm:text-6xl md:text-8xl lg:text-9xl">
          <StaggeredFade text="PERCIBE LA TIERRA" className="block" />
          <StaggeredFade text="DECIDE POR EL AGUA" className="block" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-white/70 font-light leading-relaxed max-w-xs sm:max-w-md mb-8 sm:mb-10 text-sm sm:text-base lg:text-lg"
        >
          Un agente de inteligencia artificial que monitorea el estrés hídrico de cultivos en San
          Carlos, y decide cuándo regar antes de que sea tarde.
        </motion.p>

        <motion.a
          href={DEMO_URL}
          target="_blank"
          rel="noreferrer"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.0 }}
          className="liquid-glass rounded-full text-white/90 uppercase tracking-[0.18em] sm:tracking-[0.2em] px-7 sm:px-10 py-3.5 sm:py-4 text-xs sm:text-sm"
        >
          Ver la demo en vivo
        </motion.a>
      </div>
    </section>
  );
}
