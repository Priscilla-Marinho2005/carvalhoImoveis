import imgStartRecife from "../assets/images/startRecife/empreendimentoStartRecife.jpg";
import imgStartCostaDourada from "../assets/images/startCostaDourada/StartCostaDouradaGuarita.jpg";
import imgStartCostaDourada2 from "../assets/images/startCostaDourada2/startCostaDourada2Portaria.png";
import imgDirecionalPaulista from "../assets/images/direcionalPaulista/direcionalPaulista.jpg";
import imgAuroraDosPassaros from "../assets/images/auroraDosPassaros/empreendimentoAuroraDosPassaros.jpg";
import imgBosqueDasAcacias from "../assets/images/bosqueDasAcacias/empreendimentoBosqueDasAcacias.jpg";
import imgBotanikTorre from "../assets/images/botanikTorre/empreendimentoBotanikTorre.jpg";
import imgBrisaDosNobres from "../assets/images/brisadosNobres/empreendimentoBrisaDosNobres.jpg";
import imgBrisasDeIgarassu from "../assets/images/brisasDeigarassu/empreendimentoBrisasDeIgarassu.webp";
import imgCandeiasGarden from "../assets/images/candeiasGarden/candeiasGardenPiscina.jpg";
import imgCittaSanMartin from "../assets/images/cittaSanMartin/CittaSanMartin.jpg";
import imgCondomioRioCapibaribe from "../assets/images/condomioRioCapibaribe/CondominioRioCapibaribe.jpg";
import imgConquistaJaboatao from "../assets/images/conquistaJaboatao/empreendimentoConquistaJaboatao.jpg";
import imgLikeBoaVista from "../assets/images/likeBoaVista/empreendimentoLikeBoaVista.png";
import imgMadaStudios from "../assets/images/madaStudios/empreendimentoMada.webp";
import imgMoradaBeberibe from "../assets/images/moradaBeberibe/moradaBeberibe.jpg";
import imgMoradaCapibaribe2 from "../assets/images/moradaCapibaribe2/moradaCapibaribe2.jpg";
import imgNascenteDoCapibaribe from "../assets/images/nascenteDoCapibaribe/nascenteDoCapibaribe.jpg";
import imgPatioNattu from "../assets/images/patioNattu/empreendimentoPatioNattiu.jpg";
import imgPatioSolare from "../assets/images/patioSolare/empreendimentoPatioSolare.jpg";
import imgPremier from "../assets/images/premier/PremierResidence.jpg";
import imgRealPrime from "../assets/images/residencialRealPrime/empreendimentoRealPrime.jpg";
import imgRooftopOlindaPrime from "../assets/images/rooftopOlindaPrime/empreendimentoRooftopOlindaPrime.jpg";
import imgTivoStudio from "../assets/images/tivoStudio/empreendimentoTivo.jpg";
import imgTorresDeOlinda from "../assets/images/torresDeOlinda/empreendimentoTorresDeOlinda.jpg";
import imgValeCaxanga from "../assets/images/valeCaxanga/valeCaxanga.jpg";
import imgVarzeaPrime from "../assets/images/varzeaPrime/empreendimentoVarzeaPrime.jpg";
import imgVilaDasPalmeiras from "../assets/images/vilaDasPalmeiras/vilaDasPalmeiras.jpg";
import imgVistaDoGolf from "../assets/images/vistaDoGolf/vistaDoGolf.jpg";
import imgVivaCasaAmarela from "../assets/images/vivaCasaAmarela/vivaCasaAmarela.jpg";
import imgVivaVidaJardimBotanico from "../assets/images/vivaVidaJardimBotânico/empreendimentoVivaVidaJardimBotanico.jpg";
import imgVivaVidaPrimavera from "../assets/images/vivaVidaPrimavera/vivaVivaPimavera.jpg";
import imgVivaVidaSaoLorenco from "../assets/images/vivaVidaSaoLorenco/empreendimentoVivaVidaSaoLorenco.jpg";

export interface Property {
    id: string;
    image: string;
    name: string;
    location: string;
    city: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    link?: string;
}

export const properties: Property[] = [
    {
        id: "1",
        image: imgStartRecife,
        name: "Condomínio Start Recife",
        location: "Guabiraba, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 42,
    },
    {
        id: "2",
        image: imgStartCostaDourada,
        name: "Start Costa Dourada",
        location: "Cabo de Santo Agostinho - PE",
        city: "cabo",
        bedrooms: 2,
        bathrooms: 1,
        area: 46.5,
    },
    {
        id: "3",
        image: imgStartCostaDourada2,
        name: "Condomínio Start Costa Dourada II",
        location: "Cabo de Santo Agostinho - PE",
        city: "cabo",
        bedrooms: 2,
        bathrooms: 1,
        area: 44.75,
    },
    {
        id: "4",
        image: imgDirecionalPaulista,
        name: "Direcional Paulista",
        location: "Maranguape I, Paulista - PE",
        city: "paulista",
        bedrooms: 2,
        bathrooms: 1,
        area: 48.62,
    },
    {
        id: "5",
        image: imgAuroraDosPassaros,
        name: "Aurora dos Passaros",
        location: "Aurora, Paulista - PE",
        city: "paulista",
        bedrooms: 2,
        bathrooms: 2,
        area: 45.46,
    },
    {
        id: "6",
        image: imgBosqueDasAcacias,
        name: "Bosque das Acácias",
        location: "Dois Carneiros - Jab. dos Guararapes",
        city: "jaboatao",
        bedrooms: 2,
        bathrooms: 1,
        area: 37.81,
    },
    {
        id: "7",
        image: imgBotanikTorre,
        name: "Botanik Torre",
        location: "Torre, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 76.45,
    },
    {
        id: "8",
        image: imgBrisaDosNobres,
        name: "Brisa dos Nobres",
        location: "Cordeiro, Recife - PE",
        city: "recife",
        bedrooms: 3,
        bathrooms: 3,
        area: 68,
    },
    {
        id: "9",
        image: imgBrisasDeIgarassu,
        name: "Brisas de Igarassu",
        location: "Santa Luzia, Igarassu - PE",
        city: "igarassu",
        bedrooms: 2,
        bathrooms: 1,
        area: 40.40,
    },
    {
        id: "10",
        image: imgCandeiasGarden,
        name: "Candeias Garden",
        location: "Candeias, Jab. dos Guararapes - PE",
        city: "jaboatao",
        bedrooms: 2,
        bathrooms: 1,
        area: 40.28,
    },
    {
        id: "11",
        image: imgCittaSanMartin,
        name: "Citta San Martin",
        location: "San Martin, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 34.73,
    },
    {
        id: "12",
        image: imgCondomioRioCapibaribe,
        name: "Condomínio Rio Capibaribe",
        location: "Capibaribe, São Lourenço da Mata - PE",
        city: "sao-lourenço-da-mata",
        bedrooms: 2,
        bathrooms: 1,
        area: 57.81,
    },
    {
        id: "13",
        image: imgConquistaJaboatao,
        name: "Conquista Jaboatão",
        location: "Sucupira - Jab. dos Guararapes - PE",
        city: "jaboatao",
        bedrooms: 2,
        bathrooms: 1,
        area: 36.24,
    },
    {
        id: "14",
        image: imgLikeBoaVista,
        name: "Like Boa Vista",
        location: "Santo Amaro, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 42.66,
    },
    {
        id: "15",
        image: imgMadaStudios,
        name: "Mada Studios",
        location: "Madalena, Recife - PE",
        city: "recife",
        bedrooms: 1,
        bathrooms: 1,
        area: 26,
    },
    {
        id: "16",
        image: imgMoradaBeberibe,
        name: "Morada Beberibe",
        location: "Dois Unidos, Zona Norte, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 36,
    },
    {
        id: "17",
        image: imgMoradaCapibaribe2,
        name: "Morada Capibaribe II",
        location: "Dois Unidos, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 48.62,
    },
    {
        id: "18",
        image: imgNascenteDoCapibaribe,
        name: "Nascente do Capibaribe",
        location: "Parq. Capibaribe, São Lourenço da Mata",
        city: "sao-lourenço-da-mata",
        bedrooms: 2,
        bathrooms: 1,
        area: 57.81,
    },
    /*
    {
        id: "19",
        image: "../../src/assets/images/pacoDeco/empreendimentoPacoDeco.jpg",
        name: "Direcional Paulista",
        location: "Maranguape I, Paulista - PE",
        bedrooms: 2,
        bathrooms: 1,
        area: 48.62,
    },*/
    {
        id: "20",
        image: imgPatioNattu,
        name: "Patio Nattú",
        location: "Caxangá, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 2,
        area: 45.26,
    },
    {
        id: "21",
        image: imgPatioSolare,
        name: "Patio Solare",
        location: "Imbiribeira, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 49.11,
    },
    {
        id: "22",
        image: imgPremier,
        name: "Premier Residence",
        location: "Iputinga, Recife- PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 37.95,
    },
    {
        id: "23",
        image: imgRealPrime,
        name: "Residencial Real Prime",
        location: "Santa Mônica, Camaragibe - PE",
        city: "camaragibe",
        bedrooms: 2,
        bathrooms: 1,
        area: 40.28,
    },
    {
        id: "24",
        image: imgRooftopOlindaPrime,
        name: "Rooftop Olinda Prime",
        location: "Jardim Atlântico, Olinda - PE",
        city: "olinda",
        bedrooms: 2,
        bathrooms: 1,
        area: 39.78,
    },
    {
        id: "25",
        image: imgTivoStudio,
        name: "Tivo Studio",
        location: "Aflitos, Recife - PE",
        city: "recife",
        bedrooms: 1,
        bathrooms: 1,
        area: 25.86,
    },
    {
        id: "26",
        image: imgTorresDeOlinda,
        name: "Torres de Olinda",
        location: "Jardim Brasil, Olinda - PE",
        city: "olinda",
        bedrooms: 2,
        bathrooms: 1,
        area: 45.46,
    },
    {
        id: "27",
        image: imgValeCaxanga,
        name: "Vale Caxangá",
        location: "Várzea, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 2,
        area: 61.53,
    },
    {
        id: "28",
        image: imgVarzeaPrime,
        name: "Varzea Prime",
        location: "Varzea, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 46.45,
    },
    {
        id: "29",
        image: imgVilaDasPalmeiras,
        name: "Vila das Palmeiras",
        location: "Maranguape II, Paulista - PE",
        city: "paulista",
        bedrooms: 3,
        bathrooms: 2,
        area: 60.05,
    },
    {
        id: "30",
        image: imgVistaDoGolf,
        name: "Vista do Golf",
        location: "Várzea, Zona Norte, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 36.70,
    },
    {
        id: "31",
        image: imgVivaCasaAmarela,
        name: "Viva Casa Amarela",
        location: "Vasco da Gama, Recife - PE",
        city: "recife",
        bedrooms: 2,
        bathrooms: 1,
        area: 36.50,
    },
    {
        id: "32",
        image: imgVivaVidaJardimBotanico,
        name: "Viva Vida Jardim Botânico",
        location: "Curado III, Jab. dos Guararapes - PE",
        city: "jaboatao",
        bedrooms: 2,
        bathrooms: 1,
        area: 36.24,
    },
    {
        id: "33",
        image: imgVivaVidaPrimavera,
        name: "Viva Vida Primavera",
        location: "Nova Tiúma, São Lourenço da Mata - PE",
        city: "sao-lourenço-da-mata",
        bedrooms: 2,
        bathrooms: 1,
        area: 36,
    },
    {
        id: "34",
        image: imgVivaVidaSaoLorenco,
        name: "Viva Vida São Lourenço",
        location: "São Lourenço da Mata - PE",
        city: "sao-lourenço-da-mata",
        bedrooms: 2,
        bathrooms: 1,
        area: 36.24,
    }
];
