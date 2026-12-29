import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, Square, BedDouble, Bath, X } from "lucide-react";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { getCloudinaryUrl } from "../config/cloudinary";
import { buildWhatsAppUrl } from "../utils/whatsapp";
import { env } from "../config/env";
import type { ImageItem, PlantaItem } from "../types/property";
import "../style/components/_PropertiesLayout.scss";

export interface PropertiesLayoutProps {
    title: string;
    location: string;
    locationUrl?: string;
    description: string;
    locationDescription: string;
    locationHighlights: string[];
    leisureAreas: string[];
    price: string;
    deliveryDate: string;
    whatsapp?: string;
    carouselImages: ImageItem[];
    plantaData: PlantaItem[];
    initialCarouselIndex?: number;
}

export default function PropertiesLayout({
    title,
    location,
    locationUrl,
    description,
    locationDescription,
    locationHighlights,
    leisureAreas,
    price,
    deliveryDate,
    whatsapp,
    carouselImages,
    plantaData,
    initialCarouselIndex = 0,
}: PropertiesLayoutProps) {
    const carousel = carouselImages ?? [];
    const plantas = plantaData ?? [];
    const [currentIndex, setCurrentIndex] = useState(initialCarouselIndex);
    const [direction, setDirection] = useState<number>(0);
    const [enlargedPlant, setEnlargedPlant] = useState<PlantaItem | null>(null);
    const totalSlides = carousel.length;

    const goNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % Math.max(1, totalSlides));
    }, [totalSlides]);

    const goPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + Math.max(1, totalSlides)) % Math.max(1, totalSlides));
    }, [totalSlides]);

    const goTo = useCallback(
        (index: number) => {
            setDirection(index > currentIndex ? 1 : -1);
            setCurrentIndex(index);
        },
        [currentIndex]
    );

    useEffect(() => {
        if (totalSlides <= 1) return;
        const timer = setInterval(goNext, 5000);
        return () => clearInterval(timer);
    }, [goNext, totalSlides]);

    useEffect(() => {
        if (!enlargedPlant) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setEnlargedPlant(null);
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [enlargedPlant]);

    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 120 : -120,
            opacity: 0,
            scale: 0.97,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            transition: { type: "spring" as const, stiffness: 300, damping: 30 },
        },
        exit: (dir: number) => ({
            x: dir < 0 ? 120 : -120,
            opacity: 0,
            scale: 0.95,
            transition: { duration: 0.3 },
        }),
    };

    const envNumber = env.VITE_WHATSAPP_NUMBER;
    const whatsappHref = buildWhatsAppUrl(whatsapp || envNumber);

    return (
        <div className="properties-layout">
            {carousel.length > 0 && (
                <div className="properties-carousel">
                    <button
                        type="button"
                        className="properties-carousel__btn properties-carousel__btn--prev"
                        onClick={goPrev}
                        aria-label="Imagem anterior"
                    >
                        <ChevronLeft size={28} aria-hidden />
                    </button>
                    <div className="properties-carousel__viewport">
                        <AnimatePresence mode="wait" custom={direction} initial={false}>
                            <m.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="properties-carousel__slide"
                            >
                                <img
                                    src={getCloudinaryUrl(carousel[currentIndex % carousel.length].src)}
                                    alt={carousel[currentIndex % carousel.length].alt}
                                    title={carousel[currentIndex % carousel.length].alt}
                                    draggable={false}
                                />
                            </m.div>
                        </AnimatePresence>

                        <div className="properties-carousel__footer">
                            <div className="properties-carousel__dots" role="group" aria-label="Navegação do carrossel">
                                {carousel.map((_, index) => (
                                    <button
                                        key={carousel[index].id}
                                        type="button"
                                        aria-label={`Ir para imagem ${index + 1}${index === currentIndex ? " (atual)" : ""}`}
                                        className={`properties-carousel__dot ${index === currentIndex ? "properties-carousel__dot--active" : ""}`}
                                        onClick={() => goTo(index)}
                                    />
                                ))}
                            </div>
                            <p className="properties-carousel__caption">
                                {carousel[currentIndex % Math.max(1, carousel.length)]?.alt}
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        className="properties-carousel__btn properties-carousel__btn--next"
                        onClick={goNext}
                        aria-label="Próxima imagem"
                    >
                        <ChevronRight size={28} aria-hidden />
                    </button>
                </div>
            )}

            <main className="properties-main">
                <div className="properties-main__grid">
                    <section className="properties-details">
                        <p className="properties-details__location">
                            <MapPin size={18} aria-hidden className="properties-details__icon" />
                            {locationUrl ? (
                                <a href={locationUrl} target="_blank" rel="noopener noreferrer" className="properties-details__location-link">
                                    {location}
                                </a>
                            ) : (
                                location
                            )}
                        </p>
                        <h2 className="properties-details__title">{title}</h2>
                        <p className="properties-details__description">{description}</p>
                        <div className="properties-details__features">
                            {plantas[0] && (
                                <>
                                    <div className="properties-details__card">
                                        <Square size={24} aria-hidden className="properties-details__card-icon" />
                                        <span className="properties-details__card-value">{plantas[0].area}</span>
                                        <span className="properties-details__card-label">Área privativa</span>
                                    </div>
                                    <div className="properties-details__card">
                                        <BedDouble size={24} aria-hidden className="properties-details__card-icon" />
                                        <span className="properties-details__card-value">{plantas[0].quartos}</span>
                                        <span className="properties-details__card-label">Quartos</span>
                                    </div>
                                    <div className="properties-details__card">
                                        <Bath size={24} aria-hidden className="properties-details__card-icon" />
                                        <span className="properties-details__card-value">{plantas[0].banheiros}</span>
                                        <span className="properties-details__card-label">Banheiro{plantas[0].banheiros > 1 ? "s" : ""}</span>
                                    </div>
                                </>
                            )}
                        </div>
                    </section>

                    <aside className="properties-sidebar">
                        <div className="properties-sidebar__card">
                            {price && <p className="properties-sidebar__price">{price}</p>}
                            {deliveryDate && <p className="properties-date">{deliveryDate}</p>}

                            <hr className="properties-hr" />

                            <p className="properties-sidebar__text">Fale com um especialista e simule seu financiamento sem compromisso.</p>
                            {whatsappHref && (
                                <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="properties-sidebar__btn">
                                    Chamar pelo WhatsApp
                                </a>
                            )}
                        </div>
                    </aside>
                </div>

                <section className="properties-details__section">
                    <div className="properties-details__grid">
                        <div className="properties-details__block properties-details__block--location">
                            <h3 className="properties-details__block-title">LOCALIZAÇÃO</h3>
                            <p className="properties-details__location-desc">
                                {locationDescription ??
                                    ""}
                            </p>
                            <ul>
                                {(locationHighlights ??
                                    []
                                ).map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                        <div className="properties-details__block properties-details__block--leisure">
                            <h3 className="properties-details__block-title">DIFERENCIAIS</h3>
                            <ul className="properties-details__leisure-list">
                                {(leisureAreas ?? []).map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {plantas.length > 0 && (
                    <section className="properties-main__content properties-planta-section">
                        <h3 className="properties-planta-section__title">Planta do Imóvel</h3>
                        <div className="properties-planta-section__grid">
                            {plantas.map((planta) => (
                                <button
                                    key={planta.id}
                                    type="button"
                                    className="properties-planta-section__item"
                                    onClick={() => setEnlargedPlant(planta)}
                                    aria-label={`Ampliar ${planta.alt || planta.name}`}
                                >
                                    <img
                                        src={getCloudinaryUrl(planta.src)}
                                        alt={planta.alt}
                                        title={planta.alt}
                                        draggable={false}
                                    />
                                </button>
                            ))}
                        </div>
                    </section>
                )}
            </main>

            {enlargedPlant && (
                <div
                    className="properties-planta-lightbox"
                    role="dialog"
                    aria-modal="true"
                    aria-label={enlargedPlant.alt || enlargedPlant.name}
                    onClick={() => setEnlargedPlant(null)}
                >
                    <button
                        type="button"
                        className="properties-planta-lightbox__close"
                        onClick={() => setEnlargedPlant(null)}
                        aria-label="Fechar planta ampliada"
                    >
                        <X size={28} aria-hidden />
                    </button>
                    <img
                        className="properties-planta-lightbox__image"
                        src={getCloudinaryUrl(enlargedPlant.src)}
                        alt={enlargedPlant.alt}
                        onClick={(event) => event.stopPropagation()}
                    />
                </div>
            )}
        </div>
    );
}
