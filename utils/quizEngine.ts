import { quizQuestions } from '@/data/bcsKnowledge';
import { QuizQuestion, UserProgress } from '@/types';

// Get a random quiz question
export function getRandomQuizQuestion(excludeIds: string[] = []): QuizQuestion | null {
    const availableQuestions = quizQuestions.filter(q => !excludeIds.includes(q.id));

    if (availableQuestions.length === 0) {
        return null;
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    return availableQuestions[randomIndex];
}

// Get quiz questions by topic
export function getQuizQuestionsByTopic(topic: string, count: number = 5): QuizQuestion[] {
    const topicQuestions = quizQuestions.filter(q => q.topic === topic);

    // Shuffle and return requested count
    const shuffled = topicQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

// Check if answer is correct
export function checkAnswer(question: QuizQuestion, userAnswer: number): boolean {
    return question.correctAnswer === userAnswer;
}

// Calculate score percentage
export function calculateScore(correct: number, total: number): number {
    if (total === 0) return 0;
    return Math.round((correct / total) * 100);
}

// Load user progress from local storage
export function loadProgress(): UserProgress {
    if (typeof window === 'undefined') {
        return getDefaultProgress();
    }

    const stored = localStorage.getItem('bcs-progress');
    if (stored) {
        try {
            return JSON.parse(stored);
        } catch (error) {
            console.error('Error loading progress:', error);
            return getDefaultProgress();
        }
    }

    return getDefaultProgress();
}

// Save user progress to local storage
export function saveProgress(progress: UserProgress): void {
    if (typeof window !== 'undefined') {
        localStorage.setItem('bcs-progress', JSON.stringify(progress));
    }
}

// Get default progress object
function getDefaultProgress(): UserProgress {
    return {
        totalQuestions: 0,
        correctAnswers: 0,
        topicScores: {},
        quizHistory: []
    };
}

// Update progress with new quiz attempt
export function updateProgress(
    progress: UserProgress,
    questionId: string,
    topic: string,
    userAnswer: number,
    correctAnswer: number
): UserProgress {
    const isCorrect = userAnswer === correctAnswer;

    const newProgress: UserProgress = {
        totalQuestions: progress.totalQuestions + 1,
        correctAnswers: progress.correctAnswers + (isCorrect ? 1 : 0),
        topicScores: { ...progress.topicScores },
        quizHistory: [
            ...progress.quizHistory,
            {
                questionId,
                userAnswer,
                correctAnswer,
                timestamp: Date.now()
            }
        ]
    };

    // Update topic scores
    if (!newProgress.topicScores[topic]) {
        newProgress.topicScores[topic] = { correct: 0, total: 0 };
    }

    newProgress.topicScores[topic].total += 1;
    if (isCorrect) {
        newProgress.topicScores[topic].correct += 1;
    }

    return newProgress;
}

// Get performance summary
export function getPerformanceSummary(progress: UserProgress): string {
    if (progress.totalQuestions === 0) {
        return "You haven't answered any questions yet. Start a quiz to begin!";
    }

    const score = calculateScore(progress.correctAnswers, progress.totalQuestions);

    let summary = `📊 Your Performance:\n\n`;
    summary += `Total Questions: ${progress.totalQuestions}\n`;
    summary += `Correct Answers: ${progress.correctAnswers}\n`;
    summary += `Overall Score: ${score}%\n\n`;

    if (Object.keys(progress.topicScores).length > 0) {
        summary += `Topic-wise Performance:\n`;
        Object.entries(progress.topicScores).forEach(([topic, scores]) => {
            const topicScore = calculateScore(scores.correct, scores.total);
            summary += `• ${topic}: ${topicScore}% (${scores.correct}/${scores.total})\n`;
        });
    }

    return summary;
}
