import { Check } from "lucide-react";
import { useI18n } from "@/store/i18n";

export type PlanKey = "categoria" | "entre-categorias" | "preferente";

interface Plan {
  key: PlanKey;
  name: { es: string; en: string };
  price: { es: string; en: string };
  total: { es: string; en: string };
  /** Total mensual con IVA, por localidad. */
  amount: number;
  detail: { es: string; en: string };
  features: { es: string; en: string }[];
}

const billing = { es: "Suscripción mensual con cobro automático.", en: "Monthly subscription, charged automatically." };

export const plans: Plan[] = [
  {
    key: "categoria",
    name: { es: "Dentro de tu categoría", en: "Inside your category" },
    price: { es: "$6.990 + IVA al mes", en: "$6,990 CLP + VAT per month" },
    total: { es: "IVA $1.328 · Total $8.318 al mes por localidad", en: "VAT $1,328 · Total $8,318 CLP per month per town" },
    amount: 8318,
    detail: billing,
    features: [
      { es: "Tu negocio aparece en la lista de su rubro", en: "Your business appears in its category list" },
      { es: "Con teléfono, dirección, horario y fotos", en: "With phone, address, opening hours and photos" },
    ],
  },
  {
    key: "entre-categorias",
    name: { es: "Aviso grande", en: "Large ad" },
    price: { es: "$19.990 + IVA al mes", en: "$19,990 CLP + VAT per month" },
    total: { es: "IVA $3.798 · Total $23.788 al mes por localidad", en: "VAT $3,798 · Total $23,788 CLP per month per town" },
    amount: 23788,
    detail: billing,
    features: [
      { es: "Un aviso grande entre categorías, a la vista al recorrer la página", en: "A large ad between categories, visible while browsing the page" },
      { es: "Garantía: también apareces dentro de tu categoría, sin pagar aparte", en: "Guaranteed: you also appear inside your category at no extra cost" },
      { es: "Cupos limitados", en: "Limited spaces" },
    ],
  },
  {
    key: "preferente",
    name: { es: "Aviso grande en lugar preferente", en: "Large ad in a premium spot" },
    price: { es: "$29.990 + IVA al mes", en: "$29,990 CLP + VAT per month" },
    total: { es: "IVA $5.698 · Total $35.688 al mes por localidad", en: "VAT $5,698 · Total $35,688 CLP per month per town" },
    amount: 35688,
    detail: billing,
    features: [
      { es: "El primer aviso de la página, o el que está junto a Cabañas por día", en: "The first ad on the page, or the one next to Cabins by the day" },
      { es: "Garantía: también apareces dentro de tu categoría, sin pagar aparte", en: "Guaranteed: you also appear inside your category at no extra cost" },
      { es: "Solo 2 por localidad", en: "Only 2 per town" },
    ],
  },
];

/** Avisos en lugar preferente: el primero de la página y el que está junto a Cabañas. */
const preferredAdKeys = ["salud", "cabanas", "preferente"];

/** Plan que corresponde al aviso, según la categoría que tiene al lado. */
export function planForAd(adKey: string): PlanKey {
  return preferredAdKeys.includes(adKey) ? "preferente" : "entre-categorias";
}

/** Enlaces de suscripción de Mercado Pago. Mientras falten, la contratación se conversa por WhatsApp. */
export const paymentLinks: Record<PlanKey, string | null> = {
  categoria: null,
  "entre-categorias": null,
  preferente: null,
};

/** La suscripción en línea se abre cuando están todos los enlaces de pago. */
export const subscriptionsOpen = Object.values(paymentLinks).every(Boolean);

interface Props {
  value: PlanKey;
  onChange: (plan: PlanKey) => void;
}

/** Las formas de aparecer en Infomar, con su precio. */
export function PlanPicker({ value, onChange }: Props) {
  const { lang } = useI18n();
  const l = (text: { es: string; en: string }) => (lang === "EN" ? text.en : text.es);

  return (
    <div className="mt-3 space-y-3">
      {plans.map((plan) => (
        <label
          key={plan.key}
          className={`flex cursor-pointer gap-3 rounded-2xl border bg-card p-4 shadow-soft transition-colors ${
            value === plan.key ? "border-primary ring-1 ring-primary" : "border-border"
          }`}
        >
          <input
            type="radio"
            name="plan"
            value={plan.key}
            checked={value === plan.key}
            onChange={() => onChange(plan.key)}
            className="mt-1 size-4 shrink-0 accent-primary"
          />
          <span className="min-w-0">
            <span className="block text-sm font-bold text-foreground">{l(plan.name)}</span>
            <span className="block text-base font-extrabold text-primary">{l(plan.price)}</span>
            <span className="block text-sm font-semibold text-foreground">{l(plan.total)}</span>
            <span className="block text-xs text-muted-foreground">{l(plan.detail)}</span>
            <span className="mt-2 block space-y-1">
              {plan.features.map((feature) => (
                <span key={feature.es} className="flex items-start gap-1.5 text-sm text-foreground/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  {l(feature)}
                </span>
              ))}
            </span>
          </span>
        </label>
      ))}
    </div>
  );
}
