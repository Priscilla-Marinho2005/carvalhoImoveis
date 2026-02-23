import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326789/PremierResidence_tuwzyt.jpg", alt: "Premier Residence - Fachada", title: "Premier Residence" },
    { id: 2, src: "v1770326790/PremierResidenceAcademia_xadzfu.jpg", alt: "Academia", title: "Academia" },
    { id: 3, src: "v1770326790/PremierResidenceEspacoKids_fu2vxl.jpg", alt: "Espaço kids", title: "Espaço kids" },
    { id: 4, src: "v1770326790/PremierResidencePiscina_rl2nqo.jpg", alt: "Piscina", title: "Piscina" },
    { id: 5, src: "v1770326791/PremierResidencePlayground_dki5po.jpg", alt: "Playground", title: "Playground" },
    { id: 6, src: "v1770326792/PremierResidenceQuadra_c8uubp.jpg", alt: "Quadra", title: "Quadra" },
    { id: 7, src: "v1770326792/PremierResidenceSalaoDeFesta_bl9du0.jpg", alt: "Salão de festas", title: "Salão de festas" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Sem Varanda",
        src: "v1770326791/PremierResidencePlantaTipo_ugrsr1.jpg",
        alt: "Planta Sem Varanda",
        title: "Sem Varanda",
        area: "49,11m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Com Varanda",
        src: "v1770326791/PremierResidencePlantaAreaPrivativa_bakgcf.jpg",
        alt: "Planta Com Varanda",
        title: "Com Varanda",
        area: "48,25m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    }
];

export default function PremierResidence() {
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
                title="Premier Residence"
                location="Rua Lago Verde, 151, Iputinga - Recife - PE"
                locationUrl={"https://maps.app.goo.gl/ZrHzZt3xans6X9gQA"}
                description="O Premier Residence oferece apartamentos de 48,25 m² a 49,11 m² com 2 quartos, 1 banheiro e opção com ou sem varanda. Condomínio com piscina adulto e infantil, salão de festas, academia, quadra, espaço kids e playground — conforto e lazer na Iputinga."
                locationDescription="Na Iputinga, na Rua Lago Verde, o empreendimento fica próximo ao Mercadinho Iputinga, ao Hospital Barão de Lucena e à Escola Luz do Saber. Bairro residencial da Zona Oeste com boa infraestrutura, tranquilidade e acesso facilitado às principais vias de Recife."
                locationHighlights={[
                    "Mercadinho Iputinga - 15 min",
                    "Hospital Barão de Lucena - 15 min",
                    "Escola Luz do Saber - 15 min",
                ]}
                leisureAreas={[
                    "Piscina adulto e infantil",
                    "Salão de festas",
                    "Academia",
                    "Quadra"
                ]}
                price="A partir de R$ 325.000,00"
                deliveryDate="Prazo de Entrega: Dezembro de 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}