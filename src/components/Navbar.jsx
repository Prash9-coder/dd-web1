import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone } from 'lucide-react';


const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Services', href: '/services' },
        { name: 'About', href: '/about' },
        { name: 'Contact Us', href: '/contact' },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50">
            {/* Top Bar - Hides on scroll */}
            <div className={`bg-primary text-white px-6 md:px-12 flex justify-between items-center text-sm transition-all duration-300 overflow-hidden ${isScrolled ? 'h-0 opacity-0 pointer-events-none' : 'h-8 py-1 opacity-100'}`}>
                <div className="hidden md:block font-medium italic">
                    Call us anytime!
                </div>
                <div className="flex items-center gap-2">
                    <Phone size={14} />
                    <span>+91 73867 70284</span>
                </div>
            </div>

            {/* Main Navbar */}
            <nav className={`px-6 md:px-12 flex justify-between items-center transition-all duration-300 ${isScrolled ? 'bg-white shadow-xl py-2 border-b border-slate-100' : 'bg-white py-4'}`}>
                <Link to="/" className="flex items-center gap-3 group">
                    <img
                        src="/ddabroadlogo.png"
                        alt="Dream Destination Logo"
                        className={`transition-all duration-300 w-auto object-contain ${isScrolled ? 'h-8 md:h-10' : 'h-10 md:h-12'}`}
                    />
                    <div className="flex flex-col leading-none">
                        <span className="text-secondary font-black text-lg md:text-2xl tracking-tighter">DREAM</span>
                        <span className="text-secondary font-bold text-[0.65rem] md:text-[0.85rem] tracking-[0.2em]">DESTINATION</span>
                    </div>
                </Link>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.href}
                            className="font-medium text-slate-700 hover:text-primary transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/contact" className="btn-primary py-2 px-5 text-sm uppercase tracking-wide">
                        Book Free Demo
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center">
                    <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-800">
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="absolute top-full left-0 w-full bg-white shadow-xl md:hidden flex flex-col p-6 gap-4"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-lg font-medium text-slate-800 border-b border-slate-100 pb-2"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="btn-primary w-full mt-2 text-center py-3">
                            Book Free Demo
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Navbar;
