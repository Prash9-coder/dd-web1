import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { countries } from '../data/content';
import { CheckCircle, Info, GraduationCap, DollarSign, BookOpen } from 'lucide-react';

const CountryDetail = () => {
    const { id } = useParams();
    const country = countries.find(c => c.id === id);

    if (!country) {
        return (
            <div className="pt-40 pb-20 text-center">
                <h2 className="text-2xl font-bold">Country not found</h2>
                <Link to="/" className="text-primary mt-4 inline-block">Back to Home</Link>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20">
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-slate-900/60 z-10" />
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-10000"
                    style={{ backgroundImage: `url('https://images.unsplash.com/photo-1523050853064-07d4f1074e4c?auto=format&fit=crop&q=80')` }}
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="container mx-auto px-6 relative z-20 text-center text-white"
                >
                    <span className="text-7xl mb-6 block">{country.flag}</span>
                    <h1 className="text-5xl md:text-7xl font-bold mb-4">Study in {country.name}</h1>
                    <p className="text-xl text-white/80 max-w-2xl mx-auto">{country.description}</p>
                </motion.div>
            </section>

            <div className="container mx-auto px-6 -mt-10 relative z-30">
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-10"
                        >
                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                                <Info className="text-primary" /> Overview
                            </h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                {country.detailedInfo}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-10"
                        >
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                <DollarSign className="text-secondary" /> Cost of Study
                            </h2>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50">
                                            <th className="py-4 px-6 rounded-l-xl">Type of Qualification</th>
                                            <th className="py-4 px-6 rounded-r-xl">Average Tuition Fee</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {country.tuition.map((item, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50 transition-colors">
                                                <td className="py-4 px-6 font-semibold text-slate-800">{item.type}</td>
                                                <td className="py-4 px-6 text-primary font-bold">{item.cost}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="mt-8 p-6 bg-primary/5 rounded-2xl border border-primary/20">
                                <p className="text-slate-800">
                                    <span className="font-bold text-primary">Estimated Living Expenses:</span> {country.livingExpenses}
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-10"
                        >
                            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                                <BookOpen className="text-primary" /> Admission Requirements
                            </h2>
                            <ul className="grid md:grid-cols-2 gap-4">
                                {country.requirements.map((req, idx) => (
                                    <li key={idx} className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                                        <CheckCircle size={20} className="text-primary shrink-0" />
                                        <span className="text-slate-700 font-medium">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <aside className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass-card p-8 sticky top-32"
                        >
                            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-primary">
                                <GraduationCap /> Popular Programs
                            </h3>
                            <ul className="space-y-3">
                                {country.popularPrograms.map((program, idx) => (
                                    <li key={idx} className="p-4 bg-primary/5 text-primary-dark font-semibold rounded-xl border border-primary/10 hover:bg-primary/10 transition-colors">
                                        {program}
                                    </li>
                                ))}
                            </ul>

                            <hr className="my-8 border-slate-100" />

                            <div className="text-center">
                                <p className="text-slate-500 mb-6 text-sm">Need help with your application to {country.name}?</p>
                                <Link to="/contact" className="btn-primary w-full block py-4">
                                    Apply Now
                                </Link>
                            </div>
                        </motion.div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default CountryDetail;
