"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <div
        className={`flex w-full max-w-3xl items-center justify-between rounded-full px-5 py-3 transition-all duration-300 ${
          scrolled ? "bg-crema-2/90 shadow-[0_1px_20px_rgba(0,0,0,0.08)] backdrop-blur" : "bg-transparent"
        }`}
      >
        <span className="font-display text-sm font-semibold tracking-[0.15em] text-tinta">
          NR <span className="font-normal text-terracota">ESTETIC DERMA</span>
        </span>
        <a
          href={whatsappUrl()}
          className="inline-flex items-center gap-2 rounded-full bg-tinta px-4 py-2 text-xs font-semibold text-crema transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          <MessageCircle size={14} strokeWidth={2.4} />
          Agenda tu hora
        </a>
      </div>
    </header>
  );
}
