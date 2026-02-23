import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770837207/patioHoriFachada_fexmxb.jpg", alt: "Patio Hori - Fachada", title: "Patio Hori" },
    { id: 2, src: "v1770837220/patioHoriVisaoGeral_ctjkah.jpg", alt: "Vista de Cima", title: "Vista de Cima" },
    { id: 3, src: "v1770837219/patioHoriSpa_fnkmus.jpg", alt: "Spa", title: "Spa" },
    { id: 4, src: "v1770837219/patioHoriSalaoDeFestas_d5jx1f.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
    { id: 5, src: "v1770837219/patioHoriSalaoDeJogos_mencyl.jpg", alt: "Salão de Jogos", title: "Salão de Jogos" },
    { id: 6, src: "v1770837219/PatioHoriSalaMultimidia_bnoxze.jpg", alt: "Salão Multimídia", title: "Salão Multimídia" },
    { id: 7, src: "v1770837207/patioHoriCoworking_ymg0zw.jpg", alt: "Coworking", title: "Coworking" },
    { id: 8, src: "v1770837208/patioHoriPracaDeJogos_zt19en.jpg", alt: "Praça de Jogos", title: "Praça de Jogos" },
    { id: 9, src: "v1770837208/patioHoriPraca_aml4hp.jpg", alt: "Praça", title: "Praça" },
    { id: 10, src: "v1770837207/patioHoriPetPLace_kfck8i.jpg", alt: "Pet Place", title: "Pet Place" },
    { id: 11, src: "v1770837207/patioHoriParque_i8kede.jpg", alt: "Gazebo", title: "Gazebo" },
    { id: 12, src: "v1770837207/patioHoriCampo_ad62up.jpg", alt: "Mini Campo", title: "Mini Campo" },
    { id: 13, src: "v1770837206/patioHoriAcademia_qxcror.jpg", alt: "Academia", title: "Academia" },
    { id: 14, src: "v1770837208/patioHoriSalaDeEstar_gysq6e.jpg", alt: "Apartamento", title: "Apartamento" },
    { id: 15, src: "v1770837208/patioHoriSala_l1gqsi.jpg", alt: "Apartamento", title: "Apartamento" },
    { id: 16, src: "v1770837207/patioHoriBalcao_rfww7a.jpg", alt: "Apartamento", title: "Apartamento" },
    { id: 17, src: "v1770837208/patioHoriQuarto_oaespl.jpg", alt: "Apartamento", title: "Apartamento" },
    { id: 18, src: "v1770837208/patioHoriQuarto2_wzpen5.jpg", alt: "Apartamento", title: "Apartamento" },

];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Tipo",
        src: "v1770837207/patioHoriPlanraTipo_tdfjfi.jpg",
        alt: "Planta Tipo",
        title: "Tipo",
        area: "45,46 m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento Garden",
        src: "v1770837208/patioHoriPlantaJardim_wjwb8o.jpg",
        alt: "Planta Garden",
        title: "Garden",
        area: "52,28 m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function PatioHori() {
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
            title="Patio Hori"
            location="Caxangá, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/63y28EfPd5KBEumf8"}
            description="O Patio Hori fica próximo à UPA da Caxangá, oferece todo o conforto e comodidade que você precisa para uma vida com mais qualidade."
            locationDescription="Caxangá é um bairro em crescimento, com ótima infraestrutura urbana e fácil acesso às principais vias da região."
            locationHighlights={[
                "UPA Caxangá - 2 min",
                "Universidade Uninassau - 4 min",
                "Atacadão - 6 min",
                "Selfit - 8 min",
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Parque da infância",
                "Mini Campo",
                "Area de Jogos",
                "Academia",
                "Spa",
                "Coworking",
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