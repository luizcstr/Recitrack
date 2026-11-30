import { Suspense } from "react";
import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { HowItWorks } from "@/components/sections/how-it-works";
import { TrackingDemo } from "@/components/sections/tracking-demo";
import { Plans } from "@/components/sections/plans";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { Footer } from "@/components/sections/footer";
import { FloatingWhatsapp } from "@/components/floating-whatsapp";
import { JsonLd } from "@/components/json-ld";
import { faqJsonLd, localBusinessJsonLd } from "@/lib/json-ld";

export default function Home() {
  return (
    <>
      <Suspense>
        <Header />
      </Suspense>
      <main id="conteudo">
        <Hero />
        <Services />
        <HowItWorks />
        <TrackingDemo />
        <Plans />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsapp />
      <JsonLd data={localBusinessJsonLd()} />
      <JsonLd data={faqJsonLd()} />
    </>
  );
}
