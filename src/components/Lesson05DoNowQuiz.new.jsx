import React, { useState } from 'react'
import { CheckCircle, Brain, Ghost, Unlock } from 'lucide-react'

export default function Lesson05DoNowQuiz({ isPresentation }) {
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  const questions = [
    { 
      id: 1, 
      question: "What is the main principle of Hebb's theory of learning?", 
      options: [
        "Neurons that fire together, wire together",
        "Learning only occurs during childhood", 
        "Memory is stored in a single neuron"
      ],
      correct: 0 
    },
    { 
      id: 2, 
      question: "What is a cell assembly according to Hebb?", 
      options: [
        "A single neuron",
        "The process of neural pruning",
        "A group of interconnected neurons that co-activate"
      ],
      correct: 2 
    },
    { 
      id: 3, 
      question: "What happens to neural pathways that are not frequently used?", 
      options: [
        "They become stronger",
        "They are gradually pruned or eliminated",
        "They remain unchanged"
      ],
      correct: 1 
    },
    { 
      id: 4, 
      question: "Which brain area is primarily responsible for the formation of new neurons in adults?", 
      options: [
        "Cerebellum",
        "Hippocampus",
        "Frontal lobe"
      ],
      correct: 1 
    },
    { 
      id: 5, 
      question: "What did Maguire et al. (2000) find in their study of London taxi drivers?", 
      options: [
        "Taxi drivers had smaller hippocampi than controls",
        "Experience had no effect on brain structure",
        "The hippocampus was larger in taxi drivers and correlated with experience"
      ],
      correct: 2 
    },
  ]

  const handleSelect = (qId, optionIdx) => {
    if (!showResults) {
      setAnswers(prev => ({ ...prev, [qId]: optionIdx }))
    }
  }

  const score = Object.keys(answers).reduce((acc, qId) => {
    const questionIndex = questions.findIndex(q => q.id === Number(qId))
    return acc + (answers[Number(qId)] === questions[questionIndex].correct ? 1 : 0)
  }, 0)

  return (
    <div className={`grid grid-cols-1 lg:grid-cols-2 h-full content-start gap-8 ${isPresentation ? 'p-10' : 'p-8'}`}>
      {/* Left Column - Instructions & Actions */}
      <div className="space-y-6">
        <div className="bg-black border border-yellow-900/50 p-8 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <Ghost size={64} className="text-yellow-600" />
          </div>
          <h3 className={`font-cyber text-yellow-500 mb-4 ${isPresentation ? 'text-4xl' : 'text-xl'}`}>
            MEMORY CHECK
          </h3>
          <p className={`text-zinc-500 font-cyber ${isPresentation ? 'text-2xl' : 'text-sm'}`}>
            Retrieving neural pathways from Lesson 04...
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {!showResults ? (
            <>
              <button
                onClick={() => setShowResults(true)}
                disabled={Object.keys(answers).length < 5}
                className={`bg-yellow-700 hover:bg-yellow-600 text-black font-cyber font-bold w-full shadow-[4px_4px_0px_#000] border border-yellow-500 uppercase disabled:opacity-50 transition-all ${isPresentation ? 'p-6 text-2xl' : 'p-4'}`}
              >
                Authenticate
              </button>
              <button
                onClick={() => setShowResults(true)}
                className={`bg-transparent hover:bg-zinc-900 text-yellow-500 border border-yellow-900 font-cyber uppercase w-full transition-all ${isPresentation ? 'p-4 text-xl' : 'p-3 text-sm'}`}
              >
                Bypass Security
              </button>
            </>
          ) : (
            <div className="bg-zinc-900 border border-green-500 w-full text-center animate-fadeIn p-6">
              <span className={`font-cyber font-bold text-green-500 block mb-2 ${isPresentation ? 'text-4xl' : 'text-3xl'}`}>
                SCORE: {score}/5
              </span>
              <span className="text-green-700 uppercase tracking-widest font-cyber text-xs">
                Access Granted
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Right Column - Questions */}
      <div className="space-y-3 overflow-y-auto pr-2 custom-scrollbar max-h-full">
        {questions.map((q) => {
          const isAnswered = answers[q.id] !== undefined
          const userAnswer = answers[q.id]
          const isCorrect = userAnswer === q.correct
          
          return (
            <div
              key={q.id}
              className={`bg-black border border-zinc-800 hover:border-yellow-900 transition-colors p-4`}
            >
              <h4 className={`font-bold text-zinc-300 mb-3 ${isPresentation ? 'text-3xl' : 'text-sm'}`}>
                <span className="text-yellow-600 mr-2 font-cyber">0{q.id} //</span>
                {q.question}
              </h4>

              {isPresentation ? (
                <div className={isPresentation ? 'min-h-[40px]' : ''}>
                  {showResults && (
                    <div className={`text-green-500 font-bold animate-fadeIn mt-2 flex items-center gap-3 ${isPresentation ? 'text-3xl' : 'text-base'}`}>
                      <CheckCircle size={isPresentation ? 32 : 20} />
                      {q.options[q.correct]}
                    </div>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  {q.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelect(q.id, idx)}
                      className={`text-left transition-all px-4 py-2 text-xs border font-cyber uppercase ${
                        showResults
                          ? idx === q.correct
                            ? "bg-green-900/20 border-green-600 text-green-400"
                            : userAnswer === idx
                              ? "bg-red-900/20 border-red-600 text-red-400"
                              : "bg-black border-transparent text-zinc-600 opacity-50"
                          : userAnswer === idx
                            ? "bg-yellow-900 border-yellow-600 text-white"
                            : "bg-black border-transparent hover:bg-zinc-900 text-zinc-400 hover:text-white"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
