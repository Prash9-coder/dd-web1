import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/content';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    return (
        <section className="section-padding bg-white relative overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Success <span className="text-primary">Stories</span>
                    </h2>
                    <p className="text-slate-600 text-lg">Hear from our students who made their dreams come true.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testi, index) => (
                        <motion.div
                            key={testi.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-card p-8 flex flex-col items-center text-center relative"
                        >
                            <div className="absolute top-4 right-8 text-primary/10">
                                <Quote size={60} />
                            </div>
                            <img
                                src={testi.image}
                                alt={testi.name}
                                className="w-20 h-20 rounded-full border-4 border-primary/20 mb-6"
                            />
                            <p className="text-slate-600 italic mb-6 leading-relaxed">"{testi.text}"</p>
                            <h4 className="font-bold text-lg text-slate-800">{testi.name}</h4>
                            <p className="text-primary font-semibold text-sm">Destined for {testi.destination}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
