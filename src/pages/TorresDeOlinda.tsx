import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326825/empreendimentoTorresDeOlinda_vimrf6.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326826/torreesDeOlindaPracaDeJogos_wdm2v0.jpg", alt: "Praça de Jogos", title: "Praça de Jogos" },
    { id: 3, src: "v1770326827/torresDeOlindaAreaFitness_de1era.jpg", alt: "Área Fitness", title: "Área Fitness" },
    { id: 4, src: "v1770326827/torresDeOlindaEspacoPet_u6thuu.jpg", alt: "Espaço Pet", title: "Espaço Pet" },
    { id: 5, src: "v1770326828/torresDeOlindaGazebo_adyj3p.jpg", alt: "Gazebo", title: "Gazebo" },
    { id: 6, src: "v1770326828/torresDeOlindaPiscina_ixmyjc.jpg", alt: "Piscina", title: "Piscina" },
    { id: 7, src: "v1770326829/torresDeOlindaPlayground_hxfzab.jpg", alt: "Playground", title: "Playground" },
    { id: 8, src: "v1770326829/torresDeOlindaRedario_kb9eza.jpg", alt: "Redário", title: "Redário" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta com Garden",
        src: "v1770326826/plantaTerreoGardenTorresDeOlinda_hxefxo.jpg",
        alt: "Planta com Garden",
        title: "Planta com Garden",
        area: "45,46m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Tipo",
        src: "v1770326826/plantaTipoTorresDeOlinda_mvb0rv.jpg",
        alt: "Planta Tipo",
        title: "Planta Tipo",
        area: "45,46m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function TorresDeOlinda() {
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
                title="Torres de Olinda"
                location="Av. Transamazônica - Jardim Brasil, Olinda - PE"
                locationUrl={"https://maps.app.goo.gl/hy23BqFx88eGAK7k9"}
                description="Empreendimento com unidades de 2 quartos e 2 banheiros, em opções com garden ou tipo. Completa área de lazer com piscina, praça de jogos, fitness, gazebo, playground e redário."
                locationDescription="Localizado no Jardim Brasil, Olinda, na Av. Transamazônica, com fácil acesso a academias, supermercados e universidades."
                locationHighlights={[
                    "Smart Fit - 4 minutos",
                    "Mix Matheus - 4 minutos",
                    "UNIAESO - 2 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Prainha",
                    "Espaço Fitness",
                    "Estacionamento",
                    "Espaço Pet",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 278.000,00"
                deliveryDate="Prazo de Entrega: Abril 2026"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}