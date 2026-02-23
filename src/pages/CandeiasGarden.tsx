import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326705/candeiasGardenPiscina_vnqoqq.jpg", alt: "Brisas Dos Nobres", title: "Brisas Dos Nobres" },
    { id: 2, src: "v1770326707/candeiasGardenSalaoDeFesta_rhhaya.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 3, src: "v1770326706/candeiasGardenQuadra_ksyuq4.jpg", alt: "Quadra de Esportes", title: "Quadra de Esportes" },
    { id: 4, src: "v1770326706/candeiasGardenPlayground_r8qbsg.jpg", alt: "Playground", title: "Playground" },
    { id: 5, src: "v1770326705/candeiasGardenAreaPet_a7lote.jpg", alt: "Área Pet", title: "Área Pet" },
    { id: 6, src: "v1770326704/candeiasGardenAreaFuncional_h6xr9h.jpg", alt: "Área Funcional", title: "Área Funcional" },
    { id: 7, src: "v1770326703/candeiasGardenArea_gyfotb.jpg", alt: "Churrasqueira", title: "Churrasqueira" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Com 2 Áreas Privativas",
        src: "v1770326708/plantaComDuasAreasPrivativas_lej6bs.jpg",
        alt: "Planta Com 2 Áreas Privativas",
        title: "Com 2 Áreas Privativas",
        area: "44.28 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento Com Área Privativa",
        src: "v1770326707/plantaComAreaPrivativa_u6nzqj.jpg",
        alt: "Planta Com Área Privativa",
        title: "Com Área Privativa",
        area: "40.28 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Apartamento Tipo",
        src: "v1770326708/plantaTipo_dkzqmv.jpg",
        alt: "Planta Tipo",
        title: "Apartamento Tipo",
        area: "40.28 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

export default function CandeiasGarden() {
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
            title="Candeias Garden"
            location="R. Cel. Kléber de Andrade, 1720 - Candeias, Jaboatão dos Guararapes - PE"
                locationUrl={"https://maps.app.goo.gl/a49pUhpM4FaASqzC8"}
            description="Apartamentos de 40,28 m² com 2 quartos e 1 banheiro em Candeias, a poucos minutos da praia. Condomínio com áreas de lazer completas — piscina, salão de festas, academia e muito mais — para o dia a dia da sua família."
            locationDescription="Candeias é um dos bairros mais valorizados de Jaboatão dos Guararapes, com praias próximas, comércio variado e boa infraestrutura. Transporte público, escolas e supermercados facilitam o cotidiano e garantem qualidade de vida."
            locationHighlights={[
                "Atacadão - 15 min",
                "Praia de Candeias - 20 min",
                "Colégio Interação Candeias - 15 min"
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Playground",
                "Churrasqueira",
                "Academia",
                "Bicicletário",
                "Garagem",
                "Quadra de Esportes"
            ]}
            price="A partir de R$ 211.000,00"
            deliveryDate="Prazo de Entrega: Outubro de 2028"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}