// Message type definition
export interface Message {
  id: string;
  text: string;
  timestamp: number;
  sender: 'user' | 'bot';
}

// CRUD operation types
export type MessageAction = 
  | { type: 'ADD'; payload: Message }
  | { type: 'UPDATE'; payload: { id: string; text: string } }
  | { type: 'DELETE'; payload: string };
