import { Compass, Cloud, MapPin, Megaphone } from "lucide-react";
import { useI18n } from "@/store/i18n";

export function PlatformSection() {
  const { lang } = useI18n();
  const es = lang === "ES";

  const features = [
    {
      icon: Cloud,
      title: es ? "Información en vivo" : "Live information",
      desc: es
        ? "Clima, mareas, viento, UV, salida y puesta de sol actualizados al instante."
        : "Weather, tides, wind, UV, sunrise and sunset updated in real time.",
    },
    {
      icon: MapPin,
      title: es ? "Guía local completa" : "Complete local guide",
      desc: es
        ? "Hospedajes, restaurantes, turismo, eventos y servicios públicos en un solo lugar."
        : "Lodging, restaurants, tourism, events and public services all in one place.",
    },
    {
      icon: Megaphone,
      title: es ? "Espacio para tu negocio" : "Space for your business",
      desc: es
        ? "Llega a miles de turistas con publicidad geolocalizada y de bajo costo."
        : "Reach thousands of tourists with affordable geo-targeted advertising.",
    },
    {
      icon: Compass,
      title: es ? "Costa y montaña" : "Coast and mountain",
      desc: es
        ? "Cobertura especializada para destinos del litoral y la cordillera."
        : "Specialized coverage for coastal and mountain destinations.",
    },
  ];

  return (
    <section id="plataforma" className="container mx-auto px-4 sm:px-6 py-20 scroll-mt-20">
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
          {es ? "Nuestra plataforma" : "Our platform"}
        </span>
        <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
          {es
            ? "Toda la información de tu destino, en un solo lugar."
            : "All the information about your destination, in one place."}
        </h2>
        <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed">
          {es
            ? "INFOMAR conecta a turistas, vecinos y comercios con datos confiables del día a día: el clima, los servicios esenciales y las experiencias locales que hacen único cada lugar."
            : "INFOMAR connects tourists, locals and businesses with reliable day-to-day data: weather, essential services and the local experiences that make every place unique."}
        </p>
      </div>

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-soft transition-all"
          >
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-primary shadow-glow text-primary-foreground">
              <Icon className="w-5 h-5" strokeWidth={2.2} />
            </span>
            <h3 className="mt-4 font-display font-bold text-lg">{title}</h3>
            <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
