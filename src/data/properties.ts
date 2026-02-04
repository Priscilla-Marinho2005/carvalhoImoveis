export interface Property {
    id: string;
    image: string;
    name: string;
    location: string;
    bedrooms: number;
    bathrooms: number;
    area: number; // m²
    link?: string;
}

import imgBrisa from "../assets/heroImages/empreendimentoBrisaDosNobres.jpg";
import imgCosta from "../assets/heroImages/StartCostaDouradaGuarita.jpg";
import imgLike from "../assets/heroImages/empreendimentoLikeBoaVista.png";
import imgStart from "../assets/heroImages/empreendimentoStartRecife.jpg";

export const properties: Property[] = [
    {
        id: "1",
        image: imgBrisa,
        name: "Brisa dos Nobres",
        location: "Recife, PE",
        bedrooms: 2,
        bathrooms: 1,
        area: 45,
    },
    {
        id: "2",
        image: imgCosta,
        name: "Start Costa Dourada",
        location: "Guarita, PE",
        bedrooms: 3,
        bathrooms: 2,
        area: 72,
    },
    {
        id: "3",
        image: imgLike,
        name: "Like Boa Vista",
        location: "Boa Vista, Recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 52,
    },
    {
        id: "4",
        image: imgStart,
        name: "Start Recife",
        location: "Recife, PE",
        bedrooms: 3,
        bathrooms: 2,
        area: 68,
    },
];
