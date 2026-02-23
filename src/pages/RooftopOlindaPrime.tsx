import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326797/empreendimentoRooftopOlindaPrime_okl7cm.jpg", alt: "Fachada Rooftop Olinda Prime", title: "Fachada" },
    { id: 2, src: "v1770326799/rooftopOlindaPrimeAreaGourmet_kisk8z.jpg", alt: "Área Gourmet", title: "Área Gourmet" },
    { id: 3, src: "v1770326800/rooftopOlindaPrimeCoworking_ysiejm.jpg", alt: "Coworking", title: "Coworking" },
    { id: 4, src: "v1770326800/rooftopOlindaPrimeFachadaRooftop_ytwppz.jpg", alt: "Fachada Rooftop", title: "Fachada Rooftop" },
    { id: 5, src: "v1770326800/rooftopOlindaPrimePiscina_z34pns.jpg", alt: "Piscina", title: "Piscina" },
    { id: 6, src: "v1770326801/rooftopOlindaPrimeSalaoDeFesta_rvda9w.jpg", alt: "Área de Festas", title: "Área de Festas" },
    { id: 7, src: "v1770326801/rooftopOlindaPrimeTerraco_ul4lwi.jpg", alt: "Terraço", title: "Terraço" },
    { id: 8, src: "v1770326808/rooftopOlindaPrimeAcademia_cklwfd.jpg", alt: "Academia", title: "Academia" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Baixa",
        src: "v1770326798/plantaRooftopOlindaPrime_poh1wf.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "39,78m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function RooftopOlindaPrime() {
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
                title="Rooftop Olinda Prime"
                location="R. Rodizita, 390a - Jardim Atlântico, Olinda - PE"
                locationUrl={"https://maps.app.goo.gl/bLYXhtCC8AreuVPEA"}
                description="Condomínio vertical com rooftop exclusivo: apartamentos de 2 quartos, academia, coworking, área gourmet e piscina. Conforto e praticidade em Olinda."
                locationDescription="Situado no Jardim Atlântico, em Olinda, com fácil acesso ao Shopping Patteo Olinda, hospitais e principais vias da região metropolitana."
                locationHighlights={[
                    "Shoppig Patteo Olinda - 39 minutos",
                    "Hospital Esperança - 29 minutos",
                    "Capela Divino Espírito Santo - 13 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Estacionamento",
                    "Coworking",
                    "Espaços para Festas",
                    "Lavanderia",
                    "Academia"
                ]}
                price="A partir de R$ 205.000,00"
                deliveryDate="Prazo de Entrega: Junho 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

