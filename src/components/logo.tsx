import { cn } from "@/lib/utils";

/**
 * Marca PROVISÓRIA. Substituir pelo logotipo oficial da Recitrack
 * (SVG) assim que for enviado.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden>
        <circle cx="16" cy="16" r="15" fill="none" stroke="var(--line-strong)" />
        <circle cx="16" cy="16" r="9.5" fill="none" stroke="var(--signal)" strokeOpacity=".45" />
        <path d="M16 7.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 6.5 10.5 6.5 10.5s6.5-5.9 6.5-10.5A6.5 6.5 0 0 0 16 7.5Z" fill="var(--signal)" />
        <circle cx="16" cy="14" r="2.4" fill="var(--signal-ink)" />
      </svg>
      <span className="display text-[1.15rem] leading-none font-semibold tracking-tight">
        Recitrack
        <span className="sr-only"> Rastreamento</span>
      </span>
    </span>
  );
}
