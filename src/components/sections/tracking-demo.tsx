import { Suspense } from "react";
import { SectionHeading } from "@/components/section-heading";
import { TrackingDemoPanel } from "@/components/sections/tracking-demo-panel";

export function TrackingDemo() {
  return (
    <section id="demonstracao" aria-labelledby="demo-title" className="relative py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading id="demo-title" eyebrow="Demonstração interativa" title="Veja como é acompanhar um trajeto.">
          Uma simulação de como o rastreamento mostra a posição do veículo, o caminho percorrido e as paradas. A cidade e o
          trajeto são fictícios.
        </SectionHeading>
        {/* Suspense separa a hidratação desta ilha das demais (menos tarefas longas). */}
        <Suspense>
          <TrackingDemoPanel />
        </Suspense>
      </div>
    </section>
  );
}
