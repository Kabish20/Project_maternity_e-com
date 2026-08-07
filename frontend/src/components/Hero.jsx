import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FlowerDecoration, StarDecoration, PlusDecoration } from './Decorations';

const HERO_IMAGES = [
    { src: '/model-1.jpg', color: 'from-pink-300/30 to-red-200/20' },
    { src: '/model-2.jpg', color: 'from-green-300/30 to-lime-200/20' },
    { src: '/model-3.jpg', color: 'from-peach/30 to-orange/20' },
    { src: '/model-4.jpg', color: 'from-blue-300/30 to-sky-200/20' },
];

const Hero = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 4000); // Change image every 4 seconds

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="bg-nude py-12 px-10 relative overflow-hidden">
            {/* Decorative Elements */}
            <FlowerDecoration className="top-5 left-20" size={60} color="#E68A5C" />
            <FlowerDecoration className="bottom-10 right-40" size={70} color="#F6BFA6" />
            <StarDecoration className="top-20 right-20" size={20} />
            <StarDecoration className="bottom-20 left-40" size={15} />
            <PlusDecoration className="top-10 right-60" size={20} />
            <PlusDecoration className="bottom-5 left-60" size={15} />

            <div className="container mx-auto grid md:grid-cols-2 gap-8 items-center relative z-10">
                {/* Left Side - Model Image Carousel */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative max-w-md mx-auto"
                >
                    {/* Animated Background */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={`bg-${currentImage}`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            className={`absolute inset-0 bg-gradient-to-br ${HERO_IMAGES[currentImage].color} rounded-full blur-3xl -z-10`}
                        />
                    </AnimatePresence>

                    {/* Image Carousel */}
                    <div className="rounded-lg overflow-hidden shadow-2xl relative">
                        <AnimatePresence mode="wait">
                            <motion.img
                                key={currentImage}
                                src={HERO_IMAGES[currentImage].src}
                                alt="Beautiful Maternity Wear"
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className="w-full h-auto object-cover max-h-[500px]"
                            />
                        </AnimatePresence>

                        {/* Carousel Indicators */}
                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
                            {HERO_IMAGES.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentImage(index)}
                                    type="button"
                                    aria-label={`Show hero image ${index + 1}`}
                                    aria-current={index === currentImage}
                                    className={`w-2 h-2 rounded-full transition-all ${index === currentImage
                                            ? 'bg-white w-6'
                                            : 'bg-white/50'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* Right Side - Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-center md:text-left relative"
                >
                    <p className="font-script text-4xl text-orange mb-2">we love</p>
                    <h1 className="font-heading text-5xl md:text-6xl text-orange leading-tight mb-6">
                        new arrivals
                    </h1>

                    <Link to="/shop">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-peach text-white px-8 py-2.5 rounded font-medium tracking-wide hover:bg-orange transition shadow-lg"
                        >
                            SHOP NOW
                        </motion.button>
                    </Link>

                    {/* Decorative clothing item */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="absolute -right-10 -bottom-5 hidden lg:block"
                    >
                        <div className="bg-gradient-to-br from-orange/30 to-peach/40 rounded-lg p-6 w-32 h-32 flex items-center justify-center">
                            <p className="text-dark/50 font-heading text-sm">Clothing</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative wavy bottom */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1200 100" className="w-full h-12">
                    <path
                        d="M0,50 Q300,80 600,50 T1200,50 L1200,100 L0,100 Z"
                        fill="#F6BFA6"
                        opacity="0.3"
                    />
                </svg>
            </div>
        </section>
    );
};

export default Hero;
