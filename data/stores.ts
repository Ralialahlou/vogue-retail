import { BrandSlug } from "./brands";

export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  brands: BrandSlug[];
}

export const stores: Store[] = [
  {
    id: "casa-morocco-mall",
    name: "Morocco Mall",
    city: "Casablanca",
    address: "Boulevard de la Corniche, Ain Diab",
    phone: "05 22 00 11 22",
    hours: "10h00 – 22h00",
    brands: ["womens-secret", "cortefiel", "springfield", "pedro-del-hierro"],
  },
  {
    id: "casa-anfa-place",
    name: "Anfa Place",
    city: "Casablanca",
    address: "Boulevard de la Corniche, Anfa",
    phone: "05 22 00 11 33",
    hours: "10h00 – 22h00",
    brands: ["womens-secret", "cortefiel", "springfield"],
  },
  {
    id: "casa-marina",
    name: "Morocco Mall Marina",
    city: "Casablanca",
    address: "Casablanca Marina",
    phone: "05 22 00 11 44",
    hours: "10h00 – 21h30",
    brands: ["springfield", "pedro-del-hierro"],
  },
  {
    id: "rabat-arribat",
    name: "Arribat Center",
    city: "Rabat",
    address: "Avenue Annakhil, Hay Riad",
    phone: "05 37 00 22 11",
    hours: "10h00 – 21h30",
    brands: ["womens-secret", "cortefiel", "springfield", "pedro-del-hierro"],
  },
  {
    id: "marrakech-almazar",
    name: "Al Mazar",
    city: "Marrakech",
    address: "Avenue Mohammed VI",
    phone: "05 24 00 33 22",
    hours: "10h00 – 21h00",
    brands: ["womens-secret", "springfield", "pedro-del-hierro"],
  },
  {
    id: "tanger-city-mall",
    name: "Tanger City Mall",
    city: "Tanger",
    address: "Route de Rabat",
    phone: "05 39 00 44 33",
    hours: "10h00 – 21h00",
    brands: ["womens-secret", "springfield"],
  },
  {
    id: "fes-borj",
    name: "Borj Fès",
    city: "Fès",
    address: "Route d'Immouzer",
    phone: "05 35 00 55 44",
    hours: "10h00 – 20h30",
    brands: ["springfield", "cortefiel"],
  },
  {
    id: "agadir-mall",
    name: "Agadir Mall",
    city: "Agadir",
    address: "Boulevard du 20 Août",
    phone: "05 28 00 66 55",
    hours: "10h00 – 21h00",
    brands: ["womens-secret", "springfield"],
  },
];

export function storesForBrand(brand: BrandSlug): Store[] {
  return stores.filter((s) => s.brands.includes(brand));
}
