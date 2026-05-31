import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { formatPrice } from '../utils/helpers';
import { motion } from 'framer-motion';
import { StarDecoration, FlowerDecoration, PlusDecoration } from '../components/Decorations';

const Checkout = () => {
    const navigate = useNavigate();
    const { cartItems, getCartTotal, clearCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);

    const [formData, setFormData] = useState({
        address: '',
        city: '',
        postalCode: '',
        country: '',
        paymentMethod: 'card',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            alert('Please login to complete your order');
            navigate('/profile');
            return;
        }

        // Handle order submission
        alert('Order placed successfully!');
        clearCart();
        navigate('/');
    };

    if (cartItems.length === 0) {
        return (
            <div className="bg-nude min-h-screen flex flex-col items-center justify-center p-10">
                <p className="font-script text-4xl text-orange mb-4">oh hello...</p>
                <h2 className="font-heading text-2xl text-dark mb-8">Your bag is empty</h2>
                <Link to="/shop" className="bg-orange text-white px-8 py-3 rounded-full font-heading tracking-widest">
                    BACK TO SHOP
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-nude min-h-screen pb-20">
            {/* Header */}
            <div className="bg-peach py-16 relative overflow-hidden">
                <FlowerDecoration className="top-5 left-10" size={60} color="#fff" />
                <StarDecoration className="bottom-5 right-20" size={30} color="#fff" />
                <div className="container mx-auto px-10 text-center relative z-10">
                    <p className="font-script text-5xl text-white mb-2">complete your</p>
                    <h1 className="font-heading text-6xl text-white">Purchase</h1>
                </div>
            </div>

            <div className="container mx-auto px-10 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Checkout Form */}
                    <div className="lg:col-span-2">
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleSubmit}
                            className="bg-white rounded-[2.5rem] p-10 shadow-xl relative overflow-hidden"
                        >
                            <PlusDecoration className="absolute top-0 right-0 opacity-10" size={100} />

                            <h2 className="font-heading text-3xl text-dark mb-8 flex items-center gap-3">
                                <span className="w-10 h-10 bg-peach rounded-full flex items-center justify-center text-white text-lg">1</span>
                                Shipping Details
                            </h2>

                            <div className="space-y-6 mb-12">
                                <div>
                                    <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Full Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        value={formData.address}
                                        onChange={handleChange}
                                        placeholder="e.g. 123 Boho Street"
                                        className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">City</label>
                                        <input
                                            type="text"
                                            name="city"
                                            value={formData.city}
                                            onChange={handleChange}
                                            placeholder="City"
                                            className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Postal Code</label>
                                        <input
                                            type="text"
                                            name="postalCode"
                                            value={formData.postalCode}
                                            onChange={handleChange}
                                            placeholder="Postcode"
                                            className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                                            required
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Country</label>
                                    <input
                                        type="text"
                                        name="country"
                                        value={formData.country}
                                        onChange={handleChange}
                                        placeholder="Country"
                                        className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                                        required
                                    />
                                </div>
                            </div>

                            <h2 className="font-heading text-3xl text-dark mb-8 flex items-center gap-3">
                                <span className="w-10 h-10 bg-peach rounded-full flex items-center justify-center text-white text-lg">2</span>
                                Payment Method
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
                                <label className={`flex items-center gap-4 p-6 rounded-2xl border-2 cursor-pointer transition ${formData.paymentMethod === 'card' ? 'border-orange bg-orange/5' : 'border-peach/10 bg-white'}`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="card"
                                        checked={formData.paymentMethod === 'card'}
                                        onChange={handleChange}
                                        className="w-5 h-5 accent-orange"
                                    />
                                    <div className="flex-1">
                                        <p className="font-heading text-dark">Credit/Debit Card</p>
                                        <p className="text-xs text-dark/40">Secure card payment</p>
                                    </div>
                                </label>
                                <label className={`flex items-center gap-4 p-6 rounded-2xl border-2 cursor-pointer transition ${formData.paymentMethod === 'paypal' ? 'border-orange bg-orange/5' : 'border-peach/10 bg-white'}`}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="paypal"
                                        checked={formData.paymentMethod === 'paypal'}
                                        onChange={handleChange}
                                        className="w-5 h-5 accent-orange"
                                    />
                                    <div className="flex-1">
                                        <p className="font-heading text-dark">PayPal</p>
                                        <p className="text-xs text-dark/40">Fast and secure</p>
                                    </div>
                                </label>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-orange text-white py-6 rounded-2xl font-heading text-xl tracking-widest shadow-xl hover:bg-orange/90 transition flex items-center justify-center gap-4"
                            >
                                PLACE ORDER ({formatPrice(getCartTotal())})
                            </motion.button>
                        </motion.form>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-white rounded-[2rem] p-8 shadow-xl border border-peach/10 sticky top-24"
                        >
                            <h2 className="font-heading text-3xl text-dark mb-8 text-center">Your Order</h2>

                            <div className="space-y-6 mb-8 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                                {cartItems.map((item) => (
                                    <div key={item._id} className="flex gap-4">
                                        <div className="w-16 h-20 rounded-lg overflow-hidden bg-nude shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-dark font-medium truncate">{item.name}</p>
                                            <p className="text-dark/40 text-sm">Qty: {item.quantity}</p>
                                            <p className="text-orange font-heading">{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-dark/5 pt-6 space-y-3">
                                <div className="flex justify-between text-dark/60">
                                    <span>Subtotal</span>
                                    <span>{formatPrice(getCartTotal())}</span>
                                </div>
                                <div className="flex justify-between text-dark/60">
                                    <span>Shipping</span>
                                    <span className="text-orange italic">Complimentary</span>
                                </div>
                                <div className="h-px bg-dark/5 my-2"></div>
                                <div className="flex justify-between text-dark text-2xl">
                                    <span className="font-heading">Total</span>
                                    <span className="font-heading text-orange">{formatPrice(getCartTotal())}</span>
                                </div>
                            </div>
                        </motion.div>

                        <div className="mt-8 flex items-center justify-center gap-4 opacity-30 px-10">
                            <StarDecoration size={20} />
                            <p className="text-[10px] tracking-[0.2em] text-dark font-bold text-center">BOHEMIAN SPIRIT • HANDMADE CARE</p>
                            <StarDecoration size={20} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
