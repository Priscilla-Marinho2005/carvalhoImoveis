import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326536/vilaDasPalmeiras_rotubu.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326536/vilaDasPalmeirasBicicletario_tuxl3w.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 3, src: "v1770326537/vilaDasPalmeirasChurrascaria_j4f98a.jpg", alt: "Churrascaria", title: "Churrascaria" },
    { id: 4, src: "v1770326537/vilaDasPalmeirasEspacoFitness_emibo9.jpg", alt: "Espaço Fitness", title: "Espaço Fitness" },
    { id: 5, src: "v1770326538/vilaDasPalmeirasEspacoJogos_ostfo0.jpg", alt: "Espaço de Jogos", title: "Espaço de Jogos" },
    { id: 6, src: "v1770326538/vilaDasPalmeirasEspacoPet_wteuc1.jpg", alt: "Espaço Pet", title: "Espaço Pet" },
    { id: 7, src: "v1770326539/vilaDasPalmeirasGuarita_bnr58y.jpg", alt: "Guarita", title: "Guarita" },
    { id: 8, src: "v1770326539/vilaDasPalmeirasPiscina_wbggyf.jpg", alt: "Piscina", title: "Piscina" },
    { id: 9, src: "v1770326541/vilaDasPalmeirasPlayground_xgqjub.jpg", alt: "Playground", title: "Playground" },
    { id: 10, src: "v1770326541/vilaDasPalmeirasPraca_s34mdy.jpg", alt: "Praça", title: "Praça" },
    { id: 11, src: "v1770326542/vilaDasPalmeirasSalao_wntg9c.jpg", alt: "Salão", title: "Salão" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta com 2 Quartos",
        src: "v1770326540/vilaDasPalmeirasPlantaTipo2Quartos_xbnsqw.jpg",
        alt: "Planta com 2 Quartos",
        title: "Planta com 2 Quartos",
        area: "51,70m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta com 3 Quartos",
        src: "v1770326541/vilaDasPalmeirasPlantaTipo3Quartos_lisjpe.jpg",
        alt: "Planta com 3 Quartos",
        title: "Planta com 3 Quartos",
        area: "60,05m²",
        quartos: 3,
        banheiros: 2,
        varanda: true,
    }
];

export default function VilaDasPalmeiras() {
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
                title="Vila das Palmeiras"
                location="Maranguape II, Paulista - PE"
                locationUrl={"https://maps.app.goo.gl/sU8VBBCYEYpPtS8Y7"}
                description="Condomínio com apartamentos de 2 quartos (43 a 46 m²), varanda e área de lazer completa: piscina, área pet, coworking, churrasqueira, mini campo, pista de cooper, playground e salão de festas. Bicicletário e portaria com guarita para sua segurança."
                locationDescription="Na Rua Ministro Mário Andreaza, coração da Várzea, com fácil acesso à TI TIP, supermercados e Hospital das Clínicas a poucos minutos. Região consolidada de Recife com ótima oferta de serviços e transporte."
                locationHighlights={[
                    "Supermercado Todo Dia - 2 minutos",
                    "Praia - 12 minutos",
                    "UPA - 7 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Área Pet",
                    "Estacionamento",
                    "Segurança",
                    "Quadra",
                    "Playground",
                    "Gás Encanado",
                ]}
                price="A partir de R$ 245.000,00"
                deliveryDate="Prazo de Entrega: Dezembro de 2025"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}