export interface KnowledgeItem {
  id: string;
  topic: string;
  question: string;
  answer: string;
  keywords: string[];
  relatedQuestions?: string[];
}

export interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface UserProgress {
  totalQuestions: number;
  correctAnswers: number;
  topicScores: { [topic: string]: { correct: number; total: number } };
  quizHistory: QuizAttempt[];
}

export interface QuizAttempt {
  questionId: string;
  userAnswer: number;
  correctAnswer: number;
  timestamp: number;
}

export interface AIResponse {
  answer: string;
  confidence: number;
  topic: string;
  source: string;
}

export interface Message {
  id: string;
  text: string;
  timestamp: number;
  sender: 'user' | 'bot';
  confidence?: number;
  topic?: string;
}
