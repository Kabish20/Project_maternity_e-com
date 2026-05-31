import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/helpers';

const ProductCard = ({ product, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            viewport={{ once: true }}
            className="group"
        >
            <Link to={`/product/${product._id}`}>
                <div className="bg-white overflow-hidden group">
                    {/* Product Image */}
                    <div className="relative overflow-hidden bg-nude aspect-[4/5]">
                        <motion.img
                            whileHover={{ scale: 1.05 }}
                            transition={{ duration: 0.4 }}
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />

                        {/* Out of Stock Badge */}
                        {product.countInStock === 0 && (
                            <div className="absolute top-4 left-4 bg-dark/80 backdrop-blur-md text-white px-3 py-1 text-xs font-semibold rounded">
                                SOLD OUT
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="pt-4">
                        <h3 className="font-medium text-dark mb-2 text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
                        <p className="text-dark font-semibold">{formatPrice(product.price)}</p>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
};

export default ProductCard;
