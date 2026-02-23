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
        src: "v1770326736/empreendimentoMada_bmlh8h.webp",
        alt: "Mada Studios - Fachada",
        title: "Mada Studios",
    },
    {
        id: 2,
        src: "v1770326737/madaGaragem_q2lyct.jpg",
        alt: "Garagem",
        title: "Garagem",
    },
    {
        id: 3,
        src: "v1770326739/madaSelfMarket_ofgtfl.jpg",
        alt: "Self Market",
        title: "Self Market",
    },
    {
        id: 4,
        src: "v1770326738/madaSalaDeJogos_lwqgro.jpg",
        alt: "Sala de Jogos",
        title: "Sala de Jogos",
    },
    {
        id: 5,
        src: "v1770326738/madaPiscina_silsyy.jpg",
        alt: "Piscina",
        title: "Piscina",
    },
    {
        id: 6,
        src: "v1770326738/madaLavanderia_dwlur2.jpg",
        alt: "Lavanderia",
        title: "Lavanderia",
    },
    {
        id: 7,
        src: "v1770326737/madaEsapacoGourmet_ihtfp2.jpg",
        alt: "Espaço Gourmet",
        title: "Espaço Gourmet",
    },
    {
        id: 8,
        src: "v1770326736/madaCoworking_uor5p9.jpg",
        alt: "Coworking",
        title: "Coworking",
    },
    {
        id: 9,
        src: "v1770326736/madaAcademia_xuquky.jpg",
        alt: "Academia",
        title: "Academia",
    },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta Zirpoli",
        src: "v1770326740/plantaZirpoliMada_hgtfcb.jpg",
        alt: "Planta Zirpoli",
        title: "Zirpoli",
        area: "26 m²",
        quartos: 1,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 2,
        name: "Planta Padrão",
        src: "v1770326740/plantaPadraoMada_ngaam5.jpg",
        alt: "Planta Padrão",
        title: "Padrão",
        area: "26m²",
        quartos: 1,
        banheiros: 1,
        varanda: false,
    },
    {
        id: 3,
        name: "Planta Flatzz",
        src: "v1770326739/plantaFlatzzMada_vskupc.jpg",
        alt: "Planta Flatzz",
        title: "Flatzz",
        area: "26m²",
        quartos: 1,
        banheiros: 1,
        varanda: true,
    },
];

export default function MadaStudios() {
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
                title="Mada Studios"
                location="R. Real da Torre, 479, Madalena - Recife - PE"
                locationUrl={"https://maps.app.goo.gl/9ChxdX8quRCYoBHk8"}
                description="O Mada Studios é o projeto ideal para quem busca moradia inteligente e compacta. Studios de 26 m² com plantas Zirpoli, Padrão e Flatzz. Condomínio completo com academia, coworking, espaço gourmet, self market, sala de jogos, piscina e lavanderia compartilhada — tudo pensado para o dia a dia moderno na Madalena."
                locationDescription="Na Madalena, bairro universitário e boêmio de Recife, o empreendimento fica próximo ao Beerdock, ao Hospital de Ávila e à Praça Eça de Queiroz. Região pulsante com ótima oferta de comércio, serviços e lazer, com fácil acesso às principais vias da cidade."
                locationHighlights={[
                    "Beerdock Madalena - 4 Minutos",
                    "Hospital de Ávila - 6 Minutos",
                    "Praça Eçá de Queiro - 5 Minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Estacionamento",
                    "Coworking",
                    "Guarita",
                    "Espaços de lazer",
                    "Area de Jogos"
                ]}
                price="A partir de R$ 275.000,00"
                deliveryDate="Prazo de Entrega: Setembro de 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}
