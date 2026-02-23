import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
  { id: 1, src: "v1770326793/empreendimentoRealPrime_hheams.jpg", alt: "Fachada Residencial Real Prime", title: "Fachada" },
  { id: 2, src: "v1770326794/realPrimeAreaPrivativa_o3hawt.jpg", alt: "Área privativa", title: "Área privativa" },
  { id: 3, src: "v1770326795/realPrimeEspacoGourmet_waf50x.jpg", alt: "Espaço Gourmet", title: "Espaço Gourmet" },
  { id: 4, src: "v1770326795/realPrimeBicicletario_ueudq1.jpg", alt: "Bicicletário", title: "Bicicletário" },
  { id: 5, src: "v1770326795/realPrimePiscina_iwgnd8.jpg", alt: "Piscina", title: "Piscina" },
  { id: 6, src: "v1770326796/realPrimePlayground_akdxbr.jpg", alt: "Playground", title: "Playground" },
  { id: 7, src: "v1770326796/realPrimeSala_egwrrw.jpg", alt: "Sala", title: "Sala" },
  { id: 8, src: "v1770326797/realPrimeVaranda_ezrfit.jpg", alt: "Varanda", title: "Varanda" },
  { id: 9, src: "v1770326796/realPrimePortaria_kdyeyv.jpg", alt: "Portaria", title: "Portaria" },
];

const plantaData: PlantaItem[] = [
  {
    id: 1,
    name: "Planta com área privativa",
    src: "v1770326793/plantaApartamentoComAreaPrivativa_khrswv.jpg",
    alt: "Planta com área privativa",
    title: "Área privativa",
    area: "44,28 m²",
    quartos: 2,
    banheiros: 1,
    varanda: true,
  },
  {
    id: 2,
    name: "Planta com varanda",
    src: "v1770326793/plantaApartamentoComVaranda_rp9ocb.jpg",
    alt: "Planta com varanda",
    title: "Com varanda",
    area: "44,28 m²",
    quartos: 2,
    banheiros: 1,
    varanda: true,
  },
  {
    id: 3,
    name: "Planta Tipo",
    src: "v1770326794/plantaApartamentoTipo_rtp8vi.jpg",
    alt: "Planta Tipo",
    title: "Tipo",
    area: "40,28 m²",
    quartos: 2,
    banheiros: 1,
    varanda: false,
  },
];

export default function ResidencialRealPrime() {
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
        title="Residencial Real Prime"
        location="Rua Maranguape, 516. Santa Mônica, Camaragibe - PE"
                locationUrl={"https://maps.app.goo.gl/zg6WdhAy8wHA4rff8"}
        description="Empreendimento com 2 quartos, opções com área privativa e varanda. Projetado para oferecer conforto e lazer."
        locationDescription="Localizado em Santa Mônica, com fácil acesso a comércios e transporte."
        locationHighlights={[
          "Supermercado Atacadão - 16 minutos",
          "Centro e Estação Camaragibe - 13 minutos",
          "Colégio e Curso Novo Milênio - 15 minutos",
        ]}
        leisureAreas={[
          "Piscina",
          "Estacionamento",
          "Bicicletário",
          "Playground",
          "Espaços Gourmet",
        ]}
        price="A partir de R$ 250.000,00"
        deliveryDate="Prazo de Entrega: Maio 2027"
        carouselImages={carouselImages}
        plantaData={plantaData}
        onBackToProperties={handleBack}
      />
      <Footer />
    </>
  );
}

