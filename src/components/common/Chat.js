// client/src/components/common/Chat.js
import React from 'react';

const Chat = () => {
    // Dummy chat messages
    const messages = [
        { user: 'User 1', text: 'Hey There, how can I help?' },
        { user: 'User 2', text: 'Nothing bro, just chill!!!', self: true },
    ];

    return (
        <div className="p-4 h-96 flex flex-col font-sans">
            <div className="flex-grow space-y-4 overflow-y-auto">
                {messages.map((msg, index) => (
                    <div key={index} className={`flex ${msg.self ? 'justify-end' : 'justify-start'}`}>
                        <div className={`p-3 rounded-lg max-w-xs ${msg.self ? 'bg-indigo-500 text-white' : 'bg-gray-200'}`}>
                            {!msg.self && <p className="text-xs text-gray-500 font-bold">{msg.user}</p>}
                            <p>{msg.text}</p>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4">
                <input type="text" placeholder="Type a message..." className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>
        </div>
    );
};

export default Chat;
