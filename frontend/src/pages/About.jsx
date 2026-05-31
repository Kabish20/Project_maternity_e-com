import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { StarDecoration, FlowerDecoration, PlusDecoration } from '../components/Decorations';

const About = () => {
    return (
        <div className="bg-nude min-h-screen">
            {/* Header Section */}
            <div className="bg-peach py-20 relative overflow-hidden">
                <FlowerDecoration className="top-5 left-10" size={70} color="#fff" />
                <StarDecoration className="top-10 right-20" size={30} color="#fff" />
                <PlusDecoration className="bottom-5 left-40" size={25} color="#fff" />

                <div className="container mx-auto px-10 text-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="font-script text-6xl text-white mb-2">our</p>
                        <h1 className="font-heading text-7xl text-white">story</h1>
                        <p className="text-white/90 mt-4 text-lg">Comfort for Every Mother</p>
                    </motion.div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-10 py-20">
                {/* Introduction */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center mb-20"
                >
                    <h2 className="font-heading text-5xl text-dark mb-6">Welcome to SHARA WEAR</h2>
                    <p className="text-dark/70 text-lg leading-relaxed mb-6">
                        At SHARA WEAR, we believe that every mother deserves to feel beautiful, comfortable, and confident throughout her pregnancy journey. Our mission is to provide high-quality, stylish maternity apparel that celebrates the incredible journey of motherhood.
                    </p>
                    <p className="text-dark/70 text-lg leading-relaxed">
                        Founded with love and dedication, we understand the unique needs of expecting mothers and have crafted each piece with care, comfort, and style in mind.
                    </p>
                </motion.div>

                {/* Our Values */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-xl transition-shadow relative"
                    >
                        <StarDecoration className="top-4 right-4" size={20} />
                        <div className="bg-peach w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="font-heading text-2xl text-dark mb-3">Comfort First</h3>
                        <p className="text-dark/70">
                            Every piece is designed with your comfort in mind, using soft, breathable fabrics that move with you.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-xl transition-shadow relative"
                    >
                        <StarDecoration className="top-4 right-4" size={20} />
                        <div className="bg-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                            </svg>
                        </div>
                        <h3 className="font-heading text-2xl text-dark mb-3">Style & Beauty</h3>
                        <p className="text-dark/70">
                            Pregnancy is beautiful, and your wardrobe should reflect that. Our designs are both fashionable and functional.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-xl transition-shadow relative"
                    >
                        <StarDecoration className="top-4 right-4" size={20} />
                        <div className="bg-peach w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 className="font-heading text-2xl text-dark mb-3">Quality Promise</h3>
                        <p className="text-dark/70">
                            We use only the finest materials and craftsmanship to ensure our pieces last throughout your journey.
                        </p>
                    </motion.div>
                </div>

                {/* Our Story Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20"
                >
                    <div>
                        <p className="font-script text-5xl text-orange mb-4">why we started</p>
                        <h2 className="font-heading text-4xl text-dark mb-6">A Mother's Vision</h2>
                        <p className="text-dark/70 text-lg leading-relaxed mb-4">
                            SHARA WEAR was born from a simple observation: expecting mothers deserve clothing that makes them feel as amazing as they are. During pregnancy, your body goes through incredible changes, and your wardrobe should celebrate that journey, not compromise it.
                        </p>
                        <p className="text-dark/70 text-lg leading-relaxed mb-4">
                            We started with a mission to create maternity wear that combines comfort, style, and quality. Each piece in our collection is thoughtfully designed to grow with you, providing the perfect fit at every stage of your pregnancy.
                        </p>
                        <p className="text-dark/70 text-lg leading-relaxed">
                            Today, we're proud to serve mothers around the world, helping them feel confident and beautiful every single day.
                        </p>
                    </div>
                    <div className="relative">
                        <FlowerDecoration className="top-0 right-0" size={60} />
                        <div className="bg-gradient-to-br from-peach to-orange/50 rounded-lg aspect-square flex items-center justify-center">
                            <p className="font-heading text-4xl text-white text-center px-8">
                                Celebrating Motherhood, One Outfit at a Time
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* What We Offer */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-lg p-12 mb-20"
                >
                    <h2 className="font-heading text-4xl text-dark text-center mb-12">What We Offer</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex gap-4">
                            <div className="text-orange text-2xl">✓</div>
                            <div>
                                <h3 className="font-heading text-xl text-dark mb-2">Premium Fabrics</h3>
                                <p className="text-dark/70">Soft, breathable, and stretchy materials that adapt to your changing body.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-orange text-2xl">✓</div>
                            <div>
                                <h3 className="font-heading text-xl text-dark mb-2">Versatile Designs</h3>
                                <p className="text-dark/70">Pieces that transition seamlessly from casual to dressy occasions.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-orange text-2xl">✓</div>
                            <div>
                                <h3 className="font-heading text-xl text-dark mb-2">Perfect Fit</h3>
                                <p className="text-dark/70">Thoughtfully designed to accommodate your growing bump with style.</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="text-orange text-2xl">✓</div>
                            <div>
                                <h3 className="font-heading text-xl text-dark mb-2">Sustainable Choices</h3>
                                <p className="text-dark/70">Eco-friendly materials and ethical manufacturing practices.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-peach to-orange rounded-lg p-16 text-center relative overflow-hidden"
                >
                    <StarDecoration className="top-10 left-20" size={30} color="#fff" />
                    <StarDecoration className="bottom-10 right-20" size={25} color="#fff" />

                    <p className="font-script text-5xl text-white mb-4">join our</p>
                    <h2 className="font-heading text-5xl text-white mb-6">community</h2>
                    <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                        Become part of the SHARA WEAR family and discover why thousands of mothers trust us for their maternity wardrobe.
                    </p>
                    <Link to="/shop">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-orange px-12 py-4 rounded-full font-medium tracking-wide hover:bg-white/90 transition shadow-lg"
                        >
                            Shop Our Collection
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
