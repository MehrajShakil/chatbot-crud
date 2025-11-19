'use client';

import { Message } from '@/types';
import ChatMessage from './ChatMessage';
import { useEffect, useRef } from 'react';

interface ChatListProps {
    messages: Message[];
    onUpdateMessage: (id: string, text: string) => void;
    onDeleteMessage: (id: string) => void;
}

export default function ChatList({ messages, onUpdateMessage, onDeleteMessage }: ChatListProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    if (messages.length === 0) {
        return (
            <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center">
                    <div className="text-6xl mb-4">💬</div>
                    <h2 className="text-2xl font-bold text-white mb-2">No messages yet</h2>
                    <p className="text-gray-400">Start a conversation by sending a message below!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto p-6 space-y-2">
            <div className="max-w-4xl mx-auto">
                {messages.map((message) => (
                    <ChatMessage
                        key={message.id}
                        message={message}
                        onUpdate={onUpdateMessage}
                        onDelete={onDeleteMessage}
                    />
                ))}
                <div ref={messagesEndRef} />
            </div>
        </div>
    );
}
