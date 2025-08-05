import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TourPackages from './components/TourPackages';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Location from './components/Location';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <TourPackages />
      <Gallery />
      <Testimonials />
      <About />
      <Location />
      <FAQ />
      <CTA />
      <BookingForm />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;