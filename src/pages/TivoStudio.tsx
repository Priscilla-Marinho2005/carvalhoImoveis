import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326821/empreendimentoTivo_f527q9.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326822/ticoStudioCoworking_ktyg0w.jpg", alt: "Coworking", title: "Coworking" },
    { id: 3, src: "v1770326823/tivoAcademia_js8vbh.jpg", alt: "Academia", title: "Academia" },
    { id: 4, src: "v1770326823/tivoLavanderia_fmkvas.jpg", alt: "Lavanderia", title: "Lavanderia" },
    { id: 5, src: "v1770326823/tivoMiniMarket_t6i98z.jpg", alt: "Minimarket", title: "Minimarket" },
    { id: 6, src: "v1770326824/tivoPiscina_mfyl8k.jpg", alt: "Piscina", title: "Piscina" },
    { id: 7, src: "v1770326824/tivoRooftop_hepraa.jpg", alt: "Rooftop", title: "Rooftop" },
    { id: 8, src: "v1770326825/tivoSparPet_grej8g.jpg", alt: "Spar", title: "Spar" },
    { id: 9, src: "v1770326825/tivoStudioJardim_dpd8ug.jpg", alt: "Jardim", title: "Jardim" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Baixa",
        src: "v1770326821/plantaPavimento1_voijb1.jpg",
        alt: "Planta Baixa",
        title: "Área privativa",
        area: "20,74m²",
        quartos: 1,
        banheiros: 1,
        varanda: true,
    }
];

export default function TivoStudio() {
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
                title="Tivo Studio"
                location="R. Teles Júnior, 16 - Aflitos, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/etS9vFbqouqXMPVH6"}
                description="Estúdios compactos e funcionais no coração dos Aflitos, com coworking, academia, lavanderia, minimarket, piscina, rooftop e spa. Ideal para quem busca praticidade e estilo de vida moderno."
                locationDescription="No bairro dos Aflitos, região valorizada de Recife, próximo à Universidade Católica e ao comércio local, com excelente acesso ao transporte público."
                locationHighlights={[
                    "Universidade Católica - 8 minutos",
                    "Shopping ETC - 8 minutos",
                    "Portal da Picanha Churrascaria - 7 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Hidromassagem",
                    "Estacionamento",
                    "Playground",
                    "Espaços para Festas",
                    "Gazebo grill",
                    "Spa"
                ]}
                price="A partir de R$ 269.000,00"
                deliveryDate="Prazo de Entrega: Agosto 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

