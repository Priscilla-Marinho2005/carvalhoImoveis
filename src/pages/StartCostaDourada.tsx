import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326804/StartCostaDouradaGuarita_psiyam.jpg", alt: "Fachada Start Costa Dourada", title: "Fachada" },
    { id: 2, src: "v1770326806/StartCostaDouradaSalaoDeJogos_cuszwl.jpg", alt: "Area de Jogos", title: "Area de Jogos" },
    { id: 3, src: "v1770326806/StartCostaDouradaSalaoDeFestas_gpz3yq.jpg", alt: "Area de Festas", title: "Area de Festas" },
    { id: 4, src: "v1770326805/StartCostaDouradaRedario_olkdk8.jpg", alt: "Redário", title: "Redário" },
    { id: 5, src: "v1770326805/StartCostaDouradaQuadra_bzxuh3.jpg", alt: "Quadra", title: "Quadra" },
    { id: 6, src: "v1770326804/StartCostaDouradaPlayground_lzerso.jpg", alt: "Playground", title: "Playground" },
    { id: 7, src: "v1770326804/StartCostaDouradaPiscina_ztzujb.jpg", alt: "Piscina", title: "Piscina" },
    { id: 8, src: "v1770326803/StartCostaDouradaEspacoPet_enkulf.jpg", alt: "Área Pet", title: "Área Pet" },
    { id: 9, src: "v1770326803/StartCostaDouradaEspacoKids_ktiux4.jpg", alt: "Área Kids", title: "Área Kids" },
    { id: 10, src: "v1770326803/StartCostaDouradaChurrasqueira_lpvc3f.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 11, src: "v1770326802/StartCostaDouradaAcademia_ymnjbk.jpg", alt: "Academia", title: "Academia" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Baixa 1",
        src: "planta1costaDourada_ogbjkr.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "46,25m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 1,
        name: "Planta Baixa 2",
        src: "v1770326802/planta2CostaDourada_npokwf.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "47,38m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function StartCostaDourada() {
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
                title="Condomínio Start Costa Dourada"
                location="Av. Almirante Paulo Moreira, Garapu, Cabo de Santo Agostinho - PE"
                locationUrl={"https://maps.app.goo.gl/PHrwmwpzAGJEH1hZ6"}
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
                price="A partir de R$ 245.000,00"
                deliveryDate="Prazo de Entrega: Em 1 Mês"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

