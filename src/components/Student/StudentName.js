// client/src/components/Student/StudentName.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentName = () => {
    const [name, setName] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim()) {
            // In a real app, you'd save the name to state/local storage
            // and maybe emit a 'join' event to the server
            navigate('/student/poll', { state: { studentName: name } });
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col justify-center items-center font-sans">
            <div className="p-8 bg-white rounded-lg shadow-md w-full max-w-md text-center">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Enter Your Name</h1>
                <p className="text-gray-600 mb-6">Please enter your name to join the poll.</p>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 border border-gray-300 rounded-lg mb-6"
                        placeholder="Your Name"
                    />
                    <button 
                        type="submit"
                        className="w-full bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600"
                    >
                        Join Poll
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StudentName;
