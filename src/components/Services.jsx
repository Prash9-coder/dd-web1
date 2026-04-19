import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { services } from '../data/content';
import * as Icons from 'lucide-react';

const ServiceCard = ({ service, index }) => {
    const IconComponent = Icons[service.icon] || Icons.HelpCircle;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="glass-card p-8 group transition-all"
        >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <IconComponent size={32} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-slate-800">{service.title}</h3>
            <p className="text-slate-600 leading-relaxed">
                {service.description}
            </p>
            <Link to={`/services/${service.id}`} className="mt-6 flex items-center text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                Learn More <Icons.ArrowRight size={16} className="ml-2" />
            </Link>
        </motion.div>
    );
};

const Services = ({ isPage = false }) => {
    return (
        <section id="services" className={`section-padding bg-white ${isPage ? 'pt-32' : ''}`}>
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6"
                    >
                        Our Comprehensive <span className="text-primary">Services</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-600 text-lg"
                    >
                        We provide end-to-end support for your study abroad journey, ensuring a smooth transition from your home country to your dream university.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={service.id} service={service} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
