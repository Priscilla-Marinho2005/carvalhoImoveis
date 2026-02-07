import { useState, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight, MapPin, Square, BedDouble, Bath, Sun } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { getCloudinaryUrl } from "../config/cloudinary";
import "../style/components/_PropertiesLayout.scss";
import Navbar from "./NavBar";
import Footer from "./Footer";

const plantaData = [
    {
        id: 1,
        name: "Apartamento Tipo 3",
        src: "v1770326693/plantaTipo3BrisadosNobres_zhqrcu.jpg",
        alt: "Planta Tipo 3",
        area: "48,62 m²",
        quartos: 3,
        banheiros: 3,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento Tipo 2",
        src: "v1770326692/plantaTipo2BrisadosNobres_qnohpz.jpg",
        alt: "Planta Tipo 2",
        area: "42,50 m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 3,
        name: "Apartamento Tipo 1",
        src: "v1770326692/plantaTipo1BrisadosNobres_gkq7fm.jpg",
        alt: "Planta Tipo 1",
        area: "38,20 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

const carouselImages = [
    { id: 1, src: "v1770326692/empreendimentoBrisaDosNobres_kcaqav.jpg", alt: "Brisas Dos Nobres" },
    { id: 2, src: "v1770326690/BrisadosNobresSalaoDeFestas_virdfw.jpg", alt: "Salão de Festas" },
    { id: 3, src: "v1770326689/BrisadosNobresPiscina_jf3leq.jpg", alt: "Piscina" },
    { id: 4, src: "v1770326689/BrisadosNobresPetWash_rxxcg3.jpg", alt: "Pet Wash" },
    { id: 5, src: "v1770326688/BrisadosNobresCoworking_o4k3gh.jpg", alt: "Coworking" },
    { id: 6, src: "v1770326688/BrisadosNobresEspacoGourmet_zef5ok.jpg", alt: "Espaço Gourmet" },
    { id: 7, src: "v1770326687/BrisadosNobresChurrasqueira_xlgdpv.jpg", alt: "Churrasqueira" },
    { id: 8, src: "v1770326686/BrisadosNobresBrinquedoteca_rjiuzm.jpg", alt: "Brinquedoteca" },
    { id: 9, src: "v1770326684/BrisadosNobresBicicletario_ng6mpj.jpg", alt: "Bicicletário" },
    { id: 10, src: "v1770326682/BrisadosNobresAcademia_lew5b9.jpg", alt: "Academia" },
    { id: 11, src: "v1770326681/BisadosNobresPlaygound_ydktlc.jpg", alt: "Playground" },
];

export default function PropertiesLayout() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState<number>(0);
    const [plantIndex, setPlantIndex] = useState(0);
    const [plantDirection, setPlantDirection] = useState<number>(0);
    const totalSlides = carouselImages.length;

    const goNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
    }, [totalSlides]);

    const goPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
    }, [totalSlides]);

    const goTo = useCallback((index: number) => {
        setDirection(index > currentIndex ? 1 : -1);
        setCurrentIndex(index);
    }, [currentIndex]);

    const goPlantNext = useCallback(() => {
        setPlantDirection(1);
        setPlantIndex((prev) => (prev + 1) % plantaData.length);
    }, []);

    const goPlantPrev = useCallback(() => {
        setPlantDirection(-1);
        setPlantIndex((prev) => (prev - 1 + plantaData.length) % plantaData.length);
    }, []);

    const goToPlant = useCallback((index: number) => {
        setPlantDirection(index > plantIndex ? 1 : -1);
        setPlantIndex(index);
    }, [plantIndex]);

    useEffect(() => {
        const timer = setInterval(goNext, 5000);
        return () => clearInterval(timer);
    }, [goNext]);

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

    return (
        <div className="properties-layout">
            <header>
                <nav>
                    <Navbar />
                </nav>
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
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="properties-carousel__slide"
                            >
                                <img
                                    src={getCloudinaryUrl(carouselImages[currentIndex].src)}
                                    alt={carouselImages[currentIndex].alt}
                                    title={carouselImages[currentIndex].alt}
                                    draggable={false}
                                />
                            </motion.div>
                        </AnimatePresence>

                        <div className="properties-carousel__footer">
                            <div className="properties-carousel__dots" role="group" aria-label="Navegação do carrossel">
                                {carouselImages.map((_, index) => (
                                    <button
                                        key={carouselImages[index].id}
                                        type="button"
                                        aria-label={`Ir para imagem ${index + 1}${index === currentIndex ? " (atual)" : ""}`}
                                        className={`properties-carousel__dot ${index === currentIndex ? "properties-carousel__dot--active" : ""}`}
                                        onClick={() => goTo(index)}
                                    />
                                ))}
                            </div>
                            <p className="properties-carousel__caption">
                                {carouselImages[currentIndex].alt}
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
            </header>

            <main className="properties-main">
                <div className="properties-main__grid">
                    <section className="properties-details">
                        <p className="properties-details__location">
                            <MapPin size={18} aria-hidden className="properties-details__icon" />
                            Cordeiro, Recife - PE
                        </p>
                        <h2 className="properties-details__title">Brisas Dos Nobres</h2>
                        <p className="properties-details__description">
                            O Brisa dos Nobres fica próximo à Av. Caxangá e ao Parque de Exposições do Cordeiro, perto de escolas, supermercados, padarias e tudo o que você precisa para uma vida com mais comodidade. No coração do Cordeiro, surge o Brisa dos Nobres, um empreendimento que redefine o conceito de viver bem. Aqui é o lugar onde seu sonho de um lar ideal se torna realidade.
                        </p>
                        <div className="properties-details__features">
                            <div className="properties-details__card">
                                <Square size={24} aria-hidden className="properties-details__card-icon" />
                                <span className="properties-details__card-value">48,62 m²</span>
                                <span className="properties-details__card-label">Área privativa</span>
                            </div>
                            <div className="properties-details__card">
                                <BedDouble size={24} aria-hidden className="properties-details__card-icon" />
                                <span className="properties-details__card-value">3</span>
                                <span className="properties-details__card-label">Quartos</span>
                            </div>
                            <div className="properties-details__card">
                                <Bath size={24} aria-hidden className="properties-details__card-icon" />
                                <span className="properties-details__card-value">3</span>
                                <span className="properties-details__card-label">Banheiro</span>
                            </div>
                        </div>
                    </section>

                    <aside className="properties-sidebar">
                        <div className="properties-sidebar__card">
                            <p className="properties-sidebar__subtitle">Condições especiais de pagamento</p>
                            <p className="properties-sidebar__price">A partir de R$ 430.000,00</p>
                            <p className="properties-date">Prazo de Entrega: Setembro 2026</p>


                            <hr className="properties-hr" />

                            <p className="properties-sidebar__text">Fale com um especialista e simule seu financiamento sem compromisso.</p>
                            <a
                                href="https://wa.me/5581999999999"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="properties-sidebar__btn"
                            >
                                Chamar pelo WhatsApp
                            </a>
                        </div>
                    </aside>
                </div>

                <section className="properties-details__section">
                    <div className="properties-details__grid">
                        <div className="properties-details__block properties-details__block--location">
                            <h3 className="properties-details__block-title">LOCALIZAÇÃO</h3>
                            <p className="properties-details__location-desc">Maranguape I é um bairro em crescimento, com ótima infraestrutura urbana e fácil acesso às principais vias da região.</p>
                            <ul className="properties-details__location-list">
                                <li><MapPin size={16} aria-hidden className="properties-details__location-icon" />5 min do centro de Paulista</li>
                                <li><MapPin size={16} aria-hidden className="properties-details__location-icon" />Próximo a escolas e creches</li>
                                <li><MapPin size={16} aria-hidden className="properties-details__location-icon" />Fácil acesso à PE-15</li>
                                <li><MapPin size={16} aria-hidden className="properties-details__location-icon" />Comércio variado na região</li>
                            </ul>
                        </div>
                        <div className="properties-details__block properties-details__block--leisure">
                            <h3 className="properties-details__block-title">ÁREAS DE LAZER</h3>
                            <ul className="properties-details__leisure-list">
                                <li>Piscina adulto e infantil</li>
                                <li>Salão de festas</li>
                                <li>Playground</li>
                                <li>Quadra poliesportiva</li>
                                <li>Churrasqueira</li>
                                <li>Academia</li>
                                <li>Portaria 24h</li>
                                <li>Bicicletário</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="properties-main__content properties-planta-section">
                    <h3 className="properties-planta-section__title">Planta do Imóvel</h3>
                    <div className="properties-planta-section__grid">
                        <div className="properties-planta-info">
                            <h4 className="properties-planta-info__name">{plantaData[plantIndex].name}</h4>
                            <div className="properties-planta-info__specs">
                                <div className="properties-planta-info__item">
                                    <Square size={24} aria-hidden className="properties-planta-info__icon" />
                                    <div className="properties-planta-info__text">
                                        <span className="properties-planta-info__value">{plantaData[plantIndex].area}</span>
                                        <span className="properties-planta-info__label">Área privativa</span>
                                    </div>
                                </div>
                                <div className="properties-planta-info__item">
                                    <BedDouble size={24} aria-hidden className="properties-planta-info__icon" />
                                    <div className="properties-planta-info__text">
                                        <span className="properties-planta-info__value">{plantaData[plantIndex].quartos}</span>
                                        <span className="properties-planta-info__label">Quartos</span>
                                    </div>
                                </div>
                                <div className="properties-planta-info__item">
                                    <Bath size={24} aria-hidden className="properties-planta-info__icon" />
                                    <div className="properties-planta-info__text">
                                        <span className="properties-planta-info__value">{plantaData[plantIndex].banheiros}</span>
                                        <span className="properties-planta-info__label">Banheiro{plantaData[plantIndex].banheiros > 1 ? "s" : ""}</span>
                                    </div>
                                </div>
                                <div className="properties-planta-info__item">
                                    <Sun size={24} aria-hidden className="properties-planta-info__icon" />
                                    <div className="properties-planta-info__text">
                                        <span className="properties-planta-info__value">Varanda</span>
                                        <span className="properties-planta-info__label">
                                        {plantaData[plantIndex].varanda ? "Sim" : "Não"}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="properties-planta">
                            <div className="properties-planta__row">
                                <button
                                    type="button"
                                    className="properties-planta__btn properties-planta__btn--prev"
                                    onClick={goPlantPrev}
                                    aria-label="Planta anterior"
                                >
                                    <ChevronLeft size={24} aria-hidden />
                                </button>
                                <div className="properties-planta__viewport">
                                    <AnimatePresence mode="wait" custom={plantDirection} initial={false}>
                                        <motion.div
                                            key={plantIndex}
                                            custom={plantDirection}
                                            variants={slideVariants}
                                            initial="enter"
                                            animate="center"
                                            exit="exit"
                                            className="properties-planta__slide"
                                        >
                                            <img
                                                src={getCloudinaryUrl(plantaData[plantIndex].src)}
                                                alt={plantaData[plantIndex].alt}
                                                title={plantaData[plantIndex].alt}
                                                draggable={false}
                                            />
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                                <button
                                    type="button"
                                    className="properties-planta__btn properties-planta__btn--next"
                                    onClick={goPlantNext}
                                    aria-label="Próxima planta"
                                >
                                    <ChevronRight size={24} aria-hidden />
                                </button>
                            </div>
                            <div className="properties-planta__dots" role="group" aria-label="Navegação plantas">
                                {plantaData.map((_, index) => (
                                    <button
                                        key={plantaData[index].id}
                                        type="button"
                                        aria-label={`Ir para planta ${index + 1}${index === plantIndex ? " (atual)" : ""}`}
                                        className={`properties-planta__dot ${index === plantIndex ? "properties-planta__dot--active" : ""}`}
                                        onClick={() => goToPlant(index)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <footer>
                <Footer />
            </footer>
        </div>
    );
}
