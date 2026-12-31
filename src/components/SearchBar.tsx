import { useEffect, useRef, useState } from "react";
import { MapPin, Tag } from "lucide-react";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { categoryGroups } from "@/data/categoryGroups";
import { locationList, type LocationData } from "@/data/locations";
import { useLocation } from "@/store/location";
import { useI18n } from "@/store/i18n";
import { toast } from "sonner";

export function SearchBar() {
  const { location, setLocation } = useLocation();
  const { t, tx } = useI18n();
  const [cat, setCat] = useState("all");

  const scrollTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(scrollTimer.current), []);

  const showResults = (nextLocation: LocationData, nextCategory: string) => {
    const catLabel = nextCategory === "all" ? t("search.allCats") : tx(categoryGroups.find((c) => c.key === nextCategory)?.title ?? "");
    toast.success(t("search.searching"), {
      id: "directory-search",
      description: t("search.inLoc")(catLabel, tx(nextLocation.label)),
    });
    clearTimeout(scrollTimer.current);
    scrollTimer.current = setTimeout(() => {
      document.getElementById("categorias")?.scrollIntoView({ behavior: "smooth" });
    }, 300);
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
                const nextLocation = locationList.find((l) => l.key === v);
                if (!nextLocation) return;
                setLocation(nextLocation.key);
                showResults(nextLocation, cat);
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
            <Select value={cat} onValueChange={(v) => { setCat(v); showResults(location, v); }}>
              <SelectTrigger aria-labelledby="search-category-title" className="min-w-0 border-0 bg-transparent pl-[18px] pr-0 text-xs text-black shadow-none">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("search.all")}</SelectItem>
                {categoryGroups.map((c) => (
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
