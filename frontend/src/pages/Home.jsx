import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Newsletter from '../components/Newsletter';
import ProductCard from '../components/ProductCard';
import CategoryGrid from '../components/CategoryGrid';
import CustomerReviews from '../components/CustomerReviews';
import { PlusDecoration, FlowerDecoration } from '../components/Decorations';
import api from '../services/api';

const Home = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [bestSellers, setBestSellers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingBestSellers, setLoadingBestSellers] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchFeaturedProducts();
        fetchBestSellers();
    }, []);

    const fetchFeaturedProducts = async () => {
        try {
            const response = await api.get('/products');
            setFeaturedProducts(response.data.slice(0, 4));
        } catch (error) {
            console.error('Error fetching products:', error);
            setError('Our collection is taking a little longer to load. Please refresh and try again.');
        } finally {
            setLoading(false);
        }
    };

    const fetchBestSellers = async () => {
        try {
            const response = await api.get('/products');
            // For now, use different products or filter by best sellers
            // You can add a bestSeller field to your products later
            setBestSellers(response.data.slice(4, 8));
        } catch (error) {
            console.error('Error fetching best sellers:', error);
        } finally {
            setLoadingBestSellers(false);
        }
    };

    return (
        <div className="bg-white">
            <Hero />

            {/* New Arrivals Section */}
            <section className="container mx-auto px-10 py-20 relative">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="font-heading text-4xl md:text-5xl text-dark mb-4">New Arrivals</h2>
                </motion.div>

                {error ? <p className="text-center text-dark/60 py-12">{error}</p> : loading ? (
                    <div className="text-center text-gray-500 py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product, index) => (
                            <ProductCard key={product._id} product={product} delay={index * 0.1} />
                        ))}
                    </div>
                )}

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link to="/shop">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-dark text-white px-12 py-3 rounded-lg font-medium tracking-wide hover:bg-dark/90 transition"
                        >
                            View All
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

            {/* Best Sellers Section */}
            <section className="container mx-auto px-10 py-20 relative bg-white">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="font-heading text-4xl md:text-5xl text-dark mb-4">Best Sellers</h2>
                </motion.div>

                {loadingBestSellers ? (
                    <div className="text-center text-gray-500 py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {bestSellers.map((product, index) => (
                            <ProductCard key={product._id} product={product} delay={index * 0.1} />
                        ))}
                    </div>
                )}

                {/* View All Button */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="text-center mt-12"
                >
                    <Link to="/shop?category=bestsellers">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-dark text-white px-12 py-3 rounded-lg font-medium tracking-wide hover:bg-dark/90 transition"
                        >
                            View All
                        </motion.button>
                    </Link>
                </motion.div>
            </section>

            {/* Customer Reviews Section */}
            <CustomerReviews />

            <Newsletter />

            <CategoryGrid />

            {/* Shop the Colors Section */}
            <section className="py-24 bg-nude/30 relative overflow-hidden">
                <FlowerDecoration className="top-10 right-10" size={100} color="#F6BFA6" opacity={0.1} />
                <PlusDecoration className="bottom-10 left-10" size={40} color="#E68A5C" opacity={0.2} />

                <div className="container mx-auto px-10">
                    <div className="text-center mb-16">
                        <p className="font-script text-5xl text-orange mb-2">choose your</p>
                        <h2 className="font-heading text-6xl text-dark">Mood & Colors</h2>
                        <div className="h-1 w-24 bg-peach mx-auto mt-6 rounded-full"></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {[
                            { name: 'Peach Fuzz', hex: '#F6BFA6', mood: 'Warm' },
                            { name: 'Soft Nude', hex: '#FCE5E6', mood: 'Gentle' },
                            { name: 'Sunset Orange', hex: '#E68A5C', mood: 'Vibrant' },
                            { name: 'Deep Clay', hex: '#9C4A2F', mood: 'Earthy' },
                            { name: 'Sage Leaf', hex: '#B4B7A0', mood: 'Calm' },
                            { name: 'Dusty Rose', hex: '#D4A5A5', mood: 'Romantic' },
                        ].map((color, index) => (
                            <motion.div
                                key={color.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -10 }}
                                className="group cursor-pointer"
                            >
                                <div className="bg-white p-3 rounded-[2rem] shadow-lg hover:shadow-2xl transition-all duration-500">
                                    <div
                                        className="aspect-[4/5] rounded-[1.5rem] mb-4 overflow-hidden relative"
                                        style={{ backgroundColor: color.hex }}
                                    >
                                        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                        <div className="absolute bottom-4 left-4">
                                            <p className="text-white text-[10px] tracking-[0.2em] font-bold uppercase opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                                Shop Collection
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-center pb-2">
                                        <h3 className="font-heading text-lg text-dark">{color.name}</h3>
                                        <p className="text-dark/40 text-xs italic">{color.mood}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-20">
                        <Link to="/shop">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-orange text-white px-16 py-4 rounded-full font-heading tracking-widest shadow-xl hover:bg-orange/90 transition"
                            >
                                EXPLORE ALL TONES
                            </motion.button>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
