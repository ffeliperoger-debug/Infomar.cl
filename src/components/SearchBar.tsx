import { useState } from "react";
import { MapPin, Tag } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { categories } from "@/data/categories";
import { locationList } from "@/data/locations";
import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";
import { toast } from "sonner";

export function SearchBar() {
  const { location, setLocation } = useLocation();
  const { t, tx } = useI18n();
  const [cat, setCat] = useState("all");

  const scrollToCategories = () => {
    const catLabel = cat === "all" ? t("search.allCats") : tx(categories.find((c) => c.key === cat)?.title ?? "");
    toast.success(t("search.searching"), { description: t("search.inLoc")(catLabel ?? "", tx(location.label)) });
    document.getElementById("categorias")?.scrollIntoView({ behavior: "smooth" });
  };



  return (
    <div className="relative mt-3 z-20 px-3 sm:px-6 text-center">
      <div aria-label={t("search.label")} role="group" className="mx-auto w-full max-w-xs bg-white border border-border/50 rounded-xl shadow-elegant px-2 font-semibold">
        <div className="grid grid-cols-[1.15fr_1fr] gap-1 items-stretch [&_button]:h-11 [&_button]:w-full [&_button>span]:truncate">
          {/* Ubicación */}
          <div className="min-w-0 px-2 pt-2 text-left ">
            <div className="flex items-center gap-1.5 text-xs font-bold leading-tight text-foreground">
              <MapPin className="size-3 shrink-0" aria-hidden="true" />
              <span id="search-location-title">{t("search.location").replace(/:$/, "")}</span>
            </div>
            <Select
              value={location.key}
              onValueChange={(v) => {
                setLocation(v as typeof location.key);
                toast.success(t("search.locationUpdated"), { description: tx(locationList.find((l) => l.key === v)?.label ?? "") });
                setTimeout(scrollToCategories, 300);
              }}
            >
              <SelectTrigger aria-labelledby="search-location-title" className="min-w-0 border-0 bg-transparent pl-[18px] pr-0 text-xs text-black shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {locationList.map((l) => (
                  <SelectItem key={l.key} value={l.key}>{tx(l.label)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categoría */}
          <div className="min-w-0 px-2 pt-2 text-left border-l border-border/50">
            <div className="flex items-center gap-1.5 text-xs font-bold leading-tight text-foreground">
              <Tag className="size-3 shrink-0" aria-hidden="true" />
              <span id="search-category-title">{t("search.category").replace(/:$/, "")}</span>
            </div>
            <Select value={cat} onValueChange={(v) => { setCat(v); setTimeout(scrollToCategories, 300); }}>
              <SelectTrigger aria-labelledby="search-category-title" className="min-w-0 border-0 bg-transparent pl-[18px] pr-0 text-xs text-black shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("search.all")}</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c.key} value={c.key}>{tx(c.title)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
