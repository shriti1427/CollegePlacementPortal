import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { FaUserGraduate, FaChalkboardTeacher, FaEnvelope, FaLock } from 'react-icons/fa';

const Login = () => {
    const [role, setRole] = useState('student'); // 'student' or 'tnp'
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        // Mock Authentication Logic
        if (role === 'student') {
            if (email === 'student@college.edu' && password === 'password') {
                login({ name: 'Rahul Sharma', role: 'student', email });
                navigate('/student');
            } else {
                setError('Invalid Student Credentials (Try: student@college.edu / password)');
            }
        } else {
            if (email === 'admin@college.edu' && password === 'admin') {
                login({ name: 'TNP Officer', role: 'tnp', email });
                navigate('/tnp');
            } else {
                setError('Invalid TNP Credentials (Try: admin@college.edu / admin)');
            }
        }
    };

    return (
        <div className="min-h-screen pt-20 bg-background flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row"
            >
                {/* Left Side - Design */}
                <div className={`md:w-1/2 p-10 text-white flex flex-col justify-center ${role === 'student' ? 'bg-gradient-to-br from-primary to-primary-dark' : 'bg-gradient-to-br from-gray-800 to-black'}`}>
                    <h2 className="text-3xl font-bold mb-4">Welcome Back!</h2>
                    <p className="opacity-90 mb-8">
                        {role === 'student'
                            ? "Access your profile, check notices, and apply for your dream jobs."
                            : "Manage placement drives, student data, and scheduling efficiently."}
                    </p>
                    <div className="flex justify-center">
                        {role === 'student' ? <FaUserGraduate size={100} className="opacity-20" /> : <FaChalkboardTeacher size={100} className="opacity-20" />}
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="md:w-1/2 p-10">
                    <div className="flex justify-center mb-8 bg-gray-100 p-1 rounded-lg">
                        <button
                            onClick={() => setRole('student')}
                            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${role === 'student' ? 'bg-white text-primary shadow-sm' : 'text-text-light hover:text-text'}`}
                        >
                            Student Login
                        </button>
                        <button
                            onClick={() => setRole('tnp')}
                            className={`flex-1 py-2 rounded-md text-sm font-medium transition-all ${role === 'tnp' ? 'bg-white text-gray-800 shadow-sm' : 'text-text-light hover:text-text'}`}
                        >
                            TNP Login
                        </button>
                    </div>

                    <h3 className="text-2xl font-bold text-text mb-6 text-center">
                        {role === 'student' ? 'Student Sign In' : 'TNP Portal Access'}
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">Email Address</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FaEnvelope className="text-gray-400" />
                                </div>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="name@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <FaLock className="text-gray-400" />
                                </div>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        </div>

                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                        <button
                            type="submit"
                            className={`w-full py-3 rounded-lg font-bold text-white transition-colors ${role === 'student' ? 'bg-primary hover:bg-primary-dark' : 'bg-gray-800 hover:bg-gray-900'}`}
                        >
                            Sign In
                        </button>
                    </form>

                    {role === 'student' && (
                        <p className="mt-6 text-center text-text-light text-sm">
                            Don't have an account? <Link to="/signup" className="text-primary font-bold hover:underline">Sign Up</Link>
                        </p>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
