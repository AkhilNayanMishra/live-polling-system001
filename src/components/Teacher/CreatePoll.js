// client/src/components/Teacher/CreatePoll.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreatePoll = () => {
    const [question, setQuestion] = useState('');
    const [options, setOptions] = useState([{ text: '', isCorrect: false }, { text: '', isCorrect: false }]);
    const [timeLimit, setTimeLimit] = useState(60);
    const navigate = useNavigate();

    const handleOptionChange = (index, event) => {
        const newOptions = [...options];
        newOptions[index].text = event.target.value;
        setOptions(newOptions);
    };

    const handleCorrectOptionChange = (index) => {
        const newOptions = options.map((option, i) => ({
            ...option,
            isCorrect: i === index
        }));
        setOptions(newOptions);
    };

    const addOption = () => {
        setOptions([...options, { text: '', isCorrect: false }]);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would dispatch an action to save the poll
        console.log({ question, options, timeLimit });
        navigate('/teacher/view');
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 font-sans">
            <div className="w-full max-w-3xl px-6">
                <div className="text-left mb-8">
                    <span className="text-indigo-500 font-semibold">Intervue Poll</span>
                    <h1 className="text-4xl font-bold text-gray-800 mt-2">Let's Get Started</h1>
                    <p className="text-gray-600 mt-2">you'll have the ability to create and manage polls, ask questions, and monitor your students' responses in real-time.</p>
                </div>

                <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
                    <div className="mb-6">
                        <label htmlFor="question" className="block text-gray-700 font-semibold mb-2">Enter your question</label>
                        <div className="relative">
                            <textarea
                                id="question"
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                className="w-full p-4 border border-gray-300 rounded-lg resize-none"
                                rows="3"
                                maxLength="100"
                                placeholder="Which planet is known as the Red Planet?"
                            ></textarea>
                            <span className="absolute bottom-3 right-3 text-sm text-gray-400">{question.length}/100</span>
                        </div>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-gray-700 font-semibold">Edit Options</h3>
                            <div className="relative">
                                <select 
                                    value={timeLimit} 
                                    onChange={(e) => setTimeLimit(Number(e.target.value))}
                                    className="appearance-none bg-white border border-gray-300 rounded-lg py-2 px-4 pr-8"
                                >
                                    <option value={30}>30 seconds</option>
                                    <option value={60}>60 seconds</option>
                                    <option value={90}>90 seconds</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                </div>
                            </div>
                        </div>
                        
                        {options.map((option, index) => (
                            <div key={index} className="flex items-center mb-3">
                                <span className="bg-indigo-500 text-white rounded-full h-8 w-8 flex items-center justify-center mr-4">{index + 1}</span>
                                <input
                                    type="text"
                                    value={option.text}
                                    onChange={(e) => handleOptionChange(index, e)}
                                    className="flex-grow p-3 border border-gray-300 rounded-lg"
                                    placeholder={`Option ${index + 1}`}
                                />
                                <div className="ml-4 flex items-center">
                                    <span className="mr-3 text-gray-600">Is it Correct?</span>
                                    <input type="radio" name="correctOption" checked={option.isCorrect} onChange={() => handleCorrectOptionChange(index)} className="form-radio h-5 w-5 text-indigo-600"/>
                                </div>
                            </div>
                        ))}
                        
                        <button type="button" onClick={addOption} className="mt-2 text-indigo-500 font-semibold border border-indigo-500 rounded-lg px-4 py-2 hover:bg-indigo-50">
                            + Add More option
                        </button>
                    </div>

                    <div className="text-right">
                        <button type="submit" className="bg-indigo-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-600">
                            Ask Question
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreatePoll;
