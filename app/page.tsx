'use client';

import { useState, useEffect } from 'react';
import { Message, UserProgress, QuizQuestion } from '@/types';
import { loadMessages, saveMessages, generateId } from '@/utils/storage';
import { findAnswer, getGreeting, isQuizRequest } from '@/utils/aiEngine';
import { getRandomQuizQuestion, loadProgress, saveProgress, updateProgress, checkAnswer } from '@/utils/quizEngine';
import ChatList from '@/components/ChatList';
import ChatInput from '@/components/ChatInput';
import QuizCard from '@/components/QuizCard';
import ProgressTracker from '@/components/ProgressTracker';

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Quiz state
  const [quizMode, setQuizMode] = useState(false);
  const [currentQuiz, setCurrentQuiz] = useState<QuizQuestion | null>(null);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [askedQuestionIds, setAskedQuestionIds] = useState<string[]>([]);

  // Progress tracking
  const [progress, setProgress] = useState<UserProgress>({
    totalQuestions: 0,
    correctAnswers: 0,
    topicScores: {},
    quizHistory: []
  });

  // Load messages and progress on mount
  useEffect(() => {
    const stored = loadMessages();
    const storedProgress = loadProgress();

    // Add greeting message if no messages exist
    if (stored.length === 0) {
      const greetingMessage: Message = {
        id: generateId(),
        text: getGreeting(),
        timestamp: Date.now(),
        sender: 'bot',
        confidence: 100,
        topic: 'Welcome'
      };
      setMessages([greetingMessage]);
    } else {
      setMessages(stored);
    }

    setProgress(storedProgress);
    setIsLoaded(true);
  }, []);

  // Save messages whenever they change
  useEffect(() => {
    if (isLoaded) {
      saveMessages(messages);
    }
  }, [messages, isLoaded]);

  // Save progress whenever it changes
  useEffect(() => {
    if (isLoaded) {
      saveProgress(progress);
    }
  }, [progress, isLoaded]);

  // Handle user message
  const handleSendMessage = (text: string, sender: 'user' | 'bot') => {
    // Add user message
    const userMessage: Message = {
      id: generateId(),
      text,
      timestamp: Date.now(),
      sender: 'user',
    };
    setMessages((prev) => [...prev, userMessage]);

    // Check if user wants to start a quiz
    if (isQuizRequest(text)) {
      startQuiz();
      return;
    }

    // Get AI response
    setTimeout(() => {
      const aiResponse = findAnswer(text);
      const botMessage: Message = {
        id: generateId(),
        text: aiResponse.answer,
        timestamp: Date.now(),
        sender: 'bot',
        confidence: aiResponse.confidence,
        topic: aiResponse.topic
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  // Start quiz mode
  const startQuiz = () => {
    const question = getRandomQuizQuestion(askedQuestionIds);
    if (question) {
      setCurrentQuiz(question);
      setQuizMode(true);
      setShowQuizResult(false);

      // Add bot message
      const botMessage: Message = {
        id: generateId(),
        text: "🎯 Great! Let's test your knowledge. Answer the question below:",
        timestamp: Date.now(),
        sender: 'bot',
        topic: 'Quiz'
      };
      setMessages((prev) => [...prev, botMessage]);
    } else {
      const botMessage: Message = {
        id: generateId(),
        text: "You've completed all available quiz questions! Great job! 🎉",
        timestamp: Date.now(),
        sender: 'bot',
        topic: 'Quiz'
      };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  // Handle quiz answer
  const handleQuizAnswer = (selectedOption: number) => {
    if (!currentQuiz || showQuizResult) return;

    setShowQuizResult(true);

    // Update progress
    const isCorrect = checkAnswer(currentQuiz, selectedOption);
    const newProgress = updateProgress(
      progress,
      currentQuiz.id,
      currentQuiz.topic,
      selectedOption,
      currentQuiz.correctAnswer
    );
    setProgress(newProgress);

    // Add question to asked list
    setAskedQuestionIds((prev) => [...prev, currentQuiz.id]);
  };

  // Handle next quiz question
  const handleNextQuiz = () => {
    const question = getRandomQuizQuestion(askedQuestionIds);
    if (question) {
      setCurrentQuiz(question);
      setShowQuizResult(false);
    } else {
      // No more questions
      setQuizMode(false);
      setCurrentQuiz(null);

      const botMessage: Message = {
        id: generateId(),
        text: "🎉 Quiz completed! You've answered all available questions. Type 'quiz' to start over or ask me any BCS question!",
        timestamp: Date.now(),
        sender: 'bot',
        topic: 'Quiz'
      };
      setMessages((prev) => [...prev, botMessage]);
    }
  };

  // Exit quiz mode
  const exitQuiz = () => {
    setQuizMode(false);
    setCurrentQuiz(null);
    setShowQuizResult(false);

    const botMessage: Message = {
      id: generateId(),
      text: "Quiz mode exited. Feel free to ask me any BCS question or type 'quiz' to start again!",
      timestamp: Date.now(),
      sender: 'bot',
      topic: 'General'
    };
    setMessages((prev) => [...prev, botMessage]);
  };

  // Update message (not needed for BCS bot, but keeping for compatibility)
  const handleUpdateMessage = (id: string, text: string) => {
    setMessages((prev) =>
      prev.map((msg) => (msg.id === id ? { ...msg, text } : msg))
    );
  };

  // Delete message
  const handleDeleteMessage = (id: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  // Clear all messages
  const handleClearAll = () => {
    const greetingMessage: Message = {
      id: generateId(),
      text: getGreeting(),
      timestamp: Date.now(),
      sender: 'bot',
      confidence: 100,
      topic: 'Welcome'
    };
    setMessages([greetingMessage]);
    setShowClearConfirm(false);
    setQuizMode(false);
    setCurrentQuiz(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-green-900 via-blue-900 to-purple-900">
      {/* Header */}
      <header className="bg-gray-800/50 backdrop-blur-lg border-b border-gray-700 p-4 shadow-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              🎓 AI-Powered BCS Exam Preparation
            </h1>
            <p className="text-sm text-gray-400">Bangladesh Civil Service General Knowledge</p>
          </div>
          <div className="flex gap-3">
            {quizMode && (
              <button
                onClick={exitQuiz}
                className="px-4 py-2 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 rounded-lg transition-colors text-sm font-medium border border-yellow-500/30"
              >
                Exit Quiz
              </button>
            )}
            {messages.length > 1 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors text-sm font-medium border border-red-500/30"
              >
                Clear Chat
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden flex gap-4 p-4 max-w-7xl mx-auto w-full">
        {/* Main Chat/Quiz Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {quizMode && currentQuiz ? (
            <div className="flex-1 overflow-y-auto p-6 flex items-center justify-center">
              <QuizCard
                question={currentQuiz}
                onAnswer={handleQuizAnswer}
                onNext={handleNextQuiz}
                showResult={showQuizResult}
              />
            </div>
          ) : (
            <ChatList
              messages={messages}
              onUpdateMessage={handleUpdateMessage}
              onDeleteMessage={handleDeleteMessage}
            />
          )}

          {/* Input Area - Hide in quiz mode when showing result */}
          {!(quizMode && showQuizResult) && (
            <ChatInput onSendMessage={handleSendMessage} />
          )}
        </div>

        {/* Progress Sidebar */}
        <div className="w-80 overflow-y-auto">
          <ProgressTracker progress={progress} />
        </div>
      </div>

      {/* Clear Confirmation Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="bg-gray-800 rounded-2xl p-6 max-w-md mx-4 shadow-2xl border border-gray-700 animate-slideIn">
            <h3 className="text-xl font-bold text-white mb-3">Clear Chat History?</h3>
            <p className="text-gray-300 mb-6">
              This will clear all chat messages but keep your quiz progress. Continue?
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
                Clear Chat
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
