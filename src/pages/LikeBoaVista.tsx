import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, {
    type ImageItem,
    type PlantaItem,
} from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    {
        id: 1,
        src: "v1770326731/empreendimentoLikeBoaVista_bmd9f0.png",
        alt: "Like Boa Vista - Fachada",
        title: "Like Boa Vista",
    },
    {
        id: 2,
        src: "v1770326735/likeBoaVistaGuarita_q8foyt.png",
        alt: "Guarita",
        title: "Guarita",
    },
    {
        id: 3,
        src: "v1770326735/likeBoaVistaVaranda_v7u1d1.png",
        alt: "Varanda",
        title: "Varanda",
    },
    {
        id: 4,
        src: "v1770326734/likeBoaVistaQuadra_kftjlm.png",
        alt: "Quadra",
        title: "Quadra",
    },
    {
        id: 5,
        src: "v1770326733/likeBoaVistaAreaPet_dwkeoq.png",
        alt: "Area Pet",
        title: "Area Pet",
    },
    {
        id: 6,
        src: "v1770326733/likeBoaVistaGazeboGourmet_mjsmly.png",
        alt: "Gazebo Gourmet",
        title: "Gazebo Gourmet",
    },
    {
        id: 7,
        src: "v1770326732/likeBoaVistaAcademia_hclp2a.png",
        alt: "Academia",
        title: "Academia",
    }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Tipo",
        src: "v1770326735/plantaPavimentoTipo_urj2dk.jpg",
        alt: "Planta Tipo",
        title: "Tipo",
        area: "44,66 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Terreo Torre B",
        src: "v1770326735/plantaPavimentoTerreoTorreB_igpnwd.jpg",
        alt: "Planta Terreo Torre B",
        title: "Terreo Torre B",
        area: "42,66m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Planta Terreo Torre A",
        src: "v1770326735/plantaPavimentoTerreoTorreA_wngehc.jpg",
        alt: "Planta Terreo Torre A",
        title: "Terreo Torre A",
        area: "42,66m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
];

export default function LikeBoaVista() {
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
                title="Like Boa Vista"
                location="R. do Príncipe, 120, Boa Vista, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/4358RDLgW3RZzAUT8"}
                description="O Like Boa Vista combina a praticidade do centro com o conforto de um condomínio completo. Apartamentos de 2 quartos com varanda, em plantas tipo ou térreo (Torres A e B). Diferenciais como academia, gazebo gourmet, área pet, quadra, coworking e piscina para quem busca viver bem no coração do Recife."
                locationDescription="No bairro Boa Vista, um dos mais tradicionais e centrais de Recife, o empreendimento está a poucos minutos do Shopping Boa Vista, da Estação BRT, da UNICAP e do IMP. Localização privilegiada com infraestrutura consolidada e fácil acesso a tudo."
                locationHighlights={[
                    "Shopping Boa Vista - 10 Minutos",
                    "Estação BRT - 15 Minutos",
                    "IMP - 20 Minutos",
                    "UNICAP - 5 Minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Estacionamento",
                    "Coworking",
                    "Guarita",
                    "Espaços de lazer",
                    "Playground"
                ]}
                price="A partir de R$ 305.000,00"
                deliveryDate="Prazo de Entrega: 36 Meses"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}
