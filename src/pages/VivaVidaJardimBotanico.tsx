import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326554/empreendimentoVivaVidaJardimBotanico_iecfpy.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326555/jaedimJordaoQuadra_nktksk.webp", alt: "Quadra", title: "Quadra" },
    { id: 3, src: "v1770326556/JardimBotanicoChurrascaria_oumbqb.webp", alt: "Churrascaria", title: "Churrascaria" },
    { id: 4, src: "v1770326557/JardimBotanicoGaragem_wdttvs.webp", alt: "Garagem", title: "Garagem" },
    { id: 5, src: "v1770326559/jardimBotanicoPiscina_tuvqqn.webp", alt: "Piscina", title: "Piscina" },
    { id: 6, src: "v1770326560/JardimBotanicoSalaoDeFesta_eh9ygm.webp", alt: "Salão de Festas", title: "Salão de Festas" },
    { id: 7, src: "v1770326560/JardimBotanicoVarandaChurrascaria_uxhcnt.webp", alt: "Varanda da Churrascaria", title: "Varanda da Churrascaria" },
    { id: 8, src: "v1770326562/JardimBotanicoVarandaSalaoDeFesta_nvrcf5.webp", alt: "Varanda do Salão de Festas", title: "Varanda do Salão de Festas" },
    { id: 9, src: "v1770326564/JardimJordaoAreaFitness_xuijzl.webp", alt: "Área Fitness", title: "Área Fitness" },
    { id: 10, src: "v1770326565/jardimJordaoBicicletario_sudkxf.webp", alt: "Bicicletário", title: "Bicicletário" },
    { id: 11, src: "v1770326566/jardimJordaoPlaygound_zcl5vp.webp", alt: "Playground", title: "Playground" },
    { id: 12, src: "v1770326567/jardimJordaoPraca1_xytdyi.webp", alt: "Praça", title: "Praça" },
    { id: 13, src: "v1770326568/jardimJordaoPraca2_hajtqb.webp", alt: "Praça 2", title: "Praça 2" },
    { id: 14, src: "v1770326563/jardimJordaoAreaDeLazer_a608tq.webp", alt: "Áreas de Lazer", title: "Áreas de Lazer" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Com Garden",
        src: "v1770326571/plantaJardimBotanicoGarden_ldmdk7.jpg",
        alt: "Planta Com Garden",
        title: "Planta Com Garden",
        area: "36,24m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Dois Quartos",
        src: "v1770326569/plantaJardimBotanico2Quartos_rpghnc.jpg",
        alt: "Planta Dois Quartos",
        title: "Planta Dois Quartos",
        area: "36,24m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 3,
        name: "Planta PCD",
        src: "v1770326572/plantaJardimBotanicoPCD_ztyb1f.jpg",
        alt: "Planta PCD",
        title: "Planta PCD",
        area: "36.24m²",
        quartos: 1,
        banheiros: 1,
        varanda: false,
    },
];

export default function VivaVidaJardimBotanico() {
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
                title="Viva Vida Jardim Botânico"
                location="Av. Santa luzia, 536 – Curado III , Jaboatão dos Guararapes - PE"
                locationUrl={"https://maps.app.goo.gl/Qun9JLGqx6JTmjQT6"}
                description="Condomínio completo com apartamentos de 2 quartos e opções acessíveis PCD. Área de lazer ampla com piscina, quadra, churrascaria, salão de festas, varandas, academia, bicicletário, playground e praças. Segurança e infraestrutura de qualidade."
                locationDescription="Situado no Curado III, em Jaboatão dos Guararapes, com fácil acesso à Av. Santa Luzia. Região em crescimento, próxima a comércios, serviços de saúde, escolas e transporte público."
                locationHighlights={[
                    "Mercado Bela Vista - 10 minutos",
                    "UPA do Curado - 20 minutos",
                    "Escola Muni. Prof. Nazete Vieira de Lima - 10 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Quadra",
                    "Praça",
                    "Segurança",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 203.700,00"
                deliveryDate="Prazo de Entrega: Maio 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}