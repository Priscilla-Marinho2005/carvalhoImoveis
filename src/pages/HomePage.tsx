import { useState } from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Testimonials from '../components/Testimonials';
import Properties from '../components/Properties';
import Contacts from '../components/Contacts';
// import Companies from '../components/Companies';
import Footer from '../components/Footer';
import { emptyFilterValues, type FilterValues } from '../components/Filter';

export default function HomePage() {
  const [filter, setFilter] = useState<FilterValues>(emptyFilterValues);

  return (
    <>
      <Hero filter={filter} onFilterChange={setFilter} />
      <About />
      <Properties filter={filter} onFilterChange={setFilter} />
      <Testimonials />
      <Contacts />
      {/* <Companies /> */}
      <Footer />
    </>
  );
}
