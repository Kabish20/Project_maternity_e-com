import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

import { motion, AnimatePresence } from 'framer-motion';
import { StarDecoration, FlowerDecoration, PlusDecoration } from '../components/Decorations';

const Profile = () => {
    const { user, login, register, logout } = useContext(AuthContext);
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                await register(formData.name, formData.email, formData.password);
            }
        } catch (error) {
            alert(error.response?.data?.message || 'An error occurred');
        }
    };

    if (user) {
        return (
            <div className="bg-nude min-h-screen flex flex-col pt-20">
                <div className="container mx-auto px-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="max-w-4xl mx-auto bg-white rounded-[3rem] shadow-2xl overflow-hidden relative"
                    >
                        <FlowerDecoration className="top-0 right-0 opacity-10" size={200} />

                        <div className="grid grid-cols-1 md:grid-cols-2">
                            <div className="bg-peach p-12 text-white flex flex-col justify-center items-center text-center relative overflow-hidden">
                                <PlusDecoration className="absolute top-10 left-10 opacity-30" size={40} />
                                <StarDecoration className="absolute bottom-10 right-10 opacity-30" size={30} />

                                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center text-5xl mb-6 backdrop-blur-sm">
                                    {user.name.charAt(0).toUpperCase()}
                                </div>
                                <p className="font-script text-4xl mb-2">welcome back,</p>
                                <h1 className="font-heading text-4xl">{user.name}</h1>
                            </div>

                            <div className="p-12">
                                <h2 className="font-heading text-3xl text-dark mb-8">My Details</h2>
                                <div className="space-y-6 mb-12">
                                    <div className="p-4 bg-nude/30 rounded-2xl border border-peach/5">
                                        <p className="text-dark/40 text-xs tracking-widest uppercase mb-1">Full Name</p>
                                        <p className="text-dark font-medium text-lg">{user.name}</p>
                                    </div>
                                    <div className="p-4 bg-nude/30 rounded-2xl border border-peach/5">
                                        <p className="text-dark/40 text-xs tracking-widest uppercase mb-1">Email Address</p>
                                        <p className="text-dark font-medium text-lg">{user.email}</p>
                                    </div>
                                </div>

                                <div className="flex flex-col gap-4">
                                    <button className="w-full bg-orange/10 text-orange py-4 rounded-xl font-heading tracking-widest hover:bg-orange/20 transition">
                                        VIEW ORDERS
                                    </button>
                                    <button
                                        onClick={logout}
                                        className="w-full border-2 border-dark/5 text-dark/40 py-4 rounded-xl font-heading tracking-widest hover:bg-red-50 hover:text-red-400 hover:border-red-100 transition"
                                    >
                                        SIGN OUT
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-nude min-h-screen flex items-center justify-center py-20 px-10 relative overflow-hidden">
            <FlowerDecoration className="top-10 left-10" size={150} color="#F6BFA6" opacity={0.2} />
            <StarDecoration className="bottom-20 right-20" size={50} color="#E68A5C" opacity={0.3} />

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl p-10 relative z-10"
            >
                <div className="text-center mb-10">
                    <p className="font-script text-5xl text-orange mb-2">hello</p>
                    <h1 className="font-heading text-4xl text-dark">
                        {isLogin ? 'Welcome Back' : 'Create Account'}
                    </h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <AnimatePresence mode='wait'>
                        {!isLogin && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                key="name-field"
                            >
                                <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                                    required
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <div>
                        <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="yourname@example.com"
                            className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-dark/60 text-sm font-medium mb-2 ml-1">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="••••••••"
                            className="w-full px-6 py-4 bg-nude/30 border border-peach/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange/20 transition"
                            required
                        />
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full bg-dark text-white py-5 rounded-2xl font-heading text-xl tracking-widest shadow-xl hover:bg-dark/90 transition"
                    >
                        {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
                    </motion.button>

                    <div className="text-center pt-4">
                        <button
                            type="button"
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-dark/40 hover:text-orange transition text-sm tracking-wide"
                        >
                            {isLogin ? "Don't have an account? Register" : 'Already have an account? Login'}
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default Profile;
