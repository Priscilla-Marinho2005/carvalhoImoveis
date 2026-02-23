import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326708/CittaSanMartin_s9swhk.jpg", alt: "Citta San Martin - Fachada", title: "Citta San Martin - Fachada" },
    { id: 2, src: "v1770326709/CittaSanMartinBrinquedoteca_kferjt.jpg", alt: "Brinquedoteca", title: "Brinquedoteca" },
    { id: 3, src: "v1770326710/CittaSanMartinChurrasqueira_oxu3nb.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 4, src: "v1770326710/CittaSanMartinCineRoom_km9g9g.jpg", alt: "Cine Room", title: "Cine Room" },
    { id: 5, src: "v1770326710/CittaSanMartinCoworking_hrsyif.jpg", alt: "Coworking", title: "Coworking" },
    { id: 6, src: "v1770326711/CittaSanMartinDeck_lv6pze.jpg", alt: "Deck", title: "Deck" },
    { id: 7, src: "v1770326712/CittaSanMartinEspacoGamer_nqhpng.jpg", alt: "Espaço Gamer", title: "Espaço Gamer" },
    { id: 8, src: "v1770326712/CittaSanMartinEspacoGourmet_qrepth.jpg", alt: "Espaço Gourmet", title: "Espaço Gourmet" },
    { id: 9, src: "v1770326712/CittaSanMartinFoodTruck_omo693.jpg", alt: "Food Truck", title: "Food Truck" },
    { id: 10, src: "v1770326712/CittaSanMartinEspacoExecutivo_xmb1u2.jpg", alt: "Espaço Executivo", title: "Espaço Executivo" },
    { id: 11, src: "v1770326713/CittaSanMartinGuarita_qgibkv.jpg", alt: "Guarita", title: "Guarita" },
    { id: 12, src: "v1770326713/CittaSanMartinLavanderia_Minimarket_ouxpg6.jpg", alt: "Lavanderia e Minimarket", title: "Lavanderia e Minimarket" },
    { id: 13, src: "v1770326713/CittaSanMartinBicicletario_dayfhp.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 14, src: "v1770326715/CittaSanMartinPlayground_yyyotl.jpg", alt: "Playground", title: "Playground" },
    { id: 15, src: "v1770326715/CittaSanMartinPlayPet_hclugq.jpg", alt: "Play Pet", title: "Play Pet" },
    { id: 16, src: "v1770326716/CittaSanMartinPraca_hlqzg1.jpg", alt: "Praça", title: "Praça" },
    { id: 17, src: "v1770326716/CittaSanMartinPracaDeJogos_mksjxj.jpg", alt: "Praça de Jogos", title: "Praça de Jogos" },
    { id: 18, src: "v1770326717/CittaSanMartinSalaoDeJogos_sgzbi0.jpg", alt: "Sala de Jogos", title: "Sala de Jogos" },

];


const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Maior",
        src: "v1770326714/CittaSanMartinPlantaMaior_rb5u6e.jpg",
        alt: "Planta Maior",
        title: "Apartamento Maior",
        area: "34,73m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 2,
        name: "Apartamento Menor",
        src: "v1770326715/CittaSanMartinPlantaMenor_qisgha.jpg",
        alt: "Planta Menor",
        title: "Apartamento Menor",
        area: "33,62 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function CittaSanMartin() {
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
            title="Citta San Martin"
            location="R. Comendador Queirós de Oliveira, 220 - San Martin, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/jTimtPznFGWZmwgSA"}
            description="Apartamentos a partir de 33,62 m² com 2 quartos e 1 banheiro em San Martin. Condomínio com piscina, salão de festas, cine room e áreas de lazer para toda a família, em uma região privilegiada do Recife."
            locationDescription="San Martin é um bairro consolidado da Zona Norte do Recife, com fácil acesso à UFPE, ao Hospital da Mulher e aos principais corredores de transporte. Comércio, serviços e infraestrutura completos no entorno."
            locationHighlights={[
                "Hospital da Mulher - 9 min",
                "Novo Atacarejo - 4 min",
                "UFPE - 10 min"
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Playground",
                "Churrasqueira",
                "Academia",
                "Bicicletário",
                "Cine Room",
                "Pracinha"
            ]}
            price="A partir de R$ 220.000,00"
            deliveryDate="Prazo de Entrega: Em 2028"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}