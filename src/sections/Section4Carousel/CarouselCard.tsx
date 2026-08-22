import type { FeatureCard } from './featureCards';

interface CarouselCardProps {
  card: FeatureCard;
  angle: number;
  radius: number;
  isFront: boolean;
  onSelect: () => void;
}

const THICKNESS_LAYERS = [-1.47, -0.735, 0, 0.735, 1.47];

export default function CarouselCard({ card, angle, radius, isFront, onSelect }: CarouselCardProps) {
  const Icon = card.icon;

  return (
    <div
      className="absolute top-1/2 left-1/2 w-[300px] h-[186px] sm:w-[340px] sm:h-[212px] -ml-[150px] -mt-[93px] sm:-ml-[170px] sm:-mt-[106px] cursor-pointer"
      style={{
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        transformStyle: 'preserve-3d',
      }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`Ver detalle: ${card.title}`}
    >
      {THICKNESS_LAYERS.map((z, i) => (
        <div
          key={i}
          className="absolute inset-0 rounded-2xl"
          style={{
            transform: `translateZ(${z}px)`,
            background: i === 2 ? undefined : `linear-gradient(135deg, ${card.color}15, #08050688)`,
            opacity: i === 2 ? 0 : 0.6,
          }}
        />
      ))}

      {/* Front face */}
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden ring-1 ring-white/10 p-5 sm:p-6 flex flex-col justify-between"
        style={{
          background: `linear-gradient(135deg, ${card.color}22, #11090dee), #000`,
          transform: 'translateZ(1.47px)',
          boxShadow: isFront ? `0 30px 80px -20px ${card.color}55` : '0 10px 30px rgba(0,0,0,0.5)',
        }}
      >
        <div className="flex items-start justify-between">
          <Icon size={44} strokeWidth={1.4} className="text-white" />
          <span className="font-garamond italic text-white/90 text-base sm:text-lg">AgroSentinel</span>
        </div>

        <div>
          <div className="text-white font-medium text-sm sm:text-base mb-1 line-clamp-2">{card.title}</div>
          <div className="text-white/70 text-[10px] sm:text-[11px] leading-snug line-clamp-2">{card.subtitle}</div>
        </div>

        <svg
          className="absolute -bottom-4 -right-4 w-24 h-24 opacity-40"
          viewBox="0 0 100 100"
          aria-hidden="true"
        >
          <circle cx="55" cy="45" r="30" fill="none" stroke={card.color} strokeWidth="1.5" />
          <circle cx="70" cy="60" r="30" fill="none" stroke={card.color} strokeWidth="1.5" />
        </svg>
      </div>

      {/* Back face */}
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden ring-1 ring-white/10"
        style={{
          transform: 'translateZ(-1.47px) rotateY(180deg)',
          background: `linear-gradient(135deg, ${card.color}22, #11090dee), #000`,
        }}
      >
        <div className="absolute inset-0" style={{ filter: 'blur(16px)' }}>
          <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${card.color}33, #050505)` }} />
        </div>
        <div className="absolute top-6 left-0 right-0 h-8 bg-black/60" />
        <div className="absolute bottom-4 left-5 sm:left-6 font-jetbrains text-white/85 text-[10px] sm:text-[11px] leading-relaxed">
          <div>{card.backStat1}</div>
          <div>{card.backStat2}</div>
        </div>
      </div>
    </div>
  );
}
