import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326700/empreendimentoBrisasDeIgarassu_xvj9cf.webp", alt: "Brisas de Igarassu - Fachada", title: "Brisas de Igarassu" },
    { id: 2, src: "v1770326700/brisasDeIgarassuSalaoDeFesta_cojrsi.webp", alt: "Salão de Festa", title: "Salão de Festa" },
    { id: 3, src: "v1770326699/brisasDeIgarassuPraca_eg0b7r.webp", alt: "Praça de convivência", title: "Praça de convivência" },
    { id: 4, src: "v1770326698/brisasDeIgarassuPlayground_la47m4.webp", alt: "Playground", title: "Playground" },
    { id: 5, src: "v1770326698/brisasDeIgarassuPiscina_dr1cbw.webp", alt: "Piscina", title: "Piscina" },
    { id: 6, src: "v1770326697/brisasDeIgarassuPetPLace_slwjs7.webp", alt: "Pet Place", title: "Pet Place" },
    { id: 7, src: "v1770326696/brisasDeIgarassuChurrasqueira_r9ajqy.webp", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 8, src: "v1770326695/brisasDeIgarassuBicicletario_enrths.webp", alt: "Bicicletário", title: "Bicicletário" },
    { id: 9, src: "v1770326694/brisasDeIgarassuAreaFitness_do5ihy.webp", alt: "Área de Fitness", title: "Área de Fitness" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Térreo com Garden",
        src: "v1770326701/plantaApartamentoTerreoComGardenBrisasDeIgarassu_fhcghv.jpg",
        alt: "Planta Apartamento Térreo com Garden",
        title: "Apartamento Térreo com Garden",
        area: "47,25 m²",
        quartos: 3,
        banheiros: 3,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento PCD Térreo",
        src: "v1770326703/plantaPcdTerreoBrisasDeIgarassu_nabgl6.jpg",
        alt: "Planta Apartamento PCD Térreo",
        title: "Apartamento PCD Térreo",
        area: "40,40 m²",
        quartos: 1,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 3,
        name: "Apartamento Tipo",
        src: "v1770326702/plantaApartamentoTipoBrisasDeIgarassu_nlakiz.jpg",
        alt: "Planta Apartamento Tipo",
        title: "Apartamento Tipo",
        area: "40,40 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

export default function BrisasDeIgarassu() {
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
            title="Brisas de Igarassu"
            location="Alameda dos Otis, S/N, Santa Luzia, Igarassu - PE"
                locationUrl={"https://maps.app.goo.gl/QgWqAYStR3qPTHuh9"}
            description="Apartamentos de 40,40 m² com 2 quartos e 1 banheiro, em um condomínio completo com áreas de lazer. Localização privilegiada em Santa Luzia, com acesso rápido à BR-101 e todo o conforto que sua família merece."
            locationDescription="Situado em Santa Luzia, bairro em expansão de Igarassu, o empreendimento fica a poucos minutos da BR-101 e conecta-se facilmente ao Recife e demais cidades da região metropolitana. Comércio, escolas e serviços próximos garantem o dia a dia prático."
            locationHighlights={[
                "BR-101 - 6 min",
                "Shopping Igarassu - 16 min",
                "Colégio São José - 7 min",
            ]}
            leisureAreas={[
                "Piscina",
                "Salão de festas",
                "Academia",
                "Garagem"
            ]}
            price="A partir de R$ 199.000,00"
            deliveryDate="Prazo de Entrega: Novembro de 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}
