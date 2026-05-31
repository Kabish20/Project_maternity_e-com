import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const ProductReviews = ({ productId }) => {
    const { user } = useAuth();
    const [reviews, setReviews] = useState([]);
    const [averageRating, setAverageRating] = useState(0);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        rating: 5,
        comment: '',
        trimesterStage: 'other',
    });

    useEffect(() => {
        fetchReviews();
    }, [productId]);

    const fetchReviews = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get(`/api/reviews/${productId}`);
            setReviews(data.reviews);
            setAverageRating(data.averageRating);
        } catch (error) {
            console.error('Error fetching reviews:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value,
        }));
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();

        if (!user) {
            alert('Please login to submit a review');
            return;
        }

        try {
            await axios.post(`/api/reviews/${productId}`, formData);
            alert('Review submitted successfully! It will be visible after admin approval.');
            setFormData({
                rating: 5,
                comment: '',
                trimesterStage: 'other',
            });
            setShowForm(false);
            fetchReviews();
        } catch (error) {
            alert(error.response?.data?.message || 'Error submitting review');
        }
    };

    const StarRating = ({ rating, interactive = false, onChange }) => (
        <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
                <motion.button
                    key={star}
                    type={interactive ? 'button' : 'div'}
                    whileHover={interactive ? { scale: 1.2 } : {}}
                    onClick={() => interactive && onChange?.(star)}
                    className={`text-2xl ${
                        star <= rating ? 'text-warm-orange' : 'text-gray-300'
                    } ${interactive ? 'cursor-pointer' : ''}`}
                >
                    ★
                </motion.button>
            ))}
        </div>
    );

    return (
        <div className="reviews-section py-12 border-t">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Customer Reviews</h2>

                {/* Rating Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-soft-nude to-white p-6 rounded-lg mb-8"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <StarRating rating={Math.round(averageRating)} />
                        <div>
                            <p className="text-2xl font-bold">
                                {averageRating.toFixed(1)}
                            </p>
                            <p className="text-gray-600">
                                Based on {reviews.length} reviews
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Submit Review Button */}
                {user && (
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowForm(!showForm)}
                        className="mb-8 bg-gradient-to-r from-warm-orange to-peach text-white px-6 py-3 rounded-lg font-semibold"
                    >
                        {showForm ? 'Cancel' : 'Write a Review'}
                    </motion.button>
                )}

                {/* Review Form */}
                {showForm && user && (
                    <motion.form
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        onSubmit={handleSubmitReview}
                        className="bg-white border-2 border-warm-orange rounded-lg p-6 mb-8"
                    >
                        <div className="mb-4">
                            <label className="block font-semibold mb-2">
                                Your Rating
                            </label>
                            <StarRating
                                rating={formData.rating}
                                interactive={true}
                                onChange={(rating) =>
                                    setFormData((prev) => ({
                                        ...prev,
                                        rating,
                                    }))
                                }
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block font-semibold mb-2">
                                Pregnancy Stage (Optional)
                            </label>
                            <select
                                name="trimesterStage"
                                value={formData.trimesterStage}
                                onChange={handleInputChange}
                                className="w-full border rounded-lg p-2"
                            >
                                <option value="first">First Trimester</option>
                                <option value="second">Second Trimester</option>
                                <option value="third">Third Trimester</option>
                                <option value="postpartum">Postpartum</option>
                                <option value="other">Prefer not to say</option>
                            </select>
                        </div>

                        <div className="mb-4">
                            <label className="block font-semibold mb-2">
                                Your Review
                            </label>
                            <textarea
                                name="comment"
                                value={formData.comment}
                                onChange={handleInputChange}
                                placeholder="Share your experience with this product..."
                                required
                                maxLength={1000}
                                className="w-full border rounded-lg p-2 h-32"
                            />
                            <p className="text-xs text-gray-500 mt-1">
                                {formData.comment.length}/1000 characters
                            </p>
                        </div>

                        <button
                            type="submit"
                            className="bg-dark text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90"
                        >
                            Submit Review
                        </button>
                    </motion.form>
                )}

                {/* Reviews List */}
                {loading ? (
                    <div className="text-center py-8">Loading reviews...</div>
                ) : reviews.length === 0 ? (
                    <div className="text-center py-8 text-gray-600">
                        No reviews yet. Be the first to review this product!
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="space-y-4"
                    >
                        {reviews.map((review, index) => (
                            <motion.div
                                key={review._id}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white border rounded-lg p-4"
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <p className="font-semibold">{review.name}</p>
                                        <StarRating rating={review.rating} />
                                        {review.trimesterStage !== 'other' && (
                                            <span className="inline-block mt-2 bg-peach text-dark px-3 py-1 rounded-full text-xs font-semibold capitalize">
                                                {review.trimesterStage}
                                            </span>
                                        )}
                                        {review.verified && (
                                            <span className="inline-block ml-2 bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold">
                                                ✓ Verified Purchase
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500">
                                        {new Date(review.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                                <p className="text-gray-700 mb-3">{review.comment}</p>
                                <div className="flex gap-4 text-sm">
                                    <button className="text-gray-600 hover:text-warm-orange">
                                        👍 Helpful ({review.helpful})
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ProductReviews;
