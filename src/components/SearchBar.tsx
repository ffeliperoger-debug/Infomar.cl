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
    <div className="relative -mt-10 md:-mt-12 z-20 px-4 sm:px-6 text-center">
      <div className="mx-auto w-full max-w-sm md:max-w-md bg-white backdrop-blur-2xl border border-border/50 rounded-2xl shadow-elegant p-3 font-semibold">
        <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-black mb-2">{t("search.label")}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 items-stretch">
          {/* Ubicación */}
          <div className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white">
            <MapPin className="w-4 h-4 text-black shrink-0" />
            <Select
              value={location.key}
              onValueChange={(v) => {
                setLocation(v as typeof location.key);
                toast.success(t("search.locationUpdated"), { description: tx(locationList.find((l) => l.key === v)?.label ?? "") });
                setTimeout(scrollToCategories, 300);
              }}
            >
              <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0 px-0 h-8 text-xs flex-1 text-black min-w-0">
                <SelectValue placeholder={t("search.location")} />
              </SelectTrigger>
              <SelectContent>
                {locationList.map((l) => (
                  <SelectItem key={l.key} value={l.key}>{tx(l.label)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Categoría */}
          <div className="flex items-center gap-2 px-2 py-1 rounded-xl bg-white">
            <Tag className="w-4 h-4 text-black shrink-0" />
            <Select value={cat} onValueChange={(v) => { setCat(v); setTimeout(scrollToCategories, 300); }}>
              <SelectTrigger className="border-0 bg-transparent shadow-none focus:ring-0 px-0 h-8 text-xs flex-1 text-black min-w-0">
                <SelectValue placeholder={t("search.category")} />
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
