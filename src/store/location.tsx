import { createContext, useContext, useState, type ReactNode } from "react";
import { locations, type LocationKey, type LocationData } from "@/data/locations";

interface Ctx {
  location: LocationData;
  setLocation: (key: LocationKey) => void;
}

const LocationContext = createContext<Ctx | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [key, setKey] = useState<LocationKey>("cobquecura");
  return (
    <LocationContext.Provider value={{ location: locations[key], setLocation: setKey }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
}
