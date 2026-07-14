"use client";

import { useRef } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { empresa, whatsappUrl } from "@/data/content";

export default function CtaUbicacion() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section ref={ref} className="bg-tinta py-20 text-crema md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center lg:px-6">
        <div data-reveal className="flex items-center gap-2 text-sm text-crema/70">
          <MapPin size={16} className="text-terracota" strokeWidth={2} />
          {empresa.direccion}
        </div>
        <h2 data-reveal className="max-w-2xl font-display text-3xl font-semibold tracking-tight md:text-4xl">
          Agenda tu hora y vive la experiencia {empresa.nombre.split(" ")[0]}
        </h2>
        <a
          data-reveal
          href={whatsappUrl()}
          className="inline-flex items-center gap-2 rounded-full bg-crema px-8 py-4 text-sm font-semibold text-tinta transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          Agenda tu hora
          <ArrowRight size={16} strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}
