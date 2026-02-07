import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Abount from './components/Abount';
import Testimonials from './components/Testimonials';
import Properties from './components/Properties';
import Contacts from './components/Contacts';
import Companies from './components/Companies';
import Footer from './components/Footer';
import PropertiesLayout from './components/PropertiesLayout';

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
        <Route path="/Properties" element={<PropertiesLayout />} />
      </Routes>
    </div>
  );
}

export default App;
