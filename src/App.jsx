import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActionButtons from './components/FloatingActionButtons';
import ScrollToTop from './components/ScrollToTop';

// Pages
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import CountryDetail from './pages/CountryDetail';

// Separate section components for individual routes
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services isPage={true} />} />
            <Route path="/services/:id" element={<ServiceDetail />} />
            <Route path="/countries/:id" element={<CountryDetail />} />
            <Route path="/about" element={<About isPage={true} />} />
            <Route path="/contact" element={<Contact isPage={true} />} />
          </Routes>
        </main>
        <Footer />
        <FloatingActionButtons />
      </div>
    </BrowserRouter>
  );
};

export default App;
