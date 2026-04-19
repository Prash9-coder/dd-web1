import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = ({ isPage = false }) => {
    return (
        <section id="about" className={`section-padding bg-white relative overflow-hidden ${isPage ? 'pt-32' : ''}`}>
            <div className="container mx-auto">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl" />
                        <img
                            src="/studentnewhome.png"
                            alt="Students"
                            className="rounded-3xl shadow-2xl relative z-10"
                        />
                        <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl z-20 border border-slate-100 hidden md:block">
                            <p className="text-4xl font-bold text-primary">10+</p>
                            <p className="text-slate-600 font-medium">Years of Excellence</p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
                            Start Your <span className="text-primary">Success Story</span> With Dream Destination
                        </h2>
                        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                            We are more than just an educational consultancy. We are your partners in progress, helping you navigate the complex world of international admissions with ease and confidence.
                        </p>

                        <div className="space-y-6">
                            {[
                                "100% Admission Success Rate",
                                "Direct Partnerships with 500+ Universities",
                                "Comprehensive Pre & Post Departure Support",
                                "Expert Visa Guidance & Mock Interviews"
                            ].map((item, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="flex items-center gap-4"
                                >
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="w-3.5 h-3.5"><path d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                    <span className="text-slate-800 font-semibold">{item}</span>
                                </motion.div>
                            ))}
                        </div>

                        <Link to="/contact" className="mt-12 btn-primary inline-block">
                            Get Started Now
                        </Link>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
