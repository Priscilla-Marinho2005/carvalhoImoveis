import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326529/empreendimentoVarzeaPrime_v13ypy.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326530/varzeaPrimeAreaPet_eoekpd.jpg", alt: "Área Pet", title: "Área Pet" },
    { id: 3, src: "v1770326531/varzeaPrimeBicicletario_sdehlt.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 4, src: "v1770326531/varzeaPrimeChurrasqueira_kgs44u.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 5, src: "v1770326532/varzeaPrimeCoworkin_olvyog.jpg", alt: "Coworking", title: "Coworking" },
    { id: 6, src: "v1770326533/varzeaPrimeGuarita_fioims.jpg", alt: "Guarita", title: "Guarita" },
    { id: 7, src: "v1770326533/varzeaPrimeMiniCampo_rrwmgz.jpg", alt: "Mini Campo", title: "Mini Campo" },
    { id: 8, src: "v1770326534/varzeaPrimePiscina_k9apk9.jpg", alt: "Piscina", title: "Piscina" },
    { id: 9, src: "v1770326534/varzeaPrimePistaCooper_rbpghe.jpg", alt: "Pista de Cooper", title: "Pista de Cooper" },
    { id: 10, src: "v1770326535/varzeaPrimePlayground_hwafls.jpg", alt: "Playground", title: "Playground" },
    { id: 11, src: "v1770326535/varzeaPrimeSalaoDeFesta_rycv0c.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta 1",
        src: "v1770326530/planta2QuartosVarzeaPrime_oap1e6.jpg",
        alt: "Planta 1",
        title: "Planta 1",
        area: "43,29m²",
        quartos: 2,
        banheiros: 1,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta 2",
        src: "v1770326529/planta2QuartoESuiteVarzeaPrime_ouwyiw.jpg",
        alt: "Planta 2",
        title: "Planta 2",
        area: "46,45m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function VarzeaPrime() {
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
                title="Varzea Prime"
                location="R. Min. Mario Andreaza, Várzea, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/mD2MojrR4YzjFk326"}
                description="Condomínio com apartamentos de 2 quartos (43 a 46 m²), varanda e área de lazer completa: piscina, área pet, coworking, churrasqueira, mini campo, pista de cooper, playground e salão de festas. Bicicletário e portaria com guarita para sua segurança."
                locationDescription="Na Rua Ministro Mário Andreaza, coração da Várzea, com fácil acesso à TI TIP, supermercados e Hospital das Clínicas a poucos minutos. Região consolidada de Recife com ótima oferta de serviços e transporte."
                locationHighlights={[
                    "TI TIP - 3 minutos",
                    "Supermercados Varzéa Ltda - 5 minutos",
                    "Hospital das Clínicas - 7 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Área Pet",
                    "Estacionamento",
                    "Segurança",
                    "Pista de Cooper",
                    "Playground",
                    "Mini Campo",
                ]}
                price="A partir de R$ 221.990,00"
                deliveryDate="Prazo de Entrega: Setembro de 2028"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}