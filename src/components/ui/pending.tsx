import { cn } from "@/lib/utils";

/**
 * Marca visual de conteúdo ainda não confirmado pela Recitrack.
 * Deve desaparecer do site antes da publicação (veja `npm run check:content`).
 */
export function Pending({ className, label = "A confirmar" }: { className?: string; label?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-sm border border-dashed border-amber/60 bg-amber/10 px-1.5 py-0.5 font-mono text-[0.65rem] font-medium uppercase tracking-wider text-amber",
        className,
      )}
      title="Conteúdo a confirmar com a Recitrack antes da publicação"
    >
      {label}
    </span>
  );
}
