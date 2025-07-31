// client/src/components/Teacher/TeacherView.js
import React, { useState } from 'react';
import PollResults from './PollResults';
import Chat from '../common/Chat';
import Participants from '../common/Participants';
import { useNavigate } from 'react-router-dom';

const TeacherView = () => {
    const [showChat, setShowChat] = useState(false);
    const [showParticipants, setShowParticipants] = useState(false);
    const navigate = useNavigate();

    const pollData = {
        question: "Which planet is known as the Red Planet?",
        options: [
            { text: "Mars", votes: 75 },
            { text: "Venus", votes: 5 },
            { text: "Jupiter", votes: 5 },
            { text: "Saturn", votes: 15 },
        ]
    };

    const participants = [
        { id: 1, name: "Rahul Arora" },
        { id: 2, name: "Pushpender Rautela" },
        { id: 3, name: "Rijul Zalpuri" },
        { id: 4, name: "Nadeem N" },
        { id: 5, name: "Ashwin Sharma" },
    ];

    const handleNewQuestion = () => {
        navigate('/teacher/create');
    }

    const handleViewHistory = () => {
        // This would navigate to a poll history page
        alert("Viewing poll history!");
    }

    return (
        <div className="min-h-screen bg-gray-100 p-8 relative font-sans">
            <div className="flex justify-end mb-4">
                <button onClick={handleViewHistory} className="bg-indigo-500 text-white font-semibold py-2 px-6 rounded-full hover:bg-indigo-600">
                    View Poll history
                </button>
            </div>
            <div className="max-w-4xl mx-auto">
                <PollResults poll={pollData} />
                <div className="text-center mt-8">
                    <button onClick={handleNewQuestion} className="bg-indigo-500 text-white font-semibold py-3 px-8 rounded-full hover:bg-indigo-600">
                        + Ask a new question
                    </button>
                </div>
            </div>

            <div className="fixed bottom-8 right-8">
                <button onClick={() => { setShowChat(!showChat); setShowParticipants(false); }} className="bg-indigo-600 text-white rounded-full h-16 w-16 flex items-center justify-center shadow-lg">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                </button>
            </div>
            
            {(showChat || showParticipants) && (
                 <div className="fixed bottom-28 right-8 w-96 bg-white rounded-lg shadow-2xl border border-gray-200">
                    <div className="flex border-b">
                        <button onClick={() => { setShowChat(true); setShowParticipants(false); }} className={`flex-1 p-3 text-center font-semibold ${showChat ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>Chat</button>
                        <button onClick={() => { setShowChat(false); setShowParticipants(true); }} className={`flex-1 p-3 text-center font-semibold ${showParticipants ? 'border-b-2 border-indigo-500 text-indigo-600' : 'text-gray-500'}`}>Participants</button>
                    </div>
                    {showChat && <Chat />}
                    {showParticipants && <Participants participants={participants} />}
                </div>
            )}
        </div>
    );
};

export default TeacherView;
