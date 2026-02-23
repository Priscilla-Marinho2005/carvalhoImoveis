import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326542/vistaDoGolf_tficg4.jpg", alt: "Fachada Vista do Golf", title: "Fachada" },
    { id: 2, src: "v1770326543/vistaDoGolfAreaFitness_zq9ivz.jpg", alt: "Área Fitness", title: "Área Fitness" },
    { id: 3, src: "v1770326544/vistaDoGolfPlayground_oppn2t.jpg", alt: "Playground ", title: "Playground" },
    { id: 4, src: "v1770326545/vistaDoGolfPlayPet_ptzzlt.jpg", alt: "Play Pet", title: "Play Pet" },
    { id: 5, src: "v1770326545/vistaDoGolfSalaoDeFesta_p2wp5r.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta",
        src: "v1770326544/vistaDoGolfPlanta_kdh5is.jpg",
        alt: "Planta",
        title: "Planta",
        area: "36,7m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    }
];

export default function VistaDoGolf() {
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
                title="Vista do Golf"
                location="R. Emíliano Braga, 1069 - Várzea - Zona Norte, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/fHuSr1e6brC84UMF7"}
                description="Condomínio residencial na Várzea com apartamentos de 2 quartos e unidades. Completa área de lazer com academia, salão de festas, playground e espaço pet."
                locationDescription="Na Rua Emíliano Braga, região da Várzea — Zona Norte de Recife, com acesso facilitado a comércio, serviços e principais vias da cidade."
                locationHighlights={[
                    "UPA Caxangá - 5 minutos",
                    "Mix Mateus - 6 minutos",
                    "Academia - 2 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Espaço Crossfit",
                    "Place Pet",
                    "Segurança",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 232.376,00"
                deliveryDate="Prazo de Entrega: Em 18 Meses"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}