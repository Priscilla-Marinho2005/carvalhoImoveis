import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326520/valeCaxanga_muiwc0.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326520/valeCaxangaAcademia_onklgo.jpg", alt: "Academia", title: "Academia" },
    { id: 3, src: "v1770326520/valeCaxangaBicicletario_rzrlg1.jpg", alt: "Bicicletário", title: "Bicicletário" },
    { id: 4, src: "v1770326521/valeCaxangaBrinquedoteca_rqi2fd.jpg", alt: "Brinquedoteca", title: "Brinquedoteca" },
    { id: 5, src: "v1770326521/valeCaxangaCarRecharge_thdo9g.jpg", alt: "Car Recharge", title: "Car Recharge" },
    { id: 6, src: "v1770326523/valeCaxangaChurrasqueira_jofrzm.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
    { id: 7, src: "v1770326523/valeCaxangaDeckDaPiscina_q9bftv.jpg", alt: "Piscina", title: "Piscina" },
    { id: 8, src: "v1770326523/valeCaxangaComoworking_tfzg7l.jpg", alt: "Coworking", title: "Coworking" },
    { id: 9, src: "v1770326524/valeCaxangaEspacoConvivencia_p8ixoe.jpg", alt: "Espaço Convivência", title: "Espaço Convivência" },
    { id: 10, src: "v1770326524/valeCaxangaGarden_qts5wx.jpg", alt: "Garden", title: "Garden" },
    { id: 11, src: "v1770326524/valeCaxangaGuarita_davns1.jpg", alt: "Guarita", title: "Guarita" },
    { id: 12, src: "v1770326525/valeCaxangaHall_wnbqs1.jpg", alt: "Hall", title: "Hall" },
    { id: 13, src: "v1770326525/valeCaxangaMiniMarket_ylyeh0.jpg", alt: "Minimarket", title: "Minimarket" },
    { id: 14, src: "v1770326526/valeCaxangaPetPlace_plyftz.jpg", alt: "Pet Place", title: "Pet Place" },
    { id: 15, src: "v1770326526/valeCaxangaPiscina_ufj2mz.jpg", alt: "Piscina", title: "Piscina" },
    { id: 16, src: "v1770326528/valeCaxangaQuadra_opch0y.jpg", alt: "Quadra", title: "Quadra" },
    { id: 17, src: "v1770326528/valeCaxangaSalaoDeFesta_uud94a.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta com Garden",
        src: "v1770326527/valeCaxangaPlantaGarden_ibz6t9.jpg",
        alt: "Planta com Garden",
        title: "Planta com Garden",
        area: "61,53m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    },
    {
        id: 2,
        name: "Planta Tipo",
        src: "v1770326527/valeCaxangaPlantaTipo_kutkx4.jpg",
        alt: "Planta Tipo",
        title: "Planta Tipo",
        area: "47,64m²",
        quartos: 2,
        banheiros: 2,
        varanda: true,
    }
];

export default function ValeCaxanga() {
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
                title="Vale Caxanga Golf Club"
                location="R. Caxangá Ágape, 4643 - Várzea, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/NWCavtLAnaWUgaKg8"}
                description="Condomínio de alto padrão com apartamentos de 2 quartos (47 a 61 m²), opções PCD e ampla área de lazer: piscina, academia, coworking, brinquedoteca, churrasqueira, quadra e pet place. Portaria com guarita e infraestrutura completa."
                locationDescription="Na região da Várzea, próximo ao Caxangá, com excelente conectividade, supermercados, hospitais e academia a poucos minutos. Zona consolidada de Recife com fácil acesso ao centro e principais vias."
                locationHighlights={[
                    "Andrade Supermercado - 15 minutos",
                    "Hospital Santa Teresinha - 15 minutos",
                    "Academia Topfit - Caxangá - 10 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Espaço Crossfit",
                    "Estacionamento",
                    "Segurança",
                    "Mini Market",
                    "Car Recharge",
                    "Quadra de Areia",
                ]}
                price="A partir de R$ 319.000,00"
                deliveryDate="Prazo de Entrega: Em 2029"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}