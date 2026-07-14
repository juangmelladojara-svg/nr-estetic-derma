export const empresa = {
  nombre: "NR Estetic Derma",
  eslogan: "Cuidamos tu piel, mejoramos tu bienestar",
  direccion: "Barcelona #01660, Temuco",
  whatsapp: "56900000000", // placeholder — reemplazar por el número real
};

export const whatsappUrl = (mensaje = "Hola, quiero agendar una hora en NR Estetic Derma") =>
  `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensaje)}`;

export const servicios = [
  {
    id: "masoterapia",
    nombre: "Masoterapia",
    icono: "Hand",
  },
  {
    id: "depilacion-laser",
    nombre: "Depilación láser",
    icono: "Zap",
  },
  {
    id: "presoterapia",
    nombre: "Presoterapia",
    icono: "Waves",
  },
  {
    id: "limpieza-facial",
    nombre: "Limpieza facial profunda",
    icono: "Sparkles",
  },
  {
    id: "rehab-musculo",
    nombre: "Rehabilitación músculo esquelética",
    icono: "Activity",
  },
  {
    id: "rehab-respiratoria",
    nombre: "Rehabilitación respiratoria",
    icono: "Wind",
  },
];

export const valores = [
  { nombre: "Profesionales calificados", icono: "ShieldCheck" },
  { nombre: "Tecnología avanzada", icono: "FlaskConical" },
  { nombre: "Atención personalizada", icono: "Heart" },
];
