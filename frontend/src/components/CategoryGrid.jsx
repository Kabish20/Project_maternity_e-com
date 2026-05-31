import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const CategoryCard = ({ title, image, link, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="relative group cursor-pointer"
        >
            <Link to={link}>
                <div className="aspect-square bg-gradient-to-br from-peach to-orange/60 rounded-lg overflow-hidden shadow-lg relative">
                    {/* Decorative stars */}
                    <div className="absolute top-4 right-4 text-white/30 text-2xl">✦</div>
                    <div className="absolute bottom-4 left-4 text-white/30 text-xl">✦</div>

                    {/* Category Title */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <h3 className="font-heading text-4xl text-white text-center px-4">
                            {title}
                        </h3>
                    </div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
            </Link>
        </motion.div>
    );
};

const CategoryGrid = () => {
    const categories = [
        { title: 'sweaters', link: '/shop?category=sweaters', color: 'from-peach/70 to-peach' },
        { title: 'accessories', link: '/shop?category=accessories', color: 'from-orange/70 to-orange' },
        { title: 'gift ideas', link: '/shop?category=gifts', color: 'from-peach to-orange/70' },
        { title: 'best sellers', link: '/shop?category=bestsellers', color: 'from-orange to-orange/80' },
    ];

    return (
        <section className="py-20 px-10 bg-white">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category, index) => (
                        <CategoryCard
                            key={category.title}
                            title={category.title}
                            link={category.link}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CategoryGrid;
