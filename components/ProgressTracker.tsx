'use client';

import { UserProgress } from '@/types';
import { calculateScore } from '@/utils/quizEngine';

interface ProgressTrackerProps {
    progress: UserProgress;
}

export default function ProgressTracker({ progress }: ProgressTrackerProps) {
    const overallScore = calculateScore(progress.correctAnswers, progress.totalQuestions);

    if (progress.totalQuestions === 0) {
        return null;
    }

    return (
        <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl p-4 border border-gray-700 shadow-lg">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
                📊 Your Progress
            </h3>

            {/* Overall Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-blue-400">{progress.totalQuestions}</div>
                    <div className="text-xs text-gray-400">Questions</div>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-green-400">{progress.correctAnswers}</div>
                    <div className="text-xs text-gray-400">Correct</div>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-purple-400">{overallScore}%</div>
                    <div className="text-xs text-gray-400">Score</div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>Overall Progress</span>
                    <span>{overallScore}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${overallScore}%` }}
                    />
                </div>
            </div>

            {/* Topic Scores */}
            {Object.keys(progress.topicScores).length > 0 && (
                <div>
                    <h4 className="text-sm font-semibold text-gray-300 mb-2">Topic Performance</h4>
                    <div className="space-y-2">
                        {Object.entries(progress.topicScores).map(([topic, scores]) => {
                            const topicScore = calculateScore(scores.correct, scores.total);
                            return (
                                <div key={topic} className="bg-gray-700/30 rounded-lg p-2">
                                    <div className="flex justify-between text-xs mb-1">
                                        <span className="text-gray-300">{topic}</span>
                                        <span className="text-gray-400">{scores.correct}/{scores.total}</span>
                                    </div>
                                    <div className="w-full bg-gray-600 rounded-full h-1.5">
                                        <div
                                            className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                                            style={{ width: `${topicScore}%` }}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}
        </div>
    );
}
