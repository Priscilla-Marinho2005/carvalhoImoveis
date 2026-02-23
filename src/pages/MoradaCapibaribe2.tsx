import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326744/moradaCapibaribe2_l8wwau.jpg", alt: "Morada Capibaribe II - Fachada", title: "Morada Capibaribe II" },
    { id: 2, src: "v1770326745/moradaCapibaribe2AreaFitness_zbrget.jpg", alt: "Área Fitness", title: "Área Fitness" },
    { id: 3, src: "v1770326745/moradaCapibaribe2Brinquedoteca_lsratu.jpg", alt: "Brinquedoteca", title: "Brinquedoteca" },
    { id: 4, src: "v1770326747/moradaCapibaribe2Churrasqueira_mcbhsj.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 5, src: "v1770326750/moradaCapibaribe2PlayPet_mfseg9.jpg", alt: "Área de Pets", title: "Área de Pets" },
    { id: 6, src: "v1770326750/moradaCapibaribe2Playground_aqylsn.jpg", alt: "Playground", title: "Playground" },
    { id: 7, src: "v1770326754/moradaCapibaribe2Portaria_dhvbqd.jpg", alt: "Portaria", title: "Portaria" },
    { id: 8, src: "v1770326755/moradaCapibaribe2Quadra_bo8csv.jpg", alt: "Quadra", title: "Quadra" },
    { id: 9, src: "v1770326755/moradaCapibaribe2Oficina_gmhchf.jpg", alt: "Oficina", title: "Oficina" },
    { id: 10, src: "v1770326756/moradaCapibaribe2SalaoDeFesta_ejt1gt.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta",
        src: "v1770326749/moradaCapibaribe2Planta_r9sft6.jpg",
        alt: "Planta",
        title: "Planta",
        area: "36m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function MoradaCapibaribe2() {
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
                title="Morada Capibaribe II"
                location="Dois Unidos, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/5gxA3hWh5mGZgNTj7"}
                description="O Morada Capibaribe II oferece apartamentos de 36 m² com 2 quartos e 1 banheiro. Condomínio completo com piscina adulto e infantil, salão de festas, brinquedoteca, quadra, academia, oficina, churrasqueira e Pet Place — estrutura pensada para toda a família em Dois Unidos."
                locationDescription="Em Dois Unidos, região da Zona Norte de Recife, o empreendimento fica próximo ao Hospital Agamenon Magalhães, ao Novo Atacarejo e à Escola de Referência em ensino médio de Beberibe. Bairro em desenvolvimento com boa oferta de serviços e acesso viário."
                locationHighlights={[
                    "Hospital Agamenon Magalhães - 14 min",
                    "Novo Atacarejo - 2 min",
                    "Escola de Referência em ensino médio de beberibe - 13 min",
                ]}
                leisureAreas={[
                    "Piscina adulto e infantil",
                    "Salão de festas",
                    "Brinquedoteca",
                    "Quadra",
                    "Academia",
                    "Oficina",
                ]}
                price="A partir de R$ 220.000,00"
                deliveryDate="Prazo de Entrega: Em 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}