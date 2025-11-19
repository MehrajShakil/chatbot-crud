'use client';

import { useState, FormEvent, KeyboardEvent } from 'react';

interface ChatInputProps {
    onSendMessage: (text: string, sender: 'user' | 'bot') => void;
}

export default function ChatInput({ onSendMessage }: ChatInputProps) {
    const [message, setMessage] = useState('');
    const [sender, setSender] = useState<'user' | 'bot'>('user');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message.trim(), sender);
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
                        placeholder="Type your message... (Press Enter to send)"
                        className="w-full bg-gray-700/50 text-white rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-200"
                        rows={2}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <select
                        value={sender}
                        onChange={(e) => setSender(e.target.value as 'user' | 'bot')}
                        className="bg-gray-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="user">👤 User</option>
                        <option value="bot">🤖 Bot</option>
                    </select>

                    <button
                        type="submit"
                        disabled={!message.trim()}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white rounded-lg px-6 py-2 font-medium transition-all duration-200 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                    >
                        Send
                    </button>
                </div>
            </div>
        </form>
    );
}
