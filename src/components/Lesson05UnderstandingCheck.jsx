import React, { useState, useMemo } from 'react'
import { CheckCircle, AlertCircle, Brain } from 'lucide-react'

export default function Lesson05UnderstandingCheck({ isPresentation }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [showResults, setShowResults] = useState(false)

  // CRITICAL: Shuffle function for randomization
  const shuffleArray = (array) => {
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  // CRITICAL: Randomize answers on mount using useMemo
  const questions = useMemo(() => {
    const baseQuestions = [
      {
        id: 1,
        type: 'scenario',
        question: 'A patient has suffered brain damage and now struggles to produce speech, speaking very slowly and with great effort. However, they can still understand what others say to them. Which area of the brain is most likely damaged?',
        options: [
          { text: 'Wernicke\'s area', correct: false },
          { text: 'Broca\'s area', correct: true },
          { text: 'The occipital lobe', correct: false },
          { text: 'The cerebellum', correct: false }
        ],
        feedback: 'Correct! Broca\'s area in the left frontal lobe is responsible for speech production. Damage to this area results in slow, laborious speech while comprehension remains intact. This was identified by Paul Broca through studying patients with this specific pattern of language difficulties.'
      },
      {
        id: 2,
        type: 'scenario',
        question: 'A student is learning to play the piano. As they practice repeatedly over several months, the movements become smoother and require less conscious effort. Which brain structure is primarily responsible for coordinating these precise movements?',
        options: [
          { text: 'The frontal lobe motor area', correct: false },
          { text: 'The parietal lobe', correct: false },
          { text: 'The cerebellum', correct: true },
          { text: 'The temporal lobe', correct: false }
        ],
        feedback: 'Correct! The cerebellum (meaning "little brain") is responsible for coordinating muscles to allow precise movements and controlling motor skills and balance. While the frontal lobe motor area initiates voluntary movement, the cerebellum refines and coordinates these movements for smooth execution.'
      },
      {
        id: 3,
        type: 'scenario',
        question: 'After a stroke affecting the left hemisphere, a patient loses vision in the right visual field of both eyes. Which brain area has been damaged?',
        options: [
          { text: 'The left visual cortex in the occipital lobe', correct: true },
          { text: 'The right visual cortex in the occipital lobe', correct: false },
          { text: 'Both visual cortices', correct: false },
          { text: 'The temporal lobe', correct: false }
        ],
        feedback: 'Correct! The visual area is located in the occipital lobe. The right visual cortex receives information from the left visual field, and the left visual cortex receives information from the right visual field. Damage to the left hemisphere visual cortex results in blindness in the right visual field of both eyes, demonstrating contralateral processing.'
      },
      {
        id: 4,
        type: 'matching',
        question: 'Match each brain lobe to its primary function:',
        items: [
          { 
            label: 'Frontal Lobe',
            options: ['Processes visual information', 'Controls voluntary movement', 'Processes sound'],
            correct: 1
          },
          { 
            label: 'Parietal Lobe',
            options: ['Processes sensory information from skin', 'Coordinates balance', 'Controls speech production'],
            correct: 0
          },
          { 
            label: 'Temporal Lobe',
            options: ['Controls motor skills', 'Analyzes speech-based information', 'Receives visual input'],
            correct: 1
          }
        ],
        feedback: 'Well done! Understanding the localization of function is crucial. The frontal lobe contains the motor area controlling voluntary movement. The parietal lobe contains the somatosensory area processing sensory information from the skin (pressure, pain, temperature). The temporal lobe contains the auditory area which analyzes speech-based information.'
      },
      {
        id: 5,
        type: 'matching',
        question: 'Match each language area to its function:',
        items: [
          { 
            label: 'Broca\'s Area',
            options: ['Language comprehension', 'Speech production', 'Visual processing'],
            correct: 1
          },
          { 
            label: 'Wernicke\'s Area',
            options: ['Motor control', 'Speech production', 'Language comprehension'],
            correct: 2
          }
        ],
        feedback: 'Excellent! Broca\'s area (left frontal lobe) is responsible for speech production - damage causes slow, effortful speech but comprehension remains intact. Wernicke\'s area (left temporal lobe) is responsible for language comprehension - damage results in fluent but meaningless speech with poor understanding. Both areas highlight how specific brain regions control distinct aspects of language.'
      }
    ]

    // Randomize scenario options and matching items
    return baseQuestions.map(q => {
      if (q.type === 'scenario') {
        return { ...q, options: shuffleArray(q.options) }
      } else if (q.type === 'matching') {
        return {
          ...q,
          items: q.items.map(item => ({
            ...item,
            options: shuffleArray(item.options)
          }))
        }
      }
      return q
    })
  }, [])

  const currentQ = questions[currentQuestion]
  const userAnswer = answers[currentQ.id]

  const handleScenarioAnswer = (optionIndex) => {
    if (showResults) return
    const selectedOption = currentQ.options[optionIndex]
    setAnswers({ ...answers, [currentQ.id]: { type: 'scenario', selectedOption, optionIndex } })
  }

  const handleMatchingAnswer = (itemIndex, optionIndex) => {
    const newAnswers = { ...answers }
    if (!newAnswers[currentQ.id]) {
      newAnswers[currentQ.id] = { type: 'matching', selections: {} }
    }
    newAnswers[currentQ.id].selections[itemIndex] = optionIndex
    setAnswers(newAnswers)
  }

  const handleMatchingSubmit = () => {
    if (showResults) return
    const allAnswered = currentQ.items.every((_, idx) => 
      answers[currentQ.id]?.selections?.[idx] !== undefined
    )
    if (allAnswered) {
      setShowResults(true)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setShowResults(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setShowResults(false)
    }
  }

  const checkScenarioCorrect = () => {
    return userAnswer?.selectedOption?.correct === true
  }

  const checkMatchingCorrect = () => {
    return currentQ.items.every((item, idx) => 
      userAnswer?.selections?.[idx] === item.correct
    )
  }

  const isCorrect = currentQ.type === 'scenario' ? checkScenarioCorrect() : checkMatchingCorrect()
  const progress = Object.keys(answers).length
  const allAnswered = currentQ.type === 'matching' 
    ? currentQ.items.every((_, idx) => userAnswer?.selections?.[idx] !== undefined)
    : userAnswer !== undefined

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-4xl mx-auto`}>
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Brain className="w-6 h-6 text-yellow-400" />
            <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400`}>
              Understanding Check
            </h3>
          </div>
          <div className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-400`}>
            {currentQuestion + 1} / {questions.length}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Progress</span>
            <span>{progress}/{questions.length} answered</span>
          </div>
          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-400 transition-all duration-300"
              style={{ width: `${(progress / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="bg-slate-800/50 rounded-lg p-6 mb-6">
          <p className={`${isPresentation ? 'text-xl' : 'text-lg'} font-semibold text-white mb-4`}>
            {currentQ.question}
          </p>

          {currentQ.type === 'scenario' && (
            <div className="space-y-3">
              {currentQ.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleScenarioAnswer(idx)}
                  disabled={showResults}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${isPresentation ? 'text-lg' : 'text-base'}
                    ${userAnswer?.optionIndex === idx
                      ? showResults
                        ? option.correct 
                          ? 'border-green-500 bg-green-900/30' 
                          : 'border-red-500 bg-red-900/30'
                        : 'border-yellow-500 bg-yellow-900/30'
                      : showResults && option.correct
                        ? 'border-green-500 bg-green-900/30'
                        : 'border-slate-600 bg-slate-700/50 hover:border-yellow-500 hover:bg-slate-700'
                    }
                    ${showResults ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-white">{option.text}</span>
                    {showResults && option.correct && (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    )}
                    {showResults && userAnswer?.optionIndex === idx && !option.correct && (
                      <AlertCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {currentQ.type === 'matching' && (
            <div className="space-y-4">
              {currentQ.items.map((item, itemIdx) => (
                <div key={itemIdx} className="bg-slate-700/30 rounded-lg p-4">
                  <p className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-yellow-300 mb-3`}>
                    {item.label}
                  </p>
                  <div className="space-y-2">
                    {item.options.map((option, optIdx) => {
                      const isSelected = userAnswer?.selections?.[itemIdx] === optIdx
                      const isCorrectOption = optIdx === item.correct
                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleMatchingAnswer(itemIdx, optIdx)}
                          disabled={showResults}
                          className={`w-full text-left p-3 rounded border-2 transition-all ${isPresentation ? 'text-base' : 'text-sm'}
                            ${isSelected
                              ? showResults
                                ? isCorrectOption
                                  ? 'border-green-500 bg-green-900/30'
                                  : 'border-red-500 bg-red-900/30'
                                : 'border-yellow-500 bg-yellow-900/30'
                              : showResults && isCorrectOption
                                ? 'border-green-500 bg-green-900/30'
                                : 'border-slate-600 bg-slate-800/50 hover:border-yellow-500'
                            }
                            ${showResults ? 'cursor-not-allowed' : 'cursor-pointer'}
                          `}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-white">{option}</span>
                            {showResults && isCorrectOption && (
                              <CheckCircle className="w-4 h-4 text-green-400" />
                            )}
                            {showResults && isSelected && !isCorrectOption && (
                              <AlertCircle className="w-4 h-4 text-red-400" />
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Reveal Button */}
        {userAnswer && !showResults && (
          <div className="mb-6">
            <button
              onClick={() => setShowResults(true)}
              className="w-full px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-500 font-semibold transition-all"
            >
              Reveal Answer
            </button>
          </div>
        )}

        {/* Feedback */}
        {showResults && (
          <div className={`p-4 rounded-lg mb-6 ${
            isCorrect 
              ? 'bg-green-900/20 border border-green-800' 
              : 'bg-red-900/20 border border-red-800'
          }`}>
            <div className="flex items-start gap-3">
              {isCorrect ? (
                <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
              ) : (
                <AlertCircle className="w-6 h-6 text-red-400 flex-shrink-0 mt-1" />
              )}
              <div>
                <p className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold ${
                  isCorrect ? 'text-green-300' : 'text-red-300'
                } mb-2`}>
                  {isCorrect ? 'Excellent!' : 'Not quite right'}
                </p>
                <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                  {currentQ.feedback}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Previous
          </button>
          
          <div className="text-center">
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-yellow-300`}>
              {progress === questions.length ? `Complete! ✓` : `Keep going!`}
            </p>
          </div>

          <button
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1 || !showResults}
            className="px-6 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {currentQuestion === questions.length - 1 ? 'Finish' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  )
}
