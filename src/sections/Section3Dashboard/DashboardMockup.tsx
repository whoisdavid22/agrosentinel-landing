import {
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  Monitor,
  RotateCw,
  Share,
  Plus,
  Copy,
  Grid,
  Sparkles,
} from 'lucide-react';
import Logo from '../../components/Logo';

const STATS = [
  { label: 'ET0 CALCULADO', value: '6.2 mm/día', sub: 'Hargreaves-Samani' },
  { label: 'DÍAS SIN INTERVENCIÓN', value: '3', sub: 'Hasta estrés crítico' },
  { label: 'APERTURA DE VÁLVULA', value: '65%', sub: 'Riego dosificado' },
  { label: 'AGUA AHORRADA', value: '42 L/m²', sub: 'vs. riego convencional' },
];

const CROPS = ['Café', 'Frijol', 'Tomate'];

const HISTORY = [
  { date: '18 ago', crop: 'Café', alert: 'NORMAL', valve: '30%' },
  { date: '19 ago', crop: 'Tomate', alert: 'SEVERO', valve: '80%' },
  { date: '20 ago', crop: 'Frijol', alert: 'NORMAL', valve: '25%' },
  { date: '21 ago', crop: 'Café', alert: 'NORMAL', valve: '35%' },
  { date: '22 ago', crop: 'Tomate', alert: 'SEVERO', valve: '65%' },
];

export default function DashboardMockup() {
  return (
    <div className="rounded-t-2xl overflow-hidden bg-[#1a1a1c] shadow-[0_-20px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10 text-left font-nimbus">
      <div className="bg-[#242427] border-b border-white/5 px-4 py-2.5 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
        </div>
        <PanelLeft className="w-3.5 h-3.5 text-white/40" />
        <ChevronLeft className="w-3.5 h-3.5 text-white/25" />
        <ChevronRight className="w-3.5 h-3.5 text-white/25" />
        <div className="flex-1 flex justify-center">
          <div className="bg-[#1a1a1c] rounded-md px-6 py-1 text-[10px] text-white/60 flex items-center gap-1.5">
            <Monitor className="w-3 h-3" />
            agrosentinel.app
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <RotateCw className="w-3.5 h-3.5 text-white/40" />
          <Share className="w-3.5 h-3.5 text-white/40" />
          <Plus className="w-3.5 h-3.5 text-white/40" />
          <Copy className="w-3.5 h-3.5 text-white/40" />
        </div>
      </div>

      <div className="flex">
        <aside className="w-[22%] border-r border-white/5 bg-[#1e1e21] px-3 py-3.5">
          <div className="flex items-center justify-between mb-4">
            <Logo className="w-4 h-4 text-white/70" />
            <Grid className="w-3.5 h-3.5 text-white/30" />
          </div>

          <div className="flex items-center gap-2 mb-5">
            <div className="w-4 h-4 rounded bg-[#7d2c44] flex items-center justify-center text-white text-[9px] font-bold">
              A
            </div>
            <span className="text-[10px] text-white/80">AgroSentinel</span>
          </div>

          <nav className="flex flex-col gap-2.5 mb-6">
            {['Decisión', 'Válvula 3D', 'Predicciones', 'Mi Historial'].map((item, i) => (
              <span key={item} className={`text-[10px] ${i === 0 ? 'text-white' : 'text-white/60'}`}>
                {item}
              </span>
            ))}
          </nav>

          <div className="text-[9px] text-white/30 uppercase tracking-wider mb-2">Análisis recientes</div>
          <div className="flex flex-col gap-2">
            {['Café · 22 ago', 'Tomate · 21 ago', 'Frijol · 20 ago'].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-[9px] text-white/50">
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'rgba(40,200,64,0.7)' }} />
                {item}
              </div>
            ))}
          </div>
        </aside>

        <main className="flex-1 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#7d2c44] flex items-center justify-center">
                <Logo className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-medium text-white">AgroSentinel</div>
                <div className="text-[10px] text-white/45">Decisión de riego · Finca San Carlos</div>
              </div>
            </div>
            <button
              type="button"
              className="flex items-center gap-1.5 bg-white/[0.06] text-white text-[11px] px-3 py-1.5 rounded-full ring-1 ring-white/10"
            >
              <Sparkles className="w-3 h-3" />
              Analizar
            </button>
          </div>

          <div className="grid grid-cols-4 divide-x divide-white/5 rounded-xl bg-white/[0.03] ring-1 ring-white/5 mb-5">
            {STATS.map((stat) => (
              <div key={stat.label} className="px-3 py-3.5">
                <div className="text-xl font-medium text-white">{stat.value}</div>
                <div className="text-[8px] tracking-wider text-white/35 uppercase mt-1">{stat.label}</div>
                <div className="text-[8px] text-white/25 mt-0.5">{stat.sub}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            {CROPS.map((crop) => (
              <div key={crop} className="rounded-lg bg-white/[0.03] ring-1 ring-white/5 px-3 py-3">
                <div className="text-xs text-white font-medium">{crop}</div>
                <div className="text-[9px] text-white/40 mt-1">Etapa: vegetativo</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg bg-white/[0.03] ring-1 ring-white/5 overflow-hidden">
            <div className="grid grid-cols-4 px-3 py-2 text-[9px] text-white/35 uppercase tracking-wider">
              <span>Fecha</span>
              <span>Cultivo</span>
              <span>Alerta</span>
              <span>Válvula</span>
            </div>
            {HISTORY.map((row) => (
              <div
                key={row.date}
                className="grid grid-cols-4 px-3 py-2 text-[10px] text-white/70 border-t border-white/5"
              >
                <span>{row.date}</span>
                <span>{row.crop}</span>
                <span className={row.alert === 'SEVERO' ? 'text-[#c0392b]/80' : 'text-[#28c840]/80'}>
                  {row.alert}
                </span>
                <span>{row.valve}</span>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
