import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326768/empreendimentoPacoDeco_vcchu7.jpg", alt: "Paço Decó - Fachada", title: "Paço Decó" },
    { id: 2, src: "v1770326769/pacoDecoAcademia_hsxczf.jpg", alt: "Academia", title: "Academia" },
    { id: 3, src: "v1770326769/pacoDecoAreaGourmet_cdu4tf.jpg", alt: "Área Gourmet", title: "Área Gourmet" },
    { id: 4, src: "v1770326770/pacoDecoGazebo_xxizeu.jpg", alt: "Gazebo", title: "Gazebo" },
    { id: 5, src: "v1770326770/pacoDecoPiscina_efoexi.jpg", alt: "Piscina", title: "Piscina" },
    { id: 6, src: "v1770326771/pacoDecoPlayground_hd6mai.jpg", alt: "Playground", title: "Playground" },
    { id: 7, src: "v1770326772/PacoDecoSalaoDeFesta_biaedl.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 8, src: "v1770326772/pacoDecoSelfMarket_twr7fg.jpg", alt: "Self Market", title: "Self Market" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Paço Humberto Zirpoli",
        src: "v1770326776/plantaPacoHumbertoZirpoli_ouu4w7.jpg",
        alt: "Planta Paço Humberto Zirpoli",
        title: "Paço Humberto Zirpoli",
        area: "108m²",
        quartos: 3,
        banheiros: 4,
        varanda: false,
    },
    {
        id: 2,
        name: "Planta Paço Do Oscar",
        src: "v1770326775/plantaPacoDoOscar_ecp0ez.jpg",
        alt: "Planta Paço Do Oscar",
        title: "Paço Do Oscar",
        area: "108m²",
        quartos: 3,
        banheiros: 4,
        varanda: false,
    },
    {
        id: 3,
        name: "Planta Paço Da Karina",
        src: "v1770326774/plantaPacoDaKarina_y5kdjn.jpg",
        alt: "Planta Paço Da Karina",
        title: "Paço Da Karina",
        area: "108m²",
        quartos: 2,
        banheiros: 4,
        varanda: false,
    },
    {
        id: 4,
        name: "Planta Paço Do Murilo",
        src: "v1770326774/plantaPacoDoMurilo_z7g2k9.jpg",
        alt: "Planta Paço Do Murilo",
        title: "Paço Do Murilo",
        area: "108m²",
        quartos: 3,
        banheiros: 4,
        varanda: false,
    },
    {
        id: 5,
        name: "Planta Paço Da Isis",
        src: "v1770326773/plantaPacoDaIsis_lddsaa.jpg",
        alt: "Planta Paço Da Isis",
        title: "Paço Da Isis",
        area: "108m²",
        quartos: 3,
        banheiros: 4,
        varanda: true,
    },
];

export default function PacoDeco() {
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
                title="Paço Decó"
                location="R. Real da Torre, 479 - Madalena, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/9ChxdX8quRCYoBHk8"}
                description="O Paço Decó oferece apartamentos de alto padrão de 108 m², com 2 ou 3 quartos e 4 banheiros, em diversas plantas. Condomínio exclusivo com piscina e prainha, hidromassagem, academia, self market, gazebos, salão de festas, depósito para e-commerce e estacionamento com pontos de recarga — refinamento na Madalena."
                locationDescription="Na Madalena, bairro nobre e boêmio de Recife, o empreendimento fica na R. Real da Torre, próximo ao Hospital De Ávila, ao Colégio Equipe e ao Mercado da Madalena. Região consolidada com excelente oferta de comércio, serviços e lazer, com fácil acesso ao centro da cidade."
                locationHighlights={[
                    "Hospital De Ávila - 6 Minutos",
                    "Colégio Equipe - 9 Minutos",
                    "Mercado da Madalena - 1 Minutos",
                ]}
                leisureAreas={[
                    "Piscina e Prainha",
                    "Hidromassagem",
                    "Academia",
                    "Self Markket",
                    "Gazebos",
                    "Salão de Festas",
                    "Deposito para E-commerce",
                    "Estacionamento com Pontos de Recarga"
                ]}
                price="A partir de R$ 1.164.000,00"
                deliveryDate="Prazo de Entrega: Setembro de 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}

