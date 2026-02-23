import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326809/startCostaDourada2Portaria_d2iyva.png", alt: "Fachada Start Costa Dourada 2", title: "Fachada" },
    { id: 2, src: "v1770326812/startCostaDourada2Redario_apqq79.png", alt: "Redário", title: "Redário" },
    { id: 3, src: "v1770326811/startCostaDourada2SalaoDeFesta_b84lvv.png", alt: "Area de Festas", title: "Area de Festas" },
    { id: 4, src: "v1770326810/startCostaDourada2CampoDeFutebol_ounqfg.png", alt: "Campo de Futebol", title: "Campo de Futebol" },
    { id: 5, src: "v1770326805/StartCostaDouradaQuadra_bzxuh3.jpg", alt: "Quadra", title: "Quadra" },
    { id: 6, src: "v1770326809/startCostaDourada2Piscina_tmgqzh.png", alt: "Piscina", title: "Piscina" },
    { id: 8, src: "v1770326808/startCostaDourada2AreaPet_x5cm3p.png", alt: "Área Pet", title: "Área Pet" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Baixa",
        src: "v1770326806/plantaCostaDourada2_itts7x.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "44,75m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function StartCostaDourada2() {
    const navigate = useNavigate();
    const handleBack = useCallback(() => {
        navigate("/", { replace: false });
        setTimeout(() => {
            const el = document.getElementById("empreendimentos");
            if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
    }, [navigate]);

    return (
        <>
            <Navbar />
            <PropertiesLayout
                title="Condomínio Start Costa Dourada II"
                location="Ibimirim, s/n, Garapu, Cabo De Santo Agostinho - PE"
                locationUrl={"https://maps.app.goo.gl/RNeWGzrJj97ZedXu8"}
                description="Empreendimento com 2 quartos, opções sem varanda. Projetado para oferecer conforto e lazer."
                locationDescription="Localizado no Cabo de Santo Agostinho, com fácil acesso a comércios e transporte."
                locationHighlights={[
                    "Shopping Costa Dourada - 10 minutos",
                    "Atacadão - Cabo de Santo Agostinho - 18 minutos",
                    "UFRPE Campus das Engenharias - 20 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Estacionamento",
                    "Bicicletário",
                    "Playground",
                    "Espaços para Festas",
                    "Praça",
                    "Area de Jogos e Esportes"
                ]}
                price="A partir de R$ 225.000,00"
                deliveryDate="Prazo de Entrega: Em 36 Meses"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

