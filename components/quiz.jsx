import React, { useState, useEffect } from 'react';
import { Brain, CheckCircle2, XCircle, SkipForward, RotateCw, Loader2 } from 'lucide-react';
import { geminiService } from '../services/geminiService';

const Quiz = () => {
  const [difficulty, setDifficulty] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const loadQuiz = async (selectedDifficulty) => {
    setDifficulty(selectedDifficulty);
    setIsLoading(true);
    try {
      const quizData = await geminiService.generateQuiz(selectedDifficulty);
      setQuestions(quizData);
      setCurrentQuestion(0);
      setScore(0);
      setQuizFinished(false);
    } catch (error) {
      console.error('Error loading quiz:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAnswer = (isCorrect) => {
    setShowResult(true);
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setDifficulty(null);
    setQuestions([]);
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizFinished(false);
  };

  if (!difficulty) {
    return React.createElement('div', { className: "max-w-2xl mx-auto space-y-8 animate-fadeIn" },
      React.createElement('div', { className: "text-center space-y-4" },
        React.createElement('div', { className: "w-16 h-16 bg-indigo-500/20 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-indigo-500/20" },
          React.createElement(Brain, { size: 32 })
        ),
        React.createElement('h2', { className: "text-3xl font-bold text-white" }, "Security Mastery Quiz"),
        React.createElement('p', { className: "text-gray-400" }, "Test your cybersecurity knowledge and earn your badge!")
      ),

      React.createElement('div', { className: "grid grid-cols-1 md:grid-cols-2 gap-6" },
        ['easy', 'hard'].map((level) =>
          React.createElement('button', {
            key: level,
            onClick: () => loadQuiz(level),
            className: "bg-gray-900 border border-gray-800 p-8 rounded-2xl hover:border-indigo-500/30 hover:bg-gray-800 transition-all group text-center space-y-4"
          },
            React.createElement('div', { className: "text-4xl font-bold text-indigo-400 group-hover:scale-110 transition-transform" },
              level === 'easy' ? '⭐' : '⭐⭐⭐'
            ),
            React.createElement('h3', { className: "text-xl font-bold text-white capitalize" }, level),
            React.createElement('p', { className: "text-gray-400 text-sm" },
              level === 'easy' ? '5 Questions' : '10 Questions'
            )
          )
        )
      )
    );
  }

  if (isLoading || questions.length === 0) {
    return React.createElement('div', { className: "flex items-center justify-center h-screen space-x-3" },
      React.createElement(Loader2, { className: "animate-spin", size: 32, color: "#818cf8" }),
      React.createElement('span', { className: "text-gray-400" }, "Generating Quiz...")
    );
  }

  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return React.createElement('div', { className: "max-w-2xl mx-auto flex items-center justify-center min-h-screen" },
      React.createElement('div', { className: "text-center space-y-8 animate-scaleIn" },
        React.createElement('div', { className: `w-20 h-20 mx-auto ${percentage >= 70 ? 'bg-green-500/20 text-green-500' : 'bg-orange-500/20 text-orange-500'} rounded-full flex items-center justify-center border` },
          percentage >= 70 ? React.createElement(CheckCircle2, { size: 40 }) : React.createElement(Brain, { size: 40 })
        ),
        React.createElement('h2', { className: "text-4xl font-bold text-white" }, `${percentage}%`),
        React.createElement('p', { className: "text-xl text-gray-400" },
          `You scored ${score} out of ${questions.length} questions`
        ),
        React.createElement('p', { className: "text-gray-500" },
          percentage >= 80 ? '🏆 Outstanding cybersecurity knowledge!' :
          percentage >= 60 ? '✅ Good job! Keep learning.' : '📚 Keep studying to improve!'
        ),
        React.createElement('button', {
          onClick: resetQuiz,
          className: "mt-6 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 mx-auto transition-all"
        },
          React.createElement(RotateCw, { size: 20 }),
          "Try Again"
        )
      )
    );
  }

  const current = questions[currentQuestion];
  const answered = selectedAnswer !== null;

  return React.createElement('div', { className: "max-w-3xl mx-auto space-y-8 animate-fadeIn" },
    React.createElement('div', { className: "space-y-2" },
      React.createElement('div', { className: "flex items-center justify-between text-sm" },
        React.createElement('span', { className: "text-gray-400" }, `Question ${currentQuestion + 1} of ${questions.length}`),
        React.createElement('span', { className: "text-indigo-400 font-bold" }, `Score: ${score}`)
      ),
      React.createElement('div', { className: "w-full bg-gray-800 rounded-full h-2" },
        React.createElement('div', {
          className: "bg-indigo-600 h-2 rounded-full transition-all duration-300",
          style: { width: `${((currentQuestion + 1) / questions.length) * 100}%` }
        })
      )
    ),

    React.createElement('div', { className: "bg-gray-900 border border-gray-800 p-8 rounded-2xl space-y-6" },
      React.createElement('h3', { className: "text-2xl font-bold text-white" }, current.question),

      React.createElement('div', { className: "space-y-3" },
        current.options.map((option, idx) =>
          React.createElement('button', {
            key: idx,
            onClick: () => !answered && setSelectedAnswer(idx),
            disabled: answered,
            className: `w-full p-4 text-left rounded-xl border-2 transition-all font-semibold ${
              selectedAnswer === idx
                ? current.correct === idx
                  ? 'bg-green-500/20 border-green-500/50 text-green-300'
                  : 'bg-red-500/20 border-red-500/50 text-red-300'
                : answered && current.correct === idx
                  ? 'bg-green-500/10 border-green-500/30 text-green-300'
                  : 'bg-gray-800 border-gray-700 text-gray-300 hover:border-indigo-500'
            }`
          },
            React.createElement('div', { className: "flex items-center justify-between" },
              React.createElement('span', null, option),
              selectedAnswer === idx && (
                current.correct === idx
                  ? React.createElement(CheckCircle2, { className: "text-green-500", size: 24 })
                  : React.createElement(XCircle, { className: "text-red-500", size: 24 })
              )
            )
          )
        )
      )
    ),

    showResult && React.createElement('div', {
      className: `p-6 rounded-2xl border ${selectedAnswer === current.correct
        ? 'bg-green-500/10 border-green-500/30'
        : 'bg-red-500/10 border-red-500/30'}`
    },
      React.createElement('p', { className: "text-gray-300" }, current.explanation)
    ),

    React.createElement('div', { className: "flex gap-3 justify-center" },
      React.createElement('button', {
        onClick: resetQuiz,
        className: "px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-bold transition-all"
      }, "Quit Quiz"),
      answered && React.createElement('button', {
        onClick: nextQuestion,
        className: "px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all flex items-center gap-2"
      },
        currentQuestion < questions.length - 1 ? React.createElement(React.Fragment, null, "Next Question", React.createElement(SkipForward, { size: 18 })) : "Finish Quiz"
      )
    )
  );
};

export default Quiz;
