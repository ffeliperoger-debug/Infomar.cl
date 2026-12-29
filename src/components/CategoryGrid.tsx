import { Fragment } from "react";
import { categories } from "@/data/categories";
import type { Category, CategoryItem } from "@/data/categories";
import { CategoryCard } from "./CategoryCard";
import { AdSlot } from "./AdSlot";
import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";
import { MapPin } from "lucide-react";

interface Props {
  onOpenItem?: (item: CategoryItem, category: Category) => void;
}

export function CategoryGrid({ onOpenItem }: Props) {
  const { location } = useLocation();
  const { t, tx } = useI18n();
  const priorityKeys = ["servicios", "hospedajes", "arriendo-cabanas", "arriendo-ano", "restaurantes"];

  const replacements: Partial<Record<Category["key"], Category["key"]>> = {
    turismo: "directorio-local",
  };
  const replacementKeys = new Set(Object.values(replacements));
  const displayCategories = categories.flatMap((cat) => {
    if (["iglesias", "emergencias", "conectividad", "arriendo-autos"].includes(cat.key)) {
      return [];
    }

    const replacementKey = replacements[cat.key];

    if (replacementKey) {
      const replacement = categories.find((item) => item.key === replacementKey);
      if (!replacement) return [];
      return [replacement];
    }

    if (replacementKeys.has(cat.key)) {
      return [];
    }

    return [cat];
  });

  const eventsIndex = displayCategories.findIndex((cat) => cat.key === "eventos");
  const shopsIndex = displayCategories.findIndex((cat) => cat.key === "tiendas");

  if (eventsIndex >= 0 && shopsIndex >= 0) {
    [displayCategories[eventsIndex], displayCategories[shopsIndex]] = [
      displayCategories[shopsIndex],
      displayCategories[eventsIndex],
    ];
  }

  const updatedEventsIndex = displayCategories.findIndex((cat) => cat.key === "eventos");
  const transportIndex = displayCategories.findIndex((cat) => cat.key === "transporte");

  if (updatedEventsIndex >= 0 && transportIndex >= 0) {
    [displayCategories[updatedEventsIndex], displayCategories[transportIndex]] = [
      displayCategories[transportIndex],
      displayCategories[updatedEventsIndex],
    ];
  }

  const priorityStart = displayCategories.findIndex((cat) => priorityKeys.includes(cat.key));
  const orderedCategories = [
    ...displayCategories.slice(0, priorityStart).filter((cat) => !priorityKeys.includes(cat.key)),
    ...priorityKeys.map((key) => categories.find((cat) => cat.key === key)).filter(Boolean),
    ...displayCategories.slice(priorityStart).filter((cat) => !priorityKeys.includes(cat.key)),
  ] as Category[];
  const transportCategory = orderedCategories.find((cat) => cat.key === "transporte");
  const tideCategory = orderedCategories.find((cat) => cat.key === "mareas");
  const cafeCategory = orderedCategories.find((cat) => cat.key === "vida-nocturna");
  const layoutCategories = orderedCategories.filter((cat) => (
    cat.key !== "transporte" &&
    cat.key !== "mareas" &&
    cat.key !== "vida-nocturna"
  ));
  const infoDayIndex = layoutCategories.findIndex((cat) => cat.key === "info-dia");

  if (transportCategory && infoDayIndex >= 0) {
    layoutCategories.splice(infoDayIndex + 1, 0, transportCategory);
  }

  const surfIndex = layoutCategories.findIndex((cat) => cat.key === "surf");

  if (tideCategory && surfIndex >= 0) {
    layoutCategories.splice(surfIndex + 1, 0, tideCategory);
  }

  const tideIndex = layoutCategories.findIndex((cat) => cat.key === "mareas");

  if (cafeCategory && tideIndex >= 0) {
    layoutCategories.splice(tideIndex + 1, 0, cafeCategory);
  }

  // Insertar bloque publicitario cada 3 categorías
  const blocks: Array<{ type: "cat"; idx: number } | { type: "ad"; idx: number }> = [];
  let adIdx = 0;
  layoutCategories.forEach((_, i) => {
    blocks.push({ type: "cat", idx: i });
    if ((i + 1) % 3 === 0 && i !== layoutCategories.length - 1) {
      blocks.push({ type: "ad", idx: adIdx++ });
    }
  });

  return (
    <section id="categorias" className="container mx-auto px-4 sm:px-6 mt-4 md:mt-6">
      <div className="mb-4 flex items-center justify-center gap-1 text-[9px] sm:gap-1.5 sm:text-sm">
        <MapPin className="size-3 shrink-0 text-primary sm:size-4" aria-hidden="true" />
        <p className="whitespace-nowrap text-muted-foreground">
          {t("grid.showing")} <strong className="text-foreground">{tx(location.label)}</strong>
          <span> · {tx(location.region)}</span>
        </p>
      </div>

      <div id="servicios" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {blocks.map((b, i) => {
          if (b.type !== "cat") return <Fragment key={i}><AdSlot index={b.idx} /></Fragment>;
          const cat = layoutCategories[b.idx];
          const override = location.categoryOverrides[cat.key];
          const title = cat.key === "mareas" ? "Tabla de mareas" : cat.title;
          const items = (override ?? cat.items).filter((item) => !item.locations || item.locations.includes(location.key));
          const merged = { ...cat, title, items };
          return (
            <Fragment key={`${location.key}-${i}`}>
              <CategoryCard category={merged} onItemOpen={onOpenItem} />
            </Fragment>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
        {[0, 1, 2].map((index) => (
          <AdSlot key={`closing-ad-${index}`} index={index} compact />
        ))}
      </div>
    </section>
  );
}
