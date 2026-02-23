import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326598/vivaVivaPimavera_leoqch.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326596/vivaVidaPrimaveraSalaoDeFestas_wrowem.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 3, src: "v1770326595/vivaVidaPrimaveraRedario_bdoik0.jpg", alt: "Redário", title: "Redário" },
    { id: 4, src: "v1770326594/vivaVidaPrimaveraQuadra_mzf1sl.jpg", alt: "Quadra", title: "Quadra" },
    { id: 5, src: "v1770326593/vivaVidaPrimaveraPraca_i9zibs.jpg", alt: "Praça", title: "Praça" },
    { id: 6, src: "v1770326592/vivaVidaPrimaveraPlayground_txu1bi.jpg", alt: "Playground", title: "Playground" },
    { id: 7, src: "v1770326586/vivaVidaPrimaveraPiscina_pcwbmi.jpg", alt: "Piscina", title: "Piscina" },
    { id: 8, src: "v1770326584/vivaVidaPrimaveraLounge_j5iakf.jpg", alt: "Lounge", title: "Lounge" },
    { id: 9, src: "v1770326583/vivaVidaPrimaveraChurrasqueira_y44tye.jpg", alt: "Churrascaria", title: "Churrascaria" },
    { id: 10, src: "v1770326582/vivaVidaPrimaveraCarWash_iewm9a.jpg", alt: "Car Wash", title: "Car Wash" },
    { id: 11, src: "v1770326580/vivaVidaPrimaveraBicicletario_l3er4u.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 12, src: "v1770326579/vivaVidaPrimaveraAreaPet_c703no.jpg", alt: "Área Pet", title: "Área Pet" },
    { id: 13, src: "v1770326577/vivaVidaPrimaveraAreaJogos_olmtob.jpg", alt: "Área de Jogo", title: "Área de Jogo" },
    { id: 14, src: "v1770326575/vivaVidaPrimaveraAreaFitness_xacql4.jpg", alt: "Área Fitness", title: "Área Fitness" },
    { id: 15, src: "v1770326574/vivaVidaPrimaveraAreaExterna_o8w16x.jpg", alt: "Área Externa", title: "Área Externa" },
    { id: 16, src: "v1770326573/vivaVidaPrimaveraAreaChurrasqueira_bc5vlt.jpg", alt: "Churrascaria", title: "Churrascaria" },
    { id: 17, src: "v1770326578/vivaVidaPrimaveraAreaLazer_hjjocn.jpg", alt: "Áreas de Lazer", title: "Áreas de Lazer" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Tipo",
        src: "v1770326591/vivaVidaPrimaveraPlantaTipo_r9vkwz.jpg",
        alt: "Planta Tipo",
        title: "Planta Tipo",
        area: "36m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 2,
        name: "Planta Terreo Garden",
        src: "v1770326589/vivaVidaPrimaveraPlantaTerreoGarden_puotad.jpg",
        alt: "Planta Terreo Garden",
        title: "Planta Terreo Garden",
        area: "36m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Planta Studio",
        src: "v1770326588/vivaVidaPrimaveraPlantaStudio_g3adtv.jpg",
        alt: "Planta Studio",
        title: "Planta Studio",
        area: "36m²",
        quartos: 1,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 3,
        name: "Planta PCD",
        src: "v1770326587/vivaVidaPrimaveraPlantaPcd_y2io9w.jpg",
        alt: "Planta PCD",
        title: "Planta PCD",
        area: "36m²",
        quartos: 1,
        banheiros: 1,
        varanda: true,
    },
];

export default function VivaVidaPrimavera() {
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
                title="Viva Vida Primavera"
                location="Nova Tiúma, São Lourenço da Mata - PE"
                locationUrl={"https://maps.app.goo.gl/NsgbkA6djvXVJbcf7"}
                description="Condomínio com apartamentos de 36 m² em planta tipo, térreo garden e studio, com opção PCD. Área de lazer completa: piscina, salão de festas, redário, quadra, praça, playground, lounge, churrasqueira, car wash, bicicletário, área pet, área de jogos e área fitness. Praticidade e lazer no mesmo lugar."
                locationDescription="Em Nova Tiúma, São Lourenço da Mata, região em expansão com excelente infraestrutura. Próximo ao Atacadão, Hospital Maria Vitória e à Escola Conde Pereira Carneiro. Ótima conexão com Recife e cidades vizinhas para quem busca qualidade de vida com preço acessível."
                locationHighlights={[
                    "Atacadão São Lorenço da Mata - 10 minutos",
                    "Hospital Maria Vitória - 15 minutos",
                    "Escola Conde Pereira Carneiro - 10 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Car Wash",
                    "Estacionamento",
                    "Segurança",
                    "Quadra",
                    "Playground",
                    "Quadra"
                ]}
                price="A partir de R$ 181.900,00"
                deliveryDate="Prazo de Entrega: Dezembro de 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}