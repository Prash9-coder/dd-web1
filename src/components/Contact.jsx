import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, CheckCircle } from 'lucide-react';

const Contact = ({ isPage = false }) => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
    };

    return (
        <section id="contact" className={`section-padding bg-slate-50 ${isPage ? 'pt-32' : ''}`}>
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="glass-card overflow-hidden grid lg:grid-cols-2"
                >
                    <div className="p-12 lg:p-20 bg-primary text-white">
                        <h2 className="text-4xl font-bold mb-6">Ready to Fly?</h2>
                        <p className="text-white/80 mb-12 text-lg">
                            Submit your details and our expert consultants will get back to you within 24 hours.
                        </p>

                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <Phone />
                                </div>
                                <div>
                                    <p className="text-sm text-white/60">Phone Support</p>
                                    <p className="text-xl font-bold">+91 73867 70284</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                                    <Mail />
                                </div>
                                <div>
                                    <p className="text-sm text-white/60">Email Address</p>
                                    <p className="text-xl font-bold">info@ddabroad.in</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-8 lg:p-16 flex items-center">
                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center w-full"
                            >
                                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <CheckCircle size={48} />
                                </div>
                                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                                <p className="text-slate-600">Thank you for reaching out. We'll contact you shortly.</p>
                            </motion.div>
                        ) : (
                            <form className="space-y-6 w-full" onSubmit={handleSubmit}>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Full Name</label>
                                        <input required type="text" placeholder="Enter your name" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Mobile Number</label>
                                        <input required type="tel" placeholder="+91 XXXX XXX XXX" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</label>
                                        <input required type="email" placeholder="example@email.com" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Current City</label>
                                        <input required type="text" placeholder="Your current city" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Interested Country</label>
                                        <select required className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg cursor-pointer">
                                            <option value="">Select Country</option>
                                            <option value="USA">USA</option>
                                            <option value="UK">UK</option>
                                            <option value="Australia">Australia</option>
                                            <option value="Canada">Canada</option>
                                            <option value="New Zealand">New Zealand</option>
                                            <option value="France">France</option>
                                            <option value="Germany">Germany</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Planning Year</label>
                                        <select required className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg cursor-pointer">
                                            <option value="">Select Year</option>
                                            <option value="2024">2024</option>
                                            <option value="2025">2025</option>
                                            <option value="2026">2026</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-3 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Qualification</label>
                                        <select required className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg cursor-pointer">
                                            <option value="">Select</option>
                                            <option value="Bachelors">Bachelors</option>
                                            <option value="Masters">Masters</option>
                                            <option value="Intermediate">Intermediate</option>
                                            <option value="Diploma">Diploma</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Passing Year</label>
                                        <input required type="text" placeholder="YYYY" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Branch</label>
                                        <input required type="text" placeholder="e.g. CSE" className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg" />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">How did you hear about us?</label>
                                    <select required className="w-full border-b-2 border-slate-200 py-2 focus:outline-none focus:border-primary transition-colors bg-transparent text-lg cursor-pointer">
                                        <option value="">Select Option</option>
                                        <option value="Friend">Friend / Referral</option>
                                        <option value="Social Media">Social Media</option>
                                        <option value="Google">Google Search</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>

                                <button type="submit" className="btn-primary w-full py-4 text-xl font-bold uppercase tracking-widest mt-4">Book Free Demo Now</button>
                            </form>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
