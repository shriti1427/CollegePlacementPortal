import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaPlus, FaClock } from 'react-icons/fa';

const Scheduler = () => {
    const [events, setEvents] = useState([
        { id: 1, name: "TCS Online Test", duration: "2 hrs" },
        { id: 2, name: "Infosys Interview", duration: "30 mins" }
    ]);
    const [schedule, setSchedule] = useState(null);
    const [generating, setGenerating] = useState(false);

    const handleGenerate = () => {
        setGenerating(true);
        setTimeout(() => {
            setSchedule([
                { time: "09:00 AM - 11:00 AM", event: "TCS Online Test", room: "Lab 1" },
                { time: "11:30 AM - 12:00 PM", event: "Infosys Interview (Panel 1)", room: "Room 301" },
                { time: "12:00 PM - 12:30 PM", event: "Infosys Interview (Panel 2)", room: "Room 302" },
            ]);
            setGenerating(false);
        }, 2000);
    };

    return (
        <div className="pt-20 min-h-screen bg-background p-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-text mb-2">Smart Scheduler</h1>
                    <p className="text-text-light">Automatically generate clash-free schedules for placement drives.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Input Section */}
                    <div className="md:col-span-1 bg-white p-6 rounded-xl shadow-lg h-fit">
                        <h3 className="font-bold text-text mb-4 flex items-center"><FaPlus className="mr-2 text-primary" /> Add Events</h3>
                        <div className="space-y-3 mb-6">
                            {events.map(event => (
                                <div key={event.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <span className="text-sm font-medium text-text">{event.name}</span>
                                    <span className="text-xs text-text-light">{event.duration}</span>
                                </div>
                            ))}
                            <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-text-light hover:border-primary hover:text-primary transition-colors text-sm">
                                + Add New Event
                            </button>
                        </div>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-text-light mb-2">Available Rooms</label>
                            <select className="w-full p-2 border border-gray-200 rounded-lg bg-gray-50">
                                <option>All Labs & Classrooms</option>
                                <option>Computer Labs Only</option>
                            </select>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={generating}
                            className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors disabled:opacity-50"
                        >
                            {generating ? 'Generating...' : 'Generate Schedule'}
                        </button>
                    </div>

                    {/* Schedule Preview */}
                    <div className="md:col-span-2">
                        {schedule ? (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white p-6 rounded-xl shadow-lg"
                            >
                                <h3 className="font-bold text-text mb-6 flex items-center"><FaCalendarAlt className="mr-2 text-primary" /> Generated Timetable</h3>
                                <div className="space-y-4">
                                    {schedule.map((slot, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex flex-col sm:flex-row p-4 border-l-4 border-primary bg-gray-50 rounded-r-lg hover:shadow-md transition-shadow"
                                        >
                                            <div className="sm:w-1/3 mb-2 sm:mb-0 flex items-center text-text-light font-medium">
                                                <FaClock className="mr-2 text-primary" /> {slot.time}
                                            </div>
                                            <div className="sm:w-2/3">
                                                <h4 className="font-bold text-text">{slot.event}</h4>
                                                <p className="text-sm text-text-light">Location: {slot.room}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-text-light opacity-50 min-h-[300px] border-2 border-dashed border-gray-200 rounded-xl">
                                <FaCalendarAlt className="text-6xl mb-4" />
                                <p>No schedule generated yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Scheduler;
