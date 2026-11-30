/**
 * Ilustração do hero: mapa abstrato com um veículo percorrendo uma rota.
 * 100% SVG/CSS para não pesar no carregamento (LCP).
 */
const ROUTE = "M70 360 C 130 360, 150 300, 210 290 S 300 250, 320 190 S 400 120, 470 130";

export function HeroRadar() {
  return (
    <div className="relative mx-auto w-full max-w-[34rem]" aria-hidden>
      <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-line bg-ink-2 shadow-[0_40px_120px_-40px_rgb(53_240_168/0.25)]">
        <svg viewBox="0 0 540 540" className="absolute inset-0 size-full">
          <defs>
            <radialGradient id="hr-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--signal)" stopOpacity=".18" />
              <stop offset="100%" stopColor="var(--signal)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hr-sweep" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--signal)" stopOpacity="0" />
              <stop offset="100%" stopColor="var(--signal)" stopOpacity=".22" />
            </linearGradient>
            <linearGradient id="hr-route" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--signal)" stopOpacity=".15" />
              <stop offset="100%" stopColor="var(--signal)" />
            </linearGradient>
          </defs>

          {/* quarteirões */}
          <g fill="#0f171f" stroke="var(--line)">
            <rect x="20" y="20" width="150" height="110" rx="10" />
            <rect x="190" y="20" width="120" height="70" rx="10" />
            <rect x="330" y="20" width="190" height="80" rx="10" />
            <rect x="20" y="150" width="90" height="130" rx="10" />
            <rect x="130" y="110" width="140" height="150" rx="10" />
            <rect x="350" y="160" width="170" height="120" rx="10" />
            <rect x="20" y="400" width="200" height="120" rx="10" />
            <rect x="240" y="320" width="120" height="200" rx="10" />
            <rect x="380" y="300" width="140" height="90" rx="10" />
            <rect x="380" y="410" width="140" height="110" rx="10" />
          </g>
          {/* rio */}
          <path d="M-10 300 C 60 320, 90 380, 160 380 S 230 330, 230 300" fill="none" stroke="#12324a" strokeWidth="18" strokeLinecap="round" opacity=".7" />

          <circle cx="270" cy="270" r="260" fill="url(#hr-glow)" />
          {[80, 150, 220].map((r) => (
            <circle key={r} cx="270" cy="270" r={r} fill="none" stroke="var(--signal)" strokeOpacity=".12" strokeDasharray="2 6" />
          ))}
          <g className="radar-sweep" style={{ transformOrigin: "270px 270px" }}>
            <path d="M270 270 L 270 10 A 260 260 0 0 1 494 140 Z" fill="url(#hr-sweep)" />
          </g>

          {/* rota */}
          <path d={ROUTE} fill="none" stroke="var(--line-strong)" strokeWidth="10" strokeLinecap="round" />
          <path d={ROUTE} fill="none" stroke="url(#hr-route)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="70" cy="360" r="6" fill="var(--ink)" stroke="var(--fg-dim)" strokeWidth="2" />
          <circle cx="470" cy="130" r="7" fill="var(--ink)" stroke="var(--signal)" strokeWidth="2.5" />

          {/* veículo */}
          <g>
            <circle r="22" fill="var(--signal)" opacity=".15">
              <animate attributeName="r" values="12;26;12" dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle r="9" fill="var(--signal)" stroke="var(--ink)" strokeWidth="3" />
            <animateMotion dur="9s" repeatCount="indefinite" path={ROUTE} rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="linear" />
          </g>
        </svg>

        {/* cartão de telemetria ilustrativo */}
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-line bg-ink/80 p-4 backdrop-blur-md sm:right-auto sm:w-64">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.7rem] uppercase tracking-widest text-fg-dim">Veículo</span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-signal/15 px-2 py-0.5 font-mono text-[0.65rem] text-signal">
              <span className="size-1.5 rounded-full bg-signal" /> em movimento
            </span>
          </div>
          <p className="mt-2 font-display text-lg font-semibold">Seu carro</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-signal-deep to-signal" />
          </div>
          <p className="mt-2 font-mono text-[0.7rem] text-fg-dim">Localização atualizada · ilustração</p>
        </div>
      </div>
    </div>
  );
}
