"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { CircleStop, Flag, MapPin, Navigation } from "lucide-react";
import type { SimEvent } from "@/components/map/tracking-map";

export const eventLabel: Record<SimEvent["kind"], { text: string; icon: typeof Flag }> = {
  start: { text: "Partida registrada", icon: Navigation },
  stop: { text: "Veículo parado", icon: CircleStop },
  resume: { text: "Movimento retomado", icon: Navigation },
  arrive: { text: "Chegada ao destino", icon: Flag },
};

const fmtTime = (t: number) =>
  new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

/** Linha do tempo de eventos da simulação, animada com Motion. */
export default function DemoHistory({ events }: { events: SimEvent[] }) {
  const reduce = useReducedMotion();
  return (
    <LazyMotion features={domAnimation} strict>
      <ul className="mt-3 space-y-3">
        {events.length === 0 && (
          <li className="flex items-center gap-3 text-sm text-fg-dim">
            <MapPin className="size-4" aria-hidden /> Aguardando partida
          </li>
        )}
        <AnimatePresence initial={false}>
          {events.map((e) => {
            const L = eventLabel[e.kind];
            return (
              <m.li
                key={`${e.kind}-${e.at}`}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex items-center gap-3 text-sm"
              >
                <span className="grid size-7 place-items-center rounded-full border border-line-strong text-signal">
                  <L.icon className="size-3.5" aria-hidden />
                </span>
                <span className="flex-1 text-fg">{L.text}</span>
                <time className="font-mono text-xs tabular-nums text-fg-dim" dateTime={new Date(e.at).toISOString()}>
                  {fmtTime(e.at)}
                </time>
              </m.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </LazyMotion>
  );
}
