import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { services } from '../data/content';
import * as Icons from 'lucide-react';

const ServiceDetail = () => {
    const { id } = useParams();
    const service = services.find(s => s.id === id);

    if (!service) {
        return (
            <div className="pt-40 pb-20 text-center">
                <h2 className="text-2xl font-bold">Service not found</h2>
                <Link to="/services" className="text-primary mt-4 inline-block">Back to Services</Link>
            </div>
        );
    }

    const IconComponent = Icons[service.icon] || Icons.HelpCircle;

    return (
        <div className="pt-32 pb-20">
            <section className="bg-slate-50 py-16">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl mx-auto"
                    >
                        <div className="flex items-center gap-6 mb-8">
                            <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg">
                                <IconComponent size={40} />
                            </div>
                            <div>
                                <h1 className="text-4xl font-bold text-slate-900">{service.title}</h1>
                                <p className="text-slate-500 mt-2">Home / Services / {service.title}</p>
                            </div>
                        </div>

                        <div className="glass-card p-8 md:p-12 mb-12">
                            <h2 className="text-2xl font-bold mb-6">Overview</h2>
                            <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                {service.detailedDescription}
                            </p>

                            <div className="grid md:grid-cols-2 gap-12">
                                <div>
                                    <h3 className="text-xl font-bold mb-6 text-primary">Key Features</h3>
                                    <ul className="space-y-4">
                                        {service.features.map((feature, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <div className="mt-1 text-primary">
                                                    <Icons.CheckCircle size={20} />
                                                </div>
                                                <span className="text-slate-700 font-medium">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold mb-6 text-secondary">Why Choose This?</h3>
                                    <ul className="space-y-4">
                                        {service.benefits.map((benefit, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <div className="mt-1 text-secondary">
                                                    <Icons.ArrowRightCircle size={20} />
                                                </div>
                                                <span className="text-slate-700 font-medium">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="text-center">
                            <h3 className="text-2xl font-bold mb-6">Ready to get started?</h3>
                            <div className="flex justify-center gap-4">
                                <Link to="/contact" className="btn-primary px-10 py-4">
                                    Book Free Consultation
                                </Link>
                                <Link to="/services" className="px-10 py-4 rounded-full border border-slate-200 font-semibold hover:bg-slate-50 transition-all">
                                    Browse Other Services
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;
