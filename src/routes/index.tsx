import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { SearchBar } from "@/components/SearchBar";
import { CategoryGrid } from "@/components/CategoryGrid";
import { AdvertisingWhatsApp } from "@/components/AdvertisingWhatsApp";
import { BusinessListModal } from "@/components/BusinessListModal";
import { PlaceModal } from "@/components/PlaceModal";
import { plans } from "@/components/PlanPicker";
import { whatsAppLink } from "@/lib/business";
import { UVIndexModal } from "@/components/UVIndexModal";
import { MoonPhaseModal } from "@/components/MoonPhaseModal";
import { TideOptionsModal } from "@/components/TideOptionsModal";
import { BusScheduleModal } from "@/components/BusScheduleModal";
import { Footer } from "@/components/Footer";
import { PlatformSection } from "@/components/PlatformSection";
import { QuienesSomosSection } from "@/components/QuienesSomosSection";
import { ContactSection } from "@/components/ContactSection";
import { LocationProvider, useLocation } from "@/store/location";
import { I18nProvider } from "@/store/i18n";
import type { Business } from "@/data/businesses";
import { examples } from "@/data/examples";
import { places, type Place } from "@/data/places";
import { busTerminalService } from "@/data/busTerminals";
import { getPublicPlace } from "@/data/publicPlaces";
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

function buildPlaceFromBusiness(business: Business, location: LocationData): Place {
  const { name, service, photos, description, hours, address, map, ...contact } = business;
  const drawing = business.logo ? undefined : examples[service];
  return {
    ...contact,
    id: `negocio-${slugify(name)}`,
    name,
    category: service,
    icon: drawing?.icon,
    color: drawing?.color,
    images: photos,
    description: description ?? "",
    hours: hours ?? "",
    address: address ?? "",
    mapsQuery: encodeURIComponent(map ?? address ?? ""),
  };
}

function buildPlaceFromItem(
  item: CategoryItem,
  category: Category,
  location: LocationData,
): Place {
  const id = slugify(item.name);
  const locationLabel = location.label;

  if (item.status === "available") {
    return {
      id: `ejemplo-${id}`, name: "Nombre del negocio", category: item.name, images: [],
      description: "Aquí va lo que ofrece el negocio.", hours: "Aquí va el horario", address: "Aquí va la dirección",
      // "Cómo llegar" abre el mapa de la localidad. Los demás botones solo explican qué hará el aviso real.
      mapsQuery: encodeURIComponent(`${locationLabel}, Chile`),
      phone: "+56 9 0000 0000", facebook: "https://www.facebook.com/", instagram: "https://www.instagram.com/",
      exampleHref: whatsAppLink([
        "Hola, quiero publicar mi negocio en Infomar.",
        "",
        `Categoría: ${category.title}`,
        `Servicio: ${item.name}`,
        `Localidad: ${locationLabel}`,
        `Precio: ${plans[0].price.es}`,
        "",
        "Mi negocio es: ",
      ]),
    };
  }

  const publicPlace = getPublicPlace(item.name, location.key);
  if (publicPlace) return { ...publicPlace, category: category.title };

  if (id === "municipalidad") {
    const municipalities: Record<LocationData["key"], Omit<Place, "category">> = {
      cobquecura: {
        id: "municipalidad-cobquecura",
        name: "Municipalidad de Cobquecura",
        description: "Municipio correspondiente a la comuna de Cobquecura. Permite acceder a información comunal, trámites, permisos, patentes y servicios municipales.",
        hours: "Lun a Vie · 08:30 a 13:30",
        address: "Independencia 300, Cobquecura",
        phone: "+56 44 357 9680",
        facebook: "https://www.facebook.com/MunicipalidadCobquecura/",
        instagram: "https://www.instagram.com/municipalidadcobquecura/",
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
        facebook: "https://www.facebook.com/muni.pelluhue/",
        instagram: "https://www.instagram.com/munipelluhue/",
        website: "https://munipelluhue.cl/contacto/",
        mapsQuery: encodeURIComponent("Municipalidad de Pelluhue, Curanipe"),
      },
      pichilemu: {
        id: "municipalidad-pichilemu",
        name: "Municipalidad de Pichilemu",
        description: "Municipio correspondiente a la comuna de Pichilemu. Ofrece trámites, permisos, información comunal y atención a residentes y visitantes.",
        hours: "Lun a Vie · 08:00 a 13:00 y 14:00 a 17:20",
        address: "Ángel Gaete 365, Pichilemu",
        phone: "+56 72 297 6530",
        facebook: "https://www.facebook.com/MuniPichilemu",
        instagram: "https://www.instagram.com/muni_pichilemu",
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
        facebook: "https://www.facebook.com/MunicipalidaddePuchuncavi",
        instagram: "https://www.instagram.com/munipuchuncavi/",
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
  const [listing, setListing] = useState<{ service: string; businesses: Business[]; example?: Place; exampleCount?: number } | null>(null);
  const [uvOpen, setUvOpen] = useState(false);
  const [moonOpen, setMoonOpen] = useState(false);
  const [tideOpen, setTideOpen] = useState(false);
  const [busOpen, setBusOpen] = useState(false);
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

    if (item.action === "bus-schedule") {
      setBusOpen(true);
      return;
    }

    // Con un solo negocio se abre su ficha; con varios, primero la lista.
    if (item.businesses?.length === 1) {
      setPlace(buildPlaceFromBusiness(item.businesses[0], location));
      return;
    }

    if (item.businesses) {
      setListing({ service: item.name, businesses: item.businesses });
      return;
    }

    const itemPlace = buildPlaceFromItem(item, category, location);
    if (itemPlace.exampleHref && (item.exampleCount ?? 1) > 1) {
      setListing({ service: item.name, businesses: [], example: itemPlace, exampleCount: item.exampleCount });
      return;
    }

    setPlace(itemPlace);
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
      {/* Al cerrar la ficha de un negocio se vuelve a la lista. */}
      {listing && (
        <BusinessListModal
          service={listing.service}
          place={location.label}
          businesses={listing.businesses}
          exampleCount={listing.exampleCount}
          note={listing.service === busTerminalService ? "Toca un terminal para ver su información." : undefined}
          onSelectExample={() => listing.example && setPlace(listing.example)}
          open={!place}
          onSelect={(business) => setPlace(buildPlaceFromBusiness(business, location))}
          onClose={() => setListing(null)}
        />
      )}
      <PlaceModal place={place} onClose={() => setPlace(null)} />
      <MoonPhaseModal open={moonOpen} location={location} onClose={() => setMoonOpen(false)} />
      <TideOptionsModal open={tideOpen} location={location} onClose={() => setTideOpen(false)} onOpenUV={() => setUvOpen(true)} />
      <UVIndexModal open={uvOpen} location={location} onClose={() => setUvOpen(false)} />
      <BusScheduleModal open={busOpen} location={location} onClose={() => setBusOpen(false)} />
      <Toaster position="top-center" richColors />
    </div>
  );
}
