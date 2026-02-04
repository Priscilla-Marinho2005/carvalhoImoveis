import { MapPin, BedDouble, Bath, Square } from "lucide-react";
import TitleSections from "./TitleSections";
import { properties } from "../data/properties";
import "../style/components/_Properties.scss";

export default function Properties() {
    return (
        <section className="properties">
            <TitleSections
                title="EMPREENDIMENTOS"
                description="Conheça nossos imóveis disponíveis."
            />
            <div className="properties-grid">
                {properties.map((item) => (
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
                                {item.location}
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
                            <a
                                href={item.link ?? "#"}
                                className="properties-card-btn"
                            >
                                Saiba Mais
                            </a>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
