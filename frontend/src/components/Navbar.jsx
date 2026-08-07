import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CartContext } from '../context/CartContext';

const navigation = [
    { label: 'Home', to: '/' },
    { label: 'New in', to: '/shop' },
    { label: 'Shop', to: '/shop' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
];

const Navbar = () => {
    const { cartItems } = useContext(CartContext);
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <motion.nav initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.5 }} className="relative bg-nude px-5 py-4 sm:px-10">
            <div className="container mx-auto flex items-center justify-between">
                <Link to="/" className="flex-shrink-0" aria-label="Shara Wear home">
                    <motion.img whileHover={{ scale: 1.05 }} src="/shara-wear-logo.png" alt="Shara Wear" className="h-16 w-16 object-contain sm:h-20 sm:w-20" />
                </Link>

                <div className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium tracking-wide text-dark lg:flex">
                    {navigation.map((item) => (
                        <Link key={item.label} to={item.to} className="transition hover:text-orange">{item.label.toUpperCase()}</Link>
                    ))}
                </div>

                <div className="flex items-center gap-4 text-dark">
                    <Link to="/shop" aria-label="Browse products" className="transition hover:text-orange">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </Link>
                    <Link to="/profile" aria-label="Your profile" className="transition hover:text-orange">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </Link>
                    <Link to="/cart" aria-label={`Shopping bag, ${cartItems.length} items`} className="relative transition hover:text-orange">
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                        {cartItems.length > 0 && <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange text-xs text-white">{cartItems.length}</span>}
                    </Link>
                    <button type="button" onClick={() => setMenuOpen((isOpen) => !isOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen} className="p-1 transition hover:text-orange lg:hidden">
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </div>
            </div>

            {menuOpen && (
                <div className="container mx-auto pt-4 lg:hidden">
                    <div className="grid grid-cols-2 gap-2 rounded-xl bg-white p-3 shadow-lg">
                        {navigation.map((item) => (
                            <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)} className="rounded-lg px-4 py-3 text-sm font-medium text-dark transition hover:bg-nude hover:text-orange">{item.label}</Link>
                        ))}
                    </div>
                </div>
            )}
        </motion.nav>
    );
};

export default Navbar;
