import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { students, stats } from '../utils/mockData';
import { FaUsers, FaBriefcase, FaCheckCircle, FaLock, FaUnlock } from 'react-icons/fa';

const TNPDashboard = () => {
    const branchData = [
        { name: 'CSE', students: 120 },
        { name: 'IT', students: 90 },
        { name: 'ECE', students: 80 },
        { name: 'MECH', students: 60 },
    ];

    const placementData = [
        { name: 'Placed', value: 450 },
        { name: 'Unplaced', value: 750 },
    ];

    const COLORS = ['#FF6B6B', '#FF8E8E', '#FFB8B8', '#FFD1D1'];

    return (
        <div className="pt-20 min-h-screen bg-background p-6">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-text">TNP Dashboard</h1>
                    <div className="space-x-4">
                        <button className="bg-red-100 text-primary px-4 py-2 rounded-lg font-medium hover:bg-red-200 flex items-center inline-flex">
                            <FaLock className="mr-2" /> Lock All Profiles
                        </button>
                        <button className="bg-green-100 text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-200 flex items-center inline-flex">
                            <FaUnlock className="mr-2" /> Unlock All
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-primary">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-text-light text-sm">Total Students</p>
                                <h3 className="text-2xl font-bold text-text">{stats.totalStudents}</h3>
                            </div>
                            <FaUsers className="text-3xl text-primary opacity-50" />
                        </div>
                    </motion.div>
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-text-light text-sm">Placed Students</p>
                                <h3 className="text-2xl font-bold text-text">{stats.placedStudents}</h3>
                            </div>
                            <FaCheckCircle className="text-3xl text-blue-500 opacity-50" />
                        </div>
                    </motion.div>
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-text-light text-sm">Companies Visited</p>
                                <h3 className="text-2xl font-bold text-text">{stats.companiesVisited}</h3>
                            </div>
                            <FaBriefcase className="text-3xl text-purple-500 opacity-50" />
                        </div>
                    </motion.div>
                    <motion.div whileHover={{ y: -5 }} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500">
                        <div className="flex justify-between items-center">
                            <div>
                                <p className="text-text-light text-sm">Avg Package</p>
                                <h3 className="text-2xl font-bold text-text">{stats.avgPackage}</h3>
                            </div>
                            <span className="text-3xl text-yellow-500 font-bold opacity-50">₹</span>
                        </div>
                    </motion.div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="text-xl font-bold text-text mb-6">Branch Distribution</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={branchData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="students" fill="#FF6B6B" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="text-xl font-bold text-text mb-6">Placement Status</h3>
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={placementData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {placementData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Student List Table */}
                <div className="bg-white rounded-xl shadow-md overflow-hidden">
                    <div className="p-6 border-b border-gray-100">
                        <h3 className="text-xl font-bold text-text">Student Database</h3>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-text-light text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium">Name</th>
                                    <th className="p-4 font-medium">Branch</th>
                                    <th className="p-4 font-medium">CGPA</th>
                                    <th className="p-4 font-medium">Status</th>
                                    <th className="p-4 font-medium">Profile</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {students.map((student) => (
                                    <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="p-4 font-medium text-text">{student.name}</td>
                                        <td className="p-4 text-text-light">{student.branch}</td>
                                        <td className="p-4 text-text-light">{student.cgpa}</td>
                                        <td className="p-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${student.status === 'Eligible' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                                                {student.status}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            {student.locked ? <FaLock className="text-red-400" /> : <FaUnlock className="text-green-400" />}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TNPDashboard;
