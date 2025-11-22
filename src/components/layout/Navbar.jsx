import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { useAuth } from '../../context/AuthContext';
import { FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md fixed w-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="text-2xl font-bold text-primary">
                            Smart<span className="text-text">Placement</span>Hub
                        </Link>
                    </div>
                    <div className="hidden md:flex space-x-8 items-center">
                        <Link to="/" className="text-text hover:text-primary transition-colors font-medium">Home</Link>

                        {/* Role Based Links */}
                        {user?.role === 'student' && (
                            <Link to="/student" className="text-text hover:text-primary transition-colors font-medium">Student Portal</Link>
                        )}

                        {user?.role === 'tnp' && (
                            <>
                                <Link to="/tnp" className="text-text hover:text-primary transition-colors font-medium">TNP Portal</Link>
                                <Link to="/tnp/matchmaker" className="text-text hover:text-primary transition-colors font-medium">Matchmaker</Link>
                                <Link to="/tnp/scheduler" className="text-text hover:text-primary transition-colors font-medium">Scheduler</Link>
                            </>
                        )}

                        {/* Auth Buttons */}
                        {user ? (
                            <div className="flex items-center space-x-4 ml-4">
                                <span className="text-sm font-medium text-text-light flex items-center">
                                    <FaUserCircle className="mr-2 text-lg" /> {user.name}
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="bg-gray-100 text-text hover:bg-red-50 hover:text-red-500 px-4 py-2 rounded-md transition-colors flex items-center"
                                >
                                    <FaSignOutAlt className="mr-2" /> Logout
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark transition-colors shadow-sm">
                                Login
                            </Link>
                        )}
                    </div>

                    <div className="md:hidden flex items-center">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-text hover:text-primary focus:outline-none">
                            {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:hidden bg-white shadow-lg absolute w-full"
                >
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col">
                        <Link to="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-primary hover:bg-gray-50">Home</Link>

                        {user?.role === 'student' && (
                            <Link to="/student" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-primary hover:bg-gray-50">Student Portal</Link>
                        )}

                        {user?.role === 'tnp' && (
                            <>
                                <Link to="/tnp" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-primary hover:bg-gray-50">TNP Portal</Link>
                                <Link to="/tnp/matchmaker" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-primary hover:bg-gray-50">Matchmaker</Link>
                                <Link to="/tnp/scheduler" onClick={() => setIsOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-text hover:text-primary hover:bg-gray-50">Scheduler</Link>
                            </>
                        )}

                        {user ? (
                            <button onClick={() => { handleLogout(); setIsOpen(false); }} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-50 mt-2">
                                Logout ({user.name})
                            </button>
                        ) : (
                            <Link to="/login" onClick={() => setIsOpen(false)} className="w-full text-left block px-3 py-2 rounded-md text-base font-medium bg-primary text-white hover:bg-primary-dark mt-2">
                                Login
                            </Link>
                        )}
                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
