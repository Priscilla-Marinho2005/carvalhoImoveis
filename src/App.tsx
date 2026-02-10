import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Abount from './components/Abount';
import Testimonials from './components/Testimonials';
import Properties from './components/Properties';
import Contacts from './components/Contacts';
import Companies from './components/Companies';
import Footer from './components/Footer';

import BrisasDosNobres from './pages/BrisasDosNobres';
import DirecionalPaulista from './pages/DirecionalPaulista';
import PropertyPage from './pages/PropertyPage';
import VivaVidaSaoLorenco from './pages/VivaVidaSaoLorenco';
import ResidencialRealPrime from './pages/ResidencialRealPrime';
import StartRecife from './pages/StartRecife';
import StartCostaDourada from './pages/StartCostaDourada';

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
        <Route path="/start-recife" element={<StartRecife />} />+
        <Route path="/start-costa-dourada" element={<StartCostaDourada />} />
        <Route path="/brisas-dos-nobres" element={<BrisasDosNobres />} />
        <Route path="/direcional-paulista" element={<DirecionalPaulista />} />
        <Route path="/viva-vida-sao-lorenco" element={<VivaVidaSaoLorenco />} />
        <Route path="/residencial-real-prime" element={<ResidencialRealPrime />} />
        <Route path="/properties/:slug" element={<PropertyPage />} />
      </Routes>
    </div>
  );
}

export default App;
