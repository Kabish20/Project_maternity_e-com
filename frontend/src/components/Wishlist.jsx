import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Wishlist = ({ productId, onToggle }) => {
    const { user } = useAuth();
    const [isInWishlist, setIsInWishlist] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (user && productId) {
            checkWishlistStatus();
        }
    }, [user, productId]);

    const checkWishlistStatus = async () => {
        try {
            const { data } = await axios.get(`/api/wishlist/check/${productId}`);
            setIsInWishlist(data.inWishlist);
        } catch (error) {
            console.error('Error checking wishlist:', error);
        }
    };

    const handleToggleWishlist = async () => {
        if (!user) {
            alert('Please login to use wishlist');
            return;
        }

        setIsLoading(true);
        try {
            if (isInWishlist) {
                await axios.delete(`/api/wishlist/remove/${productId}`);
                setIsInWishlist(false);
            } else {
                await axios.post(`/api/wishlist/add/${productId}`);
                setIsInWishlist(true);
            }
            onToggle?.();
        } catch (error) {
            console.error('Error toggling wishlist:', error);
            alert(error.response?.data?.message || 'Error updating wishlist');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.button
            onClick={handleToggleWishlist}
            disabled={isLoading}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2 rounded-full transition ${
                isInWishlist
                    ? 'bg-warm-orange text-white'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            title={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
            <svg
                className="w-6 h-6"
                fill={isInWishlist ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
            </svg>
        </motion.button>
    );
};

export default Wishlist;
