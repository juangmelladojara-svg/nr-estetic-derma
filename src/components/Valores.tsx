"use client";

import { useRef } from "react";
import { ShieldCheck, FlaskConical, Heart, LucideIcon } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { valores } from "@/data/content";

const ICONS: Record<string, LucideIcon> = { ShieldCheck, FlaskConical, Heart };

export default function Valores() {
  const ref = useRef<HTMLElement>(null);
  useScrollReveal(ref);

  return (
    <section ref={ref} className="py-16 md:py-20">
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 px-4 sm:grid-cols-3 lg:px-6">
        {valores.map((v) => {
          const Icon = ICONS[v.icono];
          return (
            <div key={v.nombre} data-reveal className="flex flex-col items-center gap-3 text-center">
              <Icon size={26} className="text-terracota" strokeWidth={1.6} />
              <p className="text-sm font-medium text-tinta/80">{v.nombre}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
