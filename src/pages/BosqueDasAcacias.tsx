import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326653/empreendimentoBosqueDasAcacias_p5zg4x.jpg", alt: "Bosque das Acacias - Fachada", title: "Fachada" },
    { id: 2, src: "v1770326651/bosqueDasAcaciasSalaoDeFesta_megewn.jpg", alt: "Salão de Festa", title: "Salão de Festa" },
    { id: 3, src: "v1770326650/bosqueDasAcaciasSalaGinastica_iv9c4d.jpg", alt: "Sala de Ginástica", title: "Sala de Ginástica" },
    { id: 4, src: "v1770326649/bosqueDasAcaciasRedario_m9hokb.jpg", alt: "Redário", title: "Redário" },
    { id: 5, src: "v1770326647/bosqueDasAcaciasPlaygound_hhfxiy.jpg", alt: "Playground", title: "Playground" },
    { id: 6, src: "v1770326646/bosqueDasAcaciasPiscina_hgbpua.jpg", alt: "Piscina", title: "Piscina" },
    { id: 7, src: "v1770326645/bosqueDasAcaciasChurrasqueira_qdvnbx.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 8, src: "v1770326643/bosqueDasAcaciasCampinho_m8bydp.jpg", alt: "Campinho", title: "Campinho" },
    { id: 9, src: "v1770326641/bosqueDasAcaciasBicicletario_v7mnzn.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 10, src: "v1770326640/bosqueDasAcaciasAreaPet_ttxxh1.jpg", alt: "Área Pet", title: "Área Pet" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Com Garden",
        src: "v1770326655/plantaComGardenBosqueDasAcacias_zml79v.jpg",
        alt: "Planta Com Garden",
        title: "Com Garden",
        area: "40.81 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Com Varanda",
        src: "v1770326657/plantaComVarandaBosqueDasAcacias_fnkhvp.jpg",
        alt: "Planta Com Varanda",
        title: "Com Varanda",
        area: "40.81 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Planta sem Varanda",
        src: "v1770326657/plantaSemVarandaBosqueDasAcacias_nxmhrj.jpg",
        alt: "Planta sem Varanda",
        title: "Sem Varanda",
        area: "37.81 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

export default function BosqueDasAcacias() {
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
                title="Bosque das Acácias"
                location="Rua das Oliveiras, 155 - Dois Carneiros, Jaboatão dos Guararapes - PE"
                locationUrl={"https://maps.app.goo.gl/b4m8HbbUCSSaqNka7"}
                description="Empreendimento com unidades de 2 quartos e 1 banheiro, em plantas Com Garden, Com Varanda ou Sem Varanda. Infraestrutura completa de lazer: piscina, salão de festas, sala de ginástica, redário, playground, churrasqueira, campinho, bicicletário e área pet."
                locationDescription="Localizado em Dois Carneiros, Jaboatão dos Guararapes, com fácil acesso ao Terminal Integrado, Hospital e Escolas."
                locationHighlights={[
                    "Terminal Integrado - 8 minutos",
                    "Hospital - 10 minutos",
                    "Escola Municipal - 10 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Espaço Crossfit",
                    "Estacionamento",
                    "Segurança",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 202.000,00"
                deliveryDate="Prazo de Entrega: Setembro de 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}