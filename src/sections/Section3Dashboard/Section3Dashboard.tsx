import { useState } from 'react';
import { ChevronDown, Menu, X, Droplets } from 'lucide-react';
import Logo from '../../components/Logo';
import ScaledDashboard from './ScaledDashboard';
import DashboardMockup from './DashboardMockup';
import fieldBg from '../../assets/san-carlos/volcan-arenal-1.webp';

const DEMO_URL = 'https://whoisdavid22.github.io/agrosentinel/';
const REPO_URL = 'https://github.com/whoisdavid22/whoisdavid22.github.io';

type NavLink = { label: string; id: string } | { label: string; href: string };

const NAV_LINKS: NavLink[] = [
  { label: 'Metodología', id: 'ciencia' },
  { label: 'Equipo', id: 'equipo' },
  { label: 'Noticias', href: REPO_URL },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Section3Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      id="actuar"
      className="relative min-h-[100svh] overflow-hidden bg-cover bg-center flex flex-col font-nimbus"
      style={{ backgroundImage: `url(${fieldBg})` }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/70 to-white/40" aria-hidden="true" />

      <div
        className="absolute bottom-0 left-0 right-0 h-24 z-10 pointer-events-none select-none"
        style={{ background: 'linear-gradient(to top, rgba(34,58,20,0.55), rgba(34,58,20,0))' }}
        aria-hidden="true"
      />

      <nav className="animate-fade-down relative z-20 flex items-center justify-between px-5 sm:px-8 lg:px-10 py-4 sm:py-5">
        <div className="flex items-center gap-2 text-gray-900">
          <Logo className="w-5 h-5 sm:w-6 sm:h-6" />
          <span className="font-medium">AgroSentinel</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            type="button"
            onClick={() => scrollToSection('ciencia')}
            className="flex items-center gap-1 text-[13px] text-gray-700 hover:text-gray-900"
          >
            Metodología
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          {NAV_LINKS.slice(1).map((link) =>
            'href' in link ? (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-gray-700 hover:text-gray-900"
              >
                {link.label}
              </a>
            ) : (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="text-[13px] text-gray-700 hover:text-gray-900"
              >
                {link.label}
              </button>
            ),
          )}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-block bg-gray-900 text-white text-[13px] font-medium px-4 sm:px-5 py-2 rounded-full hover:bg-gray-800"
          >
            Probar ahora
          </a>
          <button
            type="button"
            className="md:hidden w-9 h-9 rounded-full text-gray-900 hover:bg-gray-900/10 flex items-center justify-center"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="animate-fade-up absolute left-4 right-4 top-full rounded-2xl bg-white/80 backdrop-blur-xl ring-1 ring-gray-200 px-5 py-3 md:hidden">
            {NAV_LINKS.map((link) =>
              'href' in link ? (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-left text-[15px] text-gray-700 hover:text-gray-900 border-b border-gray-200 last:border-b-0 py-2.5"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    scrollToSection(link.id);
                    setMenuOpen(false);
                  }}
                  className="block w-full text-left text-[15px] text-gray-700 hover:text-gray-900 border-b border-gray-200 last:border-b-0 py-2.5"
                >
                  {link.label}
                </button>
              ),
            )}
          </div>
        )}
      </nav>

      <div className="flex-1 min-h-8 sm:min-h-12 lg:min-h-16 shrink-0" />

      <div className="relative z-20 text-center px-5">
        <h1 className="text-gray-900 font-normal leading-[1.05] tracking-tight text-[40px] min-[400px]:text-[44px] sm:text-6xl lg:text-7xl xl:text-[80px]">
          <span className="block animate-fade-up">Ciencia real.</span>
          <span className="block animate-fade-up" style={{ animationDelay: '100ms' }}>
            Decisiones autónomas.
          </span>
        </h1>

        <div className="animate-fade-up mt-5 sm:mt-6 w-full max-w-xl mx-auto" style={{ animationDelay: '220ms' }}>
          <div className="flex items-center gap-3 rounded-full bg-white/60 backdrop-blur-md ring-1 ring-gray-200 pl-5 pr-1.5 py-1.5">
            <input
              disabled
              type="text"
              placeholder="NDVI, humedad del suelo, etapa fenológica..."
              className="flex-1 bg-transparent text-sm sm:text-base text-gray-900 placeholder-gray-500 outline-none py-2"
            />
            <button
              type="button"
              disabled
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gray-900 text-white hover:scale-105 active:scale-95 transition-transform shrink-0 flex items-center justify-center"
            >
              <Droplets className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            </button>
          </div>
        </div>

        <p
          className="animate-fade-up mt-4 sm:mt-5 text-gray-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-md mx-auto"
          style={{ animationDelay: '340ms' }}
        >
          Cada decisión de riego se calcula primero con la metodología FAO-56, y luego Claude
          razona sobre esos datos ya validados — nunca al revés.
        </p>

        <div
          className="animate-fade-up mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-3"
          style={{ animationDelay: '460ms' }}
        >
          <a
            href={DEMO_URL}
            target="_blank"
            rel="noreferrer"
            className="bg-gray-900 text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-gray-800 hover:shadow-lg transition-all"
          >
            Probar el dashboard
          </a>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="text-gray-700 text-sm font-medium px-6 py-2.5 rounded-full ring-1 ring-gray-300 hover:bg-gray-100 transition-colors"
          >
            Ver el código
          </a>
        </div>
      </div>

      <div className="flex-1 min-h-10 sm:min-h-12 lg:min-h-16 shrink-0" />

      <div
        className="animate-hero-rise relative z-0 w-[92%] sm:w-[84%] lg:w-[72%] max-w-4xl mx-auto shrink-0 -mb-10 sm:-mb-20 lg:-mb-32"
        style={{ animationDelay: '620ms' }}
      >
        <ScaledDashboard>
          <DashboardMockup />
        </ScaledDashboard>
      </div>
    </section>
  );
}
