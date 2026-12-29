import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { FilterValues } from "./Filter";
import { properties } from "../data/properties";
import {
    areaOptions,
    formatCityLabel,
    getCategory,
    getNeighborhood,
    getParkingSpots,
    getSuites,
    priceOptions,
} from "../utils/propertyFilters";
import "../style/components/_Filter.scss";

interface ListingFilterProps {
    values: FilterValues;
    onChange: (values: FilterValues) => void;
}

function uniqueSorted(values: string[]): string[] {
    return [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
}

export default function ListingFilter({ values, onChange }: ListingFilterProps) {
    const [showMore, setShowMore] = useState(false);

    const localities = useMemo(
        () => uniqueSorted(properties.map(getNeighborhood)),
        []
    );
    const categories = useMemo(
        () => uniqueSorted(properties.map(getCategory)),
        []
    );
    const regions = useMemo(
        () => uniqueSorted(properties.map((property) => property.city)),
        []
    );
    const bedroomOptions = useMemo(
        () => uniqueSorted(properties.map((property) => String(property.bedrooms))),
        []
    );
    const parkingOptions = useMemo(
        () => uniqueSorted(properties.map((property) => String(getParkingSpots(property)))),
        []
    );
    const suiteOptions = useMemo(
        () => uniqueSorted(properties.map((property) => String(getSuites(property)))),
        []
    );

    const update = (field: keyof FilterValues, value: string) => {
        const next = { ...values, [field]: value };
        if (field === "region") {
            next.city = value;
        }
        onChange(next);
    };

    return (
        <form className="listing-filter" onSubmit={(event) => event.preventDefault()}>
            <h3 className="listing-filter__title">Filtrar imóveis</h3>

            <div className="listing-filter__grid">
                <label className="listing-filter__field">
                    <span>Localidade</span>
                    <select
                        value={values.locality}
                        onChange={(event) => update("locality", event.target.value)}
                        aria-label="Filtrar por localidade"
                    >
                        <option value="">Todas</option>
                        {localities.map((locality) => (
                            <option key={locality} value={locality}>
                                {locality}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="listing-filter__field">
                    <span>Categoria</span>
                    <select
                        value={values.category}
                        onChange={(event) => update("category", event.target.value)}
                        aria-label="Filtrar por categoria"
                    >
                        <option value="">Todas</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="listing-filter__field">
                    <span>Região</span>
                    <select
                        value={values.region || values.city}
                        onChange={(event) => update("region", event.target.value)}
                        aria-label="Filtrar por região"
                    >
                        <option value="">Todas</option>
                        {regions.map((region) => (
                            <option key={region} value={region}>
                                {formatCityLabel(region)}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="listing-filter__field">
                    <span>Quartos</span>
                    <select
                        value={values.bedrooms}
                        onChange={(event) => update("bedrooms", event.target.value)}
                        aria-label="Filtrar por quantidade de quartos"
                    >
                        <option value="">Todos</option>
                        {bedroomOptions.map((bedrooms) => (
                            <option key={bedrooms} value={bedrooms}>
                                {bedrooms}
                            </option>
                        ))}
                    </select>
                </label>

                <label className="listing-filter__field">
                    <span>Metragem</span>
                    <select
                        value={values.area}
                        onChange={(event) => update("area", event.target.value)}
                        aria-label="Filtrar por metragem"
                    >
                        <option value="">Todas</option>
                        {areaOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <button
                type="button"
                className="listing-filter__more"
                onClick={() => setShowMore((open) => !open)}
                aria-expanded={showMore}
            >
                Mais filtros
                {showMore ? <ChevronUp size={16} aria-hidden /> : <ChevronDown size={16} aria-hidden />}
            </button>

            {showMore && (
                <div className="listing-filter__grid listing-filter__grid--more">
                    <label className="listing-filter__field">
                        <span>Vagas de garagem</span>
                        <select
                            value={values.parking}
                            onChange={(event) => update("parking", event.target.value)}
                            aria-label="Filtrar por vagas de garagem"
                        >
                            <option value="">Todas</option>
                            {parkingOptions.map((parking) => (
                                <option key={parking} value={parking}>
                                    {parking === "0" ? "Sem vaga" : parking}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="listing-filter__field">
                        <span>Suítes</span>
                        <select
                            value={values.suites}
                            onChange={(event) => update("suites", event.target.value)}
                            aria-label="Filtrar por suítes"
                        >
                            <option value="">Todas</option>
                            {suiteOptions.map((suites) => (
                                <option key={suites} value={suites}>
                                    {suites}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label className="listing-filter__field">
                        <span>Varanda</span>
                        <select
                            value={values.balcony}
                            onChange={(event) => update("balcony", event.target.value)}
                            aria-label="Filtrar por varanda"
                        >
                            <option value="">Todas</option>
                            <option value="sim">Com varanda</option>
                            <option value="nao">Sem varanda</option>
                        </select>
                    </label>

                    <label className="listing-filter__field">
                        <span>Faixa de preço</span>
                        <select
                            value={values.price}
                            onChange={(event) => update("price", event.target.value)}
                            aria-label="Filtrar por faixa de preço"
                        >
                            <option value="">Todas</option>
                            {priceOptions.map((option) => (
                                <option key={option.value} value={option.value}>
                                    {option.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>
            )}
        </form>
    );
}
