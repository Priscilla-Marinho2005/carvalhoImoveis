import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326783/empreendimentoPatioSolare_r3p0ow.jpg", alt: "Patio Solare - Fachada", title: "Patio Solare" },
    { id: 2, src: "v1770326784/patioSoalreAcademia_gslbfj.jpg", alt: "Academia", title: "Academia" },
    { id: 3, src: "v1770326784/patioSolareBriquedoteca_i3rhmy.jpg", alt: "Briquedoteca", title: "Briquedoteca" },
    { id: 4, src: "v1770326785/patioSolareCampo_bfhfm7.jpg", alt: "Mini Campo", title: "Mini Campo" },
    { id: 5, src: "v1770326785/patioSolareChurracaria_ud5yja.jpg", alt: "Churracaria", title: "Churracaria" },
    { id: 6, src: "v1770326785/patioSolareEspacoFitness_b3zy34.jpg", alt: "Espaço de Fitness", title: "Espaço de Fitness" },
    { id: 7, src: "v1770326786/patioSolareGazebo_m0la82.jpg", alt: "Gazebo", title: "Gazebo" },
    { id: 8, src: "v1770326786/patioSolareLavanderia_zzxj2a.jpg", alt: "Lavanderia", title: "Lavanderia" },
    { id: 9, src: "v1770326787/patioSolarePraca_pkyh7o.jpg", alt: "Praça", title: "Praça" },
    { id: 10, src: "v1770326787/patioSolareRedario_ynr9wo.jpg", alt: "Redário", title: "Redário" },
    { id: 11, src: "v1770326787/patioSolareSalaoFesta_smb09t.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 12, src: "v1770326788/patioSolareSpar_rk2lap.jpg", alt: "Spa", title: "Spa" },
    { id: 13, src: "v1770326789/pstioSolareParque_lgm7yh.jpg", alt: "Parque", title: "Parque" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta 1",
        src: "v1770326788/plantaTipo1PatioSolare_cqkilc.jpg",
        alt: "Planta 1",
        title: "Tipo 1",
        area: "49,11m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta 2",
        src: "v1770326788/plantaTipo2PatioSolare_mxmc79.jpg",
        alt: "Planta 2",
        title: "Tipo 2",
        area: "48,25m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function PatioSolare() {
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
            title="Patio Solare"
            location="R. Professsor Pedro Augusto Carneiro Leão, 13 - Imbiribeira, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/49XjSTYyyNPPmNwDA"}
            description="O Patio Solare oferece apartamentos de 48,25 m² a 49,11 m² com 2 quartos, 2 banheiros e opção com varanda. Condomínio completo com piscina adulto e infantil, salão de festas, academia, spa, mini campo, brinquedoteca, churrasqueira, redário e self market — lazer e bem-estar na Imbiribeira."
            locationDescription="Na Imbiribeira, na R. Professor Pedro Augusto Carneiro Leão, o empreendimento fica próximo ao Colégio CGE, ao Shopping Recife e à Praia de Boa Viagem. Bairro consolidado da Zona Sul com excelente infraestrutura, comércio e fácil acesso às principais vias."
            locationHighlights={[
                "Colégio CGE - 5 min",
                "Shopping Recife - 6 min",
                "Praia de Boa viagem - 10 min",
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Mini Campo",
                "Academia",
                "Spa",
                "Self Market",
                "Lavanderia"
            ]}
            price="A partir de R$ 350.000,00"
            deliveryDate="Prazo de Entrega: Junho de 2028"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}