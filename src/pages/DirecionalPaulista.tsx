import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PropertiesLayout, { type ImageItem, type PlantaItem } from "../components/PropertiesLayout";
import Navbar from "../components/NavBar";
import Footer from "../components/Footer";

const carouselImages: ImageItem[] = [
  { id: 1, src: "v1770326728/direcionalPaulista_b6amo2.jpg", alt: "Direcional Paulista - Fachada", title: "Direcional Paulista" },
  { id: 2, src: "v1770326728/direcionalPaulistaGuarita_cdyzac.jpg", alt: "Guarita", title: "Guarita" },
  { id: 3, src: "v1770326728/direcionalPaulistaChurrasqueira_qj5faa.jpg", alt: "Churrasqueira", title: "Churrasqueira" },
  { id: 4, src: "v1770326729/direcionalPaulistaLazer_ftgs4p.jpg", alt: "Área de Lazer", title: "Lazer" },
  { id: 5, src: "v1770326729/direcionalPaulistaPiscina_aiqayy.jpg", alt: "Piscina", title: "Piscina" },
  { id: 6, src: "v1770326730/direcionalPaulistaQuadra_y83cx1.jpg", alt: "Quadra", title: "Quadra" },
];

const plantaData: PlantaItem[] = [
  {
    id: 1,
    name: "Planta com Garden",
    src: "v1770326730/direcionalPaulistaPlantaGarden_i0runv.jpg",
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
    src: "v1770326730/direcionalPaulistaPlantaTipo_lzlrcu.jpg",
    alt: "Planta Tipo",
    title: "Tipo",
    area: "48,68 m²",
    quartos: 2,
    banheiros: 1,
    varanda: false,
  },
];

export default function DirecionalPaulista() {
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
        title="Direcional Paulista"
        location="Maranguape I, Paulista - PE"
                locationUrl={"https://maps.app.goo.gl/pE77sVjJ3Ddqyhh5A"}
        description="Direcional Paulista é um empreendimento pensado para quem busca praticidade e conforto em Maranguape I. Unidades de 2 quartos com opções de planta com garden e planta tipo."
        locationDescription="Maranguape I, Paulista - bairro em crescimento com boa infraestrutura e acesso rápido às vias principais."
        locationHighlights={[
          "Hospital Santa Ana - 15 Minutos",
          "Conselho Escolar Manoel Gonçalves - 10 Minutos",
          "Mix Mateus Maranguape I - 15 Minutos",
        ]}
        leisureAreas={[
          "Piscina",
          "Estacionamento",
          "Quadra",
          "Guarita",
          "Espaços de lazer",
        ]}
        price="A partir de R$ 215.000,00"
        deliveryDate="Prazo de Entrega: Dezembro de 2028"
        carouselImages={carouselImages}
        plantaData={plantaData}
        onBackToProperties={handleBack}
      />
      <Footer />
    </>
  );
}

