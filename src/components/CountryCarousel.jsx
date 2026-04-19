import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { countries } from '../data/content';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const CountryCarousel = () => {
    return (
        <section className="section-padding bg-slate-50 overflow-hidden">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold mb-6"
                    >
                        Top Study <span className="text-primary">Destinations</span>
                    </motion.h2>
                    <p className="text-slate-600 text-lg">
                        We guide you to the world's most prestigious universities across these leading destinations.
                    </p>
                </div>

                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{ clickable: true }}
                    navigation={true}
                    className="pb-16"
                >
                    {countries.map((country, index) => (
                        <SwiperSlide key={index}>
                            <div className="flex flex-col lg:flex-row bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-slate-100 min-h-[500px]">
                                {/* Image side with Local Sample */}
                                <div className="lg:w-5/12 relative h-72 lg:h-auto overflow-hidden bg-primary/5">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent z-10" />
                                    <img
                                        src="/studentnewhome.png"
                                        alt="Sample Look"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute top-8 left-8 z-20 bg-white/90 backdrop-blur-md p-4 rounded-3xl shadow-lg border border-white/50">
                                        <span className="text-6xl block">{country.flag}</span>
                                    </div>
                                </div>

                                {/* Details side */}
                                <div className="lg:w-7/12 p-10 md:p-16 flex flex-col justify-center relative">
                                    <div className="absolute top-10 right-10 text-slate-100 -z-0">
                                        <span className="text-9xl font-black uppercase opacity-10">{country.id}</span>
                                    </div>

                                    <h3 className="text-4xl md:text-6xl font-extrabold mb-6 text-slate-800 relative z-10">
                                        Study in <span className="text-secondary">{country.name}</span>
                                    </h3>

                                    <div className="w-24 h-1.5 bg-primary rounded-full mb-10 relative z-10" />

                                    <p className="text-slate-600 text-xl md:text-2xl mb-12 leading-relaxed font-medium relative z-10">
                                        {country.detailedInfo || country.description}
                                    </p>

                                    <div className="flex flex-wrap gap-6 relative z-10">
                                        <Link
                                            to={`/countries/${country.id}`}
                                            className="btn-primary py-4 px-10 text-lg flex items-center gap-3 group"
                                        >
                                            View top Universities
                                            <span className="transition-transform group-hover:translate-x-2 text-2xl">→</span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default CountryCarousel;
