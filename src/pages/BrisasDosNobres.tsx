import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326692/empreendimentoBrisaDosNobres_kcaqav.jpg", alt: "Brisas Dos Nobres", title: "Brisas Dos Nobres" },
    { id: 2, src: "v1770326690/BrisadosNobresSalaoDeFestas_virdfw.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 3, src: "v1770326689/BrisadosNobresPiscina_jf3leq.jpg", alt: "Piscina", title: "Piscina" },
    { id: 4, src: "v1770326689/BrisadosNobresPetWash_rxxcg3.jpg", alt: "Pet Wash", title: "Pet Wash" },
    { id: 5, src: "v1770326688/BrisadosNobresCoworking_o4k3gh.jpg", alt: "Coworking", title: "Coworking" },
    { id: 6, src: "v1770326688/BrisadosNobresEspacoGourmet_zef5ok.jpg", alt: "Espaço Gourmet", title: "Espaço Gourmet" },
    { id: 7, src: "v1770326687/BrisadosNobresChurrasqueira_xlgdpv.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 8, src: "v1770326686/BrisadosNobresBrinquedoteca_rjiuzm.jpg", alt: "Brinquedoteca", title: "Brinquedoteca" },
    { id: 9, src: "v1770326684/BrisadosNobresBicicletario_ng6mpj.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 10, src: "v1770326682/BrisadosNobresAcademia_lew5b9.jpg", alt: "Academia", title: "Academia" },
    { id: 11, src: "v1770326681/BisadosNobresPlaygound_ydktlc.jpg", alt: "Playground", title: "Playground" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento Tipo 1",
        src: "v1770326692/plantaTipo1BrisadosNobres_gkq7fm.jpg",
        alt: "Planta Tipo 1",
        title: "Tipo 1",
        area: "70.80 m²",
        quartos: 3,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento Tipo 2",
        src: "v1770326692/plantaTipo2BrisadosNobres_qnohpz.jpg",
        alt: "Planta Tipo 2",
        title: "Tipo 2",
        area: "68 m²",
        quartos: 3,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 3,
        name: "Apartamento Tipo 3",
        src: "v1770326693/plantaTipo3BrisadosNobres_zhqrcu.jpg",
        alt: "Planta Tipo 3",
        title: "Tipo 3",
        area: "71.20 m²",
        quartos: 3,
        banheiros: 3,
        varanda: true,
    },
];

export default function BrisasDosNobres() {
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
            title="Brisa dos Nobres"
            location="R. Des. Virgílio de Sá Pereira, 567 - Cordeiro, Recife - PE"
            locationUrl={"https://maps.app.goo.gl/rExv3Lvyjv1DuUSG7"}
            description="O Brisa dos Nobres combina localização estratégica com praticidade no dia a dia. O empreendimento está cercado por escolas, supermercados, farmácias e comércio diversificado — tudo que sua família precisa ao alcance."
            locationDescription="O Cordeiro é um bairro tradicional e consolidado do Recife, com infraestrutura completa e ótima conectividade. Ruas arborizadas, transporte público acessível e proximidade com as principais vias da região garantem praticidade e qualidade de vida."
            locationHighlights={[
                "Terminal de Torre - 12 min",
                "Hospital Getúlio Vargas - 16 min",
                "Colégio Completude - 13 min"
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Playground",
                "Churrasqueira",
                "Academia",
                "Bicicletário",
            ]}
            price="A partir de R$ 430.000,00"
            deliveryDate="Prazo de Entrega: Setembro 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}