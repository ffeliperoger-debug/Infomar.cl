import { Fragment } from "react";
import { MapPin } from "lucide-react";
import type { Category, CategoryItem } from "@/data/categories";
import { categoryGroups, getGroupSections } from "@/data/categoryGroups";
import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";
import { adSpots, CATEGORIES_PER_AD, closingSpots } from "@/data/adSpots";
import { AdSlot } from "./AdSlot";
import { CategoryCard } from "./CategoryCard";

interface Props {
  onOpenItem?: (item: CategoryItem, category: Category) => void;
}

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
              {position % CATEGORIES_PER_AD === 0 && (
                <AdSlot index={position / CATEGORIES_PER_AD - 1} spot={adSpots[position / CATEGORIES_PER_AD - 1]} />
              )}
            </Fragment>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-5">
        {closingSpots.map((spot, index) => (
          <AdSlot key={`closing-ad-${index}`} index={index} spot={spot} compact />
        ))}
      </div>
    </section>
  );
}
