import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326635/empreendimentoAuroraDosPassaros_vdadki.jpg", alt: "Fachada Aurora Dos Passaros", title: "Fachada" },
    { id: 2, src: "v1770326635/auroraDosPassarosSelfMarket_er1fhy.jpg", alt: "Self Market", title: "Self Market" },
    { id: 3, src: "v1770326633/auroraDosPassarosSalaoDeFestas_bx2yqf.jpg", alt: "Area de Festas", title: "Area de Festas" },
    { id: 4, src: "v1770326631/auroraDosPassarosQuadraAreia_gjpzlu.jpg", alt: "Campo de Areia", title: "Campo de Areia" },
    { id: 5, src: "v1770326629/auroraDosPassarosParque_kthho5.jpg", alt: "Parque", title: "Parque" },
    { id: 6, src: "v1770326630/auroraDosPassarosPiscina_nt5wzz.jpg", alt: "Piscina", title: "Piscina" },
    { id: 7, src: "v1770326627/auroraDosPassarosMiniCampo_jfeqyf.jpg", alt: "Mini Campo", title: "Mini Campo" },
    { id: 8, src: "v1770326626/auroraDosPassarosFoodtruck_yrgztt.jpg", alt: "Foodtruck", title: "Foodtruck" },
    { id: 9, src: "v1770326624/auroraDosPassarosChurrasqueira_bpsx3x.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 10, src: "v1770326621/auroraDosPassarosAreaFitness_xotmac.jpg", alt: "Área Fitness", title: "Área Fitness" },

];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Com Garden",
        src: "v1770326637/plantaGardenAuroraDosPassaros_bg6syt.jpg",
        alt: "Planta Com Garden",
        title: "Área privativa",
        area: "56,38m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Tipo",
        src: "v1770326638/plantaTipoAuroraDosPassaros_btckwo.jpg",
        alt: "Planta Tipo",
        title: "Área privativa",
        area: "45,46m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function AuroraDosPassaros() {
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
                title="Aurora dos Passaros"
                location="Via Local D - Aurora, Paulista - PE"
                locationUrl={`https://maps.app.goo.gl/y9HBNc6c5JKj43Fv8`}
                description="Empreendimento com 2 quartos, opções com varandas e com jardins. Projetado para oferecer conforto e lazer."
                locationDescription="Localizado na Paulista, com fácil acesso a comércios e transporte."
                locationHighlights={[
                    "Shopping NorthWay - 10 minutos",
                    "Atacadão Paulista - 12 minutos",
                    "Escola Maria Mailes - 5 minutos",
                ]}
                leisureAreas={[
                    "Self Market",
                    "Piscina",
                    "Estacionamento",
                    "Bicicletário",
                    "Playground",
                    "Espaços para Festas",
                    "Praça",
                    "Area de Jogos e Esportes"
                ]}
                price="A partir de R$ 250.000,00"
                deliveryDate="Prazo de Entrega: Março de 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

