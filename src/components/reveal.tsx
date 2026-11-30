import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Entrada discreta ao rolar a página, feita só com CSS (scroll-driven
 * animations): zero JavaScript, sem custo de hidratação. Em navegadores sem
 * suporte o conteúdo aparece normalmente. Respeita "reduzir movimento".
 */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={cn("reveal", className)} style={delay ? ({ "--reveal-delay": `${delay * 100}%` } as React.CSSProperties) : undefined}>
      {children}
    </div>
  );
}
