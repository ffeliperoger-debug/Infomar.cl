import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SearchBar } from "@/components/SearchBar";
import { CategoryGrid } from "@/components/CategoryGrid";
import { PlaceModal } from "@/components/PlaceModal";
import { UVIndexModal } from "@/components/UVIndexModal";
import { MoonPhaseModal } from "@/components/MoonPhaseModal";
import { TideOptionsModal } from "@/components/TideOptionsModal";
import { Footer } from "@/components/Footer";
import { PlatformSection } from "@/components/PlatformSection";
import { QuienesSomosSection } from "@/components/QuienesSomosSection";
import { ContactSection } from "@/components/ContactSection";
import { AdvertisingWhatsApp } from "@/components/AdvertisingWhatsApp";
import { LocationProvider, useLocation } from "@/store/location";
import { I18nProvider } from "@/store/i18n";
import { places, type Place } from "@/data/places";
import type { Category, CategoryItem } from "@/data/categories";
import type { LocationData } from "@/data/locations";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.infomar.cl/" }],
    meta: [
      { title: "INFOMAR | Tu guia local de la costa de Chile" },
      {
        name: "description",
        content:
          "INFOMAR reune clima, mareas, turismo, servicios publicos, emergencias, comercios y datos utiles de destinos de la costa de Chile.",
      },
      {
        property: "og:title",
        content: "INFOMAR | Tu guia local de la costa de Chile",
      },
      {
        property: "og:description",
        content:
          "Informacion diaria, servicios, turismo y negocios locales en un solo lugar.",
      },
    ],
  }),
  component: Index,
});

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const stock = (q: string, i = 1) =>
  `https://images.unsplash.com/photo-${q}?auto=format&fit=crop&w=1200&q=80&v=${i}`;

const fallbackImages = [
  stock("1507525428034-b723cf961d3e", 1),
  stock("1519046904884-53103b34b206", 2),
  stock("1473221326025-9183b464bb7e", 3),
  stock("1502082553048-f009c37129b9", 4),
  stock("1500530855697-b586d89ba3ee", 5),
  stock("1464822759023-fed622ff2c3b", 6),
  stock("1469474968028-56623f02e42e", 7),
  stock("1501785888041-af3ef285b470", 8),
  stock("1493558103817-58b2924bce98", 9),
  stock("1470770841072-f978cf4d019e", 10),
];

function buildPlaceFromItem(
  item: CategoryItem,
  category: Category,
  location: LocationData,
): Place {
  const id = slugify(item.name);
  const locationLabel = location.label;

  if (id === "municipalidad") {
    const municipalities: Record<LocationData["key"], Omit<Place, "category">> = {
      cobquecura: {
        id: "municipalidad-cobquecura",
        name: "Municipalidad de Cobquecura",
        description: "Municipio correspondiente a la comuna de Cobquecura. Permite acceder a información comunal, trámites, permisos, patentes y servicios municipales.",
        hours: "Lun a Vie · 08:30 a 13:30",
        address: "Independencia 300, Cobquecura",
        phone: "+56 42 234 7600",
        website: "https://cobquecura.cl/",
        mapsQuery: encodeURIComponent("Municipalidad de Cobquecura"),
        logo: "/municipalities/cobquecura/escudo.png",
        images: [
          "/municipalities/cobquecura/foto-1.jpg",
          "/municipalities/cobquecura/foto-2.jpg",
          "/municipalities/cobquecura/foto-3.jpg",
        ],
      },
      curanipe: {
        id: "municipalidad-pelluhue",
        name: "Municipalidad de Pelluhue",
        description: "Curanipe pertenece a la comuna de Pelluhue. Consulta los trámites y servicios en el sitio municipal.",
        hours: "Consultar horario en el sitio municipal",
        images: [],
        address: "Padre Samuel Jofré 415, Curanipe",
        website: "https://munipelluhue.cl/contacto/",
        mapsQuery: encodeURIComponent("Municipalidad de Pelluhue, Curanipe"),
      },
      constitucion: {
        id: "municipalidad-constitucion",
        name: "Municipalidad de Constitución",
        description: "Consulta los trámites y servicios de Constitución en el sitio municipal.",
        hours: "Consultar horario en el sitio municipal",
        images: [],
        address: "Constitución, Región del Maule",
        website: "https://www.constitucion.cl/",
        mapsQuery: encodeURIComponent("Municipalidad de Constitución, Maule"),
      },
      pichilemu: {
        id: "municipalidad-pichilemu",
        name: "Municipalidad de Pichilemu",
        description: "Municipio correspondiente a la comuna de Pichilemu. Ofrece trámites, permisos, información comunal y atención a residentes y visitantes.",
        hours: "Lun a Vie · 08:00 a 13:00 y 14:00 a 17:20",
        address: "Ángel Gaete 365, Pichilemu",
        phone: "+56 72 297 6530",
        website: "https://pichilemu.cl/",
        mapsQuery: encodeURIComponent("Municipalidad de Pichilemu"),
        logo: "/municipalities/pichilemu/escudo.svg",
        images: [
          "/municipalities/pichilemu/foto-1.jpg",
          "/municipalities/pichilemu/foto-2.jpg",
          "/municipalities/pichilemu/foto-3.jpg",
        ],
      },
      maitencillo: {
        id: "municipalidad-puchuncavi",
        name: "Municipalidad de Puchuncaví",
        description: "Maitencillo pertenece a la comuna de Puchuncaví. Esta es la municipalidad correspondiente para trámites, permisos y servicios comunales.",
        hours: "Lun a Vie · 08:30 a 13:30 y 15:00 a 17:00",
        address: "Bernardo O'Higgins 70, Puchuncaví",
        phone: "+56 32 213 9600",
        email: "mpuchuncavi@munipuchuncavi.cl",
        website: "https://www.munipuchuncavi.cl/",
        mapsQuery: encodeURIComponent("Municipalidad de Puchuncaví"),
        logo: "/municipalities/puchuncavi/escudo.png",
        images: [
          "/municipalities/puchuncavi/foto-1.jpg",
          "/municipalities/puchuncavi/foto-2.jpg",
          "/municipalities/puchuncavi/foto-3.jpg",
        ],
      },
    };
    const municipality = municipalities[location.key];

    return {
      ...municipality,
      category: category.title,
    };
  }

  if (id === "farmacia-de-turno") {
    return {
      id: `${id}-${slugify(locationLabel)}`,
      name: "Farmacia de turno",
      category: category.title,
      logo: "https://api.dicebear.com/7.x/initials/svg?seed=Farmacia%20de%20Turno&backgroundColor=14b8a6",
      images: [
        stock("1587854692152-cbe660dbde88", 1),
        stock("1576602976047-174e57a47881", 2),
        stock("1584308666744-24d5c474f2ae", 3),
      ],
      description: `Consulta la farmacia de turno disponible para ${locationLabel}. La informacion puede variar durante el dia, por eso se recomienda confirmar el turno antes de salir.`,
      hours: "Turnos definidos por autoridad sanitaria - Revisar disponibilidad actual",
      address: `Farmacias de turno en ${locationLabel}`,
      phone: "+56 600 360 7777",
      email: "",
      website: "https://www.minsal.cl/farmacias-de-turno/",
      facebook: "",
      instagram: "",
      whatsapp: "",
      mapsQuery: encodeURIComponent(`farmacia de turno ${locationLabel}`),
    };
  }

  if (places[id]) return places[id];
  return {
    id,
    name: item.name,
    category: category.title,
    logo: "",
    images: fallbackImages,
    description: `Informacion detallada sobre ${item.name} en ${locationLabel}. Proximamente: descripcion completa, fotografias del lugar y datos de contacto.`,
    hours: "Lun a Dom - Horario por confirmar",
    address: `${item.name}, ${locationLabel}`,
    phone: "+56 9 0000 0000",
    email: "",
    website: "",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "56900000000",
    mapsQuery: encodeURIComponent(`${item.name} ${locationLabel}`),
  };
}

function Index() {
  return (
    <I18nProvider>
      <LocationProvider>
        <IndexInner />
      </LocationProvider>
    </I18nProvider>
  );
}

function IndexInner() {
  const [place, setPlace] = useState<Place | null>(null);
  const [uvOpen, setUvOpen] = useState(false);
  const [moonOpen, setMoonOpen] = useState(false);
  const [tideOpen, setTideOpen] = useState(false);
  const { location } = useLocation();

  const handleOpenItem = (item: CategoryItem, category: Category) => {
    if (item.action === "uv-index") {
      setUvOpen(true);
      return;
    }

    if (item.action === "moon-phase") {
      setMoonOpen(true);
      return;
    }

    if (item.action === "tide-options") {
      setTideOpen(true);
      return;
    }

    setPlace(buildPlaceFromItem(item, category, location));
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <HeroCarousel />
        <SearchBar />
        <CategoryGrid onOpenItem={handleOpenItem} />
        <QuienesSomosSection />
        <PlatformSection />
        <ContactSection />
      </main>
      <Footer />
      <AdvertisingWhatsApp />
      <PlaceModal place={place} onClose={() => setPlace(null)} />
      <UVIndexModal open={uvOpen} location={location} onClose={() => setUvOpen(false)} />
      <MoonPhaseModal open={moonOpen} location={location} onClose={() => setMoonOpen(false)} />
      <TideOptionsModal open={tideOpen} location={location} onClose={() => setTideOpen(false)} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
