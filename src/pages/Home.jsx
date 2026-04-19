import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import CountryCarousel from '../components/CountryCarousel';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import About from '../components/About';
import Stats from '../components/Stats';
import Contact from '../components/Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <About />
            <Services />
            <CountryCarousel />
            <Testimonials />
            <Stats />
            <FAQ />
            <Contact />
        </>
    );
};

export default Home;
