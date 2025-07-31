// client/src/components/common/Participants.js
import React from 'react';

const Participants = ({ participants }) => {
    const handleKickOut = (id) => {
        alert(`Kicking out participant with id: ${id}`);
        // In a real app, emit an event to the server
    };

    return (
        <div className="p-4 h-96 overflow-y-auto font-sans">
            <table className="w-full text-left">
                <thead>
                    <tr className="border-b">
                        <th className="py-2">Name</th>
                        <th className="py-2">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {participants.map(p => (
                        <tr key={p.id} className="border-b">
                            <td className="py-3">{p.name}</td>
                            <td className="py-3">
                                <button onClick={() => handleKickOut(p.id)} className="text-red-500 hover:underline">Kick out</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Participants;
