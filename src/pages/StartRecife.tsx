import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326815/empreendimentoStartRecife_qfyekj.jpg", alt: "Fachada Start Recife", title: "Fachada" },
    { id: 2, src: "v1770326817/startRecifeAreaDeJogos_yuygpy.jpg", alt: "Area de Jogos", title: "Area de Jogos" },
    { id: 3, src: "v1770326817/startRecifeAreaFestas_rqe8jp.jpg", alt: "Area de Festas", title: "Area de Festas" },
    { id: 4, src: "v1770326818/startRecifeAreaLazer_lzrpik.jpg", alt: "Area Lazer", title: "Area Lazer" },
    { id: 5, src: "v1770326819/startRecifeAreaPet_deilm6.jpg", alt: "Area Pet", title: "Area Pet" },
    { id: 6, src: "v1770326819/startRecifeBrinquedoteca_dnwqmj.jpg", alt: "Brinquedoteca", title: "Brinquedoteca" },
    { id: 7, src: "v1770326820/startRecifePiscina_hdir0w.jpg", alt: "Sala", title: "Sala" },
    { id: 8, src: "v1770326821/startRecifePlaygound_sthvau.jpg", alt: "PlayGround", title: "PlayGround" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Baixa",
        src: "v1770326816/plantaSatartRecife_zvzuxv.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "42m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    }
];

export default function StartRecife() {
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
                title="Condomínio Start Recife"
                location="Estrada da Mumbeca, Guabiraba, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/ksm7EX7x7iywrgKD7"}
                description="Empreendimento com 2 quartos, opções com varanda. Projetado para oferecer conforto e lazer."
                locationDescription="Localizado em Recife, com fácil acesso a comércios e transporte."
                locationHighlights={[
                    "Mercado de Casa Amarela - 20 minutos",
                    "Terminal Integrado Macaxeira - 20 minutos",
                    "Universidade Federal de Pernambuco - 20 minutos",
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
                price="A partir de R$ 211.000,00"
                deliveryDate="Prazo de Entrega: Em 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

