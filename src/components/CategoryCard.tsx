import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Phone } from "lucide-react";
import type { Category, CategoryItem } from "@/data/categories";
import { useI18n } from "@/store/i18n";
import { useLocation } from "@/store/location";
import { DailyWeatherSummary } from "./DailyWeatherSummary";
import { trackEvent } from "@/lib/analytics";

interface Props {
  category: Category;
  onItemOpen?: (item: CategoryItem, category: Category) => void;
}

const MAX_VISIBLE = 10;

function getEmergencyPhone(category: Category, item: CategoryItem) {
  if (category.key !== "seguridad" || !item.meta) return null;
  const phone = item.meta.replace(/[^\d+]/g, "");
  return phone.length >= 3 ? phone : null;
}

export function CategoryCard({ category, onItemOpen }: Props) {
  const Icon = category.icon;
  const { lang, tx } = useI18n();
  const { location } = useLocation();
  const [expanded, setExpanded] = useState(false);

  const visibleLimit = category.key === "seguridad" ? category.items.length : MAX_VISIBLE;
  const hasMore = category.items.length > visibleLimit;
  const visibleItems = expanded ? category.items : category.items.slice(0, visibleLimit);
  const topInfoItem = category.key === "info-dia" ? visibleItems[0] : null;
  const listItems = category.key === "info-dia" ? visibleItems.slice(1) : visibleItems;

  const renderItem = (it: CategoryItem, i: number) => (
    <li key={`${it.name}-${i}`} onClick={() => trackEvent("directory_click", {
      category_key: category.key,
      item_name: it.name,
      location_name: location.label,
      action_type: getEmergencyPhone(category, it) ? "call" : it.url ? "external_link" : "open_item",
    })}>
      {getEmergencyPhone(category, it) ? (
        <a
          href={`tel:${getEmergencyPhone(category, it)}`}
          className="w-full flex items-center justify-between gap-2 text-sm text-foreground/80 py-1.5 px-1 rounded-md hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0 text-left"
          aria-label={lang === "EN" ? `Call ${tx(it.name)} at ${tx(it.meta)}` : `Llamar a ${tx(it.name)} al ${it.meta}`}
        >
          <span className="min-w-0">
            <span className="block truncate">{tx(it.name)}</span>
            {it.note && <span className="block text-xs text-muted-foreground">{tx(it.note)}</span>}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary tabular-nums shrink-0 ml-2">
            <Phone className="h-3 w-3" />
            {tx(it.meta)}
          </span>
        </a>
      ) : it.url ? (
        <a
          href={lang === "EN" ? it.urlEn ?? it.url : it.url}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-between gap-2 text-sm text-foreground/80 py-1.5 px-1 rounded-md hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0 text-left"
        >
          <span className="truncate">{tx(it.name)}</span>
          {it.meta && (
            <span className="text-xs font-semibold text-primary tabular-nums shrink-0 ml-2">
              {tx(it.meta)}
            </span>
          )}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onItemOpen?.(it, category)}
          className="w-full flex items-center justify-between gap-2 text-sm text-foreground/80 py-1.5 px-1 rounded-md hover:bg-primary/5 hover:text-primary transition-colors border-b border-border/50 last:border-0 text-left"
        >
          <span className="truncate">{tx(it.name)}</span>
          {it.meta && (
            <span className="text-xs font-semibold text-primary tabular-nums shrink-0 ml-2">
              {tx(it.meta)}
            </span>
          )}
        </button>
      )}
    </li>
  );

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/40 shadow-soft hover:shadow-elegant transition-all duration-300 p-3 sm:p-4 flex flex-col">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-md bg-gradient-to-br ${category.accent} grid place-items-center shadow-soft shrink-0`}>
            <Icon className="w-3 h-3 text-white" strokeWidth={2.25} />
          </div>
          <h3 className="font-display text-sm font-bold text-foreground leading-tight underline underline-offset-4">{tx(category.title)}</h3>
        </div>
        <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0" />
      </div>

      {topInfoItem && (
        <ul className="mt-4 space-y-1">
          {renderItem(topInfoItem, 0)}
        </ul>
      )}

      {category.key === "info-dia" && (
        <div className="mt-2">
          <DailyWeatherSummary location={location} />
        </div>
      )}

      <ul className={`${category.key === "info-dia" ? "mt-0" : "mt-4"} space-y-1 flex-1`}>
        {listItems.map(renderItem)}
      </ul>

      {hasMore && (
        <button
          type="button"
          onClick={() => {
            if (!expanded) trackEvent("category_expand", { category_key: category.key, location_name: location.label });
            setExpanded((v) => !v);
          }}
          className="mt-2 w-full flex items-center justify-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors py-1.5 rounded-md hover:bg-primary/5"
        >
          {expanded ? (
            <>
              <ChevronUp className="w-4 h-4" />
              <span>Ver menos</span>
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
