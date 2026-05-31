import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import api from '../services/api';
import { StarDecoration, FlowerDecoration } from '../components/Decorations';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/products/${id}`);
                setProduct(response.data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart(product, quantity);
        alert('Product added to cart!');
    };

    if (loading) {
        return <div className="container mx-auto px-4 py-12 text-center">Loading...</div>;
    }

    if (!product) {
        return <div className="container mx-auto px-4 py-12 text-center">Product not found</div>;
    }

    return (
        <div className="bg-nude min-h-screen">
            {/* Header / Breadcrumb area */}
            <div className="bg-peach/30 py-8 relative overflow-hidden">
                <StarDecoration className="top-4 right-10" size={20} />
                <div className="container mx-auto px-10">
                    <p className="text-dark/50 text-sm">
                        <Link to="/" className="hover:text-orange">Home</Link> /
                        <Link to="/shop" className="hover:text-orange ml-2">Shop</Link> /
                        <span className="ml-2 font-medium">{product.name}</span>
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-10 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
                    {/* Left: Product Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <FlowerDecoration className="-top-10 -left-10" size={80} color="#F6BFA6" />
                        <div className="rounded-2xl overflow-hidden shadow-2xl bg-white p-4">
                            <motion.img
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                                src={product.image}
                                alt={product.name}
                                className="w-full h-auto rounded-xl object-cover"
                            />
                        </div>
                        {product.countInStock === 0 && (
                            <div className="absolute top-8 left-8 bg-dark text-white px-6 py-2 rounded-full font-heading tracking-widest text-sm shadow-lg">
                                SOLD OUT
                            </div>
                        )}
                    </motion.div>

                    {/* Right: Product Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <StarDecoration className="top-0 right-0" size={25} />

                        <p className="font-script text-4xl text-orange mb-2">{product.category}</p>
                        <h1 className="font-heading text-6xl text-dark leading-tight mb-4">{product.name}</h1>

                        <div className="flex items-center gap-4 mb-8">
                            <p className="text-4xl font-heading text-orange">
                                {formatPrice(product.price)}
                            </p>
                            <div className="h-10 w-px bg-dark/10"></div>
                            <p className="text-dark/50 italic">Comfort Choice</p>
                        </div>

                        <div className="mb-10 text-dark/70 text-lg leading-relaxed">
                            <p className="mb-4">{product.description}</p>
                            {product.brand && (
                                <p className="font-medium text-dark">Brand: <span className="text-orange">{product.brand}</span></p>
                            )}
                        </div>

                        {product.countInStock > 0 ? (
                            <div className="space-y-8">
                                <div className="flex items-center gap-6">
                                    <div className="flex items-center bg-white border border-peach/30 rounded-full px-4 py-2 shadow-sm">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="w-10 h-10 flex items-center justify-center text-dark hover:text-orange text-xl transition"
                                        >
                                            -
                                        </button>
                                        <span className="w-12 text-center font-heading text-xl">{quantity}</span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.countInStock, quantity + 1))}
                                            className="w-10 h-10 flex items-center justify-center text-dark hover:text-orange text-xl transition"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="text-sm text-dark/40 italic">
                                        {product.countInStock} currently in stock
                                    </p>
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={handleAddToCart}
                                    className="w-full bg-orange text-white py-5 rounded-full font-heading text-xl tracking-widest shadow-xl hover:bg-orange/90 transition flex items-center justify-center gap-4"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                    </svg>
                                    ADD TO CART
                                </motion.button>
                            </div>
                        ) : (
                            <div className="bg-dark/5 text-dark/40 px-8 py-6 rounded-2xl text-center border-2 border-dashed border-dark/10">
                                <p className="font-heading text-2xl mb-2">RESTOCKING SOON</p>
                                <p>We're making more with love</p>
                            </div>
                        )}

                        <div className="mt-12 pt-8 border-t border-dark/5 grid grid-cols-2 gap-8 text-center sm:text-left">
                            <div>
                                <h4 className="font-heading text-dark mb-2">Free Delivery</h4>
                                <p className="text-sm text-dark/60">On orders over $100</p>
                            </div>
                            <div>
                                <h4 className="font-heading text-dark mb-2">Care Made</h4>
                                <p className="text-sm text-dark/60">100% Cotton Base</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
