import { useMemo, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { MapPin, BedDouble, Bath, Square, ChevronLeft, ChevronRight } from "lucide-react";
import TitleSections from "./TitleSections";
import ListingFilter from "./ListingFilter";
import type { FilterValues } from "./Filter";
import { properties } from "../data/properties";
import { propertyMatchesFilter } from "../utils/propertyFilters";
import "../style/components/_Properties.scss";

const PAGE_SIZE = 9;

interface PropertiesProps {
    filter: FilterValues;
    onFilterChange: (values: FilterValues) => void;
}

export default function Properties({ filter, onFilterChange }: PropertiesProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const location = useLocation();
    const [page, setPage] = useState(1);

    useEffect(() => {
        const state = location.state as { scrollToEmpreendimentos?: boolean } | null;
        if (state?.scrollToEmpreendimentos && sectionRef.current) {
            sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    }, [location.state]);

    const filteredProperties = useMemo(() => {
        return properties.filter((item) => propertyMatchesFilter(item, filter));
    }, [filter]);

    const totalPages = Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));

    useEffect(() => {
        setPage(1);
    }, [filter]);

    useEffect(() => {
        if (page > totalPages) {
            setPage(totalPages);
        }
    }, [page, totalPages]);

    const paginatedProperties = useMemo(() => {
        const start = (page - 1) * PAGE_SIZE;
        return filteredProperties.slice(start, start + PAGE_SIZE);
    }, [filteredProperties, page]);

    const goToPage = (nextPage: number) => {
        const safePage = Math.min(Math.max(1, nextPage), totalPages);
        setPage(safePage);
        sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <section ref={sectionRef} className="properties" id="empreendimentos">
            <TitleSections
                title="EMPREENDIMENTOS"
                description="Conheça nossos imóveis disponíveis."
            />
            <ListingFilter values={filter} onChange={onFilterChange} />
            {filteredProperties.length > 0 && (
                <div className="properties-grid">
                    {paginatedProperties.map((item) => (
                        <article key={item.id} className="properties-card">
                            <div className="properties-card-image-wrap">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="properties-card-image"
                                />
                            </div>
                            <div className="properties-card-body">
                                <h3 className="properties-card-name">{item.name}</h3>
                                <p className="properties-card-location">
                                    <MapPin size={16} aria-hidden />
                                    <span>{item.location}</span>
                                </p>
                                <div className="properties-card-features">
                                    <span className="properties-card-feature">
                                        <BedDouble size={18} aria-hidden />
                                        {item.bedrooms}
                                    </span>
                                    <span className="properties-card-feature">
                                        <Bath size={18} aria-hidden />
                                        {item.bathrooms}
                                    </span>
                                    <span className="properties-card-feature">
                                        <Square size={18} aria-hidden />
                                        {item.area} m²
                                    </span>
                                </div>
                                <Link to={item.link ?? "/"} className="properties-card-btn">
                                    Saiba Mais
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            )}
            {filteredProperties.length > 0 && totalPages > 1 && (
                <nav className="properties-pagination" aria-label="Paginação dos empreendimentos">
                    <button
                        type="button"
                        className="properties-pagination-btn"
                        onClick={() => goToPage(page - 1)}
                        disabled={page === 1}
                        aria-label="Página anterior"
                    >
                        <ChevronLeft size={18} aria-hidden />
                        Anterior
                    </button>
                    <div className="properties-pagination-pages">
                        {Array.from({ length: totalPages }, (_, index) => {
                            const pageNumber = index + 1;
                            return (
                                <button
                                    key={pageNumber}
                                    type="button"
                                    className={`properties-pagination-page ${pageNumber === page ? "properties-pagination-page--active" : ""}`}
                                    onClick={() => goToPage(pageNumber)}
                                    aria-label={`Ir para a página ${pageNumber}`}
                                    aria-current={pageNumber === page ? "page" : undefined}
                                >
                                    {pageNumber}
                                </button>
                            );
                        })}
                    </div>
                    <button
                        type="button"
                        className="properties-pagination-btn"
                        onClick={() => goToPage(page + 1)}
                        disabled={page === totalPages}
                        aria-label="Próxima página"
                    >
                        Próxima
                        <ChevronRight size={18} aria-hidden />
                    </button>
                </nav>
            )}
            {filteredProperties.length === 0 && (
                <div className="properties-empty" role="status">
                    <p className="properties-empty-title">Nenhum imóvel encontrado</p>
                    <p className="properties-empty-text">
                        Tente ajustar os filtros para ver mais opções.
                    </p>
                </div>
            )}
        </section>
    );
}
