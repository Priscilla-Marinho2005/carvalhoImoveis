import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
    { id: 1, src: "v1770326546/vivaCasaAmarela_fotora.jpg", alt: "Fachada", title: "Fachada" },
    { id: 2, src: "v1770326546/vivaCasaAmarelaChurrasqueira_plcq1l.jpg", alt: "Churrascaria", title: "Churrascaria" },
    { id: 3, src: "v1770326547/vivaCasaAmarelaEspacoFuncional_kr38tn.jpg", alt: "Espaço Funcional", title: "Espaço Funcional" },
    { id: 4, src: "v1770326548/vivaCasaAmarelaEspacoOficina_bduejc.jpg", alt: "Espaço Oficina", title: "Espaço Oficina" },
    { id: 5, src: "v1770326550/vivaCasaAmarelaPlayground_gzwzjq.jpg", alt: "Play Kids", title: "Play Kids" },
    { id: 6, src: "v1770326551/vivaCasaAmarelaPlayPet_t41qsf.jpg", alt: "Play Pet", title: "Play Pet" },
    { id: 7, src: "v1770326552/vivaCasaAmarelaPortaria_z7dhzz.jpg", alt: "Portaria", title: "Portaria" },
    { id: 8, src: "v1770326553/vivaCasaAmarelaSalaoDeFesta_zrjtbe.jpg", alt: "Salão de Festas", title: "Salão de Festas" },
];

const plantaData: PlantaItem[] = [
    {
        id: 1,
        name: "Planta",
        src: "v1770326549/vivaCasaAmarelaPlanta_wxdthc.jpg",
        alt: "Planta",
        title: "Planta",
        area: "36,5m²",
        quartos: 2,
        banheiros: 1,
        varanda: false,
    }
];

export default function VistaDoGolf() {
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
                title="Vista do Golf"
                location="Rua Luiz Cesário de Melo, 55 - Vasco da Gama, Recife - PE"
                locationUrl={"https://maps.app.goo.gl/rs8bZdBwiuD6HQ8r5"}
                description="Condomínio residencial em Casa Amarela com apartamentos de 2 quartos. Área de lazer completa com churrascaria, salão de festas, playground, play pet, espaço funcional e oficina."
                locationDescription="Na Rua Luiz Cesário de Melo, região do Vasco da Gama — Casa Amarela, Zona Norte de Recife, com fácil acesso a comércio, serviços e principais vias da cidade."
                locationHighlights={[
                    "Av. Norte - 3 minutos",
                    "Supermercado Deskontão - 4 minutos",
                    "Maternidade Barros Lima - 5 minutos",
                ]}
                leisureAreas={[
                    "Piscina",
                    "Espaço Oficina",
                    "Área de Jogos",
                    "Segurança",
                    "Bicicletário",
                    "Playground",
                ]}
                price="A partir de R$ 220.000,00"
                deliveryDate="Prazo de Entrega: Em 2027"
                carouselImages={carouselImages}
                plantaData={plantaData}
                onBackToProperties={handleBack}
            />
            <Footer />
        </>
    );
}