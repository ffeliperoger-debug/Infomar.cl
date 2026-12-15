import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useI18n } from "@/store/i18n";

export function ContactSection() {
  const { lang } = useI18n();
  const es = lang === "ES";
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success(es ? "Mensaje enviado. ¡Gracias!" : "Message sent. Thanks!");
    }, 700);
  };

  return (
    <section
      id="contacto"
      className="bg-gradient-ocean border-y border-border scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-primary font-semibold">
            {es ? "Contacto" : "Contact"}
          </span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
            {es ? "Conversemos sobre tu destino." : "Let's talk about your destination."}
          </h2>
          <p className="mt-4 text-muted-foreground text-base sm:text-lg leading-relaxed max-w-lg">
            {es
              ? "¿Tienes un negocio, alojamiento o evento? Súmate a INFOMAR o cuéntanos cómo podemos ayudarte."
              : "Run a business, lodging or event? Join INFOMAR or tell us how we can help."}
          </p>

          <ul className="mt-8 space-y-4 text-sm">
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-primary">
                <Mail className="w-4 h-4" />
              </span>
              <a href="mailto:hola@infomar.cl" className="hover:text-primary transition-colors">
                hola@infomar.cl
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid place-items-center w-10 h-10 rounded-xl bg-card border border-border text-primary">
                <Phone className="w-4 h-4" />
              </span>
              <a
                href="tel:+56900000000"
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
                href="https://wa.me/56900000000"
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
                <MapPin className="w-4 h-4" />
              </span>
              <span className="text-muted-foreground">
                {es ? "Costa y Montaña, Chile" : "Coast & Mountain, Chile"}
              </span>
            </li>
          </ul>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-soft"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {es ? "Nombre" : "Name"}
              </label>
              <Input required name="name" className="mt-1.5" placeholder={es ? "Tu nombre" : "Your name"} />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Email
              </label>
              <Input required type="email" name="email" className="mt-1.5" placeholder="tu@correo.cl" />
            </div>
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {es ? "Asunto" : "Subject"}
            </label>
            <Input name="subject" className="mt-1.5" placeholder={es ? "¿De qué se trata?" : "What's it about?"} />
          </div>
          <div className="mt-4">
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {es ? "Mensaje" : "Message"}
            </label>
            <Textarea
              required
              name="message"
              rows={5}
              className="mt-1.5"
              placeholder={es ? "Cuéntanos en qué te podemos ayudar..." : "Tell us how we can help..."}
            />
          </div>
          <Button
            type="submit"
            disabled={sending}
            className="mt-6 w-full sm:w-auto bg-gradient-primary border-0 shadow-soft hover:shadow-glow"
          >
            <Send className="w-4 h-4 mr-2" />
            {sending ? (es ? "Enviando..." : "Sending...") : es ? "Enviar mensaje" : "Send message"}
          </Button>
        </form>
      </div>
    </section>
  );
}
