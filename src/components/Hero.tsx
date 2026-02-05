import { useState, useEffect } from "react";
import Navbar from "./NavBar";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import { getCloudinaryUrl } from "../config/cloudinary";
import '../../src/style/components/_hero.scss';

const MOBILE_BREAKPOINT = 768;

const floatTransition = {
    repeat: Infinity,
    repeatType: "reverse" as const,
    duration: 4,
    ease: "easeInOut" as const,
};

const stagger = [0, 0.1, 0.2, 0.3];

export default function Hero() {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`);
        const update = () => setIsMobile(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    const staticProps = {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        transition: { duration: 0 },
    };

    const motionProps = (index: number, yValues: number[]) => ({
        initial: { opacity: 0 },
        animate: { opacity: 1, y: yValues },
        whileHover: { scale: 1.03 },
        transition: {
            opacity: { duration: 0.5, delay: stagger[index] },
            y: { ...floatTransition, delay: 0.6 + stagger[index] },
            scale: { duration: 0.25 },
        },
    });

    return (
        <header className="hero">
            <nav>
                <Navbar />
            </nav>

            <div className="hero-content">
                <div className="hero-text">
                    <span className="hero-pill">
                        <MapPin size={16} aria-hidden style={{ color: "var(--color-yellow)" }} />
                        Imobiliária em Recife-PE
                    </span>
                    <h1>Encontre o imóvel dos seus <span className="hero-highlight">sonhos</span></h1>
                    <p>A New Palace oferece os melhores imóveis em Recife-PE. Apartamentos com a qualidade e confiança que você merece</p>
                </div>

                <div className="hero-images">
                    <motion.img
                        src={getCloudinaryUrl("v1770326692/empreendimentoBrisaDosNobres_kcaqav.jpg") || "https://res.cloudinary.com/dkgjwrjpv/image/upload/v1770326692/empreendimentoBrisaDosNobres_kcaqav.jpg"}
                        alt="Brisas Dos Nobres"
                        title="Brisas Dos Nobres"
                        className="hero-img-1"
                        {...(isMobile ? staticProps : motionProps(0, [0, -8, 0]))}
                    />
                    <motion.img
                        src={getCloudinaryUrl("v1770326804/StartCostaDouradaGuarita_psiyam.jpg") || "https://res.cloudinary.com/dkgjwrjpv/image/upload/v1770326804/StartCostaDouradaGuarita_psiyam.jpg"}
                        alt="Start Costa Dourada"
                        title="Start Costa Dourada"
                        className="hero-img-2"
                        {...(isMobile ? staticProps : motionProps(1, [0, -6, 0]))}
                    />
                    <motion.img
                        src={getCloudinaryUrl("v1770326731/empreendimentoLikeBoaVista_bmd9f0.png") || "https://res.cloudinary.com/dkgjwrjpv/image/upload/v1770326731/empreendimentoLikeBoaVista_bmd9f0.png"}
                        alt="Like Boa Vista"
                        title="Like Boa Vista"
                        className="hero-img-3"
                        {...(isMobile ? staticProps : motionProps(2, [0, -6, 0]))}
                    />
                    <motion.img
                        src={getCloudinaryUrl("v1770326815/empreendimentoStartRecife_qfyekj.jpg") || "https://res.cloudinary.com/dkgjwrjpv/image/upload/v1770326815/empreendimentoStartRecife_qfyekj.jpg"}
                        alt="Start Recife"
                        title="Start Recife"
                        className="hero-img-4"
                        {...(isMobile ? staticProps : motionProps(3, [0, -6, 0]))}
                    />
                </div>
            </div>

        </header>
    )
}