import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326692/empreendimentoBrisaDosNobres_kcaqav.jpg", alt: "Brisas Dos Nobres", title: "Brisas Dos Nobres" },
    { id: 2, src: "v1770326690/BrisadosNobresSalaoDeFestas_virdfw.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 3, src: "v1770326689/BrisadosNobresPiscina_jf3leq.jpg", alt: "Piscina", title: "Piscina" },
    { id: 4, src: "v1770326689/BrisadosNobresPetWash_rxxcg3.jpg", alt: "Pet Wash", title: "Pet Wash" },
    { id: 5, src: "v1770326688/BrisadosNobresCoworking_o4k3gh.jpg", alt: "Coworking", title: "Coworking" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Tipo 3",
        src: "v1770326693/plantaTipo3BrisadosNobres_zhqrcu.jpg",
        alt: "Planta Tipo 3",
        title: "Tipo 3",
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
        title: "Tipo 2",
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
        title: "Tipo 1",
        area: "38,20 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

export default function BrisasDosNobres() {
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
            title="Brisa dos Nobres"
            location="Cordeiro, Recife - PE"
            description="O Brisa dos Nobres fica próximo à Av. Caxangá e ao Parque de Exposições do Cordeiro, perto de escolas, supermercados, padarias e tudo o que você precisa para uma vida com mais comodidade."
            locationDescription="Maranguape I é um bairro em crescimento, com ótima infraestrutura urbana e fácil acesso às principais vias da região."
            locationHighlights={[
                "5 min do centro de Paulista",
                "Fácil acesso à PE-15",
                "Próximo a escolas e creches",
                "Comércio variado na região",
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Playground",
                "Quadra poliesportiva",
                "Churrasqueira",
                "Academia",
                "Portaria 24h",
                "Bicicletário",
            ]}
            price="A partir de R$ 249.000,00"
            deliveryDate="Prazo de Entrega: Setembro 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}