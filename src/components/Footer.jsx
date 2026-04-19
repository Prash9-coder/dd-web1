import React, { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Youtube, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    const [subscribed, setSubscribed] = useState(false);

    const handleSubscribe = (e) => {
        e.preventDefault();
        setSubscribed(true);
        setTimeout(() => setSubscribed(false), 5000);
    };

    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10 px-6 md:px-12 lg:px-24">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Company Info */}
                    <div>
                        <img
                            src="/ddabroadlogo.png"
                            alt="Logo"
                            className="h-12 mb-6 object-contain"
                        />
                        <p className="text-slate-400 mb-8 leading-relaxed">
                            Empowering students to achieve their global academic aspirations since 2013. Your journey to excellence starts here.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Linkedin, Youtube, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">Explore</h4>
                        <ul className="space-y-4">
                            <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-slate-400 hover:text-white transition-colors">Services</Link></li>
                            <li><Link to="/" className="text-slate-400 hover:text-white transition-colors">Success Stories</Link></li>
                            <li><a href="https://ddabroad.in/login" className="text-slate-400 hover:text-white transition-colors">Login</a></li>
                        </ul>
                    </div>

                    {/* Destinations */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">Destinations</h4>
                        <ul className="space-y-4">
                            <li><Link to="/countries/usa" className="text-slate-400 hover:text-white transition-colors">Study in USA</Link></li>
                            <li><Link to="/countries/uk" className="text-slate-400 hover:text-white transition-colors">Study in UK</Link></li>
                            <li><Link to="/countries/canada" className="text-slate-400 hover:text-white transition-colors">Study in Canada</Link></li>
                            <li><Link to="/countries/australia" className="text-slate-400 hover:text-white transition-colors">Study in Australia</Link></li>
                            <li><Link to="/countries/france" className="text-slate-400 hover:text-white transition-colors">Study in France</Link></li>
                            <li><Link to="/countries/germany" className="text-slate-400 hover:text-white transition-colors">Study in Germany</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter / Contact */}
                    <div>
                        <h4 className="text-xl font-bold mb-8 text-white relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-12 after:h-1 after:bg-primary after:rounded-full">Contact Us</h4>
                        <ul className="space-y-4 mb-8">
                            <li className="flex items-center gap-3 text-slate-400">
                                <Phone className="text-primary" size={20} />
                                <span>+91 73867 70284</span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400">
                                <Mail className="text-primary" size={20} />
                                <span>info@ddabroad.in</span>
                            </li>
                        </ul>
                        <div className="relative">
                            {subscribed ? (
                                <p className="text-green-400 font-semibold animate-pulse">Thanks for subscribing! 🎉</p>
                            ) : (
                                <form onSubmit={handleSubscribe} className="relative">
                                    <input
                                        required
                                        type="email"
                                        placeholder="Enter Email"
                                        className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 focus:outline-none focus:border-primary transition-colors pr-32"
                                    />
                                    <button type="submit" className="absolute right-2 top-1.5 bg-primary text-white py-1.5 px-4 rounded-full hover:bg-primary/90 text-sm font-bold transition-all">
                                        Subscribe
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>

                {/* Office Locations */}
                <div className="border-t border-white/10 pt-16 pb-12">
                    <h4 className="text-xl font-bold mb-8 text-center text-white">Our Presence</h4>
                    <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 text-slate-400 text-sm">
                        {["Hyderabad", "Warangal", "Khammam", "Kothagudem", "Vijayawada", "Nellore", "Ongole"].map((city) => (
                            <div key={city} className="flex items-center gap-2 hover:text-white transition-colors cursor-default group">
                                <MapPin size={16} className="text-primary group-hover:scale-110 transition-transform" />
                                <span>{city}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
                    <div className="flex flex-col md:flex-row items-center gap-2 md:gap-8">
                        <p>© 2024 Dream Destination Abroad. All Rights Reserved.</p>
                        <p>
                            Developed by{' '}
                            <a
                                href="https://www.nestedinfo.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-slate-400 hover:text-primary transition-colors font-medium border-b border-slate-700 hover:border-primary"
                            >
                                NestedInfo
                            </a>
                        </p>
                    </div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
