// client/src/components/Teacher/PollResults.js
import React from 'react';

const PollResults = ({ poll }) => {
    const totalVotes = poll.options.reduce((sum, option) => sum + option.votes, 0);

    return (
        <div className="bg-white p-8 rounded-lg shadow-md font-sans">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Question</h2>
            <div className="bg-gray-700 text-white p-4 rounded-t-lg">
                <p className="font-semibold">{poll.question}</p>
            </div>
            <div className="border border-t-0 border-gray-200 rounded-b-lg p-4">
                {poll.options.map((option, index) => {
                    const percentage = totalVotes > 0 ? ((option.votes / totalVotes) * 100).toFixed(0) : 0;
                    return (
                        <div key={index} className="mb-3">
                            <div className="flex justify-between items-center text-gray-700 mb-1">
                                <div className="flex items-center">
                                    <span className="bg-gray-200 text-gray-600 rounded-full h-6 w-6 text-sm flex items-center justify-center mr-3">{index + 1}</span>
                                    <span>{option.text}</span>
                                </div>
                                <span className="font-semibold">{percentage}%</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-6">
                                <div 
                                    className="bg-indigo-500 h-6 rounded-full" 
                                    style={{ width: `${percentage}%` }}
                                ></div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default PollResults;
