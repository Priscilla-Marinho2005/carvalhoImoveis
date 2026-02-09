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
        <Route path="/brisas-dos-nobres" element={<BrisasDosNobres />} />
        <Route path="/direcional-paulista" element={<DirecionalPaulista />} />
        <Route path="/properties/:slug" element={<PropertyPage />} />
      </Routes>
    </div>
  );
}

export default App;
