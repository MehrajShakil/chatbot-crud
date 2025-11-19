# 🎓 AI-Powered BCS Exam Preparation

An intelligent chatbot for **Bangladesh Civil Service (BCS)** exam preparation with AI-powered Q&A and interactive practice quizzes. Built with Next.js, TypeScript, and a curated General Knowledge database.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

### 🤖 Intelligent Q&A
- Ask any BCS General Knowledge question
- AI-powered answer matching with confidence scoring
- Covers multiple topics: History, Geography, Constitution, Economy, Culture
- Context-aware responses with topic classification

### 📝 Interactive Quiz Mode
- Multiple choice questions (MCQ)
- Instant feedback with explanations
- Random question selection
- Topic-based quizzes

### 📊 Progress Tracking
- Real-time performance monitoring
- Overall score calculation
- Topic-wise performance breakdown
- Quiz history tracking
- Local storage persistence

### 🎯 BCS Topics Covered
- **Bangladesh History** - Liberation War, Language Movement, Independence
- **Geography** - Divisions, Rivers, Area, Borders
- **Constitution & Governance** - Fundamental principles, Government structure
- **Economy** - Currency, Exports, Development
- **International Affairs** - UN membership, Foreign relations
- **Culture & Literature** - National symbols, Literature, Heritage

## 🚀 Getting Started

### Prerequisites
- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/MehrajShakil/chatbot-crud.git
   cd chatbot-crud
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

### Ask Questions
Simply type any BCS-related question in the chat:
- "When did Bangladesh gain independence?"
- "What is the capital of Bangladesh?"
- "Who wrote the national anthem?"

The AI will find the best matching answer from the knowledge base and show you the confidence level.

### Start a Quiz
Type `quiz` or `start quiz` to begin a practice session:
1. Answer multiple choice questions
2. Get instant feedback
3. Read explanations for correct answers
4. Track your progress in real-time

### Track Progress
View your performance in the sidebar:
- Total questions answered
- Correct answer count
- Overall score percentage
- Topic-wise performance

## 📁 Project Structure

```
chatbot-crud/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main application with AI Q&A and quiz
│   └── globals.css         # Global styles and animations
├── components/
│   ├── ChatMessage.tsx     # Message display with confidence
│   ├── ChatInput.tsx       # Question input
│   ├── ChatList.tsx        # Message list container
│   ├── QuizCard.tsx        # Quiz MCQ component
│   └── ProgressTracker.tsx # Performance tracking
├── data/
│   └── bcsKnowledge.ts     # BCS GK database
├── utils/
│   ├── aiEngine.ts         # Intelligent answer matching
│   ├── quizEngine.ts       # Quiz management
│   └── storage.ts          # Local storage utilities
└── types/
    └── index.ts            # TypeScript definitions
```

## 🧠 How It Works

### AI Answer Matching
The intelligent engine uses:
- **Keyword extraction** - Identifies important terms in questions
- **Similarity scoring** - Compares user questions with knowledge base
- **Confidence calculation** - Provides reliability score (0-100%)
- **Fallback responses** - Helpful suggestions when confidence is low

### Quiz System
- Random question selection from curated database
- MCQ with 4 options
- Immediate answer validation
- Detailed explanations
- Progress tracking with local storage

## 🎨 Customization

### Add More Questions
Edit `data/bcsKnowledge.ts` to add new Q&A pairs or quiz questions:

```typescript
{
  id: 'new1',
  topic: 'Your Topic',
  question: 'Your question?',
  answer: 'Your detailed answer',
  keywords: ['keyword1', 'keyword2'],
}
```

### Modify Topics
Update the knowledge base with new topics or expand existing ones.

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **Data Storage**: Browser Local Storage
- **AI Engine**: Custom pattern matching algorithm
- **Linting**: ESLint

## 📚 Learning Objectives

Perfect for learning:
1. **Next.js & React** - Modern web development
2. **TypeScript** - Type-safe programming
3. **AI Concepts** - Pattern matching, confidence scoring
4. **Data Structures** - Knowledge base design
5. **State Management** - Complex application state
6. **Local Storage** - Browser data persistence

## 🎯 Future Enhancements

- [ ] More BCS topics (Science, Math, English)
- [ ] Timed quiz mode
- [ ] Leaderboard system
- [ ] Export quiz results
- [ ] Mobile app version
- [ ] Backend integration for multi-device sync
- [ ] User authentication
- [ ] Admin panel for adding questions

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Add more BCS questions
- Improve AI matching algorithm
- Add new features
- Fix bugs
- Improve documentation

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

Built to help BCS aspirants prepare for the Bangladesh Civil Service examination with modern technology and intelligent learning tools.

---

**Good luck with your BCS preparation! 🎓📚**
