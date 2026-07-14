import { empresa } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#0f0d0a] py-8 text-crema/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 text-center text-xs lg:px-6">
        <span>
          © {new Date().getFullYear()} {empresa.nombre} · {empresa.direccion}
        </span>
        <span>Prototipo hecho por TAMP</span>
      </div>
    </footer>
  );
}
