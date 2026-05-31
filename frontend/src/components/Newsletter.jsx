import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StarDecoration } from './Decorations';

const Newsletter = () => {
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Thank you for subscribing! ✨');
        setEmail('');
    };

    return (
        <section className="bg-peach py-20 text-center relative overflow-hidden">
            {/* Decorative Elements */}
            <StarDecoration className="top-10 left-20" size={30} color="#fff" />
            <StarDecoration className="top-20 right-40" size={25} color="#fff" />
            <StarDecoration className="bottom-10 left-40" size={20} color="#fff" />
            <StarDecoration className="bottom-20 right-20" size={25} color="#fff" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="relative z-10"
            >
                <p className="font-script text-6xl text-white mb-2">join the</p>
                <h2 className="font-heading text-5xl text-white mb-4">
                    list
                </h2>
                <p className="mb-8 text-white/90 text-lg tracking-wide">WE SEND FUN EMAILS</p>

                <form onSubmit={handleSubmit} className="flex justify-center max-w-md mx-auto">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="px-6 py-3 rounded-l w-full focus:outline-none focus:ring-2 focus:ring-white/50 bg-white/90"
                        required
                    />
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        type="submit"
                        className="bg-white text-orange px-8 rounded-r font-medium hover:bg-white/90 transition"
                    >
                        →
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
};

export default Newsletter;
