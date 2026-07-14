"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { empresa, whatsappUrl } from "@/data/content";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section ref={ref} className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-6">
        <div data-reveal>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-terracota">
            Dermatología + estética
          </p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-tinta md:text-6xl">
            Cuidamos tu piel,
            <br />
            <span className="font-serif-drama italic font-normal text-terracota">mejoramos</span> tu bienestar
          </h1>
          <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-tinta/70 md:text-lg">
            Tratamientos dermatológicos y estéticos con tecnología avanzada y atención
            personalizada, en Temuco.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={whatsappUrl()}
              className="inline-flex items-center gap-2 rounded-full bg-tinta px-7 py-3.5 text-sm font-semibold text-crema transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              Agenda tu hora
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
            <span className="text-sm text-tinta/60">{empresa.direccion}</span>
          </div>
        </div>

        <div data-reveal className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-tan-suave">
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1000&q=80&auto=format&fit=crop"
              alt="Tratamiento facial en NR Estetic Derma"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-3xl bg-crema-2 px-6 py-5 shadow-[0_10px_40px_rgba(0,0,0,0.1)] sm:block">
            <p className="font-serif-drama text-2xl italic text-terracota">6</p>
            <p className="text-xs font-medium text-tinta/60">tratamientos especializados</p>
          </div>
        </div>
      </div>
    </section>
  );
}
