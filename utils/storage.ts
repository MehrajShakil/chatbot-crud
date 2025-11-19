import { Message } from '@/types';

const STORAGE_KEY = 'chatbot-messages';

// Save messages to local storage
export const saveMessages = (messages: Message[]): void => {
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    }
};

// Load messages from local storage
export const loadMessages = (): Message[] => {
    if (typeof window !== 'undefined') {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (error) {
                console.error('Error parsing stored messages:', error);
                return [];
            }
        }
    }
    return [];
};

// Generate unique ID
export const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
