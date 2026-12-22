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
          <div className="flex min-w-0 items-center gap-1 px-1">
            <MapPin className="w-4 h-4 text-black shrink-0" />
            <Select
              value={location.key}
              onValueChange={(v) => {
                setLocation(v as typeof location.key);
                toast.success(t("search.locationUpdated"), { description: tx(locationList.find((l) => l.key === v)?.label ?? "") });
                setTimeout(scrollToCategories, 300);
              }}
            >
              <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0 px-0 text-xs flex-1 text-black min-w-0">
                <span className="flex min-w-0 flex-col items-start text-left leading-tight">
                  <span className="text-[10px] text-muted-foreground">{t("search.location").replace(/:$/, "")}</span>
                  <span className="w-full truncate"><SelectValue /></span>
                </span>
              </SelectTrigger>
              <SelectContent>
                {locationList.map((l) => (
                  <SelectItem key={l.key} value={l.key}>{tx(l.label)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categoría */}
          <div className="flex min-w-0 items-center gap-1 border-l border-border/50 pl-2 pr-1">
            <Tag className="w-4 h-4 text-black shrink-0" />
            <Select value={cat} onValueChange={(v) => { setCat(v); setTimeout(scrollToCategories, 300); }}>
              <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0 px-0 text-xs flex-1 text-black min-w-0">
                <span className="flex min-w-0 flex-col items-start text-left leading-tight">
                  <span className="text-[10px] text-muted-foreground">{t("search.category").replace(/:$/, "")}</span>
                  <span className="w-full truncate"><SelectValue /></span>
                </span>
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
