import { KnowledgeItem, QuizQuestion } from '@/types';

// BCS General Knowledge Database
export const bcsKnowledge: KnowledgeItem[] = [
    // Bangladesh History & Liberation War
    {
        id: 'bh1',
        topic: 'Bangladesh History',
        question: 'When did Bangladesh gain independence?',
        answer: 'Bangladesh gained independence on March 26, 1971, after a nine-month liberation war against Pakistan. Victory Day is celebrated on December 16, 1971.',
        keywords: ['independence', '1971', 'liberation', 'march 26', 'victory day', 'december 16'],
        relatedQuestions: ['Who is the father of the nation?', 'What is the national anthem?']
    },
    {
        id: 'bh2',
        topic: 'Bangladesh History',
        question: 'Who is the father of the nation of Bangladesh?',
        answer: 'Bangabandhu Sheikh Mujibur Rahman is the father of the nation of Bangladesh. He led the independence movement and declared independence on March 26, 1971.',
        keywords: ['father of nation', 'bangabandhu', 'sheikh mujibur rahman', 'mujib'],
    },
    {
        id: 'bh3',
        topic: 'Bangladesh History',
        question: 'What is the national anthem of Bangladesh?',
        answer: 'The national anthem of Bangladesh is "Amar Sonar Bangla" (My Golden Bengal), written by Rabindranath Tagore. The first 10 lines are used as the national anthem.',
        keywords: ['national anthem', 'amar sonar bangla', 'rabindranath tagore', 'golden bengal'],
    },
    {
        id: 'bh4',
        topic: 'Bangladesh History',
        question: 'When was the Language Movement?',
        answer: 'The Language Movement (Bhasha Andolon) took place in 1952. On February 21, 1952, students protested for Bengali to be recognized as a state language. This day is now International Mother Language Day.',
        keywords: ['language movement', '1952', 'february 21', 'bhasha andolon', 'ekushey'],
    },

    // Geography of Bangladesh
    {
        id: 'bg1',
        topic: 'Geography',
        question: 'What is the capital of Bangladesh?',
        answer: 'The capital of Bangladesh is Dhaka. It is the largest city and the political, economic, and cultural center of the country.',
        keywords: ['capital', 'dhaka', 'city'],
    },
    {
        id: 'bg2',
        topic: 'Geography',
        question: 'How many divisions are there in Bangladesh?',
        answer: 'Bangladesh has 8 administrative divisions: Dhaka, Chittagong, Rajshahi, Khulna, Barisal, Sylhet, Rangpur, and Mymensingh.',
        keywords: ['divisions', '8 divisions', 'administrative', 'dhaka', 'chittagong', 'rajshahi'],
    },
    {
        id: 'bg3',
        topic: 'Geography',
        question: 'What is the longest river in Bangladesh?',
        answer: 'The Brahmaputra (known as Jamuna in Bangladesh) is the longest river in Bangladesh, with a length of about 276 km within the country. The Padma and Meghna are also major rivers.',
        keywords: ['longest river', 'brahmaputra', 'jamuna', 'padma', 'meghna'],
    },
    {
        id: 'bg4',
        topic: 'Geography',
        question: 'What is the area of Bangladesh?',
        answer: 'The total area of Bangladesh is approximately 147,570 square kilometers (56,977 square miles), making it one of the most densely populated countries in the world.',
        keywords: ['area', 'size', '147570', 'square kilometers'],
    },

    // Constitution & Governance
    {
        id: 'bc1',
        topic: 'Constitution',
        question: 'When was the Constitution of Bangladesh adopted?',
        answer: 'The Constitution of Bangladesh was adopted on November 4, 1972. It came into effect on December 16, 1972, the first anniversary of victory day.',
        keywords: ['constitution', '1972', 'november 4', 'adopted'],
    },
    {
        id: 'bc2',
        topic: 'Constitution',
        question: 'What are the fundamental principles of the Constitution?',
        answer: 'The four fundamental principles of the Bangladesh Constitution are: Nationalism, Socialism, Democracy, and Secularism.',
        keywords: ['fundamental principles', 'nationalism', 'socialism', 'democracy', 'secularism'],
    },
    {
        id: 'bc3',
        topic: 'Constitution',
        question: 'Who is the head of state in Bangladesh?',
        answer: 'The President is the head of state in Bangladesh. The President is elected by the Parliament for a five-year term.',
        keywords: ['head of state', 'president', 'parliament'],
    },

    // Economy
    {
        id: 'be1',
        topic: 'Economy',
        question: 'What is the currency of Bangladesh?',
        answer: 'The currency of Bangladesh is the Bangladeshi Taka (BDT), symbolized as ৳. It is issued by Bangladesh Bank, the central bank.',
        keywords: ['currency', 'taka', 'bdt', 'bangladesh bank'],
    },
    {
        id: 'be2',
        topic: 'Economy',
        question: 'What are the main exports of Bangladesh?',
        answer: 'The main exports of Bangladesh are ready-made garments (RMG), textiles, jute and jute products, leather goods, and frozen fish. The RMG sector is the largest export earner.',
        keywords: ['exports', 'garments', 'rmg', 'textiles', 'jute'],
    },

    // International Affairs
    {
        id: 'bi1',
        topic: 'International Affairs',
        question: 'When did Bangladesh join the United Nations?',
        answer: 'Bangladesh became a member of the United Nations on September 17, 1974, as the 136th member state.',
        keywords: ['united nations', 'un', '1974', 'september 17', 'member'],
    },
    {
        id: 'bi2',
        topic: 'International Affairs',
        question: 'Which countries border Bangladesh?',
        answer: 'Bangladesh shares borders with India on the west, north, and east, and Myanmar (Burma) on the southeast. The Bay of Bengal is to the south.',
        keywords: ['borders', 'india', 'myanmar', 'burma', 'bay of bengal'],
    },

    // Science & Technology
    {
        id: 'bs1',
        topic: 'Science & Technology',
        question: 'Who is the first Bangladeshi to go to space?',
        answer: 'There has been no Bangladeshi astronaut yet. However, Bangladesh launched its first satellite, Bangabandhu Satellite-1, on May 11, 2018.',
        keywords: ['space', 'astronaut', 'satellite', 'bangabandhu satellite'],
    },

    // Culture & Literature
    {
        id: 'bl1',
        topic: 'Culture & Literature',
        question: 'Who wrote the national anthem of Bangladesh?',
        answer: 'Rabindranath Tagore wrote "Amar Sonar Bangla", which became the national anthem of Bangladesh. Tagore was a Nobel Prize-winning Bengali poet.',
        keywords: ['national anthem', 'rabindranath tagore', 'amar sonar bangla', 'poet', 'nobel'],
    },
    {
        id: 'bl2',
        topic: 'Culture & Literature',
        question: 'What is the national flower of Bangladesh?',
        answer: 'The national flower of Bangladesh is the Shapla (water lily). The national fruit is jackfruit, and the national bird is the magpie robin (doyel).',
        keywords: ['national flower', 'shapla', 'water lily', 'jackfruit', 'doyel'],
    },
];

// Quiz Questions Database
export const quizQuestions: QuizQuestion[] = [
    {
        id: 'q1',
        topic: 'Bangladesh History',
        question: 'When did Bangladesh gain independence?',
        options: ['March 26, 1971', 'December 16, 1971', 'March 26, 1952', 'February 21, 1952'],
        correctAnswer: 0,
        explanation: 'Bangladesh declared independence on March 26, 1971. Victory Day is celebrated on December 16, 1971.',
    },
    {
        id: 'q2',
        topic: 'Bangladesh History',
        question: 'Who is known as the Father of the Nation?',
        options: ['Ziaur Rahman', 'Sheikh Mujibur Rahman', 'Hussain Muhammad Ershad', 'Khondaker Mostaq Ahmad'],
        correctAnswer: 1,
        explanation: 'Bangabandhu Sheikh Mujibur Rahman is the Father of the Nation of Bangladesh.',
    },
    {
        id: 'q3',
        topic: 'Geography',
        question: 'How many divisions are in Bangladesh?',
        options: ['6', '7', '8', '9'],
        correctAnswer: 2,
        explanation: 'Bangladesh has 8 administrative divisions: Dhaka, Chittagong, Rajshahi, Khulna, Barisal, Sylhet, Rangpur, and Mymensingh.',
    },
    {
        id: 'q4',
        topic: 'Constitution',
        question: 'When was the Constitution of Bangladesh adopted?',
        options: ['November 4, 1972', 'December 16, 1972', 'March 26, 1973', 'February 21, 1972'],
        correctAnswer: 0,
        explanation: 'The Constitution was adopted on November 4, 1972, and came into effect on December 16, 1972.',
    },
    {
        id: 'q5',
        topic: 'Economy',
        question: 'What is the currency of Bangladesh?',
        options: ['Rupee', 'Taka', 'Kyat', 'Ringgit'],
        correctAnswer: 1,
        explanation: 'The currency of Bangladesh is the Bangladeshi Taka (BDT).',
    },
    {
        id: 'q6',
        topic: 'International Affairs',
        question: 'When did Bangladesh join the United Nations?',
        options: ['1971', '1972', '1973', '1974'],
        correctAnswer: 3,
        explanation: 'Bangladesh joined the United Nations on September 17, 1974.',
    },
    {
        id: 'q7',
        topic: 'Culture & Literature',
        question: 'Who wrote the national anthem of Bangladesh?',
        options: ['Kazi Nazrul Islam', 'Rabindranath Tagore', 'Michael Madhusudan Dutt', 'Jasimuddin'],
        correctAnswer: 1,
        explanation: 'Rabindranath Tagore wrote "Amar Sonar Bangla", the national anthem of Bangladesh.',
    },
    {
        id: 'q8',
        topic: 'Bangladesh History',
        question: 'What year did the Language Movement take place?',
        options: ['1947', '1952', '1969', '1971'],
        correctAnswer: 1,
        explanation: 'The Language Movement (Bhasha Andolon) took place in 1952, with the historic protest on February 21.',
    },
];

// Get all unique topics
export const getTopics = (): string[] => {
    const topics = new Set(bcsKnowledge.map(item => item.topic));
    return Array.from(topics);
};

// Get knowledge by topic
export const getKnowledgeByTopic = (topic: string): KnowledgeItem[] => {
    return bcsKnowledge.filter(item => item.topic === topic);
};

// Get quiz questions by topic
export const getQuizByTopic = (topic: string): QuizQuestion[] => {
    return quizQuestions.filter(q => q.topic === topic);
};
