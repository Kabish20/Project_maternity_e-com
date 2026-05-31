import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { cartItems } = useContext(CartContext);

    return (
        <>
            {/* Main Navigation */}
            <motion.nav
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-nude px-10 py-4 relative"
            >
                <div className="flex items-center justify-between">
                    {/* Logo - Top Left */}
                    <Link to="/" className="flex-shrink-0">
                        <motion.img
                            whileHover={{ scale: 1.05 }}
                            src="/shara-wear-logo.png"
                            alt="SHARA WEAR"
                            className="h-24 w-24 object-contain"
                        />
                    </Link>

                    {/* Center Navigation */}
                    <div className="flex-1 flex justify-center items-center gap-8 text-dark font-medium text-sm tracking-wide">
                        <Link to="/" className="hover:text-orange transition">
                            HOME
                        </Link>
                        <Link to="/shop" className="hover:text-orange transition">
                            NEW IN
                        </Link>
                        <Link to="/shop" className="hover:text-orange transition">
                            SHOP BY ▼
                        </Link>
                        <Link to="/about" className="hover:text-orange transition">
                            ABOUT
                        </Link>
                        <Link to="/contact" className="hover:text-orange transition">
                            CONTACT
                        </Link>
                    </div>

                    {/* Icons Section - Right */}
                    <div className="flex items-center gap-4">
                        <button className="hover:text-orange transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        <Link to="/profile" className="hover:text-orange transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </Link>
                        <Link to="/cart" className="hover:text-orange transition relative">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {cartItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-orange text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </motion.nav>
        </>
    );
};

export default Navbar;
