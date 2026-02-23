import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326717/CondominioRioCapibaribe_vkvbnp.jpg", alt: "Condomínio Rio Capibaribe - Fachada", title: "Condomínio Rio Capibaribe - Fachada" },
    { id: 2, src: "v1770326718/condominioRioCapibaribePiscina_igjyla.jpg", alt: "Piscina", title: "Piscina" },
    { id: 3, src: "v1770326717/condominioRioCapibaribeChurrasqueira_pekcxz.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 4, src: "v1770326719/condominioRioCapibaribeQuadraBeach_bcidsd.jpg", alt: "Quadra de Areia", title: "Quadra de Areia" },
    { id: 5, src: "v1770326719/condominioRioCapibaribeQuarto_axlcjw.jpg", alt: "Quarto", title: "Quarto" },
    { id: 6, src: "v1770326720/condominioRioCpibaribePlayground_nedyp4.jpg", alt: "Playground", title: "Playground" },
    { id: 7, src: "v1770326720/condomionioRioCapibaribeCozinha_ogaust.jpg", alt: "Cozinha", title: "Cozinha" },
    { id: 8, src: "v1770326721/condomionioRioCapibaribeSala_nhqi6v.jpg", alt: "Sala", title: "Sala" },
    { id: 9, src: "v1770326721/condomionioRioCapibaribeVaranda_wgfrno.jpg", alt: "Varanda", title: "Varanda" },
    { id: 10, src: "v1770326724/condominioRioCapibaribeSalaoDeFesta_tnol13.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Apartamento 1",
        src: "v1770326718/condominioRioCapibaribePlanta1_uthped.jpg",
        alt: "Planta 1",
        title: "Apartamento 1",
        area: "56,38 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Apartamento 2",
        src: "v1770326719/condominioRioCapibaribePlanta2_qjavl7.jpg",
        alt: "Planta 2",
        title: "Apartamento 2",
        area: "56,38 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    }
];

export default function CondominioRioCapibaribe() {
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
            title="Condomínio Rio Capibaribe"
            location="R. Expedicionário Constantino Avelino de Sá, Capibaribe, São Lourenço da Mata - PE"
                locationUrl={"https://maps.app.goo.gl/HEUF43v2KXX9Du9Y8"}
            description="Apartamentos de 56,38 m² com 2 quartos e 1 banheiro em Capibaribe. Piscina, salão de festas, quadra de areia, playground, churrasqueira, academia, sistema de energia solar no condomínio, reduzindo custos e trazendo sustentabilidade para o dia a dia."
            locationDescription="Em Capibaribe, São Lourenço da Mata, o empreendimento fica em área com boa infraestrutura e acesso às principais vias da Região Metropolitana. Hospital Maria Vitória, Atacadão e escolas como o Colégio Várzea Fria ficam próximos, facilitando o cotidiano das famílias."
            locationHighlights={[
                "Hospital Maria Vitoria - 15 min",
                "Atacadão - São Lourenço da Mata - 15 min",
                "Colégio Várzea Fria - 15 min"
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Salão de festas",
                "Playground",
                "Churrasqueira",
                "Academia",
                "Quadra de Areia",
                "Energia Solar"
            ]}
            price="A partir de R$ 200.500,00"
            deliveryDate="Prazo de Entrega: Dezembro 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}