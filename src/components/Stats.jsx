import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
    const stats = [
        { label: "Happy Students", value: "2000+" },
        { label: "Visa Success", value: "99%" },
        { label: "Universities", value: "500+" },
        { label: "Countries", value: "15+" }
    ];

    return (
        <section className="bg-primary py-16">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-white text-center">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <p className="text-4xl md:text-5xl font-extrabold mb-2">{stat.value}</p>
                            <p className="text-white/70 font-medium">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
