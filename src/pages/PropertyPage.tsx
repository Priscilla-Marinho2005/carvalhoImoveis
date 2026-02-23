import { useMemo } from "react";
import { useParams, Navigate } from "react-router-dom";
import PropertiesLayout from "../components/PropertiesLayout";
import { properties } from "../data/properties";

function slugifyLocal(value: string) {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "")
    .replace(/--+/g, "-");
}

export default function PropertyPage() {
  const { slug } = useParams<{ slug?: string }>();

  const property = useMemo(() => {
    if (!slug) return undefined;
    return properties.find((p) => {
      const pSlug = p.link ? p.link.replace(/^\//, "") : slugifyLocal(p.name);
      return pSlug === slug;
    });
  }, [slug]);

  if (!property) return <Navigate to="/" replace />;

  return (
    <PropertiesLayout
      title={property.name}
      location={property.location}
      locationUrl={property.location ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.location)}` : undefined}
      description={property.description ?? ""}
      locationDescription={property.description ?? property.location ?? ""}
      locationHighlights={property.location ? [property.location] : []}
      leisureAreas={[]}
      price={property.price ?? ""}
      deliveryDate={property.deliveryDate ?? ""}
      whatsapp={property.whatsapp}
      carouselImages={property.carouselImages ?? []}
      plantaData={property.plantaData ?? []}
      onBackToProperties={() => {
        const el = document.getElementById("empreendimentos");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.location.href = "/";
      }}
    />
  );
}

