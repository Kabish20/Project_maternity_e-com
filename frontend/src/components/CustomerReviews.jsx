import React from 'react';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/helpers';

const CustomerReviews = () => {
    const reviews = [
        {
            id: 1,
            customerName: 'Susan Gibson',
            rating: 5,
            verified: true,
            testimonial: "SHARA WEAR's maternity wear combines comfort and style perfectly. The soft fabrics and modern designs made my pregnancy so enjoyable.",
            product: {
                name: 'Maternity Capri Black',
                price: 590,
                image: '/model-1.jpg'
            }
        },
        {
            id: 2,
            customerName: 'Divya Joy',
            rating: 5,
            verified: true,
            testimonial: "Absolutely love SHARA WEAR! Their nursing-friendly dresses are both practical and fashionable — ideal for moms during and after pregnancy.",
            product: {
                name: 'Maternity Short Dress - Kyra Peach',
                price: 1390,
                image: '/model-2.jpg'
            }
        },
        {
            id: 3,
            customerName: 'Subhadra P.S',
            rating: 5,
            verified: true,
            testimonial: "The quality and comfort of SHARA WEAR's collection are unmatched. Every outfit feels light, elegant, and perfect for expecting moms.",
            product: {
                name: 'Blue Jean Jacket',
                price: 1290,
                image: '/model-3.jpg'
            }
        }
    ];

    return (
        <section className="bg-white py-20 px-10">
            <div className="container mx-auto">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="font-heading text-4xl md:text-5xl text-dark mb-4">Customer Say!</h2>
                    <p className="text-dark/60 text-lg">Customers love our products and we always strive to please them all.</p>
                </div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <motion.div
                            key={review.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                        >
                            {/* Star Rating */}
                            <div className="flex gap-1 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className="w-5 h-5 text-orange"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Customer Info */}
                            <div className="flex items-center gap-2 mb-4">
                                <h3 className="font-heading text-lg text-dark font-bold">{review.customerName}</h3>
                                {review.verified && (
                                    <div className="flex items-center gap-1">
                                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-sm text-dark/60">Verified Buyer</span>
                                    </div>
                                )}
                            </div>

                            {/* Testimonial */}
                            <p className="text-dark/70 mb-6 leading-relaxed">{review.testimonial}</p>

                            {/* Product Info */}
                            <div className="flex items-center gap-4 pt-4 border-t border-gray-100">
                                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                                    <img
                                        src={review.product.image}
                                        alt={review.product.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-dark text-sm mb-1">{review.product.name}</p>
                                    <p className="text-orange font-heading">{formatPrice(review.product.price)}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CustomerReviews;
