import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { students } from '../utils/mockData';
import { FaRobot, FaSearch, FaCheck, FaUsers } from 'react-icons/fa';

const Matchmaker = () => {
    const [jdText, setJdText] = useState('');
    const [analyzing, setAnalyzing] = useState(false);
    const [eligibleStudents, setEligibleStudents] = useState([]);
    const [rules, setRules] = useState(null);

    const handleAnalyze = () => {
        setAnalyzing(true);
        // Mock AI analysis
        setTimeout(() => {
            setRules({
                cgpa: 7.5,
                branches: ['CSE', 'IT'],
                skills: ['React', 'Python']
            });

            // Mock filtering
            const filtered = students.filter(s => s.cgpa >= 7.5 && (s.branch === 'CSE' || s.branch === 'IT'));
            setEligibleStudents(filtered);
            setAnalyzing(false);
        }, 2000);
    };

    return (
        <div className="pt-20 min-h-screen bg-background p-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-text mb-2">AI Matchmaker</h1>
                    <p className="text-text-light">Paste a Job Description to find eligible students instantly.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                        <label className="block text-sm font-medium text-text-light mb-2">Job Description</label>
                        <textarea
                            className="w-full h-64 p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                            placeholder="Paste JD here (e.g. We are looking for CSE students with 7.5+ CGPA...)"
                            value={jdText}
                            onChange={(e) => setJdText(e.target.value)}
                        ></textarea>
                        <button
                            onClick={handleAnalyze}
                            disabled={!jdText || analyzing}
                            className="w-full mt-4 bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors flex justify-center items-center disabled:opacity-50"
                        >
                            {analyzing ? (
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ repeat: Infinity, duration: 1 }}
                                    className="mr-2"
                                >
                                    <FaRobot />
                                </motion.div>
                            ) : <FaRobot className="mr-2" />}
                            {analyzing ? 'Analyzing...' : 'Analyze Job'}
                        </button>
                    </div>

                    {/* Results Section */}
                    <div className="space-y-6">
                        {/* Rules Card */}
                        {rules && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-white p-6 rounded-xl shadow-lg border-l-4 border-green-500"
                            >
                                <h3 className="font-bold text-text mb-3 flex items-center"><FaCheck className="text-green-500 mr-2" /> Extracted Rules</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between border-b border-gray-100 pb-1">
                                        <span className="text-text-light">Min CGPA:</span>
                                        <span className="font-medium">{rules.cgpa}</span>
                                    </div>
                                    <div className="flex justify-between border-b border-gray-100 pb-1">
                                        <span className="text-text-light">Allowed Branches:</span>
                                        <span className="font-medium">{rules.branches.join(", ")}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-text-light">Required Skills:</span>
                                        <span className="font-medium">{rules.skills.join(", ")}</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Students List */}
                        {eligibleStudents.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-white p-6 rounded-xl shadow-lg"
                            >
                                <h3 className="font-bold text-text mb-4 flex items-center">
                                    <FaUsers className="text-primary mr-2" />
                                    Eligible Students ({eligibleStudents.length})
                                </h3>
                                <div className="max-h-64 overflow-y-auto space-y-3 pr-2">
                                    {eligibleStudents.map(student => (
                                        <div key={student.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-red-50 transition-colors">
                                            <div>
                                                <p className="font-medium text-text">{student.name}</p>
                                                <p className="text-xs text-text-light">{student.branch} • {student.cgpa} CGPA</p>
                                            </div>
                                            <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">Match</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Matchmaker;
