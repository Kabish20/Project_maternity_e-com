import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';

import { StarDecoration, FlowerDecoration, PlusDecoration } from '../components/Decorations';

const Cart = () => {
    const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useContext(CartContext);

    if (cartItems.length === 0) {
        return (
            <div className="bg-nude min-h-screen flex flex-col items-center justify-center py-20 px-10 relative overflow-hidden">
                <FlowerDecoration className="top-10 left-20" size={120} color="#F6BFA6" opacity={0.2} />
                <StarDecoration className="bottom-20 right-20" size={40} color="#E68A5C" />

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center relative z-10"
                >
                    <p className="font-script text-6xl text-orange mb-4">oh hello...</p>
                    <h1 className="font-heading text-4xl text-dark mb-8">Your cart is currently empty</h1>
                    <Link to="/shop">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-orange text-white px-12 py-4 rounded-full font-heading tracking-widest hover:bg-orange/90 transition shadow-xl"
                        >
                            GO TO SHOP
                        </motion.button>
                    </Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="bg-nude min-h-screen pb-20">
            {/* Header */}
            <div className="bg-peach py-16 relative overflow-hidden">
                <FlowerDecoration className="top-5 left-10" size={60} color="#fff" />
                <StarDecoration className="top-10 right-20" size={30} color="#fff" />
                <div className="container mx-auto px-10 text-center relative z-10">
                    <p className="font-script text-5xl text-white mb-2">your</p>
                    <h1 className="font-heading text-6xl text-white">Shopping Bag</h1>
                </div>
            </div>

            <div className="container mx-auto px-10 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cartItems.map((item, index) => (
                            <motion.div
                                key={item._id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-md transition group relative overflow-hidden"
                            >
                                <div className="flex flex-col sm:flex-row gap-8 items-center">
                                    <div className="w-32 h-40 flex-shrink-0 rounded-2xl overflow-hidden bg-nude">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                        />
                                    </div>

                                    <div className="flex-1 text-center sm:text-left">
                                        <p className="font-script text-2xl text-orange mb-1">{item.category}</p>
                                        <h3 className="font-heading text-2xl text-dark mb-2">{item.name}</h3>
                                        <p className="text-orange font-heading text-xl">{formatPrice(item.price)}</p>
                                    </div>

                                    <div className="flex flex-col items-center gap-4">
                                        <div className="flex items-center bg-nude rounded-full px-3 py-1">
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                                className="w-8 h-8 flex items-center justify-center text-dark hover:text-orange text-lg transition"
                                            >
                                                -
                                            </button>
                                            <span className="w-8 text-center font-heading">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                                className="w-8 h-8 flex items-center justify-center text-dark hover:text-orange text-lg transition"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item._id)}
                                            className="text-dark/30 hover:text-red-400 transition underline underline-offset-4 text-sm"
                                        >
                                            Remove Item
                                        </button>
                                    </div>
                                </div>
                                <PlusDecoration className="absolute -bottom-2 -right-2 opacity-10" size={40} />
                            </motion.div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[2rem] p-8 shadow-xl border border-peach/10 sticky top-24"
                        >
                            <h2 className="font-heading text-3xl text-dark mb-6 text-center">Summary</h2>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-dark/70">
                                    <span>Subtotal</span>
                                    <span className="font-heading">{formatPrice(getCartTotal())}</span>
                                </div>
                                <div className="flex justify-between text-dark/70">
                                    <span>Shipping</span>
                                    <span className="italic">Complimentary</span>
                                </div>
                                <div className="h-px bg-dark/5 my-4"></div>
                                <div className="flex justify-between text-dark text-2xl">
                                    <span className="font-heading">Total</span>
                                    <span className="font-heading text-orange">{formatPrice(getCartTotal())}</span>
                                </div>
                            </div>

                            <Link to="/checkout">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-dark text-white py-5 rounded-2xl font-heading text-lg tracking-widest hover:bg-dark/90 transition shadow-lg"
                                >
                                    CHECKOUT NOW
                                </motion.button>
                            </Link>

                            <div className="mt-8 text-center">
                                <p className="text-dark/40 text-xs tracking-widest mb-4">SECURE PAYMENTS BY SHARA</p>
                                <div className="flex justify-center gap-3 opacity-30 grayscale saturate-0">
                                    <img src="https://cdn-icons-png.flaticon.com/128/349/349221.png" alt="Visa" className="h-6" />
                                    <img src="https://cdn-icons-png.flaticon.com/128/349/349228.png" alt="MC" className="h-6" />
                                    <img src="https://cdn-icons-png.flaticon.com/128/196/196566.png" alt="PP" className="h-6" />
                                </div>
                            </div>
                        </motion.div>

                        <div className="mt-8 p-6 bg-peach/10 rounded-2xl border border-peach/20">
                            <p className="text-dark/60 text-sm leading-relaxed text-center">
                                "Every piece is carefully packed with love for you and your little one."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
