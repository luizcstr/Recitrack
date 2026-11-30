"use client";

import dynamic from "next/dynamic";
import { Crosshair, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { SimEvent, SimState } from "@/components/map/tracking-map";
import { cn } from "@/lib/utils";

const TrackingMap = dynamic(() => import("@/components/map/tracking-map"), { ssr: false });

const DemoHistory = dynamic(() => import("@/components/map/demo-history"), {
  ssr: false,
  loading: () => <p className="mt-3 text-sm text-fg-dim">Aguardando partida</p>,
});

const eventText: Record<SimEvent["kind"], string> = {
  start: "Partida registrada",
  stop: "Veículo parado",
  resume: "Movimento retomado",
  arrive: "Chegada ao destino",
};

export function TrackingDemoPanel() {
  const box = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [recenterKey, setRecenterKey] = useState(0);
  const [state, setState] = useState<SimState>({ progress: 0, moving: false, distanceKm: 0, totalKm: 0 });
  const [events, setEvents] = useState<SimEvent[]>([]);
  const [announce, setAnnounce] = useState("");

  // Carrega o mapa só quando a seção se aproxima da tela (performance).
  useEffect(() => {
    const node = box.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  // Inicia automaticamente, exceto para quem prefere menos movimento.
  const onReady = () => {
    setReady(true);
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  };

  const onEvent = (e: SimEvent) => {
    setEvents((prev) => [e, ...prev].slice(0, 5));
    setAnnounce(eventText[e.kind]);
    if (e.kind === "arrive") setPlaying(false);
  };

  const restart = () => {
    setEvents([]);
    setResetKey((k) => k + 1);
    setPlaying(true);
  };

  const arrived = state.progress >= 1;
  const status = !ready ? "Carregando" : arrived ? "No destino" : state.moving ? "Em movimento" : playing ? "Parado" : "Pausado";

  return (
        <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_20rem]">
          <div
            ref={box}
            role="region"
            aria-label="Mapa com simulação de rastreamento veicular"
            className="relative h-[26rem] overflow-hidden rounded-3xl border border-line bg-[#080c11] sm:h-[32rem] lg:h-[36rem]"
          >
            {inView && (
              <TrackingMap
                playing={playing}
                resetKey={resetKey}
                recenterKey={recenterKey}
                onState={setState}
                onEvent={onEvent}
                onReady={onReady}
              />
            )}
            {!ready && (
              <div className="absolute inset-0 grid place-items-center bg-grid [background-size:32px_32px]">
                <span className="font-mono text-sm text-fg-dim">Carregando mapa…</span>
              </div>
            )}
            <span className="pointer-events-none absolute left-4 top-4 rounded-full border border-amber/40 bg-ink/80 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-amber backdrop-blur">
              Simulação ilustrativa
            </span>
          </div>

          <aside aria-label="Painel do veículo" className="flex flex-col rounded-3xl border border-line bg-panel p-6">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest text-fg-dim">Veículo demo</p>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[0.7rem]",
                  state.moving ? "bg-signal/15 text-signal" : "bg-white/5 text-fg-muted",
                )}
              >
                <span className={cn("size-1.5 rounded-full", state.moving ? "bg-signal" : "bg-fg-dim")} />
                {status}
              </span>
            </div>

            <p className="mt-6 text-sm text-fg-muted">Trajeto percorrido</p>
            <div
              className="mt-2 h-2 overflow-hidden rounded-full bg-white/5"
              role="progressbar"
              aria-label="Progresso do trajeto simulado"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(state.progress * 100)}
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-signal-deep to-signal transition-[width] duration-150"
                style={{ width: `${state.progress * 100}%` }}
              />
            </div>
            <p className="mt-2 font-mono text-sm tabular-nums text-fg">
              {state.distanceKm.toFixed(1).replace(".", ",")} <span className="text-fg-dim">/ {state.totalKm.toFixed(1).replace(".", ",")} km</span>
            </p>

            <div className="mt-6 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => (arrived ? restart() : setPlaying((p) => !p))}
                disabled={!ready}
                className="col-span-3 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-signal font-medium text-signal-ink transition hover:bg-[#5ff7bf] disabled:opacity-50"
              >
                {arrived ? <RotateCcw className="size-4" aria-hidden /> : playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
                {arrived ? "Repetir trajeto" : playing ? "Pausar simulação" : "Iniciar simulação"}
              </button>
              <button
                type="button"
                onClick={restart}
                disabled={!ready}
                className="col-span-1 inline-flex h-10 items-center justify-center rounded-full border border-line-strong text-fg-muted transition hover:text-fg disabled:opacity-50"
                aria-label="Reiniciar trajeto"
                title="Reiniciar trajeto"
              >
                <RotateCcw className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => setRecenterKey((k) => k + 1)}
                disabled={!ready}
                className="col-span-2 inline-flex h-10 items-center justify-center gap-2 rounded-full border border-line-strong text-sm text-fg-muted transition hover:text-fg disabled:opacity-50"
              >
                <Crosshair className="size-4" aria-hidden /> Centralizar
              </button>
            </div>

            <div className="mt-8 flex-1">
              <p className="text-sm text-fg-muted">Histórico</p>
              <DemoHistory events={events} />
            </div>
            <p className="sr-only" aria-live="polite">
              {announce}
            </p>
            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-fg-dim">
              Demonstração visual. Os recursos disponíveis no serviço da Recitrack são informados no atendimento.
            </p>
          </aside>
        </div>

  );
}
