'use client';

import { QuizQuestion } from '@/types';
import { useState } from 'react';

interface QuizCardProps {
    question: QuizQuestion;
    onAnswer: (selectedOption: number) => void;
    onNext: () => void;
    showResult: boolean;
}

export default function QuizCard({ question, onAnswer, onNext, showResult }: QuizCardProps) {
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    const handleOptionClick = (index: number) => {
        if (showResult) return; // Don't allow changing answer after submission

        setSelectedOption(index);
        onAnswer(index);
    };

    const getOptionClass = (index: number) => {
        const baseClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ";

        if (!showResult) {
            // Before answer submission
            if (selectedOption === index) {
                return baseClass + "border-blue-500 bg-blue-500/20 text-white";
            }
            return baseClass + "border-gray-600 bg-gray-700/50 text-gray-200 hover:border-blue-400 hover:bg-gray-700";
        }

        // After answer submission
        if (index === question.correctAnswer) {
            return baseClass + "border-green-500 bg-green-500/20 text-white";
        }
        if (selectedOption === index && index !== question.correctAnswer) {
            return baseClass + "border-red-500 bg-red-500/20 text-white";
        }
        return baseClass + "border-gray-600 bg-gray-700/30 text-gray-400";
    };

    const getOptionIcon = (index: number) => {
        if (!showResult) return null;

        if (index === question.correctAnswer) {
            return <span className="text-green-400">✓</span>;
        }
        if (selectedOption === index && index !== question.correctAnswer) {
            return <span className="text-red-400">✗</span>;
        }
        return null;
    };

    return (
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-2xl p-6 border border-gray-700 shadow-xl max-w-2xl mx-auto">
            {/* Topic Badge */}
            <div className="mb-4">
                <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium border border-blue-500/30">
                    {question.topic}
                </span>
            </div>

            {/* Question */}
            <h3 className="text-xl font-bold text-white mb-6">{question.question}</h3>

            {/* Options */}
            <div className="space-y-3 mb-6">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleOptionClick(index)}
                        className={getOptionClass(index)}
                        disabled={showResult}
                    >
                        <div className="flex items-center justify-between">
                            <span className="flex-1">{option}</span>
                            {getOptionIcon(index)}
                        </div>
                    </button>
                ))}
            </div>

            {/* Explanation (shown after answer) */}
            {showResult && (
                <div className="mb-6 p-4 bg-gray-700/50 rounded-lg border border-gray-600">
                    <h4 className="font-semibold text-blue-300 mb-2">📖 Explanation:</h4>
                    <p className="text-gray-300 text-sm">{question.explanation}</p>
                </div>
            )}

            {/* Next Button */}
            {showResult && (
                <button
                    onClick={onNext}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-medium py-3 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                    Next Question →
                </button>
            )}
        </div>
    );
}
