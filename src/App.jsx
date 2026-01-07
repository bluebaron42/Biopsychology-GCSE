import React, { useState, useCallback } from 'react'
import { 
  ChevronLeft, ChevronRight, Projector, Maximize2, Menu, X, Clock
} from 'lucide-react'

// Lesson 05 Component Imports
import Lesson05DoNowQuiz from './components/Lesson05DoNowQuiz'
import Lesson05BrainStructure from './components/Lesson05BrainStructure'
import Lesson05Localization from './components/Lesson05Localization'
import Lesson05UnderstandingCheck from './components/Lesson05UnderstandingCheck'
import Lesson05BrainMapping from './components/Lesson05BrainMapping'
import Lesson05EvidenceGrid from './components/Lesson05EvidenceGrid'
import Lesson05CritiqueGrid from './components/Lesson05CritiqueGrid'
import Lesson05EssayPlan from './components/Lesson05EssayPlan'

const lessons = [
  { id: 1, title: "01: Neuropsychology I", active: false, complete: true },
  { id: 2, title: "02: Neuropsychology II", active: false, complete: true },
  { id: 3, title: "03: Neuropsychology III", active: false, complete: true },
  { id: 4, title: "04: Hebb's Theory", active: false, complete: true },
  { id: 5, title: "05: Brain Structure & Localisation", active: true, complete: false },
  { id: 6, title: "06: Plasticity & Recovery", active: false, complete: false },
  { id: 7, title: "07: Split-Brain Research", active: false, complete: false },
  { id: 8, title: "08: Ways of Studying the Brain", active: false, complete: false },
  { id: 9, title: "09: Biological Rhythms", active: false, complete: false },
  { id: 10, title: "10: Review & Assessment", active: false, complete: false }
]

export default function App() {
  const [currentLesson, setCurrentLesson] = useState(5)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPresentation, setIsPresentation] = useState(false)
  const [isSidebarOpen, setSidebarOpen] = useState(true)

  const slideCount = 10 // Lesson 05 has 10 slides

  const nextSlide = useCallback(() => {
    if (currentSlide < slideCount - 1) setCurrentSlide(prev => prev + 1)
  }, [currentSlide, slideCount])

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) setCurrentSlide(prev => prev - 1)
  }, [currentSlide])

  const togglePresentation = () => {
    if (!isPresentation) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch((e) => console.log(e))
      }
      setSidebarOpen(false)
      setIsPresentation(true)
    } else {
      if (document.exitFullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch((e) => console.log(e))
      }
      setIsPresentation(false)
    }
  }

  const handleLessonSelect = (lessonId) => {
    const lesson = lessons.find(l => l.id === lessonId)
    if (lesson && lesson.active) {
      setCurrentLesson(lessonId)
      setCurrentSlide(0)
    }
  }

  // Lesson 05 Render Function
  const renderLesson05 = () => {
    switch (currentSlide) {
      case 0:
        return (
          <Slide isPresentation={isPresentation}>
            <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-slate-900 via-yellow-900/20 to-slate-900">
              <div className="text-center px-8">
                <div className="flex justify-center gap-4 mb-8">
                  <Brain className="w-16 h-16 text-yellow-400" />
                  <Eye className="w-16 h-16 text-yellow-400" />
                  <Activity className="w-16 h-16 text-yellow-400" />
                </div>
                <h1 className={`${isPresentation ? 'text-6xl' : 'text-5xl'} font-bold text-yellow-400 mb-6`}>
                  Lesson 05
                </h1>
                <h2 className={`${isPresentation ? 'text-4xl' : 'text-3xl'} font-bold text-white mb-8`}>
                  Structure and Localisation of Function in the Brain
                </h2>
                <p className={`${isPresentation ? 'text-2xl' : 'text-xl'} text-gray-300 mb-12 max-w-3xl mx-auto`}>
                  Explore how the brain is organized into specialized regions, each responsible for specific functions
                </p>
                <button
                  onClick={handleNext}
                  className="px-8 py-4 bg-yellow-600 hover:bg-yellow-500 text-white rounded-lg font-semibold text-lg transition-all transform hover:scale-105"
                >
                  Initialize Briefing
                </button>
              </div>
            </div>
          </Slide>
        )
      
      case 1:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 1: Activation" 
              title="Do Now Quiz" 
              icon={Activity} 
              time="5 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05DoNowQuiz isPresentation={isPresentation} />
          </Slide>
        )
      
      case 2:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 2: Concept" 
              title="Brain Structure" 
              icon={Brain} 
              time="10 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05BrainStructure isPresentation={isPresentation} />
          </Slide>
        )
      
      case 3:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 2: Concept" 
              title="Localisation of Function" 
              icon={Zap} 
              time="10 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05Localization isPresentation={isPresentation} />
          </Slide>
        )
      
      case 4:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 2: Check" 
              title="Understanding Check" 
              icon={Brain} 
              time="10 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05UnderstandingCheck isPresentation={isPresentation} />
          </Slide>
        )
      
      case 5:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 3: Simulation" 
              title="Brain Mapping Challenge" 
              icon={Activity} 
              time="12 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05BrainMapping isPresentation={isPresentation} />
          </Slide>
        )
      
      case 6:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 3: Simulation" 
              title="Application Analysis" 
              icon={Brain} 
              time="5 MINS" 
              isPresentation={isPresentation}
            />
            <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-5xl mx-auto`}>
              <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
                <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400 mb-4`}>
                  Reflect on Your Learning
                </h3>
                <div className="space-y-4">
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 mb-3`}>
                      <span className="font-semibold text-yellow-400">Question 1:</span> Which scenarios were easiest to identify? Why do you think that is?
                    </p>
                    <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-400`}>
                      Consider: Some brain functions are more intuitive than others (e.g., vision → occipital lobe vs. language production → Broca's area)
                    </p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 mb-3`}>
                      <span className="font-semibold text-yellow-400">Question 2:</span> How does understanding localization help in real-world medical situations?
                    </p>
                    <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-400`}>
                      Think about: Stroke diagnosis, brain surgery planning, rehabilitation therapy, predicting recovery outcomes
                    </p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 mb-3`}>
                      <span className="font-semibold text-yellow-400">Discussion:</span> Can you think of any activities that would require multiple brain areas working together?
                    </p>
                    <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-400`}>
                      Example: Reading aloud requires visual area (seeing words), Wernicke's area (understanding), Broca's area (speech production), and motor area (mouth movements)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Slide>
        )
      
      case 7:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 4: Evidence" 
              title="Research Support" 
              icon={FileText} 
              time="8 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05EvidenceGrid isPresentation={isPresentation} />
          </Slide>
        )
      
      case 8:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 5: Evaluation" 
              title="Critical Analysis" 
              icon={AlertTriangle} 
              time="8 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05CritiqueGrid isPresentation={isPresentation} />
          </Slide>
        )
      
      case 9:
        return (
          <Slide isPresentation={isPresentation}>
            <PhaseHeader 
              phase="Phase 6: Assessment" 
              title="Essay Plan" 
              icon={BookOpen} 
              time="5 MINS" 
              isPresentation={isPresentation}
            />
            <Lesson05EssayPlan isPresentation={isPresentation} />
          </Slide>
        )
      
      default:
        return null
    }
  }

  // Main Render
  return (
    <div className={`min-h-screen bg-slate-900 ${isPresentation ? 'overflow-hidden' : ''}`}>
      {/* Header - Hidden in presentation mode */}
      {!isPresentation && (
        <header className="bg-slate-800 border-b border-indigo-700 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Brain className="w-8 h-8 text-indigo-400" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Biopsychology GCSE</h1>
                  <p className="text-sm text-gray-400">Interactive Learning Platform</p>
                </div>
              </div>
              <button
                onClick={togglePresentation}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-2 transition-all"
              >
                <Maximize2 className="w-4 h-4" />
                Presentation Mode
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Lesson Selector - Hidden in presentation mode */}
      {!isPresentation && (
        <div className="bg-slate-800/50 border-b border-slate-700 px-6 py-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {lessons.map((lesson) => (
                <button
                  key={lesson.id}
                  onClick={() => lesson.active && handleLessonSelect(lesson.id)}
                  disabled={!lesson.active}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                    currentLesson === lesson.id
                      ? 'bg-indigo-600 text-white'
                      : lesson.active
                      ? 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                      : 'bg-slate-800 text-gray-600 cursor-not-allowed'
                  }`}
                >
                  {lesson.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className={isPresentation ? 'h-screen' : ''}>
        {currentLesson === 5 && renderLesson05()}
        {currentLesson !== 5 && (
          <div className="flex items-center justify-center min-h-[600px]">
            <div className="text-center">
              <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-xl text-gray-500">Lesson content coming soon...</p>
            </div>
          </div>
        )}
      </main>

      {/* Navigation Footer */}
      <footer className={`bg-slate-800 border-t border-slate-700 ${isPresentation ? 'fixed bottom-0 left-0 right-0' : ''}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentSlide === 0}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>

            <div className="flex items-center gap-4">
              {isPresentation && (
                <button
                  onClick={togglePresentation}
                  className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 transition-all"
                >
                  <Minimize2 className="w-4 h-4" />
                  Exit
                </button>
              )}
              <button
                onClick={() => setCurrentSlide(0)}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg flex items-center gap-2 transition-all"
              >
                <Home className="w-4 h-4" />
                Start
              </button>
              <div className="px-4 py-2 bg-indigo-900/30 rounded-lg">
                <span className="text-indigo-300 font-semibold">
                  Slide {currentSlide + 1} / {slideCount}
                </span>
              </div>
            </div>

            <button
              onClick={handleNext}
              disabled={currentSlide === slideCount - 1}
              className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-all"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
