'use client';

import { useState, useEffect } from 'react';
import { Message } from '@/types';
import { loadMessages, saveMessages, generateId } from '@/utils/storage';
import ChatList from '@/components/ChatList';
import ChatInput from '@/components/ChatInput';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load messages from local storage on mount
  useEffect(() => {
    const stored = loadMessages();
    setMessages(stored);
    setIsLoaded(true);
  }, []);

  // Save messages to local storage whenever they change
  useEffect(() => {
    if (isLoaded) {
      saveMessages(messages);
    }
  }, [messages, isLoaded]);

  // CREATE: Add new message
  const handleSendMessage = (text: string, sender: 'user' | 'bot') => {
    const newMessage: Message = {
      id: generateId(),
      text,
      timestamp: Date.now(),
      sender,
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  // UPDATE: Edit existing message
  const handleUpdateMessage = (id: string, text: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, text } : msg))
    );
  };

  // DELETE: Remove message
  const handleDeleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  // Clear all messages
  const handleClearAll = () => {
    setMessages([]);
    setShowClearConfirm(false);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700 p-4 shadow-xl">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              💬 Chatbot CRUD
            </h1>
            <p className="text-sm text-gray-400">Create, Read, Update, Delete Messages</p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors text-sm font-medium border border-red-500/30"
            >
              Clear All
            </button>
          )}
        </div>
      </header>

      {/* Chat Messages */}
      <ChatList
        messages={messages}
        onUpdateMessage={handleUpdateMessage}
        onDeleteMessage={handleDeleteMessage}
      />

      {/* Input Area */}
      <ChatInput onSendMessage={handleSendMessage} />

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-md mx-4 shadow-2xl border border-gray-700 animate-slideIn">
            <h3 className="text-xl font-bold text-white mb-3">Clear All Messages?</h3>
            <p className="text-gray-300 mb-6">
              Are you sure you want to delete all messages? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAll}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors font-medium"
              >
                Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

