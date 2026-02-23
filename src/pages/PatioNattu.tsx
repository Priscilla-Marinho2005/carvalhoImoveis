import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326777/empreendimentoPatioNattiu_of87jn.jpg", alt: "Patio Nattú - Fachada", title: "Patio Nattú" },
    { id: 2, src: "v1770326777/patioNattuAreaDeFesta_gccdl4.jpg", alt: "Área de Festa", title: "Área de Festa" },
    { id: 3, src: "v1770326778/patioNattuAreaFitness_xzu62i.jpg", alt: "Área de Fitness", title: "Área de Fitness" },
    { id: 4, src: "v1770837219/patioHoriSalaoDeFestas_d5jx1f.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
    { id: 5, src: "v1770326779/patioNattuCampoDeAreia_s92bwu.jpg", alt: "Salão de Jogos", title: "Salão de Jogos" },
    { id: 6, src: "v1770326779/patioNattuFoodTruck_zaysox.jpg", alt: "Food Truck", title: "Food Truck" },
    { id: 7, src: "v1770326780/patioNattuMiniCampo_tzfwf5.jpg", alt: "Mini Campo", title: "Mini Campo" },
    { id: 8, src: "v1770326780/patioNattuParque_mqiiby.jpg", alt: "Parque", title: "Parque" },
    { id: 9, src: "v1770326781/patioNattuPiscina_n4y8rg.jpg", alt: "Piscina", title: "Piscina" },
    { id: 10, src: "v1770326782/patioNattuPlayground_lmjeub.jpg", alt: "Playground", title: "Playground" },
    { id: 11, src: "v1770326782/patioNattuPracaDeJogos_v9mt26.jpg", alt: "Praça de Jogos", title: "Praça de Jogos" },
    { id: 12, src: "v1770326782/patioNattuRedario_zofnsa.jpg", alt: "Redário", title: "Redário" },
    { id: 13, src: "v1770326783/patioNattuSelfMarket_dsa2bl.jpg", alt: "Self Market", title: "Self Market" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta",
        src: "v1770326791/plantaPatioNattiu_l7xulw.jpg",
        alt: "Planta ",
        title: "Tipo",
        area: "45,26m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function PatioNattu() {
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
            title="Patio Nattú"
            location="R. Adelmar Lafaiete, 16 - Caxangá, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/S3gsGtUDiy4KehhD8"}
            description="O Patio Nattú oferece apartamentos de 45,26 m² com 2 quartos, 2 banheiros e varanda. Condomínio completo com piscina adulto e infantil, salão de festas, academia, campo de areia, food truck, bicicletário e self market — lazer e praticidade no Caxangá."
            locationDescription="No Caxangá, na R. Adelmar Lafaiete, o empreendimento fica próximo ao Caxangá Golf Club, à Academia Being Fitness e ao Novo Atacarejo Várzea. Bairro em crescimento com boa infraestrutura urbana e fácil acesso às principais vias da região."
            locationHighlights={[
                "Caxangá Golf Club - 12 min",
                "Academia Being Fitness - 11 min",
                "Novo Atacarejo Várzea - 5 min",
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Bicicletário",
                "Campo de Areia",
                "Academia",
                "Food Truck",
            ]}
            price="A partir de R$ 295.000,00"
            deliveryDate="Prazo de Entrega: Julho de 2028"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}