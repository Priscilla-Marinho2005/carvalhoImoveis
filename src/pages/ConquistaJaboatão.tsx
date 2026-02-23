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
        src: "v1770326726/empreendimentoConquistaJaboatao_i9r3fs.jpg",
        alt: "Conquista Jaboatão - Fachada",
        title: "Conquista Jaboatão",
    },
    {
        id: 2,
        src: "v1770326726/conquistaJaboataoSalaoDeFesta_ticdte.webp",
        alt: "Salao de Festa",
        title: "Salao de Festa",
    },
    {
        id: 3,
        src: "v1770326725/conquistaJaboataoRedario_xax2z0.webp",
        alt: "Redario",
        title: "Redario",
    },
    {
        id: 4,
        src: "v1770326725/conquistaJaboataoQuadra_gmp3eu.webp",
        alt: "Quadra",
        title: "Quadra",
    },
    {
        id: 5,
        src: "v1770326724/conquistaJaboataoPlaygound_xtys71.webp",
        alt: "Playground",
        title: "Playground",
    },
    {
        id: 6,
        src: "v1770326724/conquistaJaboataoPiscina_w2zdst.webp",
        alt: "Piscina",
        title: "Piscina",
    },
    {
        id: 7,
        src: "v1770326724/conquistaJaboataoPiquinique_vy3g85.webp",
        alt: "Piquinique",
        title: "Piquinique",
    },
    {
        id: 8,
        src: "v1770326723/conquistaJaboataoPetPlace_pxlaml.webp",
        alt: "Pet Place",
        title: "Pet Place",
    },
    {
        id: 9,
        src: "v1770326723/conquistaJaboataoAreaJogos_qledr2.webp",
        alt: "Area de Jogos",
        title: "Area de Jogos",
    },
    {
        id: 10,
        src: "v1770326723/conquistaJaboataoChurrascaria_pj7wjs.webp",
        alt: "Churrasqueira",
        title: "Churrasqueira",
    },
    {
        id: 11,
        src: "v1770326722/conquistaJaboataoBicicletario_e9qphe.webp",
        alt: "Bicicletário",
        title: "Bicicletário",
    },
    {
        id: 12,
        src: "v1770326722/conquistaJaboataoAreaFitness_qp2zgu.webp",
        alt: "Area Fitness",
        title: "Area Fitness",
    },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta com Garden",
        src: "v1770326726/plantaApartamentoGardenConquistaJaboatao_te0y6c.jpg",
        alt: "Planta com Garden",
        title: "Com Garden",
        area: "36,24 m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Tipo",
        src: "v1770326727/plantaTipoConquistaJaboatao_mzuxu5.jpg",
        alt: "Planta Tipo",
        title: "Tipo",
        area: "36,24m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 3,
        name: "Planta PCD",
        src: "v1770326727/plantaApartamentoPcdConquistaJaboatao_c3jh6b.jpg",
        alt: "Planta PCD",
        title: "PCD",
        area: "36,24m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
];

export default function ConquistaJaboatão() {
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
                title="Conquista Jaboatão"
                location="Via Principal, 459, Sucupira - Jaboatão dos Guararapes"
                locationUrl={"https://maps.app.goo.gl/cPrhSgAnPAdPdz1j8"}
                description="O Conquista Jaboatão entrega o melhor da vida em condomínio: apartamentos de 2 quartos em um projeto completo com piscina, área fitness, churrasqueira e pet place. Escolha entre plantas com garden, tipo ou adaptada (PCD) e viva com conforto e praticidade em Jaboatão dos Guararapes."
                locationDescription="Localizado no Sucupira, uma das regiões mais valorizadas de Jaboatão dos Guararapes, o empreendimento oferece excelente infraestrutura urbana, proximidade com hospitais, terminais de transporte e fácil acesso às principais vias da Região Metropolitana do Recife."
                locationHighlights={[
                    "Hospital N.Sra de Lourdes - 10 Minutos",
                    "Terminal Integrado Coqueiral - 15 Minutos",
                    "Mercado Público de Cavaleiro - 20 Minutos",
                    "Academia Fênix - 5 Minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Estacionamento",
                    "Gás Encanado",
                    "Guarita",
                    "Espaços de lazer",
                    "Playground",
                    "Bicicletário",
                ]}
                price="A partir de R$ 212.000,00"
                deliveryDate="Prazo de Entrega: Dezembro de 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}
