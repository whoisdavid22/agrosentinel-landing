import { useEffect, useRef, useState } from 'react';
import { Droplet } from 'lucide-react';
import RevealLayer from './RevealLayer';

const BG_IMAGE_1 = 'https://images.unsplash.com/photo-1747122450139-6363248ec01f?auto=format&fit=crop&w=2200&q=80';
const BG_IMAGE_2 = 'https://images.unsplash.com/photo-1782087972248-82af30050866?auto=format&fit=crop&w=2200&q=80';

const NAV_ITEMS = [
  { label: 'Percibir', id: 'percibir' },
  { label: 'Decidir', id: 'decidir' },
  { label: 'Actuar', id: 'actuar' },
  { label: 'Ciencia', id: 'ciencia' },
  { label: 'Equipo', id: 'equipo' },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Section2Reveal() {
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef<number | undefined>(undefined);
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const loop = () => {
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;
      setCursorPos({ x: smooth.current.x, y: smooth.current.y });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white tracking-[-0.02em]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <section id="decidir" className="relative w-full overflow-hidden h-screen bg-black" style={{ height: '100dvh' }}>
        <div
          className="hero-anim hero-zoom absolute inset-0 z-10 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url(${BG_IMAGE_1})` }}
        />

        <RevealLayer image={BG_IMAGE_2} cursorX={cursorPos.x} cursorY={cursorPos.y} />

        <nav className="absolute top-0 left-0 right-0 z-[100] flex items-center justify-between p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Droplet size={26} className="text-white" strokeWidth={1.5} />
            <span className="text-white text-2xl font-playfair italic">AgroSentinel</span>
          </div>

          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-2 py-2 items-center gap-1">
            {NAV_ITEMS.map((item, i) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  i === 1 ? 'text-white bg-white/10' : 'text-white/80 hover:bg-white/20 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <a
            href="https://github.com/whoisdavid22/whoisdavid22.github.io"
            target="_blank"
            rel="noreferrer"
            className="hidden md:block bg-white text-gray-900 text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100"
          >
            Ver en GitHub
          </a>
        </nav>

        <div className="absolute top-[14%] left-0 right-0 z-50 flex flex-col items-center text-center px-5 pointer-events-none">
          <h1 className="text-white leading-[0.95]">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal"
              style={{ letterSpacing: '-0.05em', animationDelay: '0.25s' }}
            >
              Donde el ojo humano
            </span>
            <span
              className="block font-normal text-5xl sm:text-7xl md:text-8xl -mt-1 hero-anim hero-reveal"
              style={{ letterSpacing: '-0.08em', animationDelay: '0.42s' }}
            >
              no llega a tiempo
            </span>
          </h1>
        </div>

        <div
          className="hero-anim hero-fade hidden sm:block absolute bottom-14 left-10 md:left-14 max-w-[260px] z-50"
          style={{ animationDelay: '0.7s' }}
        >
          <p className="text-sm text-white/80 leading-relaxed">
            Cada punto de estrés hídrico que no se detecta a tiempo puede significar semanas de
            recuperación perdidas — o una cosecha completa.
          </p>
        </div>

        <div
          className="hero-anim hero-fade absolute bottom-10 sm:bottom-24 left-5 right-5 sm:left-auto sm:right-10 md:right-14 max-w-full sm:max-w-[260px] flex flex-col items-start gap-4 sm:gap-5 z-50"
          style={{ animationDelay: '0.85s' }}
        >
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
            AgroSentinel compara constantemente el estado real del cultivo contra lo que debería
            ser, usando la misma ciencia agronómica que un ingeniero de campo, pero las 24 horas
            del día.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('actuar')}
            className="bg-[#7d2c44] hover:bg-[#5e2033] text-white text-sm font-medium px-7 py-3 rounded-full transition-all hover:scale-[1.03] active:scale-95 hover:shadow-lg hover:shadow-[#7d2c44]/30"
          >
            Descubre cómo
          </button>
        </div>
      </section>
    </div>
  );
}
