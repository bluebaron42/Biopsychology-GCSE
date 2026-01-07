import React, { useState } from 'react'
import { Brain, Target, CheckCircle, XCircle, Trophy, Zap } from 'lucide-react'

export default function Lesson05BrainMapping({ isPresentation }) {
  const [selectedScenario, setSelectedScenario] = useState(null)
  const [matches, setMatches] = useState({})
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)
  const [wrongAttempts, setWrongAttempts] = useState({})

  const scenarios = [
    {
      id: 1,
      emoji: '🎹',
      scenario: 'Pianist performing',
      correctArea: 'cerebellum',
      hint: 'Coordinates precise movements'
    },
    {
      id: 2,
      emoji: '📖',
      scenario: 'Reading textbook',
      correctArea: 'occipital',
      hint: 'Processes visual information'
    },
    {
      id: 3,
      emoji: '👂',
      scenario: 'Listening to teacher',
      correctArea: 'temporal',
      hint: 'Analyzes speech sounds'
    },
    {
      id: 4,
      emoji: '✋',
      scenario: 'Raising hand',
      correctArea: 'frontal',
      hint: 'Controls voluntary movement'
    },
    {
      id: 5,
      emoji: '🤚',
      scenario: 'Feeling textures',
      correctArea: 'parietal',
      hint: 'Processes sensory input'
    },
    {
      id: 6,
      emoji: '💬',
      scenario: 'Speaking aloud',
      correctArea: 'broca',
      hint: 'Produces speech'
    },
    {
      id: 7,
      emoji: '🧠',
      scenario: 'Understanding words',
      correctArea: 'wernicke',
      hint: 'Comprehends language'
    },
    {
      id: 8,
      emoji: '👁️',
      scenario: 'Watching demo',
      correctArea: 'occipital',
      hint: 'Visual cortex'
    }
  ]

  const brainAreas = [
    { id: 'frontal', name: 'FRONTAL', subtitle: 'Motor Area', color: 'yellow', glow: 'yellow-400' },
    { id: 'parietal', name: 'PARIETAL', subtitle: 'Somatosensory', color: 'yellow', glow: 'yellow-400' },
    { id: 'temporal', name: 'TEMPORAL', subtitle: 'Auditory', color: 'yellow', glow: 'yellow-400' },
    { id: 'occipital', name: 'OCCIPITAL', subtitle: 'Visual', color: 'yellow', glow: 'yellow-400' },
    { id: 'cerebellum', name: 'CEREBELLUM', subtitle: 'Coordination', color: 'yellow', glow: 'yellow-400' },
    { id: 'broca', name: "BROCA'S", subtitle: 'Speech Production', color: 'yellow', glow: 'yellow-400' },
    { id: 'wernicke', name: "WERNICKE'S", subtitle: 'Comprehension', color: 'yellow', glow: 'yellow-400' }
  ]

  const handleMatch = (scenarioId, areaId) => {
    if (showResults) return
    
    const scenario = scenarios.find(s => s.id === scenarioId)
    const isCorrect = scenario.correctArea === areaId
    
    if (isCorrect) {
      setMatches({ ...matches, [scenarioId]: areaId })
      setSelectedScenario(null)
    } else {
      // Wrong attempt - shake animation
      setWrongAttempts({ ...wrongAttempts, [scenarioId]: (wrongAttempts[scenarioId] || 0) + 1 })
      setTimeout(() => {
        setWrongAttempts({ ...wrongAttempts, [scenarioId]: 0 })
      }, 400)
    }
  }

  const handleSubmit = () => {
    let correct = 0
    scenarios.forEach(scenario => {
      if (matches[scenario.id] === scenario.correctArea) {
        correct++
      }
    })
    setScore(correct)
    setShowResults(true)
  }

  const handleReset = () => {
    setMatches({})
    setShowResults(false)
    setScore(0)
    setSelectedScenario(null)
    setWrongAttempts({})
  }

  const allMatched = scenarios.every(s => matches[s.id])

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-7xl mx-auto`}>
      {/* Retro Header with Scanlines */}
      <div className="scanline bg-yellow-900/20 border-2 border-yellow-400 rounded-lg p-6 mb-6 retro-shadow relative overflow-hidden">
        <div className="bg-grid-pattern absolute inset-0 opacity-20"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <Zap className="w-8 h-8 text-yellow-400 animate-pulse-glow" />
              <div>
                <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-cyber font-bold text-yellow-400 retro-text-shadow`}>
                  BRAIN MAPPING PROTOCOL
                </h3>
                <p className="text-yellow-300/80 text-sm font-cyber">MATCH SCENARIOS TO BRAIN AREAS</p>
              </div>
            </div>
            {showResults && (
              <div className="bg-black/50 border-2 border-yellow-400 px-6 py-3 rounded retro-shadow">
                <div className="flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-yellow-400" />
                  <div>
                    <div className="text-xs text-yellow-400 font-cyber">SCORE</div>
                    <div className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold font-retro text-yellow-400`}>
                      {score}/{scenarios.length}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          {!showResults && (
            <div className="bg-black/30 border border-yellow-400/30 rounded px-4 py-2">
              <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-yellow-300/90`}>
                <span className="font-bold text-yellow-400">INSTRUCTIONS:</span> Click a scenario, then click the matching brain area
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenarios Grid */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-yellow-900/10 border border-yellow-400/30 rounded-lg p-3">
            <h4 className={`${isPresentation ? 'text-lg' : 'text-base'} font-cyber font-bold text-yellow-400 mb-3`}>
              SCENARIOS
            </h4>
            <div className="grid grid-cols-2 gap-3">
              {scenarios.map((scenario) => {
                const isMatched = matches[scenario.id]
                const isSelected = selectedScenario === scenario.id
                const isWrong = wrongAttempts[scenario.id] > 0
                const isCorrect = showResults && matches[scenario.id] === scenario.correctArea
                
                return (
                  <button
                    key={scenario.id}
                    onClick={() => !showResults && !isMatched && setSelectedScenario(scenario.id)}
                    disabled={showResults || isMatched}
                    className={`relative p-4 rounded border-2 transition-all font-cyber text-left ${
                      isMatched 
                        ? 'bg-green-900/30 border-green-400 cursor-not-allowed' 
                        : isSelected
                          ? 'bg-yellow-900/40 border-yellow-400 retro-shadow scale-105'
                          : 'bg-black/40 border-yellow-600/50 hover:border-yellow-400 hover:bg-yellow-900/20'
                    } ${isWrong ? 'animate-shake' : ''} ${isMatched ? 'animate-pop' : ''}`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">{scenario.emoji}</span>
                      <div className="flex-1">
                        <div className={`${isPresentation ? 'text-base' : 'text-sm'} font-bold ${
                          isMatched ? 'text-green-300' : 'text-yellow-300'
                        }`}>
                          {scenario.scenario}
                        </div>
                      </div>
                      {isMatched && (
                        <CheckCircle className="w-5 h-5 text-green-400 animate-pop" />
                      )}
                    </div>
                    
                    {isMatched && (
                      <div className="text-xs text-green-300 bg-green-900/20 rounded px-2 py-1 border border-green-500/30">
                        ✓ {brainAreas.find(a => a.id === matches[scenario.id])?.name}
                      </div>
                    )}
                    
                    {showResults && !isCorrect && (
                      <div className="text-xs text-red-300 bg-red-900/20 rounded px-2 py-1 border border-red-500/30 mt-2">
                        ✗ Correct: {brainAreas.find(a => a.id === scenario.correctArea)?.name}
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Brain Areas Panel */}
        <div className="space-y-3">
          <div className="scanline bg-yellow-900/10 border-2 border-yellow-400/50 rounded-lg p-4 retro-shadow sticky top-4">
            <div className="flex items-center gap-2 mb-4">
              <Brain className="w-5 h-5 text-yellow-400" />
              <h4 className={`${isPresentation ? 'text-lg' : 'text-base'} font-cyber font-bold text-yellow-400`}>
                BRAIN AREAS
              </h4>
            </div>
            
            {selectedScenario && !showResults && (
              <div className="mb-4 p-3 bg-yellow-900/20 border border-yellow-400 rounded animate-fadeIn">
                <div className="text-xs text-yellow-300 font-cyber mb-1">SELECTED</div>
                <div className="text-sm font-bold text-yellow-400">
                  {scenarios.find(s => s.id === selectedScenario)?.scenario}
                </div>
                <div className="text-xs text-yellow-300/70 mt-1">
                  Click brain area below
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              {brainAreas.map((area) => {
                const matchCount = Object.entries(matches).filter(([_, areaId]) => areaId === area.id).length
                
                return (
                  <button
                    key={area.id}
                    onClick={() => selectedScenario && handleMatch(selectedScenario, area.id)}
                    disabled={!selectedScenario || showResults}
                    className={`w-full p-3 rounded border-2 transition-all text-left ${
                      selectedScenario && !showResults
                        ? 'border-yellow-400 bg-yellow-900/20 hover:bg-yellow-900/40 cursor-pointer retro-shadow hover:scale-105'
                        : 'border-yellow-600/30 bg-black/20 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`${isPresentation ? 'text-sm' : 'text-xs'} font-cyber font-bold text-yellow-400`}>
                          {area.name}
                        </div>
                        <div className="text-xs text-yellow-300/70">
                          {area.subtitle}
                        </div>
                      </div>
                      {matchCount > 0 && (
                        <div className="bg-yellow-400 text-black rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                          {matchCount}
                        </div>
                      )}
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 pt-4 border-t-2 border-yellow-400/30">
              {!showResults ? (
                <button
                  onClick={handleSubmit}
                  disabled={!allMatched}
                  className={`w-full py-3 rounded font-cyber font-bold transition-all ${
                    allMatched
                      ? 'bg-yellow-400 text-black hover:bg-yellow-300 retro-shadow hover:scale-105'
                      : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {allMatched ? 'SUBMIT ANSWERS' : `${Object.keys(matches).length}/${scenarios.length} MATCHED`}
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded font-cyber font-bold retro-shadow hover:scale-105 transition-all"
                >
                  RETRY PROTOCOL
                </button>
              )}
            </div>

            {!selectedScenario && !showResults && Object.keys(matches).length < scenarios.length && (
              <p className="text-xs text-yellow-300/50 text-center mt-3 font-cyber">
                SELECT A SCENARIO TO BEGIN
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Results Summary */}
      {showResults && (
        <div className="mt-6 scanline bg-black/50 border-2 border-yellow-400 rounded-lg p-6 retro-shadow animate-fadeIn">
          <div className="flex items-center gap-4 mb-4">
            <Trophy className="w-8 h-8 text-yellow-400 animate-pulse-glow" />
            <div>
              <h4 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-cyber font-bold text-yellow-400`}>
                PROTOCOL COMPLETE
              </h4>
              <p className="text-yellow-300/80 font-cyber">Performance Analysis</p>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-green-900/20 border border-green-400 rounded p-4 text-center">
              <div className="text-3xl font-retro text-green-400">{score}</div>
              <div className="text-xs text-green-300 font-cyber mt-1">CORRECT</div>
            </div>
            <div className="bg-red-900/20 border border-red-400 rounded p-4 text-center">
              <div className="text-3xl font-retro text-red-400">{scenarios.length - score}</div>
              <div className="text-xs text-red-300 font-cyber mt-1">INCORRECT</div>
            </div>
            <div className="bg-yellow-900/20 border border-yellow-400 rounded p-4 text-center">
              <div className="text-3xl font-retro text-yellow-400">
                {Math.round((score / scenarios.length) * 100)}%
              </div>
              <div className="text-xs text-yellow-300 font-cyber mt-1">ACCURACY</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
