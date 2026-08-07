import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { StarDecoration, FlowerDecoration } from '../components/Decorations';
import api from '../services/api';

const Shop = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');
    const [error, setError] = useState('');

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await api.get('/products');
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
            setError('We could not load the collection. Please refresh and try again.');
        } finally {
            setLoading(false);
        }
    };

    const filteredProducts = filter === 'all'
        ? products
        : products.filter(p => p.category === filter);

    const categories = ['all', ...new Set(products.map(p => p.category))];

    return (
        <div className="bg-nude min-h-screen">
            {/* Page Header */}
            <div className="bg-peach py-16 relative overflow-hidden">
                <FlowerDecoration className="top-5 left-10" size={60} color="#fff" />
                <StarDecoration className="top-10 right-20" size={30} color="#fff" />
                <StarDecoration className="bottom-5 left-40" size={25} color="#fff" />

                <div className="container mx-auto px-10 text-center relative z-10">
                    <p className="font-script text-5xl text-white mb-2">discover</p>
                    <h1 className="font-heading text-6xl text-white">Our Collection</h1>
                </div>
            </div>

            <div className="container mx-auto px-10 py-12">
                {/* Filter Buttons */}
                <div className="mb-12">
                    <div className="flex gap-4 flex-wrap justify-center">
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setFilter(category)}
                                className={`px-8 py-2 rounded-full font-medium transition shadow-md ${filter === category
                                        ? 'bg-orange text-white'
                                        : 'bg-white text-dark hover:bg-peach hover:text-white'
                                    }`}
                            >
                                {category.charAt(0).toUpperCase() + category.slice(1)}
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                {error ? <div className="rounded-2xl bg-white p-10 text-center text-dark/60 shadow-sm">{error}</div> : loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-orange"></div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                            {filteredProducts.map((product, index) => (
                                <ProductCard key={product._id} product={product} delay={index * 0.05} />
                            ))}
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-20">
                                <p className="text-dark/60 text-lg">No products found in this category</p>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default Shop;
