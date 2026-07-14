"use client";

import { useRef } from "react";
import { Hand, Zap, Waves, Sparkles, Activity, Wind, LucideIcon } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { servicios } from "@/data/content";

const ICONS: Record<string, LucideIcon> = { Hand, Zap, Waves, Sparkles, Activity, Wind };

export default function Servicios() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section id="servicios" ref={ref} className="bg-crema-2/60 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div data-reveal className="max-w-xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-terracota">
            Nuestros tratamientos
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-tinta md:text-4xl">
            Un centro, todas tus necesidades de piel y cuerpo
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => {
            const Icon = ICONS[s.icono];
            return (
              <div key={s.id} data-reveal className="flex items-center gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-tan-suave">
                  <Icon size={22} className="text-terracota" strokeWidth={1.8} />
                </span>
                <span className="font-display text-base font-medium text-tinta">{s.nombre}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
