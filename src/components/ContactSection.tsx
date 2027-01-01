import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useI18n } from "@/store/i18n";

export function ContactSection() {
  const { lang } = useI18n();
  const es = lang === "ES";

  return (
    <section
      id="contacto"
      className="bg-gradient-ocean border-y border-border scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 py-20">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            {es ? "Contacto" : "Contact"}
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
            {es ? "Infomar la construimos todos." : "We all build Infomar."}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
            {es
              ? "¿Tienes un negocio, un evento o un dato que falta? Escríbenos."
              : "Have a business, an event or missing information? Write to us."}
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-primary">
                <Phone className="w-4 h-4" />
              </span>
              <a
                href="tel:+56971742698"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-primary to-ocean-deep text-primary-foreground font-semibold text-sm shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                <Phone className="w-3.5 h-3.5" />
                {es ? "Llamar ahora" : "Call now"}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-[#25D366]">
                <MessageCircle className="w-4 h-4" />
              </span>
              <a
                href="https://wa.me/56971742698"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#25D366] text-white font-semibold text-sm shadow-soft hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-primary">
                <Mail className="w-4 h-4" />
              </span>
              <a
                href="mailto:infomar.chile@gmail.com"
                className="inline-flex min-h-10 items-center text-base font-semibold text-primary underline underline-offset-4"
              >
                infomar.chile@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-primary">
                <MapPin className="w-4 h-4" />
              </span>
              <span className="text-muted-foreground">
                {es ? "Costa de Chile" : "Chilean coast"}
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
