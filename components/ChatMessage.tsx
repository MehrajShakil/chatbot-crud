'use client';

import { Message } from '@/types';
import { useState } from 'react';

interface ChatMessageProps {
    message: Message;
    onUpdate: (id: string, text: string) => void;
    onDelete: (id: string) => void;
}

export default function ChatMessage({ message, onUpdate, onDelete }: ChatMessageProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(message.text);

    const handleSave = () => {
        if (editText.trim()) {
            onUpdate(message.id, editText.trim());
            setIsEditing(false);
        }
    };

    const handleCancel = () => {
        setEditText(message.text);
        setIsEditing(false);
    };

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this message?')) {
            onDelete(message.id);
        }
    };

    const formatTime = (timestamp: number) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4 animate-slideIn`}
        >
            <div
                className={`max-w-[70%] rounded-2xl px-4 py-3 shadow-lg transition-all duration-300 hover:shadow-xl ${message.sender === 'user'
                        ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                        : 'bg-gradient-to-br from-gray-700 to-gray-800 text-white'
                    }`}
            >
                {isEditing ? (
                    <div className="space-y-2">
                        <textarea
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="w-full bg-white/10 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                            rows={3}
                            autoFocus
                        />
                        <div className="flex gap-2">
                            <button
                                onClick={handleSave}
                                className="px-3 py-1 bg-green-500 hover:bg-green-600 rounded-lg text-sm font-medium transition-colors"
                            >
                                Save
                            </button>
                            <button
                                onClick={handleCancel}
                                className="px-3 py-1 bg-gray-500 hover:bg-gray-600 rounded-lg text-sm font-medium transition-colors"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <p className="text-sm mb-2 break-words">{message.text}</p>
                        <div className="flex items-center justify-between gap-3 text-xs opacity-70">
                            <span>{formatTime(message.timestamp)}</span>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="hover:opacity-100 transition-opacity"
                                    title="Edit message"
                                >
                                    ✏️
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="hover:opacity-100 transition-opacity"
                                    title="Delete message"
                                >
                                    🗑️
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
