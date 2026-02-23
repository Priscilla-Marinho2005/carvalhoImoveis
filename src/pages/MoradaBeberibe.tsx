import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, {
    type ImageItem,
    type PlantaItem,
} from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    {
        id: 1,
        src: "v1770326740/moradaBeberibe_lsyiln.jpg",
        alt: "Morada Beberibe - Fachada",
        title: "Morada Beberibe",
    },
    {
        id: 2,
        src: "v1770326741/moradaBeberibeChurrasqueira_laemk4.jpg",
        alt: "Churrasqueira",
        title: "Churrasqueira",
    },
    {
        id: 3,
        src: "v1770326741/moradaBeberibeEspacoFitness_ppqcrd.jpg",
        alt: "Espaço Fitness",
        title: "Espaço Fitness",
    },
    {
        id: 4,
        src: "v1770326741/moradaBeberibePiscina_dr5dym.jpg",
        alt: "Piscina",
        title: "Piscina",
    },
    {
        id: 5,
        src: "v1770326743/moradaBeberibePlayground_hphtn2.jpg",
        alt: "Playground",
        title: "Playground",
    },
    {
        id: 6,
        src: "v1770326743/moradaBeberibePlayPet_n1lef3.jpg",
        alt: "Play Pet",
        title: "Play Pet",
    },
    {
        id: 7,
        src: "v1770326743/moradaBeberibePortaria_cdf7cw.jpg",
        alt: "Espaço Gourmet",
        title: "Espaço Gourmet",
    },
    {
        id: 8,
        src: "v1770326744/moradaBeberibePraca_xf9syj.jpg",
        alt: "Praça",
        title: "Praça",
    }
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Varanda",
        src: "v1770326742/moradaBeberibePlantaVaranda_nplgmv.jpg",
        alt: "Planta Varanda",
        title: "Varanda",
        area: "36m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 2,
        name: "Planta Sem Varanda",
        src: "v1770326742/moradaBeberibePlantaSemVaranda_qifqwl.jpg",
        alt: "Planta Sem Varanda",
        title: "Sem Varanda",
        area: "36m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function MoradaBeberibe() {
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
                title="Morada Beberibe"
                location="Av. Arlindo dos Oito Baixos, s/n - Dois Unidos - Zona Norte - Recife - PE"
                locationUrl={"https://maps.app.goo.gl/1WAkP2kiroyToL6aA"}
                description="O Morada Beberibe oferece apartamentos de 36 m² com 2 quartos e 1 banheiro, nas plantas Varanda ou Sem Varanda. Condomínio completo com piscina, espaço fitness, churrasqueira, playground, Pet Place e área de lazer — o equilíbrio ideal entre conforto e praticidade na Zona Norte."
                locationDescription="Em Dois Unidos, bairro em expansão da Zona Norte de Recife, o empreendimento fica na Av. Arlindo dos Oito Baixos, com acesso fácil ao Novo Atacarejo, Upinha e academias da região. Área residencial com crescimento imobiliário e boa infraestrutura."
                locationHighlights={[
                    "Novo Atacarejo - 1 Minutos",
                    "Upinha - 13 Minutos",
                    "Academia - 5 Minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Pet Place",
                    "Segurança",
                    "Espaços de lazer",
                ]}
                price="A partir de R$ 230.000,00"
                deliveryDate="Prazo de Entrega: Em 27 Meses"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}
