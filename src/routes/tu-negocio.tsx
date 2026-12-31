import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { BusinessListing } from "@/components/BusinessListing";
import { FormField, fieldClass } from "@/components/FormField";
import { Header } from "@/components/Header";
import { PlanPicker, planForAd, plans, subscriptionsOpen, type PlanKey } from "@/components/PlanPicker";
import { mission } from "@/data/mission";
import { locationList } from "@/data/locations";
import { trackEvent } from "@/lib/analytics";
import { businessGroups, newCategoryText, openWhatsApp, saveBusinessDraft, useBusinessChoice } from "@/lib/business";
import { I18nProvider, useI18n } from "@/store/i18n";

const NEW_CATEGORY = "nueva";

const goals = [
  { es: "Que vecinos y visitantes encuentren lo que buscan en un solo lugar.", en: "Help locals and visitors find what they need in one place." },
  { es: "Que los negocios de la zona sean fáciles de encontrar.", en: "Make local businesses easy to find." },
  { es: "Que la información sea real y esté al día.", en: "Keep information real and up to date." },
];

const facts = [
  { es: "Estamos comenzando. Hoy cubrimos Cobquecura, Curanipe, Pichilemu y Maitencillo.", en: "We're just getting started. Today we cover Cobquecura, Curanipe, Pichilemu and Maitencillo." },
  { es: "Si no hay una categoría para tu negocio, la creamos.", en: "If there's no category for your business, we'll create one." },
  { es: "Primero conversamos y después decides. No publicamos nada sin tu autorización.", en: "We talk first, then you decide. We don't publish anything without your authorization." },
];

export const Route = createFileRoute("/tu-negocio")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.infomar.cl/tu-negocio" }],
    meta: [
      { title: "Publica con nosotros | INFOMAR" },
      { name: "description", content: "Cuéntanos de qué se trata tu negocio y vemos juntos dónde ponerlo en Infomar." },
      { property: "og:title", content: "Publica con nosotros | INFOMAR" },
      { property: "og:description", content: "Cuéntanos de qué se trata tu negocio y vemos juntos dónde ponerlo en Infomar." },
    ],
  }),
  component: BusinessPage,
});

function BusinessPage() {
  return (
    <I18nProvider>
      <BusinessContent />
    </I18nProvider>
  );
}

function BusinessContent() {
  const { lang, tx } = useI18n();
  const l = (es: string, en: string) => (lang === "EN" ? en : es);
  const { trade, setTrade, locationLabel, setLocationLabel, wantsAd, adKey, adPlace, isSuggestion, setIsSuggestion } = useBusinessChoice();
  const [planKey, setPlanKey] = useState<PlanKey>("categoria");
  const [places, setPlaces] = useState<string[]>([]);
  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  useEffect(() => {
    if (wantsAd) setPlanKey(planForAd(adKey));
  }, [wantsAd, adKey]);

  useEffect(() => setPlaces([locationLabel]), [locationLabel]);

  const selectedPlan = plans.find((item) => item.key === planKey) ?? plans[0];
  const formatPrice = (amount: number) => `$${String(amount).replace(/\B(?=(\d{3})+$)/g, lang === "EN" ? "," : ".")}`;
  const togglePlace = (label: string) =>
    setPlaces((current) =>
      locationList.map((item) => item.label).filter((item) => (item === label ? !current.includes(item) : current.includes(item))),
    );

  // Cada suscripción cubre una localidad; si son varias, se coordina por WhatsApp.
  const canSubscribe = subscriptionsOpen && places.length === 1;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();

    if (isSuggestion) {
      trackEvent("suggestion_contact", { location_name: locationLabel });
      setWhatsappUrl(
        openWhatsApp([
          "Hola, tengo una sugerencia para Infomar.",
          "",
          `Soy: ${value("nombre")}`,
          `Localidad: ${locationLabel}`,
          `Sugerencia: ${value("sugerencia")}`,
        ]),
      );
      return;
    }

    const isNew = trade === NEW_CATEGORY;
    const isAd = planKey !== "categoria";
    // El lugar que tocó vale solo si mantiene el plan de ese aviso.
    const keepsPlace = isAd && planForAd(adKey) === planKey;
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    if (submitter?.value !== "whatsapp") {
      saveBusinessDraft({ nombre: value("nombre"), negocio: value("negocio"), descripcion: value("descripcion"), rubro: isNew ? "Otro" : trade });
      const params = new URLSearchParams({ localidad: locationList.find((item) => item.label === places[0])?.key ?? "" });
      if (isAd) params.set("aviso", (keepsPlace && adKey) || (planKey === "preferente" ? "preferente" : "1"));
      trackEvent("subscription_start", { plan: planKey });
      window.location.href = `/suscribete?${params}`;
      return;
    }

    trackEvent("business_contact", { category_type: isNew ? "new" : "existing" });
    setWhatsappUrl(
      openWhatsApp([
        "Hola, quiero contarles de mi negocio para Infomar.",
        "",
        `Soy: ${value("nombre")}`,
        `Negocio: ${value("negocio")}`,
        `Servicio que ofrece: ${value("descripcion")}`,
        `Categoría: ${isNew ? newCategoryText : trade}`,
        `${places.length > 1 ? "Localidades" : "Localidad"}: ${places.join(", ")}`,
        `Me interesa: ${selectedPlan.name.es}${keepsPlace && adPlace ? ` (junto a ${adPlace})` : ""}, ${selectedPlan.price.es} por localidad`,
        ...(isAd ? ["Incluye aparecer también dentro de mi categoría"] : []),
        `Total: ${formatPrice(selectedPlan.amount * places.length)} al mes, IVA incluido`,
      ]),
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-12 pt-5 sm:px-6">
        <a href="/" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {l("Volver a Infomar", "Back to Infomar")}
        </a>

        <h1 className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
          {l("Conoce Infomar", "Meet Infomar")}
        </h1>
        <p className="mt-3 font-display text-xl font-bold leading-snug text-primary">{l(mission.title.es, mission.title.en)}</p>
        <div className="mt-3 space-y-3 text-base text-foreground/80">
          <p>{l(mission.problem.es, mission.problem.en)}</p>
          <p className="font-bold text-foreground">{l(mission.idea.es, mission.idea.en)}</p>
          <p>{l(mission.purpose.es, mission.purpose.en)}</p>
        </div>

        <h2 className="mt-7 font-display text-lg font-bold text-foreground">{l("Qué queremos lograr", "What we want to achieve")}</h2>
        <ul className="mt-3 space-y-2 text-sm text-foreground/80">
          {goals.map((goal) => (
            <li key={goal.es} className="flex items-start gap-2">
              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
              {l(goal.es, goal.en)}
            </li>
          ))}
        </ul>

        <h2 className="mt-7 font-display text-lg font-bold text-foreground">{l("Lo que necesitas saber", "What you need to know")}</h2>
        <ul className="mt-3 list-disc space-y-2 rounded-2xl border border-border bg-card py-4 pl-8 pr-4 text-sm text-foreground/80 shadow-soft">
          {facts.map((fact) => <li key={fact.es}>{l(fact.es, fact.en)}</li>)}
        </ul>

        <h2 className="mt-7 font-display text-lg font-bold text-foreground">{l("Así se vería tu negocio", "This is how your business would look")}</h2>
        <BusinessListing type={l("Restaurante", "Restaurant")} place={locationLabel} />

        <h2 id="conversemos" className="mt-8 scroll-mt-24 font-display text-lg font-bold text-foreground">{l("Publica con nosotros", "Advertise with us")}</h2>

        <form onSubmit={handleSubmit} onChange={() => setWhatsappUrl(null)} className="mt-4 space-y-4">
          <fieldset>
            <legend className="text-sm font-semibold text-foreground">{l("¿Qué quieres hacer?", "What would you like to do?")}</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {[
                { suggestion: false, label: l("Publicitar mi negocio", "Advertise my business") },
                { suggestion: true, label: l("Hacer una sugerencia", "Make a suggestion") },
              ].map((option) => (
                <label
                  key={String(option.suggestion)}
                  className={`flex min-h-14 cursor-pointer items-center gap-2 rounded-xl border bg-card p-3 text-sm font-semibold transition-colors ${
                    isSuggestion === option.suggestion ? "border-primary ring-1 ring-primary" : "border-border"
                  }`}
                >
                  <input
                    type="radio"
                    name="motivo"
                    checked={isSuggestion === option.suggestion}
                    onChange={() => setIsSuggestion(option.suggestion)}
                    className="size-4 shrink-0 accent-primary"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </fieldset>
          {!isSuggestion && (
            <fieldset>
              <legend className="text-sm font-semibold text-foreground">{l("¿Dónde quieres aparecer?", "Where would you like to appear?")}</legend>
              <PlanPicker value={planKey} onChange={setPlanKey} />
            </fieldset>
          )}
          <FormField label={l("Tu nombre", "Your name")}>
            <input name="nombre" required maxLength={60} autoComplete="name" className={fieldClass} />
          </FormField>
          {isSuggestion ? (
            <FormField label={l("Tu sugerencia", "Your suggestion")}>
              <textarea
                name="sugerencia"
                required
                maxLength={500}
                rows={4}
                placeholder={l("Qué falta, qué está mal o qué te gustaría encontrar", "What's missing, what's wrong or what you'd like to find")}
                className={`${fieldClass} h-auto py-2`}
              />
            </FormField>
          ) : (
            <>
              <FormField label={l("Nombre del negocio", "Business name")}>
                <input name="negocio" required maxLength={80} autoComplete="organization" className={fieldClass} />
              </FormField>
              <FormField label={l("¿Qué servicio ofreces?", "What service do you offer?")}>
                <textarea
                  name="descripcion"
                  required
                  maxLength={500}
                  rows={4}
                  placeholder={l("Cuéntanos qué haces, para quién y en qué horario", "Tell us what you do, for whom and when")}
                  className={`${fieldClass} h-auto py-2`}
                />
              </FormField>
              <FormField label={l("¿En qué categoría queda?", "Which category does it fit in?")}>
                <select name="categoria" required value={trade} onChange={(event) => setTrade(event.target.value)} className={fieldClass}>
                  <option value="" disabled>{l("Elige una opción", "Choose an option")}</option>
                  <option value={NEW_CATEGORY}>{l("No está la mía, crear una nueva", "Mine isn't here, create a new one")}</option>
                  {businessGroups.map((group) => (
                    <option key={group.key} value={group.title}>{tx(group.title)}</option>
                  ))}
                </select>
              </FormField>
              {trade === NEW_CATEGORY && (
                <p role="status" className="rounded-lg bg-primary/5 px-3 py-2 text-sm text-foreground">
                  {l("Creamos una categoría nueva para incluir tu servicio.", "We'll create a new category to include your service.")}
                </p>
              )}
            </>
          )}
          {isSuggestion ? (
            <FormField label={l("Localidad", "Location")}>
              <select name="localidad" required value={locationLabel} onChange={(event) => setLocationLabel(event.target.value)} className={fieldClass}>
                {locationList.map((location) => (
                  <option key={location.key} value={location.label}>{location.label}</option>
                ))}
              </select>
            </FormField>
          ) : (
            <fieldset>
              <legend className="text-sm font-semibold text-foreground">{l("¿En qué localidades quieres aparecer?", "Which towns do you want to appear in?")}</legend>
              <p className="mt-1 text-sm text-foreground/80">{l("El precio es por cada localidad.", "The price is per town.")}</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {locationList.map((location) => (
                  <label
                    key={location.key}
                    className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border bg-card p-3 text-base font-semibold transition-colors ${
                      places.includes(location.label) ? "border-primary ring-1 ring-primary" : "border-border"
                    }`}
                  >
                    <input
                      type="checkbox"
                      name="localidades"
                      value={location.key}
                      required={places.length === 0}
                      checked={places.includes(location.label)}
                      onChange={() => togglePlace(location.label)}
                      className="size-5 shrink-0 accent-primary"
                    />
                    {location.label}
                  </label>
                ))}
              </div>
              {places.length > 0 && (
                <p role="status" data-total className="mt-3 rounded-xl bg-primary/5 px-4 py-3 text-base text-foreground">
                  {places.length > 1 && `${places.length} ${l("localidades", "towns")} × ${formatPrice(selectedPlan.amount)} = `}
                  <strong>
                    Total {formatPrice(selectedPlan.amount * places.length)}
                    {lang === "EN" ? " CLP" : ""} {l("al mes, IVA incluido", "per month, VAT included")}
                  </strong>
                </p>
              )}
            </fieldset>
          )}

          {!isSuggestion && canSubscribe && (
            <button
              type="submit"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-base font-bold text-primary-foreground shadow-lg transition-opacity hover:opacity-90"
            >
              {l("Continuar a la suscripción", "Continue to subscription")}
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          )}
          <button
            type="submit"
            value="whatsapp"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-green-700 px-5 text-base font-bold text-white shadow-lg transition-colors hover:bg-green-800"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            {isSuggestion ? l("Enviar sugerencia por WhatsApp", "Send suggestion on WhatsApp") : canSubscribe ? l("Tengo dudas, conversemos", "I have questions, let's talk") : l("Enviar por WhatsApp", "Send on WhatsApp")}
          </button>
        </form>

        {whatsappUrl && (
          <div role="status" className="mt-5 rounded-2xl border border-green-700/30 bg-green-50 p-4 text-sm text-green-950">
            <p>{l("Se abrió WhatsApp con tu mensaje. Envíalo y te respondemos por ahí.", "WhatsApp opened with your message. Send it and we'll reply there.")}</p>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold underline underline-offset-4">
              {l("¿No se abrió WhatsApp? Toca aquí", "WhatsApp didn't open? Tap here")}
            </a>
          </div>
        )}
      </main>
    </div>
  );
}
