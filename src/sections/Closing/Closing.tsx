const DEMO_URL = 'https://whoisdavid22.github.io/agrosentinel/';

export default function Closing() {
  return (
    <section id="equipo" className="relative w-full bg-black py-24 sm:py-32 px-5 text-center">
      <p className="text-white/50 text-xs uppercase tracking-[0.25em] mb-4">
        Intel InNow Technology Fest 2026 · VI edición
      </p>
      <p className="text-white/40 text-xs max-w-md mx-auto mb-10 leading-relaxed">
        Intel Costa Rica · CEDES Don Bosco · HHC-COVAO
      </p>

      <h2 className="font-garamond text-white text-3xl sm:text-5xl mb-6">Un proyecto de estudiantes</h2>
      <p className="text-white/60 text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
        AgroSentinel nace de la agricultura real de San Carlos, Alajuela — construido para
        demostrar que la inteligencia artificial puede razonar sobre ciencia agronómica real, no
        reemplazarla.
      </p>

      <a
        href={DEMO_URL}
        target="_blank"
        rel="noreferrer"
        className="liquid-glass inline-block rounded-full text-white uppercase tracking-[0.2em] px-10 py-4 text-sm"
      >
        Ver la demo en vivo
      </a>
    </section>
  );
}
