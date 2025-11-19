'use client';

import { useState, FormEvent, KeyboardEvent } from 'react';

interface ChatInputProps {
    onSendMessage: (text: string, sender: 'user' | 'bot') => void;
}

export default function ChatInput({ onSendMessage }: ChatInputProps) {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message.trim(), 'user');
            setMessage('');
        }
    };

    const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e as any);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="p-4 bg-gray-800/50 backdrop-blur-lg border-t border-gray-700">
            <div className="flex gap-3 items-end max-w-4xl mx-auto">
                <div className="flex-1">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask any BCS question or type 'quiz' to start a practice quiz..."
                        className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none transition-all duration-200"
                        rows={2}
                    />
                </div>

                <button
                    type="submit"
                    disabled={!message.trim()}
                    className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-lg px-6 py-2 font-medium transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl h-[52px]"
                >
                    Send
                </button>
            </div>
        </form>
    );
}
