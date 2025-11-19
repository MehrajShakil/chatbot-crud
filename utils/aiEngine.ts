import { bcsKnowledge } from '@/data/bcsKnowledge';
import { AIResponse } from '@/types';

// Calculate similarity between two strings (simple keyword matching)
function calculateSimilarity(str1: string, str2: string): number {
    const words1 = str1.toLowerCase().split(/\s+/);
    const words2 = str2.toLowerCase().split(/\s+/);

    let matches = 0;
    words1.forEach(word => {
        if (words2.includes(word) && word.length > 2) {
            matches++;
        }
    });

    return matches / Math.max(words1.length, words2.length);
}

// Find best matching answer for a question
export function findAnswer(userQuestion: string): AIResponse {
    const normalizedQuestion = userQuestion.toLowerCase().trim();

    let bestMatch = {
        item: bcsKnowledge[0],
        score: 0
    };

    // Search through knowledge base
    bcsKnowledge.forEach(item => {
        let score = 0;

        // Check question similarity
        const questionSimilarity = calculateSimilarity(normalizedQuestion, item.question);
        score += questionSimilarity * 3;

        // Check keyword matches
        item.keywords.forEach(keyword => {
            if (normalizedQuestion.includes(keyword.toLowerCase())) {
                score += 1;
            }
        });

        // Update best match
        if (score > bestMatch.score) {
            bestMatch = { item, score };
        }
    });

    // Calculate confidence (0-100)
    const confidence = Math.min(Math.round(bestMatch.score * 20), 100);

    // If confidence is too low, return a helpful message
    if (confidence < 30) {
        return {
            answer: "I'm not sure about that specific question. Could you try rephrasing it or ask about:\n\n" +
                "• Bangladesh History & Liberation War\n" +
                "• Geography of Bangladesh\n" +
                "• Constitution & Governance\n" +
                "• Economy & Development\n" +
                "• International Affairs\n" +
                "• Culture & Literature\n\n" +
                "Or type 'quiz' to start a practice quiz!",
            confidence,
            topic: 'General',
            source: 'AI Assistant'
        };
    }

    return {
        answer: bestMatch.item.answer,
        confidence,
        topic: bestMatch.item.topic,
        source: 'BCS Knowledge Base'
    };
}

// Get a greeting message
export function getGreeting(): string {
    return "🎓 Welcome to BCS Exam Preparation!\n\n" +
        "I'm here to help you prepare for the Bangladesh Civil Service exam. You can:\n\n" +
        "• Ask me any question about BCS General Knowledge\n" +
        "• Type 'quiz' to start a practice quiz\n" +
        "• Ask about specific topics like history, geography, constitution, etc.\n\n" +
        "What would you like to know?";
}

// Check if user wants to start a quiz
export function isQuizRequest(message: string): boolean {
    const normalized = message.toLowerCase().trim();
    return normalized === 'quiz' ||
        normalized === 'start quiz' ||
        normalized.includes('take quiz') ||
        normalized.includes('practice quiz');
}
