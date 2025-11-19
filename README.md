# 💬 Chatbot CRUD Application

A beginner-friendly chatbot application built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. This project demonstrates full CRUD (Create, Read, Update, Delete) operations with local storage persistence.

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)

## ✨ Features

- **Create**: Add new messages as either user or bot
- **Read**: View all messages in a beautiful chat interface
- **Update**: Edit existing messages inline with a simple click
- **Delete**: Remove individual messages or clear all at once
- **Persistent Storage**: Messages are saved to browser local storage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Dark theme with gradient backgrounds and smooth animations
- **Type-Safe**: Built with TypeScript for better code quality

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 18 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Navigate to the project directory:**
   ```bash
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

## 📁 Project Structure

```
chatbot-crud/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main chat interface with CRUD logic
│   └── globals.css         # Global styles and animations
├── components/
│   ├── ChatMessage.tsx     # Individual message component
│   ├── ChatInput.tsx       # Message input form
│   └── ChatList.tsx        # Message list container
├── types/
│   └── index.ts            # TypeScript type definitions
├── utils/
│   └── storage.ts          # Local storage utilities
└── public/                 # Static assets
```

## 🎯 Learning Objectives

This project is perfect for beginners learning:

1. **React Fundamentals**
   - Component composition
   - Props and state management
   - useEffect and useRef hooks

2. **CRUD Operations**
   - Creating new data
   - Reading/displaying data
   - Updating existing data
   - Deleting data

3. **Local Storage**
   - Saving data to browser storage
   - Loading data on app initialization
   - Type-safe storage operations

4. **TypeScript**
   - Interface definitions
   - Type safety
   - Generic types

5. **Modern CSS**
   - Tailwind CSS utility classes
   - Responsive design
   - Animations and transitions

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: Browser Local Storage
- **Linting**: ESLint

## 📝 How to Use

1. **Add a Message**: Type your message in the input box, select sender type (User/Bot), and click "Send"
2. **Edit a Message**: Click the ✏️ icon on any message to edit it inline
3. **Delete a Message**: Click the 🗑️ icon to delete a specific message
4. **Clear All**: Click "Clear All" button in the header to delete all messages

## 🎨 Customization

### Change Colors
Edit the CSS variables in `app/globals.css`:
```css
:root {
  --primary: #3b82f6;    /* Blue */
  --secondary: #8b5cf6;  /* Purple */
}
```

### Add New Features
- Implement message search functionality
- Add message timestamps with date grouping
- Create message categories or tags
- Add export/import functionality

## 🤝 Contributing

This is a learning project! Feel free to:
- Fork the repository
- Create new features
- Fix bugs
- Improve documentation

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

Built as a beginner-friendly project to learn modern web development with Next.js and TypeScript.

---

**Happy Coding! 🚀**
