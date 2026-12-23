import { Users, MapPin, Building2 } from "lucide-react";
import { useI18n } from "@/store/i18n";
import coastBg from "@/assets/quienes-somos-coast.jpg";

export function QuienesSomosSection() {
  const { lang } = useI18n();
  const es = lang === "ES";

  const pillars = [
    {
      icon: Users,
      title: es ? "Visitantes" : "Visitors",
      desc: es
        ? "Información confiable para planificar y disfrutar cada destino."
        : "Reliable information to plan and enjoy every destination.",
    },
    {
      icon: MapPin,
      title: es ? "Comunidad" : "Community",
      desc: es
        ? "Datos de utilidad pública al servicio de vecinos y residentes."
        : "Public utility data serving neighbors and residents.",
    },
    {
      icon: Building2,
      title: es ? "Negocios locales" : "Local businesses",
      desc: es
        ? "Visibilidad real para comercios, servicios y emprendimientos."
        : "Real visibility for shops, services and local ventures.",
    },
  ];

  return (
    <section id="quienes-somos" className="relative scroll-mt-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={coastBg}
          alt={es ? "Costa al atardecer" : "Coast at sunset"}
          loading="lazy"
          width={1920}
          height={1080}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/70 to-background/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 py-24 sm:py-32">
        <div className="max-w-3xl">
          <span className="text-xs uppercase tracking-[0.25em] text-primary font-semibold">
            {es ? "¿Quiénes somos?" : "Who we are"}
          </span>
          <h2 className="mt-4 font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
            {es ? (
              <>
                Información que <span className="text-primary">conecta</span> territorio,
                comunidad y visitantes.
              </>
            ) : (
              <>
                Information that <span className="text-primary">connects</span> territory,
                community and visitors.
              </>
            )}
          </h2>
          <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-foreground/85">
            <p>
              {es
                ? "INFOMAR es una plataforma de información turística y utilidad pública, creada para acercar a quienes visitan, habitan y trabajan en los destinos de la costa de Chile. Reunimos en un solo lugar el clima, las mareas, los servicios esenciales, la agenda local y la oferta de cada territorio."
                : "INFOMAR is a tourism and public utility information platform, created to bring together visitors, residents and businesses in destinations along the Chilean coast. We gather weather, tides, essential services, local agenda and the offerings of each territory in one single place."}
            </p>
            <p>
              {es
                ? "Nuestro propósito es conectar a los visitantes con experiencias auténticas, entregar a la comunidad herramientas claras de información cotidiana y dar visibilidad a los negocios locales que dan vida a cada lugar."
                : "Our purpose is to connect visitors with authentic experiences, provide the community with clear everyday information tools, and give visibility to the local businesses that bring each place to life."}
            </p>
          </div>
        </div>

        <div className="mt-14 grid sm:grid-cols-3 gap-5 max-w-5xl">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/60 bg-card/70 backdrop-blur-md p-6 hover:border-primary/50 hover:shadow-soft transition-all"
            >
              <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-primary shadow-glow text-primary-foreground">
                <Icon className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <h3 className="mt-4 font-display font-bold text-lg">{title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
