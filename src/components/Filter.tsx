import { Search } from "lucide-react";
import "../style/components/_Filter.scss";

export interface FilterValues {
    city: string;
    bedrooms: string;
    locality: string;
    category: string;
    region: string;
    area: string;
    parking: string;
    suites: string;
    balcony: string;
    price: string;
}

export const emptyFilterValues: FilterValues = {
    city: "",
    bedrooms: "",
    locality: "",
    category: "",
    region: "",
    area: "",
    parking: "",
    suites: "",
    balcony: "",
    price: "",
};

interface FilterProps {
    values: FilterValues;
    cities: string[];
    onChange: (values: FilterValues) => void;
    variant?: "default" | "hero";
    onSearch?: () => void;
}

function formatCityLabel(slug: string): string {
    return slug
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export default function Filter({
    values,
    cities,
    onChange,
    variant = "default",
    onSearch,
}: FilterProps) {
    const isHero = variant === "hero";

    return (
        <form
            className={`filter ${isHero ? "filter--hero" : ""}`}
            onSubmit={(e) => {
                e.preventDefault();
                onSearch?.();
            }}
        >
            <span className="filter-title">
                {isHero ? "Busque seu imóvel:" : "Filtre os Empreendimentos:"}
            </span>
            <label className="filter-label">
                <select
                    id={isHero ? "hero-filter-city" : "filter-city"}
                    name="city"
                    className="filter-select"
                    value={values.city}
                    onChange={(e) =>
                        onChange({ ...values, city: e.target.value, region: e.target.value })
                    }
                    aria-label="Filtrar por cidade"
                >
                    <option value="">Cidades</option>
                    {cities.map((city) => (
                        <option key={city} value={city}>
                            {formatCityLabel(city)}
                        </option>
                    ))}
                </select>
            </label>
            <label className="filter-label">
                <select
                    id={isHero ? "hero-filter-bedrooms" : "filter-bedrooms"}
                    name="bedrooms"
                    className="filter-select"
                    value={values.bedrooms}
                    onChange={(e) =>
                        onChange({ ...values, bedrooms: e.target.value })
                    }
                    aria-label="Filtrar por quantidade de quartos"
                >
                    <option value="">Quartos</option>
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                </select>
            </label>
            {isHero && (
                <button type="submit" className="filter-btn">
                    <Search size={18} aria-hidden />
                    Buscar
                </button>
            )}
        </form>
    );
}
