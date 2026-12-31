import { Fragment } from "react";
import { MapPin } from "lucide-react";
import type { Category, CategoryItem } from "@/data/categories";
import { categoryGroups, getGroupSections } from "@/data/categoryGroups";
import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";
import { AdSlot } from "./AdSlot";
import { CategoryCard } from "./CategoryCard";

interface Props {
  onOpenItem?: (item: CategoryItem, category: Category) => void;
}

/** Va un aviso publicitario después de cada 3 categorías. */
const CATEGORIES_PER_AD = 3;

export function CategoryGrid({ onOpenItem }: Props) {
  const { location } = useLocation();
  const { t, tx } = useI18n();

  return (
    <section id="categorias" className="container mx-auto px-4 sm:px-6 mt-4 md:mt-6">
      <div className="mb-4 flex items-center justify-center gap-1 text-[9px] sm:gap-1.5 sm:text-sm">
        <MapPin className="size-3 shrink-0 text-primary sm:size-4" aria-hidden="true" />
        <p className="whitespace-nowrap text-muted-foreground">
          {t("grid.showing")} <strong className="text-foreground">{tx(location.label)}</strong>
          <span> · {tx(location.region)}</span>
        </p>
      </div>

      <p className="mx-auto mb-4 max-w-xl rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-center text-base text-foreground">
        <strong>{tx("Infomar está comenzando.")}</strong>{" "}
        {tx("Los negocios que ves son ejemplos. Si falta tu categoría, la creamos.")}{" "}
        <a href={`/tu-negocio?localidad=${location.key}`} className="font-bold text-primary underline underline-offset-4">
          {t("header.advertise")}
        </a>{" "}
        {tx("o")}{" "}
        <a href={`/tu-negocio?sugerencia=1&localidad=${location.key}#conversemos`} className="font-bold text-primary underline underline-offset-4">
          {tx("haz una sugerencia")}
        </a>
      </p>

      <div id="servicios" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {categoryGroups.map((group, i) => {
          const position = i + 1;
          return (
            <Fragment key={`${location.key}-${group.key}`}>
              <CategoryCard
                group={group}
                sections={getGroupSections(group, location)}
                onItemOpen={onOpenItem}
              />
              {position % CATEGORIES_PER_AD === 0 && <AdSlot index={position / CATEGORIES_PER_AD - 1} near={group} />}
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
