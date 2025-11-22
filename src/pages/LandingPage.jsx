import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaUserGraduate, FaChalkboardTeacher, FaBuilding } from 'react-icons/fa';

const LandingPage = () => {
    return (
        <div className="pt-16 min-h-screen bg-background">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary to-primary-dark text-white py-20 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-bold mb-6"
                    >
                        Smart Placement Hub
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90"
                    >
                        Streamlining the placement process for Students, TNP Cell, and Companies.
                        One platform, endless opportunities.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row justify-center gap-4"
                    >
                        <Link to="/student" className="bg-white text-primary font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition-transform transform hover:scale-105">
                            For Students
                        </Link>
                        <Link to="/tnp" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full hover:bg-white hover:text-primary transition-transform transform hover:scale-105">
                            For TNP Department
                        </Link>
                    </motion.div>
                </div>
                {/* Decorative Circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white opacity-10 rounded-full translate-x-1/3 translate-y-1/3"></div>
            </section>

            {/* Features Section */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-text mb-4">Why Smart Placement Hub?</h2>
                        <p className="text-text-light max-w-2xl mx-auto">
                            We solve the chaos of spreadsheets and manual coordination with intelligent automation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {/* Student Card */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center"
                        >
                            <div className="bg-red-100 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaUserGraduate />
                            </div>
                            <h3 className="text-xl font-bold text-text mb-3">For Students</h3>
                            <p className="text-text-light">
                                Create a unified profile, upload resumes, and get instant updates on recruitment drives. No more missing out.
                            </p>
                        </motion.div>

                        {/* TNP Card */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center"
                        >
                            <div className="bg-red-100 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaChalkboardTeacher />
                            </div>
                            <h3 className="text-xl font-bold text-text mb-3">For TNP Cell</h3>
                            <p className="text-text-light">
                                Manage student data, analyze job descriptions with AI, and automate scheduling effortlessly.
                            </p>
                        </motion.div>

                        {/* Company Card */}
                        <motion.div
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center"
                        >
                            <div className="bg-red-100 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl">
                                <FaBuilding />
                            </div>
                            <h3 className="text-xl font-bold text-text mb-3">For Companies</h3>
                            <p className="text-text-light">
                                Connect with eligible talent instantly. Our AI Matchmaker ensures you get the best fit for your requirements.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
