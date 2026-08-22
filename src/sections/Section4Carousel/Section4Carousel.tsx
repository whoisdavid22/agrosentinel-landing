import { useEffect, useRef, useState } from 'react';
import CarouselCard from './CarouselCard';
import { FEATURE_CARDS } from './featureCards';

const cardCount = FEATURE_CARDS.length;
const STEP = 360 / cardCount;
const RADIUS = 460;
const BASE_SPEED = 0.045; // deg/frame
const DWELL_STRENGTH = 0.92;

function normalize(angle: number) {
  const a = angle % 360;
  return a < 0 ? a + 360 : a;
}

export default function Section4Carousel() {
  const sceneWrapRef = useRef<HTMLDivElement>(null);
  const rotationRef = useRef(0);
  const tiltTarget = useRef({ x: 0, y: 0 });
  const tiltSmooth = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | undefined>(undefined);
  const reducedMotion = useRef(false);

  const [rotation, setRotation] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [frontIndex, setFrontIndex] = useState(0);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleMouseMove = (e: MouseEvent) => {
      const wrap = sceneWrapRef.current;
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      tiltTarget.current = {
        x: Math.max(-1, Math.min(1, -relY)) * 8,
        y: Math.max(-1, Math.min(1, relX)) * 14,
      };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const loop = () => {
      if (!reducedMotion.current) {
        const angleInStep = normalize(rotationRef.current) % STEP;
        const distFromCenter = Math.abs(angleInStep - STEP / 2) / (STEP / 2);
        const dwell = 1 - DWELL_STRENGTH * Math.pow(1 - distFromCenter, 3);
        rotationRef.current += BASE_SPEED * dwell;
        setRotation(rotationRef.current);

        const nearestIndex = Math.round(normalize(-rotationRef.current) / STEP) % cardCount;
        setFrontIndex(((nearestIndex % cardCount) + cardCount) % cardCount);
      }

      tiltSmooth.current.x += (tiltTarget.current.x - tiltSmooth.current.x) * 0.08;
      tiltSmooth.current.y += (tiltTarget.current.y - tiltSmooth.current.y) * 0.08;
      setTilt({ x: tiltSmooth.current.x, y: tiltSmooth.current.y });

      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const scrollToDetail = (index: number) => {
    document.getElementById(`feature-detail-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="ciencia" className="relative w-full bg-black py-24 sm:py-32 overflow-hidden">
      <div className="text-center mb-16 px-5">
        <h2 className="font-garamond text-white text-3xl sm:text-5xl mb-3">Dentro del dashboard</h2>
        <p className="text-white/60 text-sm sm:text-base max-w-md mx-auto">
          Seis funcionalidades reales del sistema, no un mockup — así decide AgroSentinel.
        </p>
      </div>

      <div
        ref={sceneWrapRef}
        className="relative mx-auto"
        style={{ height: 340, perspective: 1350 }}
      >
        <div
          className="absolute top-1/2 left-1/2"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate(-50%, -50%) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateY(${rotation}deg)`,
            }}
          >
            {FEATURE_CARDS.map((card, i) => (
              <CarouselCard
                key={card.title}
                card={card}
                angle={i * STEP}
                radius={RADIUS}
                isFront={i === frontIndex}
                onSelect={() => scrollToDetail(i)}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-24 sm:mt-32 max-w-4xl mx-auto px-5 grid sm:grid-cols-2 gap-6">
        {FEATURE_CARDS.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              id={`feature-detail-${i}`}
              className="rounded-2xl p-6 ring-1 ring-white/10"
              style={{ background: `linear-gradient(135deg, ${card.color}18, #0a0a0a)` }}
            >
              <Icon size={28} strokeWidth={1.4} className="text-white mb-3" />
              <h3 className="text-white font-medium mb-1">{card.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed mb-3">{card.subtitle}</p>
              <div className="font-jetbrains text-white/70 text-[11px] flex gap-4">
                <span>{card.backStat1}</span>
                <span>{card.backStat2}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
