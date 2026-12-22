import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/store/i18n";

function CompassRose({ className }: { className?: string }) {
  return (
    <svg viewBox="-14 -14 92 92" className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g fill="currentColor">
        {/* Cardinal points - filled diamonds */}
        <polygon points="32,4 36,32 32,32" />
        <polygon points="32,4 28,32 32,32" opacity="0.55" />

        <polygon points="32,60 28,32 32,32" />
        <polygon points="32,60 36,32 32,32" opacity="0.55" />

        <polygon points="4,32 32,28 32,32" />
        <polygon points="4,32 32,36 32,32" opacity="0.55" />

        <polygon points="60,32 32,36 32,32" />
        <polygon points="60,32 32,28 32,32" opacity="0.55" />

        {/* Intercardinal points - smaller diamonds */}
        <polygon points="12,12 32,32 30,30" />
        <polygon points="12,12 32,32 34,30" opacity="0.55" />

        <polygon points="52,12 32,32 34,30" />
        <polygon points="52,12 32,32 30,30" opacity="0.55" />

        <polygon points="12,52 32,32 30,34" />
        <polygon points="12,52 32,32 34,34" opacity="0.55" />

        <polygon points="52,52 32,32 34,34" />
        <polygon points="52,52 32,32 30,34" opacity="0.55" />
      </g>
      {/* Outer ring */}
      <circle cx="32" cy="32" r="20" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      {/* Center */}
      <circle cx="32" cy="32" r="2.5" fill="currentColor" />
      <g fill="currentColor" fontSize="10" fontWeight="700" textAnchor="middle" dominantBaseline="central">
        <text x="32" y="-7">N</text>
        <text x="71" y="32">E</text>
        <text x="32" y="71">S</text>
        <text x="-7" y="32">O</text>
      </g>
      <g fill="currentColor" fontSize="8" fontWeight="700" textAnchor="middle" dominantBaseline="central">
        <text x="4.22" y="4.22">NO</text>
        <text x="59.78" y="4.22">NE</text>
        <text x="4.22" y="59.78">SO</text>
        <text x="59.78" y="59.78">SE</text>
      </g>
    </svg>
  );
}

export function Header() {
  const { lang, setLang, t } = useI18n();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/60">
      <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex min-w-0 items-center gap-1.5 sm:gap-3">
          <span className="grid size-9 shrink-0 place-items-center sm:size-12">
            <CompassRose className="size-full text-primary" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-xl font-extrabold text-foreground">
              INFO<span className="text-primary">MAR</span>
            </span>
            <span className="mt-0.5 text-[8px] font-semibold leading-tight text-[#006f8f] sm:text-[10px]">
              {lang === "EN" ? "Your local guide · Coast · Mountains · Chile" : "Tu gu\u00eda local · Costa · Monta\u00f1a · Chile"}
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted-foreground">
          <button
            onClick={() => { window.scrollTo({ top: 0, behavior: "auto" }); if (window.location.hash) window.history.pushState(null, "", "/"); }}
            className="hover:text-foreground transition-colors"
          >
            {t("nav.home")}
          </button>
          <a href="#quienes-somos" className="hover:text-foreground transition-colors">{t("nav.platform")}</a>
          <a href="#contacto" className="hover:text-foreground transition-colors">{t("nav.contact")}</a>
        </nav>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-border bg-secondary/60 p-0.5">
            <Globe className="w-3.5 h-3.5 ml-2 text-muted-foreground" />
            {(["ES", "EN"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-xs font-semibold px-2.5 py-1 rounded-full transition-all ${
                  lang === l ? "bg-background text-foreground shadow-sm" : "text-muted-foreground"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <Button size="sm" variant="default" className="hidden sm:inline-flex bg-gradient-primary border-0 shadow-soft hover:shadow-glow transition-shadow">
            {t("header.advertise")}
          </Button>
        </div>
      </div>
    </header>
  );
}
