import React, { useState } from 'react'
import { CheckCircle, Brain, Ghost } from 'lucide-react'

export default function Lesson05DoNowQuiz({ isPresentation }) {
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const questions = [
    { 
      id: 1, 
      question: "Lesson 04: What is the main principle of Hebb's theory of learning?", 
      options: [
        "Neurons that fire together, wire together",
        "Learning only occurs during childhood", 
        "Memory is stored in a single neuron"
      ],
      correct: 0 
    },
    { 
      id: 2, 
      question: "Lesson 04: What is a cell assembly according to Hebb?", 
      options: [
        "A single neuron",
        "The process of neural pruning",
        "A group of interconnected neurons that co-activate"
      ],
      correct: 2 
    },
    { 
      id: 3, 
      question: "Lesson 04: What happens to neural pathways that are not frequently used?", 
      options: [
        "They become stronger",
        "They are gradually pruned or eliminated",
        "They remain unchanged"
      ],
      correct: 1 
    },
    { 
      id: 4, 
      question: "Lesson 04: Which brain area is primarily responsible for the formation of new neurons in adults?", 
      options: [
        "Cerebellum",
        "Hippocampus",
        "Frontal lobe"
      ],
      correct: 1 
    },
    { 
      id: 5, 
      question: "Lesson 04: What did Maguire et al. (2000) find in their study of London taxi drivers?", 
      options: [
        "Taxi drivers had smaller hippocampi than controls",
        "Experience had no effect on brain structure",
        "The hippocampus was larger in taxi drivers and correlated with experience"
      ],
      correct: 2 
    },
  ]

  const handleAnswer = (answerIndex) => {
    if (showFeedback) return
    
    setSelectedAnswer(answerIndex)
    setShowFeedback(true)
    
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
    setAnsweredQuestions([...answeredQuestions, currentQuestion])
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedAnswer(null)
      setShowFeedback(false)
    }
  }

  const isCorrect = selectedAnswer === questions[currentQuestion].correct

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-4xl mx-auto`}>
      <div className="bg-indigo-900/20 border border-indigo-800 rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-indigo-400" />
            <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-indigo-400`}>
              Retrieval Practice - Previous Learning
            </h3>
          </div>
          <div className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-400`}>
            Question {currentQuestion + 1} of {questions.length}
          </div>
        </div>
        
        <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
          <div className={`${isPresentation ? 'text-xl' : 'text-lg'} font-semibold text-white mb-4`}>
            {questions[currentQuestion].question}
          </div>
          
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showFeedback}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${isPresentation ? 'text-lg' : 'text-base'}
                  ${selectedAnswer === index 
                    ? isCorrect 
                      ? 'border-green-500 bg-green-900/30' 
                      : 'border-red-500 bg-red-900/30'
                    : showFeedback && index === questions[currentQuestion].correct
                      ? 'border-green-500 bg-green-900/30'
                      : 'border-slate-600 bg-slate-700/50 hover:border-indigo-500 hover:bg-slate-700'
                  }
                  ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <div className="flex items-center justify-between">
                  <span className="text-white">{option}</span>
                  {showFeedback && index === questions[currentQuestion].correct && (
                    <CheckCircle className="w-5 h-5 text-green-400" />
                  )}
                  {showFeedback && selectedAnswer === index && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {showFeedback && (
          <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-900/20 border border-green-800' : 'bg-red-900/20 border border-red-800'} mb-4`}>
            <p className={`${isPresentation ? 'text-lg' : 'text-base'} ${isCorrect ? 'text-green-300' : 'text-red-300'}`}>
              {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
            </p>
          </div>
        )}

        <div className="flex justify-between items-center mt-6">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          
          <div className="text-center">
            <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-indigo-300`}>
              Score: {score}/{answeredQuestions.length}
            </p>
          </div>

          {currentQuestion < questions.length - 1 ? (
            <button
              onClick={handleNext}
              disabled={!showFeedback}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next Question
            </button>
          ) : (
            <div className="px-4 py-2 bg-green-600 text-white rounded-lg">
              Complete! {score}/{questions.length}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
