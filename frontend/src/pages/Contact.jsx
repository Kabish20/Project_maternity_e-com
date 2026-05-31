import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { StarDecoration, FlowerDecoration, PlusDecoration } from '../components/Decorations';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setFormData({ name: '', email: '', subject: '', message: '' });
        }, 3000);
    };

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
                        <p className="font-script text-6xl text-white mb-2">get in</p>
                        <h1 className="font-heading text-7xl text-white">touch</h1>
                        <p className="text-white/90 mt-4 text-lg">We'd love to hear from you</p>
                    </motion.div>
                </div>
            </div>

            {/* Contact Content */}
            <div className="container mx-auto px-10 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="font-heading text-4xl text-dark mb-6">Send us a Message</h2>
                        <p className="text-dark/70 mb-8">
                            Have a question about our maternity wear? We're here to help!
                        </p>

                        {submitted && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-orange/20 border border-orange text-dark px-6 py-4 rounded-lg mb-6"
                            >
                                ✨ Thank you! We'll get back to you soon.
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-dark font-medium mb-2">Your Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-peach/50 focus:outline-none focus:ring-2 focus:ring-orange bg-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-dark font-medium mb-2">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-peach/50 focus:outline-none focus:ring-2 focus:ring-orange bg-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-dark font-medium mb-2">Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-lg border border-peach/50 focus:outline-none focus:ring-2 focus:ring-orange bg-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-dark font-medium mb-2">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows="5"
                                    className="w-full px-4 py-3 rounded-lg border border-peach/50 focus:outline-none focus:ring-2 focus:ring-orange bg-white resize-none"
                                    required
                                ></textarea>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                className="w-full bg-orange text-white px-8 py-4 rounded-lg font-medium tracking-wide hover:bg-orange/90 transition shadow-lg"
                            >
                                Send Message
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <StarDecoration className="top-0 right-10" size={25} />

                        <h2 className="font-heading text-4xl text-dark mb-6">Contact Information</h2>
                        <p className="text-dark/70 mb-8">
                            Reach out to us through any of these channels. We're always happy to help!
                        </p>

                        <div className="space-y-8">
                            {/* Email */}
                            <div className="flex items-start gap-4">
                                <div className="bg-peach p-4 rounded-full">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-heading text-xl text-dark mb-1">Email Us</h3>
                                    <p className="text-dark/70">hello@sharawear.com</p>
                                    <p className="text-dark/70">support@sharawear.com</p>
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="flex items-start gap-4">
                                <div className="bg-orange p-4 rounded-full">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-heading text-xl text-dark mb-1">Call Us</h3>
                                    <p className="text-dark/70">91-8190830741</p>
                                    <p className="text-dark/60 text-sm">Daily: 10:00 to 18:00 IST</p>
                                </div>
                            </div>

                            {/* Address */}
                            <div className="flex items-start gap-4">
                                <div className="bg-peach p-4 rounded-full">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-heading text-xl text-dark mb-1">Visit Us</h3>
                                    <p className="text-dark/70">Melapudur Main Rd, Melapudur,</p>
                                    <p className="text-dark/70">Sangillyandapuram, Tiruchirappalli,</p>
                                    <p className="text-dark/70">Tamil Nadu 620001, India</p>
                                </div>
                            </div>

                            {/* Social Media */}
                            <div className="flex items-start gap-4">
                                <div className="bg-orange p-4 rounded-full">
                                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="font-heading text-xl text-dark mb-1">Follow Us</h3>
                                    <div className="flex gap-3 mt-2">
                                        <a href="https://www.facebook.com/profile.php?id=61575123247352" className="text-orange hover:text-dark transition">Facebook</a>
                                        <span className="text-dark/30">•</span>
                                        <a href="https://www.instagram.com/shara_wear?igsh=MTlwbGZhdTNsMnRrdw==" className="text-orange hover:text-dark transition">Instagram</a>
                                        <span className="text-dark/30">•</span>
                                        <a href="https://twitter.com" className="text-orange hover:text-dark transition">Twitter</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Box */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="mt-12 bg-gradient-to-br from-peach to-orange/50 rounded-lg p-8 text-center"
                        >
                            <p className="font-script text-4xl text-white mb-2">we're here</p>
                            <p className="text-white/90">for you, every step of the way</p>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
