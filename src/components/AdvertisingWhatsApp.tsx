import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowLeft, BriefcaseBusiness, ChevronRight, Lightbulb, Star, Store, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { advertiseEvent, type AdvertiseRequest } from "@/lib/advertise";
import { adSpots, spotBackground, spotPlace, type AdSpot } from "@/data/adSpots";
import { trackEvent } from "@/lib/analytics";
import { businessGroups, whatsAppLink } from "@/lib/business";
import { useI18n } from "@/store/i18n";
import { useLocation } from "@/store/location";

/** Motivos para escribir a Infomar. Cada uno abre WhatsApp con su mensaje ya escrito. */
const options = [
  {
    key: "business",
    icon: Store,
    color: "from-sky-500 to-blue-700",
    title: { es: "Publicitar mi negocio", en: "Advertise my business" },
    detail: { es: "Aparece en la guía de tu localidad", en: "Appear in your town's guide" },
    message: {
      es: ["Hola, quiero publicitar mi negocio en Infomar.", "", "Mi negocio es: ", "Localidad: "],
      en: ["Hello, I'd like to advertise my business on Infomar.", "", "My business is: ", "Town: "],
    },
  },
  {
    key: "job",
    icon: BriefcaseBusiness,
    color: "from-amber-500 to-orange-700",
    title: { es: "Publicar un trabajo", en: "Post a job" },
    detail: { es: "Gratis, para quien busca trabajadores", en: "Free, for anyone looking to hire" },
    message: {
      es: ["Hola, quiero publicar un trabajo en Infomar.", "", "Trabajo: ", "Localidad: ", "Horario: ", "Teléfono de contacto: "],
      en: ["Hello, I'd like to post a job on Infomar.", "", "Job: ", "Town: ", "Schedule: ", "Contact phone: "],
    },
  },
  {
    key: "suggestion",
    icon: Lightbulb,
    color: "from-emerald-500 to-green-700",
    title: { es: "Enviar una sugerencia", en: "Send a suggestion" },
    detail: { es: "Ayúdanos a mejorar la guía", en: "Help us improve the guide" },
    message: {
      es: ["Hola, tengo una sugerencia para Infomar.", "", "Localidad: ", "Mi sugerencia es: "],
      en: ["Hello, I have a suggestion for Infomar.", "", "Town: ", "My suggestion is: "],
    },
  },
];

/** Avisos que se pagan en Mercado Pago, con su enlace. Valores por localidad. */
const adPlans = [
  {
    key: "categoria",
    name: { es: "Aviso en tu categoría", en: "Ad in your category" },
    detail: { es: "Con teléfono, dirección, horario y fotos", en: "With phone, address, opening hours and photos" },
    price: "$6.990",
    tax: "$1.328",
    total: "$8.318",
    link: "https://mpago.la/1oibk1o",
  },
  {
    key: "preferente",
    name: { es: "Aviso grande, mejor ubicación", en: "Large ad, best spot" },
    detail: { es: "Espacios 1 y 2: los primeros avisos que ve la persona al recorrer la guía.", en: "Spaces 1 and 2: the first ads people see as they browse the guide." },
    price: "$29.990",
    tax: "$5.698",
    total: "$35.688",
    link: "https://mpago.la/2gtvBfF",
  },
  {
    key: "entre-categorias",
    name: { es: "Aviso grande", en: "Large ad" },
    detail: { es: `Espacios 3 al ${adSpots.length}: el mismo aviso grande, ubicado más abajo en la guía.`, en: `Spaces 3 to ${adSpots.length}: the same large ad, further down the guide.` },
    price: "$19.990",
    tax: "$3.798",
    total: "$23.788",
    link: "https://mpago.la/1tcsb2q",
  },
];

/** El proceso completo, para que la persona sepa qué pasa después de pagar. */
const steps = [
  { es: "Elige tu categoría y paga en Mercado Pago.", en: "Choose your category and pay on Mercado Pago." },
  {
    es: "Vuelve aquí y envíanos por WhatsApp el comprobante, tus datos, tu logo y tus fotos.",
    en: "Come back here and send us the receipt, your details, logo and photos on WhatsApp.",
  },
  {
    es: "Preparamos tu aviso, te lo mostramos y lo publicamos.",
    en: "We prepare your ad, show it to you and publish it.",
  },
];

/** El mismo proceso cuando la persona todavía no ha elegido su aviso. */
const fullSteps = [
  { es: "Elige la categoría de tu negocio.", en: "Choose your business category." },
  {
    es: "Elige tu aviso: en tu categoría o un aviso grande. Si es grande, elige también su ubicación.",
    en: "Choose your ad: in your category or a large ad. For a large ad, also choose its location.",
  },
  { es: "Paga la suscripción mensual en Mercado Pago.", en: "Pay the monthly subscription on Mercado Pago." },
  ...steps.slice(1),
];

/** Qué pasa cuando el negocio ya se suscribió. */
const afterSteps = [
  {
    es: "Nos envías tus datos por WhatsApp y nos indicas si necesitas boleta o factura. La factura se envía después.",
    en: "You send us your details on WhatsApp and tell us whether you need a receipt (boleta) or an invoice (factura). Invoices are sent later.",
  },
  {
    es: "Revisamos tu pago y tus datos. Si falta algo, te escribimos por WhatsApp.",
    en: "We check your payment and details. If anything is missing, we message you on WhatsApp.",
  },
  {
    es: "Preparamos tu aviso y te lo mostramos por WhatsApp.",
    en: "We prepare your ad and show it to you on WhatsApp.",
  },
  { es: "Cuando lo apruebas, lo publicamos en la guía.", en: "Once you approve it, we publish it in the guide." },
  {
    es: "Tu aviso sigue publicado mientras tu suscripción esté activa. El cobro es automático cada mes.",
    en: "Your ad stays published while your subscription is active. You're charged automatically each month.",
  },
  {
    es: "Puedes cancelar cuando quieras y no se te cobran más meses.",
    en: "You can cancel at any time and won't be charged for further months.",
  },
];

/** Para los negocios que no calzan en ninguna categoría. */
const otherCategory = { es: "No está: creamos una nueva", en: "Not listed: we'll create it" };

/** Datos que el negocio envía por WhatsApp después de pagar. */
const paidMessage = {
  es: (plan: string, town: string, category: string, spot?: string) => [
    "Hola, ya pagué mi aviso en Infomar.",
    "",
    `Aviso: ${plan}`,
    `Categoría: ${category}`,
    ...(spot ? [`Lugar: ${spot}`] : []),
    `Localidad: ${town}`,
    "Nombre del negocio: ",
    "Persona de contacto: ",
    "Dirección: ",
    "Horario: ",
    "Qué ofrezco: ",
    "Teléfono, WhatsApp y redes: ",
    "Boleta o factura: ",
    "Si es factura, RUT, razón social y giro: ",
    "",
    "Adjunto el comprobante, mi logo y fotos (5 si es comida o alojamiento, 3 en otros rubros). Autorizo a Infomar a publicarlos.",
  ],
  en: (plan: string, town: string, category: string, spot?: string) => [
    "Hello, I've paid for my ad on Infomar.",
    "",
    `Ad: ${plan}`,
    `Category: ${category}`,
    ...(spot ? [`Spot: ${spot}`] : []),
    `Town: ${town}`,
    "Business name: ",
    "Contact person: ",
    "Address: ",
    "Opening hours: ",
    "What I offer: ",
    "Phone, WhatsApp and social media: ",
    "Receipt (boleta) or invoice (factura): ",
    "If invoice, RUT, company name and line of business: ",
    "",
    "I'm attaching the receipt, my logo and photos (5 for food or lodging, 3 for other businesses). I authorise Infomar to publish them.",
  ],
};

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .79.8-2.93-.2-.32A8.2 8.2 0 1 1 12 20.2Zm4.7-6.1c-.26-.13-1.5-.74-1.74-.82-.23-.09-.4-.13-.57.13-.17.25-.66.82-.8.99-.15.17-.3.19-.55.06-.25-.12-1.07-.4-2.04-1.26-.75-.67-1.26-1.5-1.4-1.75-.15-.25-.02-.39.1-.52.12-.11.26-.29.39-.44.12-.15.17-.25.25-.42.08-.17.04-.32-.02-.44-.06-.13-.57-1.38-.79-1.88-.2-.5-.41-.43-.57-.44h-.49c-.17 0-.44.06-.67.32s-.89.87-.89 2.11.91 2.45 1.04 2.62c.12.17 1.78 2.72 4.32 3.82.6.26 1.07.42 1.44.53.6.19 1.15.16 1.59.1.48-.08 1.5-.62 1.72-1.21.21-.59.21-1.1.15-1.21-.07-.11-.24-.17-.49-.3Z" />
  </svg>
);

function AfterSubscribing() {
  const { lang } = useI18n();
  return (
    <section className="mt-5 rounded-2xl border border-border bg-background p-4">
      <h3 className="text-lg font-bold leading-snug text-foreground">
        {lang === "ES" ? "Después de suscribirte" : "After you subscribe"}
      </h3>
      <ol className="mt-3 space-y-2.5">
        {afterSteps.map((step, index) => (
          <li key={step.es} className="flex items-start gap-2.5 text-base leading-snug text-foreground">
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full bg-green-700 text-sm font-bold text-white"
            >
              {index + 1}
            </span>
            {lang === "ES" ? step.es : step.en}
          </li>
        ))}
      </ol>
    </section>
  );
}

/** El aviso grande tal como se ve en la guía: mismo color, número y lugar. */
function SpotPreview({ spot }: { spot: AdSpot }) {
  const { lang, tx } = useI18n();
  const es = lang === "ES";
  return (
    <div className={`rounded-2xl bg-gradient-to-br ${spotBackground(spot)} p-5 text-white shadow-elegant`}>
      <p className="text-base font-bold">
        {es ? `Aviso grande · Espacio ${spot.number} de ${adSpots.length}` : `Large ad · Space ${spot.number} of ${adSpots.length}`}
      </p>
      <p className="mt-2 font-display text-2xl font-extrabold leading-tight">
        {es ? "Tu negocio aquí," : "Your business here,"} {spotPlace(spot, lang, tx)}
      </p>
      {spot.plan === "preferente" && (
        <p className="mt-2 flex items-center gap-1.5 text-base font-bold">
          <Star className="size-4 shrink-0 fill-current" aria-hidden="true" />
          {es ? "Mejor ubicación: uno de los 2 primeros" : "Best spot: one of the first 2"}
        </p>
      )}
    </div>
  );
}

/** Cómo se reparten los avisos grandes en la guía y cuánto vale cada grupo. */
function LargeAdsGuide() {
  const { lang } = useI18n();
  const es = lang === "ES";
  const groups = adPlans.flatMap((plan) => {
    const numbers = adSpots.filter((spot) => spot.plan === plan.key).map((spot) => spot.number);
    return numbers.length ? [{ plan, first: numbers[0], last: numbers[numbers.length - 1] }] : [];
  });
  return (
    <section className="mt-5 rounded-2xl border border-border bg-background p-4">
      <h3 className="text-lg font-bold leading-snug text-foreground">
        {es ? "Distribución de los avisos grandes" : "How the large ads are arranged"}
      </h3>
      <p className="mt-1 text-base leading-snug text-foreground">
        {es
          ? `Cada 3 categorías de servicios hay un aviso publicitario, y los últimos van al final de la guía. En total son ${adSpots.length} espacios, con dos valores según su ubicación:`
          : `There is one ad after every 3 service categories, and the last ones are at the end of the guide. There are ${adSpots.length} spaces in total, with two prices depending on location:`}
      </p>
      <ul className="mt-3 space-y-3">
        {groups.map(({ plan, first, last }) => (
          <li key={plan.key} className="border-t border-border pt-3 text-base leading-snug text-foreground">
            <strong className="block">
              {es ? `Espacios ${first} ${last - first === 1 ? "y" : "al"} ${last}` : `Spaces ${first} ${last - first === 1 ? "and" : "to"} ${last}`}
              {plan.key === "preferente" && (es ? " · Mejor ubicación" : " · Best spot")}
            </strong>
            {plan.price} + {es ? "IVA" : "VAT"} {plan.tax}
            <span className="block">
              Total: {plan.total} {es ? "al mes" : "per month"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function AdvertisingWhatsApp() {
  const { lang, tx } = useI18n();
  const [open, setOpen] = useState(false);
  const [showPlans, setShowPlans] = useState(false);
  /** La bienvenida va solo en la primera pantalla que ve la persona. */
  const [welcome, setWelcome] = useState(true);
  const [chosen, setChosen] = useState<string | null>(null);
  const l = <T,>(text: { es: T; en: T }) => (lang === "ES" ? text.es : text.en);
  const { location } = useLocation();
  const [request, setRequest] = useState<AdvertiseRequest>({});
  const chosenPlan = adPlans.find((plan) => plan.key === chosen);
  // Si la persona tocó un aviso, se muestra solo ese para que pague sin volver a elegir.
  const visiblePlans = request.plan ? adPlans.filter((plan) => plan.key === request.plan) : adPlans;

  /** Espacio elegido en cada aviso grande. Parte por el que la persona tocó, o por el primero. */
  const [spots, setSpots] = useState<Record<string, number>>({});
  const spotsFor = (key: string) => adSpots.filter((spot) => spot.plan === key);
  const spotFor = (key: string) => spotsFor(key).find((spot) => spot.number === spots[key]) ?? spotsFor(key)[0];
  const chosenSpot = chosen ? spotFor(chosen) : undefined;
  const chosenPlace = chosenSpot
    ? `${l({ es: "espacio", en: "space" })} ${chosenSpot.number}, ${spotPlace(chosenSpot, lang, tx)}`
    : undefined;

  /** Categoría del negocio. Si partió desde un ejemplo, ya se sabe. */
  const [category, setCategory] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const newCategoryRef = useRef<HTMLInputElement>(null);
  const [categoryMissing, setCategoryMissing] = useState(false);
  const categoryRef = useRef<HTMLSelectElement>(null);
  const isNewCategory = !request.place && category === otherCategory.es;
  const newCategoryName = newCategory.trim();
  const chosenCategory = isNewCategory
    ? newCategoryName && `${l({ es: "nueva", en: "new" })}, ${newCategoryName}`
    : tx(request.place ?? category);

  /** El aviso grande que la persona tocó en la guía: es el que está comprando. */
  const boughtSpot = request.plan ? adSpots.find((spot) => spot.number === request.spot) : undefined;
  const boughtPlan = boughtSpot && adPlans.find((plan) => plan.key === boughtSpot.plan);

  const categoryField = (
    <>
      {request.place ? (
        <p className="mb-4 text-base text-foreground">
          {l({ es: "Tu categoría:", en: "Your category:" })} <strong>{tx(request.place)}</strong>
        </p>
      ) : (
        <label className="mb-4 block text-lg font-bold text-foreground">
          {boughtSpot
            ? l({ es: "Selecciona la categoría de tu servicio:", en: "Select the category of your service:" })
            : l({ es: "¿En qué categoría va tu negocio?", en: "Which category is your business in?" })}
          <select
            ref={categoryRef}
            value={category}
            aria-invalid={categoryMissing}
            onChange={(event) => {
              setCategory(event.target.value);
              setCategoryMissing(false);
            }}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-card px-3 text-base font-normal text-foreground ${
              categoryMissing ? "border-red-600 ring-1 ring-red-600" : "border-border"
            }`}
          >
            <option value="">{l({ es: "Elige tu categoría", en: "Choose your category" })}</option>
            {businessGroups.map((group) => (
              <option key={group.key} value={group.title}>
                {tx(group.title)}
              </option>
            ))}
            <option value={otherCategory.es}>{l(otherCategory)}</option>
          </select>
          {categoryMissing && !isNewCategory && (
            <span role="alert" className="mt-1.5 block text-base font-semibold text-red-700">
              {l({ es: "Elige tu categoría para poder pagar.", en: "Choose your category before paying." })}
            </span>
          )}
        </label>
      )}
      {isNewCategory && (
        <label className="mb-4 block text-base font-semibold text-foreground">
          {l({ es: "Escribe tu rubro y creamos la categoría:", en: "Tell us your trade and we'll create the category:" })}
          <input
            ref={newCategoryRef}
            value={newCategory}
            maxLength={60}
            aria-invalid={categoryMissing}
            onChange={(event) => {
              setNewCategory(event.target.value);
              setCategoryMissing(false);
            }}
            className={`mt-1.5 block min-h-12 w-full rounded-xl border bg-card px-3 text-base font-normal text-foreground ${
              categoryMissing ? "border-red-600 ring-1 ring-red-600" : "border-border"
            }`}
          />
          {categoryMissing && (
            <span role="alert" className="mt-1.5 block text-base font-semibold text-red-700">
              {l({ es: "Escribe tu rubro para poder pagar.", en: "Enter your trade before paying." })}
            </span>
          )}
        </label>
      )}
    </>
  );

  const payLink = (plan: (typeof adPlans)[number]) => (
    <a
      href={plan.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        if (!chosenCategory) {
          event.preventDefault();
          setCategoryMissing(true);
          const field = isNewCategory ? newCategoryRef.current : categoryRef.current;
          field?.focus({ preventScroll: true });
          field?.scrollIntoView({ block: "center" });
          return;
        }
        trackEvent("advertising_click", { action_type: `pay_${plan.key}` });
        setChosen(plan.key);
      }}
      className="mt-3 flex min-h-12 items-center justify-center rounded-xl bg-primary px-4 text-base font-bold text-primary-foreground"
    >
      {l({ es: "Pagar", en: "Pay" })} {plan.total} {l({ es: "al mes", en: "per month" })}
    </a>
  );

  const otherLinks = (
    <>
      {request.plan && (
        <button
          type="button"
          onClick={() => {
            setRequest({ ...request, plan: undefined });
            setWelcome(false);
          }}
          className="mt-3 flex min-h-12 w-full items-center justify-center rounded-xl border border-border bg-background px-4 text-base font-semibold text-foreground"
        >
          {l({ es: "Ver los otros avisos", en: "See the other ads" })}
        </button>
      )}
      <a
        href={whatsAppLink(l(options[0].message))}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("advertising_click", { action_type: "whatsapp_business" })}
        className="mt-2 flex min-h-11 items-center justify-center text-base font-semibold text-primary"
      >
        {l({ es: "Tengo una pregunta", en: "I have a question" })}
      </a>
    </>
  );

  const showAds = (next: AdvertiseRequest) => {
    setRequest(next);
    setSpots(next.plan && next.spot ? { [next.plan]: next.spot } : {});
    setChosen(null);
    setCategory("");
    setNewCategory("");
    setCategoryMissing(false);
    setShowPlans(true);
  };

  useEffect(() => {
    const onAdvertise = (event: Event) => {
      event.preventDefault();
      showAds((event as CustomEvent<AdvertiseRequest>).detail);
      setWelcome(true);
      setOpen(true);
    };
    window.addEventListener(advertiseEvent, onAdvertise);
    return () => window.removeEventListener(advertiseEvent, onAdvertise);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setShowPlans(false);
          setWelcome(true);
          setOpen(true);
        }}
        aria-haspopup="dialog"
        className="fixed right-4 z-30 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-green-700 px-3 py-1 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-green-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 sm:right-6"
        style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <WhatsAppIcon className="size-4 shrink-0" />
        {l({ es: "Anuncia tu negocio aquí", en: "Advertise your business here" })}
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[86dvh] w-[calc(100%-1.5rem)] max-w-md gap-0 overflow-y-auto rounded-3xl border-0 bg-card p-5 [&>button:last-child]:hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={l({ es: "Cerrar", en: "Close" })}
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-full border border-border bg-background shadow-soft"
          >
            <X className="size-5" />
          </button>
          {welcome && !chosenPlan && !boughtSpot && (
            <div className="mb-5">
              <p className="pr-14 font-display text-2xl font-extrabold leading-tight text-foreground">
                {l({ es: "¡Te damos la bienvenida a Infomar!", en: "Welcome to Infomar!" })}
              </p>
              <p className="mt-2 text-base leading-snug text-foreground">
                {l({
                  es: "Nuestra plataforma está en su etapa inicial. Actualizamos sus contenidos y optimizamos sus funciones de manera continua.",
                  en: "Our platform is in its initial stage. We continuously update its content and optimise its features.",
                })}
              </p>
            </div>
          )}
          <DialogTitle className="pr-14 font-display text-2xl font-extrabold leading-tight text-foreground">
            {!showPlans
              ? l({ es: "¿En qué te ayudamos?", en: "How can we help?" })
              : chosenPlan
                ? l({ es: "Último paso", en: "Last step" })
                : boughtSpot
                  ? l({ es: "Estás comprando este aviso", en: "You're buying this ad" })
                  : request.plan
                  ? l({ es: "Publica tu negocio", en: "Publish your business" })
                  : l({ es: "Elige tu aviso", en: "Choose your ad" })}
          </DialogTitle>
          <DialogDescription className="mt-1 flex items-center gap-1.5 pr-14 text-base text-foreground/75">
            {!showPlans ? (
              <>
                <WhatsAppIcon className="size-4 shrink-0 text-green-700" />
                {l({ es: "Te atendemos por WhatsApp", en: "We'll help you on WhatsApp" })}
              </>
            ) : chosenPlan ? (
              l({ es: "Cuando termines de pagar, envíanos tus datos", en: "Once you've paid, send us your details" })
            ) : (
              l({
                es: `En ${location.label}. Suscripción mensual en Mercado Pago`,
                en: `In ${location.label}. Monthly subscription on Mercado Pago`,
              })
            )}
          </DialogDescription>

          {showPlans && chosenPlan ? (
            <div className="mt-5">
              <a
                href={whatsAppLink(paidMessage[lang === "ES" ? "es" : "en"](l(chosenPlan.name), location.label, chosenCategory, chosenPlace))}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("advertising_click", { action_type: "whatsapp_paid" })}
                className="flex min-h-14 items-center justify-center gap-2 rounded-xl bg-green-700 px-4 text-lg font-bold text-white"
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                {l({ es: "Ya pagué, enviar mis datos", en: "I've paid, send my details" })}
              </a>
              <p className="mt-3 text-base text-foreground/75">
                {l({
                  es: "Se abre WhatsApp con el mensaje listo. Completa tus datos y agrega el comprobante, tu logo y tus fotos.",
                  en: "WhatsApp opens with the message ready. Fill in your details and add the receipt, your logo and photos.",
                })}
              </p>
              <a
                href={chosenPlan.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center rounded-xl border border-border bg-background px-4 text-base font-semibold text-foreground"
              >
                {l({ es: "Abrir el pago de nuevo", en: "Open the payment again" })}
              </a>
              <AfterSubscribing />
              <button
                type="button"
                onClick={() => setChosen(null)}
                className="mt-2 flex min-h-11 w-full items-center justify-center gap-1.5 text-base font-semibold text-primary"
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
                {l({ es: "Volver", en: "Back" })}
              </button>
            </div>
          ) : showPlans && boughtSpot && boughtPlan ? (
            <div className="mt-4">
              <SpotPreview spot={boughtSpot} />
              <p className="mt-4 text-lg text-foreground">
                <strong>{l({ es: "Valor mensual:", en: "Monthly price:" })}</strong> {boughtPlan.price} + {l({ es: "IVA", en: "VAT" })} {boughtPlan.tax}
              </p>
              <p className="mb-2 text-lg text-foreground">
                <strong>{l({ es: "Total:", en: "Total:" })} {boughtPlan.total} {l({ es: "al mes", en: "per month" })}</strong>
              </p>
              <p className="text-base text-foreground">
                {l({
                  es: "Este espacio queda reservado de forma exclusiva para tu negocio mientras tu suscripción esté activa.",
                  en: "This space is reserved exclusively for your business while your subscription is active.",
                })}
              </p>
              <section className="mb-4 mt-5 border-t border-border pt-4">
                <h3 className="text-lg font-bold leading-snug text-foreground">
                  {l({ es: "Tu compra también incluye", en: "Your purchase also includes" })}
                </h3>
                <p className="mb-3 mt-1 text-base text-foreground">
                  {l({
                    es: "La publicación de tu negocio en la categoría del servicio que prestas, sin costo adicional.",
                    en: "A listing for your business in the category of the service you provide, at no extra cost.",
                  })}
                </p>
                {categoryField}
              </section>
              {payLink(boughtPlan)}
              <LargeAdsGuide />
              <AfterSubscribing />
              {otherLinks}
            </div>
          ) : showPlans ? (
            <div className="mt-4">
              <h3 className="mb-2 text-lg font-bold leading-snug text-foreground">
                {l({ es: "Proceso para publicar tu negocio", en: "How to publish your business" })}
              </h3>
              <ol className="mb-5 space-y-2">
                {(request.plan ? steps : fullSteps).map((step, index) => (
                  <li key={step.es} className="flex items-start gap-2.5 text-base leading-snug text-foreground">
                    <span
                      aria-hidden="true"
                      className="grid size-6 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
                    >
                      {index + 1}
                    </span>
                    {l(step)}
                  </li>
                ))}
              </ol>
              {categoryField}
              <ul className="space-y-3">
                {visiblePlans.map((plan) => {
                  const spot = spotFor(plan.key);
                  return (
                    <Fragment key={plan.key}>
                      {plan.key === "preferente" && visiblePlans.length > 1 && (
                        <li className="pt-4">
                          <h3 className="font-display text-xl font-extrabold leading-tight text-foreground">
                            {l({ es: "Avisos grandes", en: "Large ads" })}
                          </h3>
                          <p className="mt-1 text-base leading-snug text-foreground">
                            {l({
                              es: `Son anuncios destacados que se ven al recorrer la página, sin entrar a una categoría. Hay uno cada 3 categorías de servicios y los últimos van al final de la guía. Son ${adSpots.length} espacios y cada uno es de un solo negocio.`,
                              en: `These are featured ads, visible while browsing the page without opening a category. There is one after every 3 service categories, and the last ones are at the end of the guide. There are ${adSpots.length} spaces, each for a single business.`,
                            })}
                          </p>
                        </li>
                      )}
                      <li className="rounded-2xl border border-border bg-background p-4 shadow-soft">
                        <p className="text-lg font-bold leading-snug text-foreground">{l(plan.name)}</p>
                        <p className={spot ? "text-base leading-snug text-foreground" : "text-sm text-foreground/75"}>{l(plan.detail)}</p>
                        {spot && (
                          <>
                            <label className="mb-3 mt-3 block text-base font-semibold text-foreground">
                              {l({ es: "Elige junto a qué sección va tu aviso:", en: "Choose the section your ad goes next to:" })}
                              <select
                                value={spot.number}
                                onChange={(event) => setSpots({ ...spots, [plan.key]: Number(event.target.value) })}
                                className="mt-1.5 block min-h-12 w-full rounded-xl border border-border bg-card px-3 text-base font-normal text-foreground"
                              >
                                {spotsFor(plan.key).map((item) => (
                                  <option key={item.number} value={item.number}>
                                    {item.number}. {item.near ? tx(item.near.title) : l({ es: "Al final de la guía", en: "End of the guide" })}
                                  </option>
                                ))}
                              </select>
                            </label>
                            <p className="mb-1.5 text-base text-foreground">{l({ es: "Así se verá en la guía:", en: "How it will look in the guide:" })}</p>
                            <SpotPreview spot={spot} />
                          </>
                        )}
                        <p className={`${spot ? "mt-3" : "mt-2"} text-base text-foreground`}>
                          <strong>{l({ es: "Valor mensual:", en: "Monthly price:" })}</strong> {plan.price} + {l({ es: "IVA", en: "VAT" })} {plan.tax}
                        </p>
                        <p className="text-base font-bold text-foreground">
                          Total: {plan.total} {l({ es: "al mes", en: "per month" })}
                        </p>
                        <p className="text-base text-foreground">
                          {l({ es: "Se paga con una suscripción mensual.", en: "Paid through a monthly subscription." })}
                        </p>
                        {spot && (
                          <p className="mt-2 text-base leading-snug text-foreground">
                            <strong>{l({ es: "También incluye:", en: "Also includes:" })}</strong>{" "}
                            {l({
                              es: "la publicación en la categoría de tu servicio, sin costo adicional.",
                              en: "a listing in your service category, at no extra cost.",
                            })}
                          </p>
                        )}
                        {payLink(plan)}
                      </li>
                    </Fragment>
                  );
                })}
              </ul>
              <AfterSubscribing />
              {otherLinks}
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {options.map((option) => (
                <li key={option.key}>
                  <a
                    href={whatsAppLink(l(option.message))}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => {
                      if (option.key === "business") {
                        event.preventDefault();
                        trackEvent("advertising_click", { action_type: "view_plans" });
                        showAds({});
                        setWelcome(false);
                        return;
                      }
                      trackEvent("advertising_click", { action_type: `whatsapp_${option.key}` });
                      setOpen(false);
                    }}
                    className="flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-background p-3 shadow-soft transition-colors hover:border-primary/40"
                  >
                    <span className={`grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${option.color} text-white`}>
                      <option.icon className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-bold leading-snug text-foreground">{l(option.title)}</span>
                      <span className="block text-sm text-foreground/75">{l(option.detail)}</span>
                    </span>
                    <ChevronRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
