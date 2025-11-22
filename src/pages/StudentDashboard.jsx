import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { students, notices } from '../utils/mockData';
import { FaUserEdit, FaLock, FaBell } from 'react-icons/fa';

const StudentDashboard = () => {
    const [student, setStudent] = useState(students[0]); // Mock logged in student
    const [isEditing, setIsEditing] = useState(false);

    return (
        <div className="pt-20 min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg"
                >
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-primary">My Profile</h2>
                        {student.locked ? (
                            <span className="flex items-center text-red-500 bg-red-100 px-3 py-1 rounded-full text-sm font-medium">
                                <FaLock className="mr-2" /> Profile Locked
                            </span>
                        ) : (
                            <button
                                onClick={() => setIsEditing(!isEditing)}
                                className="flex items-center text-primary bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
                            >
                                <FaUserEdit className="mr-2" /> {isEditing ? 'Save Profile' : 'Edit Profile'}
                            </button>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">Full Name</label>
                            <input
                                type="text"
                                value={student.name}
                                disabled={!isEditing}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">Branch</label>
                            <input
                                type="text"
                                value={student.branch}
                                disabled={true} // Branch usually doesn't change
                                className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">CGPA</label>
                            <input
                                type="number"
                                value={student.cgpa}
                                disabled={!isEditing}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-text-light mb-1">Skills</label>
                            <input
                                type="text"
                                value={student.skills.join(", ")}
                                disabled={!isEditing}
                                className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary disabled:bg-gray-50"
                            />
                        </div>
                    </div>

                    <div className="mt-6">
                        <label className="block text-sm font-medium text-text-light mb-2">Resume</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer">
                            <p className="text-text-light">Click to upload or drag and drop PDF</p>
                        </div>
                    </div>
                </motion.div>

                {/* Notices Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white p-6 rounded-2xl shadow-lg"
                >
                    <div className="flex items-center mb-6">
                        <FaBell className="text-primary text-xl mr-3" />
                        <h2 className="text-2xl font-bold text-text">Notice Board</h2>
                    </div>
                    <div className="space-y-4">
                        {notices.map((notice) => (
                            <div key={notice.id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-primary hover:shadow-md transition-shadow">
                                <h3 className="font-bold text-text">{notice.title}</h3>
                                <p className="text-xs text-text-light mb-2">{notice.date}</p>
                                <p className="text-sm text-text-light">{notice.content}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default StudentDashboard;
