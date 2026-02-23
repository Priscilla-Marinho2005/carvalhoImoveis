import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326674/empreendimentoBotanikTorre_fwmjkx.jpg", alt: "Botanik Torre - Fachada", title: "Botanik Torre" },
    { id: 2, src: "v1770326673/botanikTorreSmartDelivery_lrgloq.jpg", alt: "Smart Delivery", title: "Smart Delivery" },
    { id: 3, src: "v1770326672/botanikTorreSalaoDeFesta_pqhq20.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
    { id: 4, src: "v1770326670/botanikTorrePlayground_snh53y.jpg", alt: "Playground", title: "Playground" },
    { id: 5, src: "v1770326668/botanikTorrePiscina_nhwhly.jpg", alt: "Piscina", title: "Piscina" },
    { id: 6, src: "v1770326667/botanikTorrePiscina_1_uajljk.jpg", alt: "Piscina", title: "Piscina" },
    { id: 7, src: "v1770326666/botanikTorreCoworking_w7ijpp.jpg", alt: "Coworking", title: "Coworking" },
    { id: 8, src: "v1770326664/botanikTorreChurrascaria_mqw4ux.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 9, src: "v1770326662/botanikTorreAreaPet_crgcji.jpg", alt: "Area Pet", title: "Area Pet" },
    { id: 10, src: "v1770326660/botanikTorreAreaDeLazer_lnji1n.jpg", alt: "Area de Lazer", title: "Area de Lazer" },
    { id: 11, src: "v1770326659/botanikTorreAcademia_lckgxc.jpg", alt: "Academia", title: "Academia" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Tipo",
        src: "v1770326679/plantaTorreFloraBotanikTorre_dingvc.jpg",
        alt: "Planta Tipo 1",
        title: "Tipo 1",
        area: "76.45 m²",
        quartos: 3,
        banheiros: 3,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento Tipo 2",
        src: "v1770326678/plantaTorreArboTipoBotanikTorre_zd5q2l.jpg",
        alt: "Planta Tipo 2",
        title: "Tipo 2",
        area: "28.31 m²",
        quartos: 1,
        banheiros: 1,
        varanda: false,
    }
];

export default function BotanikTorre() {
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
            title="Botanik Torre"
            location="R. Real da Torre, 1130 - Torre, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/b4m8HbbUCSSaqNka7"}
            description="O Botanik Torre fica próximo à UPA da Caxangá, oferece todo o conforto e comodidade que você precisa para uma vida com mais qualidade."
            locationDescription="Torre é um bairro em crescimento, com ótima infraestrutura urbana e fácil acesso às principais vias da região."
            locationHighlights={[
                "Atacadão dos Presentes Torre - 8 min",
                "Shopping Plaza - 10 min",
                "Praça da Jaqueira - 15 min",
            ]}
            leisureAreas={[
                "Piscina Hidro",
                "Salão de festas",
                "Rooftop",
                "Unidades Studio",
                "Academia",
                "Coworking",
            ]}
            price="A partir de R$ 799.000,00"
            deliveryDate="Prazo de Entrega: Janeiro de 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}