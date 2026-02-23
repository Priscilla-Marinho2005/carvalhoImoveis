import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Abount from './components/Abount';
import Testimonials from './components/Testimonials';
import Properties from './components/Properties';
import Contacts from './components/Contacts';
import Companies from './components/Companies';
import Footer from './components/Footer';
import PropertyPage from './pages/PropertyPage';

import PatioHori from './pages/PatioHori';
import StartRecife from './pages/StartRecife';
import StartCostaDourada from './pages/StartCostaDourada';
import StartCostaDourada2 from './pages/StartCostaDourada2';
import BrisasDosNobres from './pages/BrisasDosNobres';
import BrisasDeIgarassu from './pages/BrisasDeIgarassu';
import CandeiasGarden from './pages/CandeiasGarden';
import CittaSanMartin from './pages/CittaSanMartin';
import CondominioRioCapibaribe from './pages/CondominioRioCapibaribe';
import DirecionalPaulista from './pages/DirecionalPaulista';
import AuroraDosPassaros from './pages/AuroraDosPassaros';
import BosqueDasAcacias from './pages/BosqueDasAcacias';
import BotanikTorre from './pages/BotanikTorre';
import ConquistaJaboatão from './pages/ConquistaJaboatão';
import VivaVidaSaoLorenco from './pages/VivaVidaSaoLorenco';
import ResidencialRealPrime from './pages/ResidencialRealPrime';
import LikeBoaVista from './pages/LikeBoaVista';
import MadaStudios from './pages/MadaStudios';
import MoradaBeberibe from './pages/MoradaBeberibe';
import MoradaCapibaribe2 from './pages/MoradaCapibaribe2';
import NascenteDoCapibaribe from './pages/NascenteDoCapibaribe';
import PacoDeco from './pages/PacoDeco';
import PatioNattu from './pages/PatioNattu';
import PatioSolare from './pages/PatioSolare';
import PremierResidence from './pages/PremierResidence';
import RooftopOlindaPrime from './pages/RooftopOlindaPrime';
import TivoStudio from './pages/TivoStudio';
import TorresDeOlinda from './pages/TorresDeOlinda';
import ValeCaxanga from './pages/ValeCaxanga';
import VarzeaPrime from './pages/VarzeaPrime';
import VilaDasPalmeiras from './pages/VilaDasPalmeiras';
import VistaDoGolf from './pages/VistaDoGolf';
import VivaCasaAmarela from './pages/VivaCasaAmarela';
import VivaVidaJardimBotanico from './pages/VivaVidaJardimBotanico';
import VivaVidaPrimavera from './pages/VivaVidaPrimavera';

function App() {
  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Abount />
              <Testimonials />
              <Properties />
              <Contacts />
              <Companies />
              <Footer />
            </>
          }
        />
        <Route path="/patio-hori" element={<PatioHori />} />
        <Route path="/patio-nattu" element={<PatioNattu />} />
        <Route path="/start-recife" element={<StartRecife />} />
        <Route path="/start-costa-dourada" element={<StartCostaDourada />} />
        <Route path="/start-costa-dourada2" element={<StartCostaDourada2 />} />
        <Route path="/direcional-paulista" element={<DirecionalPaulista />} />
        <Route path="/aurora-dos-passaros" element={<AuroraDosPassaros />} />
        <Route path="/bosque-das-acacias" element={<BosqueDasAcacias />} />
        <Route path="/botanik-torre" element={<BotanikTorre />} />
        <Route path="/brisas-dos-nobres" element={<BrisasDosNobres />} />
        <Route path="/brisas-de-igarassu" element={<BrisasDeIgarassu />} />
        <Route path="/candeias-garden" element={<CandeiasGarden />} />
        <Route path="/citta-san-martin" element={<CittaSanMartin />} />
        <Route path="/condominio-rio-capibaribe" element={<CondominioRioCapibaribe />} />
        <Route path="/viva-vida-sao-lorenco" element={<VivaVidaSaoLorenco />} />
        <Route path="/residencial-real-prime" element={<ResidencialRealPrime />} />
        <Route path="/conquista-jaboatao" element={<ConquistaJaboatão />} />
        <Route path="/like-boa-vista" element={<LikeBoaVista />} />
        <Route path="/mada-studios" element={<MadaStudios />} />
        <Route path="/morada-beberibe" element={<MoradaBeberibe />} />
        <Route path="/morada-capibaribe2" element={<MoradaCapibaribe2 />} />  
        <Route path="/nascente-do-capibaribe" element={<NascenteDoCapibaribe />} />
        <Route path="/paco-deco" element={<PacoDeco />} />
        <Route path="/patio-solare" element={<PatioSolare />} />
        <Route path="/premier-residence" element={<PremierResidence />} />
        <Route path="/rooftop-olinda-prime" element={<RooftopOlindaPrime />} />
        <Route path="/tivo-studio" element={<TivoStudio />} />
        <Route path="/torres-de-olinda" element={<TorresDeOlinda />} />
        <Route path="/vale-caxanga" element={<ValeCaxanga />} />
        <Route path="/varzea-prime" element={<VarzeaPrime />} />
        <Route path="/vila-das-palmeiras" element={<VilaDasPalmeiras />} />
        <Route path="/vista-do-golf" element={<VistaDoGolf />} />
        <Route path="/viva-casa-amarela" element={<VivaCasaAmarela />} />
        <Route path="/viva-vida-jardim-botanico" element={<VivaVidaJardimBotanico />} />
        <Route path="/viva-vida-primavera" element={<VivaVidaPrimavera />} />
        <Route path="/properties/:slug" element={<PropertyPage />} />
      </Routes>
    </div>
  );
}

export default App;
