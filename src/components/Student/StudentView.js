// client/src/components/Student/StudentView.js
import React, { useState, useEffect } from 'react';
import PollResults from '../Teacher/PollResults'; // Reusing the results component

const StudentView = () => {
    // This would come from props or a Redux store, connected via Socket.io
    const [poll, setPoll] = useState({
        question: "Which planet is known as the Red Planet?",
        options: ["Mars", "Venus", "Jupiter", "Saturn"],
    });
    const [selectedOption, setSelectedOption] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [timeLeft, setTimeLeft] = useState(60);

    useEffect(() => {
        if (timeLeft > 0 && !submitted) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0 && !submitted) {
            // Auto-submit or show results when time is up
            setSubmitted(true);
        }
    }, [timeLeft, submitted]);

    const handleSubmit = () => {
        if (selectedOption !== null) {
            console.log("Submitted option:", selectedOption);
            setSubmitted(true);
            // Here you would emit an event to the server with the answer
        }
    };
    
    // Mock results data for after submission
    const resultsData = {
        question: "Which planet is known as the Red Planet?",
        options: [
            { text: "Mars", votes: 75 },
            { text: "Venus", votes: 5 },
            { text: "Jupiter", votes: 5 },
            { text: "Saturn", votes: 15 },
        ]
    };

    if (submitted || timeLeft === 0) {
        return (
             <div className="min-h-screen bg-gray-100 p-8 font-sans">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-center text-2xl font-bold text-gray-700 mb-4">Poll Results</h2>
                    <PollResults poll={resultsData} />
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4 font-sans">
            <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Question</h2>
                    <div className="text-lg font-semibold text-indigo-600 bg-indigo-100 px-4 py-1 rounded-full">
                        Time Left: {timeLeft}s
                    </div>
                </div>
                <p className="text-xl text-gray-700 mb-6">{poll.question}</p>
                
                <div className="space-y-4 mb-8">
                    {poll.options.map((option, index) => (
                        <div 
                            key={index}
                            onClick={() => setSelectedOption(index)}
                            className={`p-4 border-2 rounded-lg cursor-pointer flex items-center transition-all ${selectedOption === index ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'}`}
                        >
                             <span className={`h-6 w-6 rounded-full flex items-center justify-center mr-4 ${selectedOption === index ? 'bg-indigo-500 text-white' : 'bg-gray-300'}`}>
                                {index + 1}
                            </span>
                            <span className="text-lg">{option}</span>
                        </div>
                    ))}
                </div>

                <button 
                    onClick={handleSubmit}
                    disabled={selectedOption === null}
                    className="w-full bg-indigo-500 text-white py-3 rounded-lg font-semibold hover:bg-indigo-600 disabled:bg-indigo-300"
                >
                    Submit Answer
                </button>
            </div>
        </div>
    );
};

export default StudentView;
