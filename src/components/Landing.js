// client/src/components/Landing.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const [role, setRole] = useState('');
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (role === 'teacher') {
            navigate('/teacher/create');
        } else if (role === 'student') {
            navigate('/student/join');
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center font-sans">
            <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-md">
                <div className="text-center mb-8">
                    <span className="text-indigo-500 font-semibold">Intervue Poll</span>
                    <h1 className="text-3xl font-bold text-gray-800 mt-2">Welcome to the Live Polling System</h1>
                    <p className="text-gray-600 mt-2">Please select the role that best describes you to begin using the live polling system</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div 
                        className={`p-6 border-2 rounded-lg cursor-pointer ${role === 'student' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
                        onClick={() => setRole('student')}
                    >
                        <h2 className="font-bold text-lg">I'm a Student</h2>
                        <p className="text-sm text-gray-500 mt-1">Lorem Ipsum is simply dummy text of the printing and typesetting industry</p>
                    </div>
                    <div 
                        className={`p-6 border-2 rounded-lg cursor-pointer ${role === 'teacher' ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
                        onClick={() => setRole('teacher')}
                    >
                        <h2 className="font-bold text-lg">I'm a Teacher</h2>
                        <p className="text-sm text-gray-500 mt-1">Submit answers and view live poll results in real-time.</p>
                    </div>
                </div>

                <button 
                    onClick={handleSubmit}
                    disabled={!role}
                    className="w-full bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 disabled:bg-indigo-300"
                >
                    Continue
                </button>
            </div>
        </div>
    );
};

export default Landing;
