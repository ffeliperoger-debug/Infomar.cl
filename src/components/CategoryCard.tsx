import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Phone } from "lucide-react";
import type { Category, CategoryItem } from "@/data/categories";
import type { CategoryGroup } from "@/data/categoryGroups";
import { useI18n } from "@/store/i18n";
import { useLocation } from "@/store/location";
import { BusinessListing } from "./BusinessListing";
import { JobPost } from "./JobPost";
import { plans } from "./PlanPicker";
import { whatsAppLink } from "@/lib/business";
import { DailyWeatherSummary } from "./DailyWeatherSummary";
import { trackEvent } from "@/lib/analytics";

interface Props {
  group: CategoryGroup;
  sections: Category[];
  onItemOpen?: (item: CategoryItem, category: Category) => void;
}

interface SectionProps {
  groupKey: string;
  jobs?: boolean;
  category: Category;
  showTitle: boolean;
  onItemOpen?: Props["onItemOpen"];
}

/** Todas las filas tienen el mismo tamaño y son cómodas de leer y tocar. */
const rowClass = "flex min-h-12 w-full items-center justify-between gap-3 border-b border-border/60 px-1 py-2 text-left text-base text-foreground";
const linkClass = "transition-colors hover:bg-primary/5 hover:text-primary";

const MAX_VISIBLE = 10;
const MAX_VISIBLE_GROUPED = 5;

function getEmergencyPhone(category: Category, item: CategoryItem) {
  if (category.key !== "seguridad" || !item.meta) return null;
  const phone = item.meta.replace(/[^\d+]/g, "");
  return phone.length >= 3 ? phone : null;
}

function CategorySection({ groupKey, jobs, category, showTitle, onItemOpen }: SectionProps) {
  const { lang, tx } = useI18n();
  const { location } = useLocation();
  const [expanded, setExpanded] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);

  const visibleLimit = category.key === "seguridad" ? category.items.length : showTitle ? MAX_VISIBLE_GROUPED : MAX_VISIBLE;
  const hasMore = category.items.length > visibleLimit;
  const visibleItems = expanded ? category.items : category.items.slice(0, visibleLimit);
  const topInfoItem = category.key === "info-dia" ? visibleItems[0] : null;
  const listItems = category.key === "info-dia" ? visibleItems.slice(1) : visibleItems;

  const track = (it: CategoryItem, action: string) => trackEvent("directory_click", {
    category_key: category.key,
    item_name: it.name,
    location_name: location.label,
    action_type: action,
  });

  const renderItem = (it: CategoryItem, i: number) => {
    const id = `${groupKey}-${category.key}-${it.name}`;
    const name = tx(it.name);
    const phone = getEmergencyPhone(category, it);
    const detail = it.meta && <span className="shrink-0 text-right text-base font-semibold text-primary tabular-nums">{tx(it.meta)}</span>;

    if (it.status === "soon") {
      return (
        <li key={id} className={rowClass}>
          <span className="min-w-0">{name}</span>
          <span className="shrink-0 text-sm text-muted-foreground">{tx("Próximamente")}</span>
        </li>
      );
    }

    if (it.status === "available" || it.business) {
      const open = openItem === id;
      return (
        <li key={id}>
          <button
            type="button"
            aria-expanded={open}
            onClick={() => {
              if (!open) track(it, "open_item");
              setOpenItem(open ? null : id);
            }}
            className={`${rowClass} ${linkClass}`}
          >
            <span className="min-w-0">
              {name}
              {it.business && <span className="block text-sm text-muted-foreground">{tx(it.business.type)}</span>}
            </span>
            <span className="flex shrink-0 items-center gap-2">
              {!it.business && !jobs && <span className="rounded-md bg-primary/10 px-2 py-0.5 text-sm font-bold text-primary">{tx("Ejemplo")}</span>}
              {open ? <ChevronUp className="size-5 text-primary" aria-hidden="true" /> : <ChevronDown className="size-5 text-primary" aria-hidden="true" />}
            </span>
          </button>
          {open && jobs && <JobPost area={it.name} place={location.label} />}
          {open && !jobs && (
            <BusinessListing
              type={it.business ? tx(it.business.type) : name}
              place={location.label}
              business={it.business}
              name={it.business && it.name}
              contactHref={whatsAppLink([
                "Hola, quiero publicar mi negocio en Infomar.",
                "",
                `Categoría: ${category.title}`,
                `Servicio: ${it.name}`,
                `Localidad: ${location.label}`,
                `Precio: ${plans[0].price.es}`,
                "",
                "Mi negocio es: ",
              ])}
            />
          )}
        </li>
      );
    }

    if (phone) {
      return (
        <li key={id}>
          <a
            href={`tel:${phone}`}
            onClick={() => track(it, "call")}
            className={`${rowClass} ${linkClass}`}
            aria-label={lang === "EN" ? `Call ${name} at ${tx(it.meta ?? "")}` : `Llamar a ${name} al ${it.meta}`}
          >
            <span className="min-w-0">
              {name}
              {it.note && <span className="block text-sm text-muted-foreground">{tx(it.note)}</span>}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              {detail}
            </span>
          </a>
        </li>
      );
    }

    if (it.url) {
      return (
        <li key={id}>
          <a
            href={lang === "EN" ? it.urlEn ?? it.url : it.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track(it, "external_link")}
            className={`${rowClass} ${linkClass}`}
          >
            <span className="min-w-0">{name}</span>
            {detail}
          </a>
        </li>
      );
    }

    return (
      <li key={`${id}-${i}`}>
        <button
          type="button"
          onClick={() => {
            track(it, "open_item");
            onItemOpen?.(it, category);
          }}
          className={`${rowClass} ${linkClass}`}
        >
          <span className="min-w-0">{name}</span>
          {detail}
        </button>
      </li>
    );
  };

  return (
    <div className="mt-3">
      {showTitle && (
        <h4 className="px-1 pb-1 text-base font-bold text-primary">{tx(category.title)}</h4>
      )}

      {topInfoItem && <ul>{renderItem(topInfoItem, 0)}</ul>}

      {category.key === "info-dia" && (
        <div className="mt-2">
          <DailyWeatherSummary location={location} />
        </div>
      )}

      <ul>{listItems.map(renderItem)}</ul>

      {hasMore && (
        <button
          type="button"
          aria-expanded={expanded}
          onClick={() => {
            if (!expanded) trackEvent("category_expand", { category_key: category.key, location_name: location.label });
            setExpanded((v) => !v);
          }}
          className="mt-2 min-h-12 w-full flex items-center justify-center gap-1 text-base font-semibold text-primary hover:text-primary/80 transition-colors py-1.5 rounded-md hover:bg-primary/5"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              <span>{tx("Ver menos")}</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              <span>{tx("Ver todo")} ({category.items.length - visibleLimit}+)</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

export function CategoryCard({ group, sections, onItemOpen }: Props) {
  const Icon = group.icon;
  const { tx } = useI18n();

  return (
    <div id={`categoria-${group.key}`} className="scroll-mt-20 group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/40 shadow-soft hover:shadow-elegant transition-all duration-300 p-3 sm:p-4 flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-gradient-to-br ${group.accent} grid place-items-center shadow-soft shrink-0`}>
            <Icon className="w-3 h-3 text-white" strokeWidth={2.25} />
          </div>
          <h3 className="font-display text-base font-bold text-foreground leading-tight underline underline-offset-4">{tx(group.title)}</h3>
        </div>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0" />
      </div>

      {group.jobs && (
        <p className="mt-3 rounded-lg bg-green-700 px-3 py-2 text-center text-base font-bold text-white">{tx("Publicaciones gratis")}</p>
      )}

      {sections.map((section) => (
        <CategorySection
          key={section.title}
          groupKey={group.key}
          jobs={group.jobs}
          category={section}
          showTitle={sections.length > 1}
          onItemOpen={onItemOpen}
        />
      ))}
    </div>
  );
}
