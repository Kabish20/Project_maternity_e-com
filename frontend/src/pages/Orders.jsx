import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Orders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('/api/orders');
            setOrders(data.orders || []);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            shipped: 'bg-purple-100 text-purple-800',
            delivered: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getPaymentStatusIcon = (isPaid) => {
        return isPaid ? (
            <span className="text-green-600 font-bold">✓ Paid</span>
        ) : (
            <span className="text-red-600 font-bold">✗ Pending</span>
        );
    };

    if (!user) {
        return (
            <div className="py-20 text-center">
                <p className="text-xl text-gray-600">
                    Please log in to view your orders
                </p>
            </div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen bg-soft-nude py-12"
        >
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-4xl font-bold mb-8 text-dark">My Orders</h1>

                {loading ? (
                    <div className="text-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-warm-orange mx-auto"></div>
                        <p className="mt-4">Loading orders...</p>
                    </div>
                ) : orders.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-lg p-8 text-center"
                    >
                        <p className="text-xl text-gray-600 mb-4">
                            You haven't placed any orders yet.
                        </p>
                        <a
                            href="/shop"
                            className="inline-block bg-gradient-to-r from-warm-orange to-peach text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
                        >
                            Continue Shopping
                        </a>
                    </motion.div>
                ) : (
                    <motion.div className="space-y-4">
                        {orders.map((order, index) => (
                            <motion.div
                                key={order._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white rounded-lg shadow-md hover:shadow-lg transition"
                            >
                                <div className="p-6">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                                        <div>
                                            <h3 className="text-lg font-bold text-dark">
                                                Order #{order._id?.slice(-8).toUpperCase()}
                                            </h3>
                                            <p className="text-sm text-gray-600">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="flex gap-3 mt-4 md:mt-0">
                                            <span
                                                className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(
                                                    order.orderStatus
                                                )}`}
                                            >
                                                {order.orderStatus?.charAt(0).toUpperCase() +
                                                    order.orderStatus?.slice(1)}
                                            </span>
                                            <span className="px-4 py-2 rounded-full text-sm font-semibold bg-gray-100">
                                                {getPaymentStatusIcon(order.isPaid)}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 py-4 border-y">
                                        <div>
                                            <p className="text-xs text-gray-600">Items</p>
                                            <p className="font-semibold">
                                                {order.orderItems?.length || 0}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-600">Total</p>
                                            <p className="font-semibold text-warm-orange">
                                                ${order.totalPrice?.toFixed(2) || 0}
                                            </p>
                                        </div>
                                        {order.trackingNumber && (
                                            <div>
                                                <p className="text-xs text-gray-600">
                                                    Tracking
                                                </p>
                                                <p className="font-semibold text-xs">
                                                    {order.trackingNumber}
                                                </p>
                                            </div>
                                        )}
                                        {order.estimatedDelivery && (
                                            <div>
                                                <p className="text-xs text-gray-600">
                                                    Est. Delivery
                                                </p>
                                                <p className="font-semibold text-xs">
                                                    {new Date(
                                                        order.estimatedDelivery
                                                    ).toLocaleDateString()}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() =>
                                            setSelectedOrder(
                                                selectedOrder === order._id
                                                    ? null
                                                    : order._id
                                            )
                                        }
                                        className="text-warm-orange font-semibold hover:underline"
                                    >
                                        {selectedOrder === order._id
                                            ? 'Hide Details'
                                            : 'View Details'}
                                    </motion.button>
                                </div>

                                {/* Expanded Details */}
                                {selectedOrder === order._id && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className="border-t bg-gray-50 p-6"
                                    >
                                        <h4 className="font-bold mb-4">Order Items</h4>
                                        <div className="space-y-3 mb-6">
                                            {order.orderItems?.map((item) => (
                                                <div
                                                    key={item._id}
                                                    className="flex justify-between items-center bg-white p-3 rounded"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        {item.image && (
                                                            <img
                                                                src={item.image}
                                                                alt={item.name}
                                                                className="w-12 h-12 object-cover rounded"
                                                            />
                                                        )}
                                                        <div>
                                                            <p className="font-semibold">
                                                                {item.name}
                                                            </p>
                                                            <p className="text-xs text-gray-600">
                                                                Qty: {item.qty}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <p className="font-semibold">
                                                        ${(item.price * item.qty).toFixed(2)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="bg-white p-4 rounded mb-4">
                                            <h4 className="font-bold mb-3">
                                                Shipping Address
                                            </h4>
                                            <p>
                                                {order.shippingAddress?.fullName}
                                            </p>
                                            <p>
                                                {order.shippingAddress?.address}
                                            </p>
                                            <p>
                                                {order.shippingAddress?.city},{' '}
                                                {order.shippingAddress?.state}{' '}
                                                {order.shippingAddress?.postalCode}
                                            </p>
                                            <p>
                                                {order.shippingAddress?.country}
                                            </p>
                                        </div>

                                        {order.notes && (
                                            <div className="bg-white p-4 rounded">
                                                <h4 className="font-bold mb-2">Notes</h4>
                                                <p className="text-gray-700">
                                                    {order.notes}
                                                </p>
                                            </div>
                                        )}
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
};

export default Orders;
