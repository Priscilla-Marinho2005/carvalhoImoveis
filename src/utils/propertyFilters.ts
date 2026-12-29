import type { Property } from "../types/property";
import type { FilterValues } from "../components/Filter";

const neighborhoodsById: Record<string, string> = {
    "1": "Caxangá",
    "2": "Guabiraba",
    "3": "Garapu",
    "4": "Garapu",
    "5": "Maranguape I",
    "6": "Aurora",
    "7": "Dois Carneiros",
    "8": "Torre",
    "9": "Cordeiro",
    "10": "Santa Luzia",
    "11": "Candeias",
    "12": "San Martin",
    "13": "Capibaribe",
    "14": "Sucupira",
    "15": "Boa Vista",
    "16": "Madalena",
    "17": "Dois Unidos",
    "18": "Dois Unidos",
    "19": "Parque Capibaribe",
    "20": "Madalena",
    "21": "Caxangá",
    "22": "Imbiribeira",
    "23": "Iputinga",
    "24": "Santa Mônica",
    "25": "Jardim Atlântico",
};

const cityLabels: Record<string, string> = {
    cabo: "Cabo de Santo Agostinho",
    camaragibe: "Camaragibe",
    igarassu: "Igarassu",
    jaboatao: "Jaboatão dos Guararapes",
    olinda: "Olinda",
    paulista: "Paulista",
    recife: "Recife",
    "sao-lourenço-da-mata": "São Lourenço da Mata",
};

export const areaOptions = [
    { value: "ate-40", label: "Até 40 m²" },
    { value: "40-50", label: "40 a 50 m²" },
    { value: "50-70", label: "50 a 70 m²" },
    { value: "acima-70", label: "Acima de 70 m²" },
];

export const priceOptions = [
    { value: "ate-220", label: "Até R$ 220 mil" },
    { value: "220-300", label: "R$ 220 mil a R$ 300 mil" },
    { value: "300-500", label: "R$ 300 mil a R$ 500 mil" },
    { value: "acima-500", label: "Acima de R$ 500 mil" },
];

export function formatCityLabel(slug: string): string {
    return cityLabels[slug] ?? slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function getNeighborhood(property: Property): string {
    return neighborhoodsById[property.id] ?? property.location;
}

export function getCategory(property: Property): string {
    return /studio/i.test(property.name) ? "Studio" : "Apartamento";
}

export function getPriceValue(property: Property): number {
    const digits = (property.price ?? "").replace(/[^\d]/g, "");
    if (!digits) return 0;
    return Number(digits) / 100;
}

export function hasBalcony(property: Property): boolean {
    return (property.plantaData ?? []).some((planta) => planta.varanda);
}

export function getParkingSpots(property: Property): number {
    const leisure = (property.leisureAreas ?? []).join(" ").toLowerCase();
    const images = (property.carouselImages ?? [])
        .map((image) => `${image.alt} ${image.title ?? ""}`)
        .join(" ")
        .toLowerCase();
    return /garagem|estacionamento/.test(`${leisure} ${images}`) ? 1 : 0;
}

export function getSuites(property: Property): number {
    if (property.bathrooms <= 1) return 0;
    return Math.min(property.bedrooms, property.bathrooms - 1);
}

function matchesArea(area: number, filter: string): boolean {
    if (!filter) return true;
    if (filter === "ate-40") return area <= 40;
    if (filter === "40-50") return area > 40 && area <= 50;
    if (filter === "50-70") return area > 50 && area <= 70;
    if (filter === "acima-70") return area > 70;
    return true;
}

function matchesPrice(price: number, filter: string): boolean {
    if (!filter) return true;
    if (filter === "ate-220") return price <= 220000;
    if (filter === "220-300") return price > 220000 && price <= 300000;
    if (filter === "300-500") return price > 300000 && price <= 500000;
    if (filter === "acima-500") return price > 500000;
    return true;
}

export function propertyMatchesFilter(property: Property, filter: FilterValues): boolean {
    const region = filter.region || filter.city;
    const matchRegion = !region || property.city === region;
    const matchLocality = !filter.locality || getNeighborhood(property) === filter.locality;
    const matchCategory = !filter.category || getCategory(property) === filter.category;
    const matchBedrooms = !filter.bedrooms || property.bedrooms === Number(filter.bedrooms);
    const matchArea = matchesArea(property.area, filter.area);
    const matchParking =
        !filter.parking ||
        (filter.parking === "0" ? getParkingSpots(property) === 0 : getParkingSpots(property) >= Number(filter.parking));
    const matchSuites = !filter.suites || getSuites(property) === Number(filter.suites);
    const matchBalcony =
        !filter.balcony ||
        (filter.balcony === "sim" ? hasBalcony(property) : !hasBalcony(property));
    const matchPrice = matchesPrice(getPriceValue(property), filter.price);

    return (
        matchRegion &&
        matchLocality &&
        matchCategory &&
        matchBedrooms &&
        matchArea &&
        matchParking &&
        matchSuites &&
        matchBalcony &&
        matchPrice
    );
}
