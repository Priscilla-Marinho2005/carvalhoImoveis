import Navbar from "./NavBar";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import imagem1 from '../../src/assets/heroImages/empreendimentoBrisaDosNobres.jpg';
import imagem2 from '../../src/assets/heroImages/StartCostaDouradaGuarita.jpg';
import imagem3 from '../../src/assets/heroImages/empreendimentoLikeBoaVista.png';
import imagem4 from '../../src/assets/heroImages/empreendimentoStartRecife.jpg';
import '../../src/style/components/_hero.scss';

const floatTransition = {
    repeat: Infinity,
    repeatType: "reverse" as const,
    duration: 4,
    ease: "easeInOut" as const,
};

const stagger = [0, 0.1, 0.2, 0.3];

export default function Hero() {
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
                        src={imagem1}
                        alt=""
                        className="hero-img-1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: [0, -8, 0] }}
                        whileHover={{ scale: 1.03 }}
                        transition={{
                            opacity: { duration: 0.5, delay: stagger[0] },
                            y: { ...floatTransition, delay: 0.6 + stagger[0] },
                            scale: { duration: 0.25 },
                        }}
                    />
                    <motion.img
                        src={imagem2}
                        alt=""
                        className="hero-img-2"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: [0, -6, 0] }}
                        whileHover={{ scale: 1.03 }}
                        transition={{
                            opacity: { duration: 0.5, delay: stagger[1] },
                            y: { ...floatTransition, delay: 0.6 + stagger[1] },
                            scale: { duration: 0.25 },
                        }}
                    />
                    <motion.img
                        src={imagem3}
                        alt=""
                        className="hero-img-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: [0, -6, 0] }}
                        whileHover={{ scale: 1.03 }}
                        transition={{
                            opacity: { duration: 0.5, delay: stagger[2] },
                            y: { ...floatTransition, delay: 0.6 + stagger[2] },
                            scale: { duration: 0.25 },
                        }}
                    />
                    <motion.img
                        src={imagem4}
                        alt=""
                        className="hero-img-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, y: [0, -6, 0] }}
                        whileHover={{ scale: 1.03 }}
                        transition={{
                            opacity: { duration: 0.5, delay: stagger[3] },
                            y: { ...floatTransition, delay: 0.6 + stagger[3] },
                            scale: { duration: 0.25 },
                        }}
                    />
                </div>
            </div>

        </header>
    )
}