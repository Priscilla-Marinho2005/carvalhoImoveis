import { useMemo } from "react";
import Navbar from "./NavBar";
import Filter, { type FilterValues } from "./Filter";
import { MapPin } from "lucide-react";
import { properties } from "../data/properties";
import type { Property } from "../data/properties";
import { scrollToSection } from "../utils/scroll";
import '../../src/style/components/_hero.scss';

function getUniqueCitiesFromProperties(props: Property[]): string[] {
    const cities = [...new Set(props.map((p) => p.city))];
    return cities.filter(Boolean).sort();
}

interface HeroProps {
    filter: FilterValues;
    onFilterChange: (values: FilterValues) => void;
}

export default function Hero({ filter, onFilterChange }: HeroProps) {
    const cities = useMemo(() => getUniqueCitiesFromProperties(properties), []);

    return (
        <header className="hero" id="inicio">
            <nav>
                <Navbar />
            </nav>

            <div className="hero-content">
                <div className="hero-text">
                    <span className="hero-pill">
                        <MapPin size={16} aria-hidden style={{ color: "var(--color-yellow)" }} />
                        Imobiliária em Camaragibe - PE
                    </span>
                    <h1>O lugar ideal para viver sua <span className="hero-highlight">próxima história.</span></h1>
                    <p>Encontre casas e apartamentos que combinam com seus planos, com a confiança e o atendimento que você merece.</p>
                </div>

                <Filter
                    values={filter}
                    cities={cities}
                    onChange={onFilterChange}
                    variant="hero"
                    onSearch={() => scrollToSection("empreendimentos")}
                />
            </div>
        </header>
    )
}
