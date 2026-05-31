import React, { useState } from 'react';
import { motion } from 'framer-motion';

const PregnancyCalculator = () => {
    const [dueDate, setDueDate] = useState('');
    const [pregnancyInfo, setPregnancyInfo] = useState(null);

    const calculatePregnancy = () => {
        if (!dueDate) return;

        const today = new Date();
        const due = new Date(dueDate);
        const conceivedDate = new Date(due);
        conceivedDate.setDate(conceivedDate.getDate() - 280); // Average pregnancy is 280 days

        const totalDays = 280;
        const daysElapsed = Math.floor(
            (today - conceivedDate) / (1000 * 60 * 60 * 24)
        );
        const weeksElapsed = Math.floor(daysElapsed / 7);
        const dayOfWeek = daysElapsed % 7;
        const daysRemaining = totalDays - daysElapsed;
        const weeksRemaining = Math.floor(daysRemaining / 7);

        let trimester = 'Third Trimester';
        let trimesterPercentage = 100;

        if (weeksElapsed < 13) {
            trimester = 'First Trimester';
            trimesterPercentage = (weeksElapsed / 13) * 100;
        } else if (weeksElapsed < 26) {
            trimester = 'Second Trimester';
            trimesterPercentage = ((weeksElapsed - 13) / 13) * 100;
        } else {
            trimesterPercentage = Math.min(
                ((weeksElapsed - 26) / 14) * 100,
                100
            );
        }

        const productRecommendations = {
            'First Trimester': [
                'Comfort Bras & Tops',
                'Maternity Basics',
                'Anti-Nausea Ginger Remedies',
                'Prenatal Vitamins',
            ],
            'Second Trimester': [
                'Maternity Jeans & Pants',
                'Belly Bands',
                'Maternity Dresses',
                'Skincare for Pregnancy',
                'Stretch Mark Prevention',
            ],
            'Third Trimester': [
                'Pregnancy Pillows',
                'Comfortable Maternity Wear',
                'Nursing Bras',
                'Maternity Leggings',
                'Support Garments',
            ],
        };

        setPregnancyInfo({
            currentWeek: `${weeksElapsed}+${dayOfWeek}`,
            weeksRemaining,
            trimester,
            trimesterPercentage,
            dueDate: new Date(due).toLocaleDateString(),
            daysRemaining,
            recommendations: productRecommendations[trimester] || [],
        });
    };

    const handleDateChange = (e) => {
        setDueDate(e.target.value);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-screen bg-gradient-to-br from-soft-nude to-white py-12 px-4"
        >
            <div className="max-w-2xl mx-auto">
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="bg-white rounded-lg shadow-lg p-8"
                >
                    <h1 className="text-3xl font-bold text-dark mb-2">
                        🤰 Pregnancy Calculator
                    </h1>
                    <p className="text-gray-600 mb-8">
                        Get personalized product recommendations based on your pregnancy stage
                    </p>

                    {/* Input Section */}
                    <div className="mb-8">
                        <label className="block text-sm font-semibold mb-3">
                            Expected Due Date
                        </label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={handleDateChange}
                            className="w-full border-2 border-peach rounded-lg p-3 text-lg focus:outline-none focus:border-warm-orange"
                        />
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={calculatePregnancy}
                            className="mt-4 w-full bg-gradient-to-r from-warm-orange to-peach text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
                        >
                            Calculate
                        </motion.button>
                    </div>

                    {/* Results Section */}
                    {pregnancyInfo && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-6"
                        >
                            {/* Trimester Card */}
                            <div className="bg-gradient-to-r from-warm-orange to-peach rounded-lg p-6 text-white">
                                <p className="text-sm opacity-90 mb-2">Current Trimester</p>
                                <h2 className="text-3xl font-bold mb-4">
                                    {pregnancyInfo.trimester}
                                </h2>
                                <div className="w-full bg-white bg-opacity-30 rounded-full h-3 mb-3 overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{
                                            width: `${pregnancyInfo.trimesterPercentage}%`,
                                        }}
                                        transition={{ duration: 1 }}
                                        className="h-full bg-white rounded-full"
                                    />
                                </div>
                                <p className="text-sm opacity-90">
                                    {pregnancyInfo.trimesterPercentage.toFixed(0)}% complete
                                </p>
                            </div>

                            {/* Key Stats */}
                            <div className="grid grid-cols-3 gap-4">
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-blue-50 rounded-lg p-4 text-center"
                                >
                                    <p className="text-2xl font-bold text-blue-600">
                                        {pregnancyInfo.currentWeek}
                                    </p>
                                    <p className="text-xs text-gray-600 mt-2">Current Week</p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-green-50 rounded-lg p-4 text-center"
                                >
                                    <p className="text-2xl font-bold text-green-600">
                                        {pregnancyInfo.weeksRemaining}
                                    </p>
                                    <p className="text-xs text-gray-600 mt-2">
                                        Weeks Left
                                    </p>
                                </motion.div>

                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    className="bg-purple-50 rounded-lg p-4 text-center"
                                >
                                    <p className="text-2xl font-bold text-purple-600">
                                        {pregnancyInfo.daysRemaining}
                                    </p>
                                    <p className="text-xs text-gray-600 mt-2">Days Left</p>
                                </motion.div>
                            </div>

                            {/* Due Date */}
                            <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-warm-orange">
                                <p className="text-sm text-gray-600 mb-1">Due Date</p>
                                <p className="text-2xl font-bold text-dark">
                                    {pregnancyInfo.dueDate}
                                </p>
                            </div>

                            {/* Recommendations */}
                            <div>
                                <h3 className="text-xl font-bold text-dark mb-4">
                                    ✨ Recommended Products for {pregnancyInfo.trimester}
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {pregnancyInfo.recommendations.map(
                                        (recommendation, index) => (
                                            <motion.div
                                                key={index}
                                                whileHover={{ scale: 1.05 }}
                                                className="bg-peach bg-opacity-50 rounded-lg p-3 text-center hover:bg-opacity-100 transition cursor-pointer"
                                            >
                                                <p className="font-semibold text-dark text-sm">
                                                    {recommendation}
                                                </p>
                                            </motion.div>
                                        )
                                    )}
                                </div>
                                <motion.a
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    href={`/shop?trimester=${pregnancyInfo.trimester.toLowerCase().replace(' ', '-')}`}
                                    className="block mt-6 bg-gradient-to-r from-warm-orange to-peach text-white py-3 rounded-lg font-semibold text-center hover:shadow-lg transition"
                                >
                                    Shop Recommended Products
                                </motion.a>
                            </div>

                            {/* Trimester Information */}
                            <div className="bg-blue-50 rounded-lg p-4 text-sm text-gray-700">
                                <h4 className="font-bold mb-2 text-dark">
                                    💡 About {pregnancyInfo.trimester}
                                </h4>
                                <p>
                                    {pregnancyInfo.trimester === 'First Trimester'
                                        ? 'During the first trimester, focus on comfort and support. Your body is changing and comfort is key to managing symptoms like morning sickness and fatigue.'
                                        : pregnancyInfo.trimester === 'Second Trimester'
                                        ? 'The second trimester is often the most comfortable! Your belly is growing and you may need specialized maternity clothing. This is a great time to update your wardrobe.'
                                        : 'In the third trimester, comfort and support become crucial again. Your changing body needs extra support, and preparation for birth begins.'}
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Benefits Section */}
                    {!pregnancyInfo && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-8 space-y-4"
                        >
                            <h3 className="font-bold text-dark">Why use our calculator?</h3>
                            <ul className="space-y-2 text-sm text-gray-700">
                                <li className="flex items-start gap-3">
                                    <span className="text-warm-orange font-bold">✓</span>
                                    <span>Get personalized product recommendations</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-warm-orange font-bold">✓</span>
                                    <span>Track your pregnancy progress</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-warm-orange font-bold">✓</span>
                                    <span>Discover products for your trimester</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="text-warm-orange font-bold">✓</span>
                                    <span>Access maternity tips and advice</span>
                                </li>
                            </ul>
                        </motion.div>
                    )}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default PregnancyCalculator;
