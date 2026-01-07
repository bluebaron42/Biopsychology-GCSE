import React, { useState, useCallback, useEffect } from 'react'
import { 
  ChevronLeft, ChevronRight, Projector, Maximize2, Menu, X, Clock
} from 'lucide-react'

// Lesson 05 Component Imports
import Lesson05DoNowQuizNew from './components/Lesson05DoNowQuizNew'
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

  // Ensure the slide scroll container resets to top when slide changes
  useEffect(() => {
    const el = document.getElementById('slide-scroll')
    if (el) {
      el.scrollTop = 0
    }
    // Fallback to window in case container isn't found
    window.scrollTo(0, 0)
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

  const renderLesson05 = () => {
    switch (currentSlide) {
      case 0:
        return (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-900 via-yellow-900/20 to-slate-900">
            <div className="text-center px-8">
              <h1 className={`font-cyber text-yellow-400 mb-6 uppercase tracking-wider ${isPresentation ? 'text-8xl' : 'text-6xl'}`}>
                LESSON 05
              </h1>
              <h2 className={`font-bold text-white mb-8 ${isPresentation ? 'text-5xl' : 'text-3xl'}`}>
                Structure and Localisation of Function in the Brain
              </h2>
              <p className={`text-gray-300 mb-12 max-w-3xl mx-auto ${isPresentation ? 'text-2xl' : 'text-xl'}`}>
                Explore how the brain is organized into specialized regions, each responsible for specific functions
              </p>
              <button
                onClick={nextSlide}
                className={`bg-yellow-600 hover:bg-yellow-500 text-white rounded font-cyber font-bold uppercase transition-all retro-shadow hover:scale-105 ${isPresentation ? 'px-12 py-6 text-2xl' : 'px-8 py-4 text-lg'}`}
              >
                Initialize Protocol
              </button>
            </div>
          </div>
        )
      
      case 1:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 1: Activation
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    DO NOW QUIZ
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>05 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05DoNowQuizNew isPresentation={isPresentation} />
          </div>
        )
      
      case 2:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 2: Core Content
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    BRAIN STRUCTURE
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>10 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05BrainStructure isPresentation={isPresentation} />
          </div>
        )
      
      case 3:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 2: Core Content
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    LOCALISATION OF FUNCTION
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>15 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05Localization isPresentation={isPresentation} />
          </div>
        )
      
      case 4:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 3: Check
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    UNDERSTANDING CHECK
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>08 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05UnderstandingCheck isPresentation={isPresentation} />
          </div>
        )
      
      case 5:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 4: Application
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    BRAIN MAPPING SIMULATION
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>15 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05BrainMapping isPresentation={isPresentation} />
          </div>
        )
      
      case 6:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 5: Evidence
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    RESEARCH STUDIES
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>10 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05EvidenceGrid isPresentation={isPresentation} />
          </div>
        )
      
      case 7:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 5: Evaluation
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    CRITIQUE & DEBATES
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>10 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05CritiqueGrid isPresentation={isPresentation} />
          </div>
        )
      
      case 8:
        return (
          <div id="slide-scroll" className="h-full overflow-y-auto custom-scrollbar">
            <div className="bg-slate-800/50 border-b-2 border-yellow-700 px-6 py-4">
              <div className="flex items-center justify-between max-w-7xl mx-auto">
                <div>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-yellow-400 font-cyber uppercase tracking-wider`}>
                    Phase 6: Assessment
                  </p>
                  <h2 className={`${isPresentation ? 'text-3xl' : 'text-2xl'} font-cyber font-bold text-yellow-400`}>
                    ESSAY PLANNING
                  </h2>
                </div>
                <div className="flex items-center gap-2 text-yellow-400 font-cyber bg-black border border-yellow-800 px-3 py-1">
                  <Clock size={isPresentation ? 20 : 12} />
                  <span className={isPresentation ? 'text-xl' : 'text-xs'}>12 MINS</span>
                </div>
              </div>
            </div>
            <Lesson05EssayPlan isPresentation={isPresentation} />
          </div>
        )
      
      case 9:
        return (
          <div className="flex items-center justify-center h-full bg-gradient-to-br from-slate-900 via-green-900/20 to-slate-900">
            <div className="text-center px-8">
              <div className="text-green-400 mb-8">
                <svg className="w-32 h-32 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className={`font-cyber text-green-400 mb-6 uppercase tracking-wider ${isPresentation ? 'text-7xl' : 'text-5xl'}`}>
                PROTOCOL COMPLETE
              </h1>
              <p className={`text-gray-300 mb-8 ${isPresentation ? 'text-3xl' : 'text-xl'}`}>
                Lesson 05: Brain Structure & Localisation
              </p>
              <div className="space-y-3 max-w-md mx-auto text-left">
                <div className={`bg-black/50 border border-green-500/30 p-4 rounded ${isPresentation ? 'text-xl' : 'text-base'}`}>
                  <p className="text-green-400 font-bold mb-1">✓ Brain Structure Mapped</p>
                  <p className="text-gray-400 text-sm">4 lobes, cerebellum, language areas</p>
                </div>
                <div className={`bg-black/50 border border-green-500/30 p-4 rounded ${isPresentation ? 'text-xl' : 'text-base'}`}>
                  <p className="text-green-400 font-bold mb-1">✓ Localisation Understood</p>
                  <p className="text-gray-400 text-sm">Specific functions mapped to regions</p>
                </div>
                <div className={`bg-black/50 border border-green-500/30 p-4 rounded ${isPresentation ? 'text-xl' : 'text-base'}`}>
                  <p className="text-green-400 font-bold mb-1">✓ Evidence Evaluated</p>
                  <p className="text-gray-400 text-sm">Research studies and critiques analyzed</p>
                </div>
              </div>
            </div>
          </div>
        )
      
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-300 overflow-hidden">
      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'w-80' : 'w-0'} bg-black border-r border-yellow-900 transition-all duration-300 flex flex-col z-20 shadow-2xl relative overflow-hidden`}>
        <div className="p-6 border-b border-yellow-900 flex justify-between items-center">
          <span className="font-cyber font-bold text-2xl text-yellow-500 tracking-wider">BIOPSYCHOLOGY</span>
          <button onClick={() => setSidebarOpen(false)} className="text-zinc-500 hover:text-white">
            <X size={20}/>
          </button>
        </div>
        <div className="flex-grow overflow-y-auto py-4 custom-scrollbar">
          {lessons.map((lesson) => (
            <button
              key={lesson.id}
              onClick={() => handleLessonSelect(lesson.id)}
              className={`w-full text-left px-6 py-4 border-l-4 transition-all text-sm font-bold font-cyber ${
                currentLesson === lesson.id
                  ? 'border-yellow-500 bg-yellow-900/20 text-white shadow-[inset_4px_0_0_0_#854d0e]'
                  : 'border-transparent text-zinc-600 hover:bg-zinc-900 hover:text-yellow-400'
              } ${!lesson.active ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <div className="flex items-center justify-between">
                <span className="tracking-tight">{lesson.title}</span>
                {currentLesson === lesson.id && (
                  <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_5px_#854d0e]"></div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col h-full relative bg-zinc-950">
        {/* Top Controls */}
        <div className="absolute top-4 left-4 z-50 flex gap-2">
          {!isSidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="bg-black p-2 border border-yellow-800 text-yellow-500 hover:bg-yellow-900/30 hover:text-white shadow-lg"
            >
              <Menu size={20} />
            </button>
          )}
        </div>

        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <button
            onClick={togglePresentation}
            className={`p-2 border text-yellow-500 hover:text-white hover:bg-yellow-900/30 transition-all ${
              isPresentation ? 'bg-yellow-700 text-black border-yellow-500' : 'bg-black border-yellow-800'
            }`}
            title="Presentation Mode"
          >
            <Projector size={20} />
          </button>
          <button
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="bg-black p-2 border border-yellow-800 text-yellow-500 hover:text-white hover:bg-yellow-900/30 transition-all"
            title={isSidebarOpen ? "Maximize Content" : "Show Sidebar"}
          >
            {isSidebarOpen ? <Maximize2 size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-black w-full border-b border-yellow-900">
          <div
            className="h-full bg-yellow-600 transition-all duration-500 shadow-[0_0_10px_#854d0e]"
            style={{ width: `${((currentSlide + 1) / slideCount) * 100}%` }}
          />
        </div>

        {/* Main Slide Area */}
        <main
          className="flex-grow relative overflow-hidden bg-zinc-950"
          style={{ zoom: isPresentation ? "1.25" : "1" }}
        >
          {currentLesson === 5 && renderLesson05()}
        </main>

        {/* Bottom Navigation */}
        <div className="h-20 border-t border-yellow-900 bg-black flex items-center justify-between px-8 z-10">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-sm font-cyber border transition-all ${
              currentSlide === 0
                ? 'border-transparent text-zinc-700 cursor-not-allowed'
                : 'border-yellow-800 text-yellow-500 hover:bg-yellow-900/30 hover:text-white'
            }`}
          >
            <ChevronLeft size={16} /> PREV
          </button>
          
          <span className="text-yellow-700 font-cyber text-xs tracking-widest">
            {currentSlide + 1} / {slideCount}
          </span>
          
          <button
            onClick={nextSlide}
            disabled={currentSlide === slideCount - 1}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-sm font-cyber border transition-all ${
              currentSlide === slideCount - 1
                ? 'border-transparent text-zinc-700 cursor-not-allowed'
                : 'bg-yellow-700 text-black border-yellow-600 hover:bg-yellow-500 hover:shadow-[0_0_15px_#854d0e]'
            }`}
          >
            NEXT <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
