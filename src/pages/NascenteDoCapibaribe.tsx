import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326757/nascenteDoCapibaribe_wrisce.jpg", alt: "Nascente do Capibaribe - Fachada", title: "Nascente do Capibaribe" },
    { id: 2, src: "v1770326760/nascenteDoCapibaribeGuarita_ldiosg.jpg", alt: "Guarita", title: "Guarita" },
    { id: 3, src: "v1770326760/nascenteDoCapibaribePiscina_cm0fhs.jpg", alt: "Piscina", title: "Piscina" }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Tipo 1",
        src: "v1770326761/nascenteDoCapibaribePlanta1_lqaufm.jpg",
        alt: "Planta Tipo 1",
        title: "Tipo 1",
        area: "50,69m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Tipo 2",
        src: "v1770326767/nascenteDoCapibaribePlanta2_vquqpa.jpg",
        alt: "Planta Tipo 2",
        title: "Tipo 2",
        area: "57,81m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    }
];

export default function NascenteDoCapibaribe() {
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
            title="Nascente do Capibaribe"
            location="R. Vinte e Nove-A, 3 - A1/3 - Parque Capibaribe, São Lourenço da Mata - PE"
                locationUrl={"https://maps.app.goo.gl/1b7pfjn2dc22YVQQ6"}
            description="O Nascente do Capibaribe oferece apartamentos de 50,69 m² a 57,81 m², com 2 quartos, 1 banheiro e varanda. Condomínio com piscina adulto e infantil e áreas de lazer — opção de moradia em São Lourenço da Mata com ótimo custo-benefício."
            locationDescription="No Parque Capibaribe, em São Lourenço da Mata, o empreendimento fica na R. Vinte e Nove-A, próximo ao Hospital e Maternidade Petronila Campos, ao Novo Atacarejo e à Escola Municipal Clodoaldo Gomes de Araújo. Região residencial com boa infraestrutura e acesso facilitado."
            locationHighlights={[
                "Hospital e Maternidade Petronila Campos - 15 min",
                "Novo Atacarejo São Lourenço da Mata - 15 min",
                "Escola Municipal Clodoaldo Gomes de Araújo - 15 min",
            ]}
            leisureAreas={[
                "Piscina adulto e infantil",
                "Áreas de Lazer",
            ]}
            price="A partir de R$ 190.000,00"
            deliveryDate="Prazo de Entrega: Dezembro de 2026"
            carouselImages={carouselImages}
            plantaData={plantaData}
            onBackToProperties={handleBack}
        />
        <Footer />
        </>
    );
}