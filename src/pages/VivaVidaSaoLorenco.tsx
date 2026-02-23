import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326603/empreendimentoVivaVidaSaoLorenco_la7nsj.jpg", alt: "Fachada Viva Vida", title: "Fachada" },
    { id: 2, src: "v1770326602/churrasqueira-viva-vida-sao-lourenco-direcional-50.jpg_redxk5.webp", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 3, src: "v1770326600/bicicletario-viva-vida-sao-lourenco-direcional-50.jpg_xkjh6g.webp", alt: "Bicicletário", title: "Bicicletário" },
    { id: 4, src: "v1770326604/festas-interna-viva-vida-sao-lourenco-direcional-50.jpg_jpg6mm.webp", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 5, src: "v1770326606/festas-viva-vida-sao-lourenco-direcional-50.jpg_uosnrd.webp", alt: "Festas", title: "Festas" },
    { id: 6, src: "v1770326607/fitness-viva-vida-sao-lourenco-direcional-50.jpg_xfjr8e.webp", alt: "Fitness", title: "Fitness" },
    { id: 7, src: "v1770326608/jogos-viva-vida-sao-lourenco-direcional-50.jpg_yuqvok.webp", alt: "Sala de Jogos", title: "Jogos" },
    { id: 8, src: "v1770326610/petplace-viva-vida-sao-lourenco-direcional-50.jpg_wnvkok.webp", alt: "Pet Place", title: "Pet Place" },
    { id: 9, src: "v1770326611/piquenique-viva-vida-sao-lourenco-direcional-50.jpg_lj6cli.webp", alt: "Piquenique", title: "Piquenique" },
    { id: 10, src: "v1770326612/piscina-viva-vida-sao-lourenco-direcional-50.jpg_ug5irh.webp", alt: "Piscina", title: "Piscina" },
    { id: 11, src: "v1770326618/playground-viva-vida-sao-lourenco-direcional-50.jpg_sid2t1.webp", alt: "Playground", title: "Playground" },
    { id: 12, src: "v1770326619/quadro-viva-vida-sao-lourenco-direcional-50.jpg_wbz9fx.webp", alt: "Quadro", title: "Quadro" },
    { id: 13, src: "v1770326620/redario-viva-vida-sao-lourenco-direcional-50.jpg_sg2ubl.webp", alt: "Redário", title: "Redário" },
    { id: 14, src: "v1770326599/aerea-lazer-viva-vida-sao-lourenco-direcional-50.jpg_nh5uft.webp", alt: "Área de Lazer", title: "Área de Lazer" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Térreo (2 quartos, garden)",
        src: "v1770326616/plantaTerreo_zpponn.jpg",
        alt: "Planta Térreo",
        title: "Planta Térreo",
        area: "36.24 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta PCD Térreo (1 quarto)",
        src: "v1770326613/plantaPcdTerreo_og9rnw.jpg",
        alt: "Planta PCD Térreo",
        title: "Planta PCD",
        area: "36.24 m²",
        quartos: 1,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Planta sem garden (2 quartos)",
        src: "v1770326615/plantaSemGarden_e7bjqy.jpg",
        alt: "Planta sem Garden",
        title: "Sem Garden",
        area: "36.24 m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
];

export default function VivaVidaSaoLorenco() {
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
                title="Viva Vida São Lourenço"
                location="Nova Tiúma, São Lourenço da Mata - PE"
                locationUrl={"https://maps.app.goo.gl/MoUE8LHhV2uZ9TWc9"}
                description="Empreendimento com unidades de 2 quartos e opções PCD. Ótima infraestrutura de lazer e segurança."
                locationDescription="Localizado em Nova Tiúma, com fácil acesso a comércios e serviços locais."
                locationHighlights={[
                    "Atacadão São Lourenço da Mata - 10 minutos",
                    "Hospital Maria Vitória - 15 minutos",
                    "Escola Conde Pereira Carneiro - 10 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Espaço Crossfit",
                    "Estacionamento",
                    "Segurança",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 197.000,00"
                deliveryDate="Prazo de Entrega: Maio 2026"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}