import React, { useState, useEffect } from 'react';
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js';
import axios from 'axios';

const PaymentForm = ({ orderId, amount, onSuccess, onError }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isLoading, setIsLoading] = useState(false);
    const [cardComplete, setCardComplete] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleCardChange = (event) => {
        setCardComplete(event.complete);
        setErrorMessage(event.error ? event.error.message : '');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!stripe || !elements) {
            setErrorMessage('Stripe not loaded');
            return;
        }

        setIsLoading(true);
        setErrorMessage('');

        try {
            // Step 1: Create Payment Intent
            const { data } = await axios.post('/api/payments/create-intent', {
                amount,
                orderId,
            });

            const { clientSecret, paymentIntentId } = data;

            // Step 2: Confirm Payment
            const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                },
            });

            if (error) {
                setErrorMessage(error.message);
                onError?.(error.message);
            } else if (paymentIntent.status === 'succeeded') {
                // Step 3: Confirm payment on backend
                await axios.post('/api/payments/confirm', {
                    paymentIntentId,
                    orderId,
                });

                onSuccess?.({
                    paymentIntentId,
                    status: 'success',
                });
            }
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            setErrorMessage(message);
            onError?.(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="payment-form bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-6 text-dark">Payment Details</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Card Information
                    </label>
                    <div className="border border-gray-300 rounded-lg p-3 bg-gray-50">
                        <CardElement
                            onChange={handleCardChange}
                            options={{
                                style: {
                                    base: {
                                        fontSize: '16px',
                                        color: '#424770',
                                        '::placeholder': {
                                            color: '#aab7c4',
                                        },
                                    },
                                    invalid: {
                                        color: '#fa755a',
                                    },
                                },
                            }}
                        />
                    </div>
                </div>

                {errorMessage && (
                    <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                        {errorMessage}
                    </div>
                )}

                <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded text-sm text-blue-800">
                    <strong>Amount to pay:</strong> ${amount.toFixed(2)}
                </div>

                <button
                    type="submit"
                    disabled={!cardComplete || isLoading || !stripe}
                    className="w-full bg-gradient-to-r from-warm-orange to-peach text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Processing...' : `Pay $${amount.toFixed(2)}`}
                </button>
            </form>

            <div className="mt-6 p-3 bg-gray-50 rounded text-xs text-gray-600">
                <p className="font-semibold mb-2">Test Card Numbers:</p>
                <p>Success: 4242 4242 4242 4242</p>
                <p>Decline: 4000 0000 0000 0002</p>
                <p>Any future date • Any 3-digit CVC</p>
            </div>
        </div>
    );
};

export default PaymentForm;
