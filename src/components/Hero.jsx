import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-32 lg:pt-40 pb-20 overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-[#0088cc]">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-secondary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

            <div className="container mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-white"
                >
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-medium mb-6"
                    >
                        Since 2013 • Trusted Experts
                    </motion.span>

                    <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-white">
                        Your Dreams, <br />
                        <span className="text-secondary drop-shadow-md">Our Mission</span>
                    </h1>

                    <p className="text-lg md:text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
                        At Dream Destination Abroad, we believe every student deserves the chance to turn their global education dreams into reality. Get seamless guidance and fast-track processing.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link to="/contact" className="btn-accent px-8 py-4 text-base">
                            Book Free Demo
                        </Link>
                        <Link to="/services" className="px-8 py-4 rounded-full border border-white/30 text-white font-semibold hover:bg-white/10 transition-all">
                            Explore Services
                        </Link>
                    </div>

                    <div className="mt-12 flex items-center gap-6">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-primary bg-slate-200 overflow-hidden">
                                    <img src="/studentnewhome.png" alt="Student" />
                                </div>
                            ))}
                        </div>
                        <p className="text-sm text-white/80">
                            <span className="font-bold text-white">1000+</span> Students Assisted Globally
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative block"
                >
                    <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl -rotate-6" />
                    <img
                        src="/studentnewhome.png"
                        alt="Graduate Student"
                        className="w-full max-w-lg mx-auto relative z-10 drop-shadow-2xl animate-float"
                    />
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
