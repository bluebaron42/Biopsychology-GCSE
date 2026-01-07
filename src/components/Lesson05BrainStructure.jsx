import React, { useState } from 'react'
import { Brain, Eye, Hand, Ear, MessageSquare } from 'lucide-react'

export default function Lesson05BrainStructure({ isPresentation }) {
  const [selectedLobe, setSelectedLobe] = useState(null)

  const lobes = [
    {
      id: 'frontal',
      name: 'Frontal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Brain,
      description: 'Contains the motor area which controls voluntary movement on the opposite side of the body. Also responsible for planning and higher-level thinking.',
      position: 'top-[20%] left-[30%]'
    },
    {
      id: 'parietal',
      name: 'Parietal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Hand,
      description: 'Contains the somatosensory area which receives sensory information from the skin to produce sensations related to pressure, pain, and temperature.',
      position: 'top-[20%] left-[55%]'
    },
    {
      id: 'occipital',
      name: 'Occipital Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Eye,
      description: 'Contains the visual area. Each eye sends information to both visual cortices. Damage may result in blindness in part of the visual field.',
      position: 'top-[50%] left-[75%]'
    },
    {
      id: 'temporal',
      name: 'Temporal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Ear,
      description: 'Contains the auditory area which analyzes speech-based information. Damage may cause partial hearing loss - the more extensive the damage, the more severe the loss.',
      position: 'top-[50%] left-[35%]'
    }
  ]

  const cerebellum = {
    id: 'cerebellum',
    name: 'Cerebellum',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-900/20',
    borderColor: 'border-yellow-800',
    description: 'The word cerebellum literally means "little brain" and it sits at the back and bottom of the brain. It controls motor skills and balance, coordinates muscles to allow precise movements. Recent research shows it may also be involved in language and cognition.',
    position: 'bottom-[15%] left-[70%]'
  }

  // Visuals removed per request

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-6xl mx-auto`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Brain Structure Info */}
        <div className="space-y-4">
          <div className={`bg-yellow-900/20 border border-yellow-800 rounded-lg p-6`}>
            <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400 mb-4 flex items-center gap-2`}>
              <Brain className="w-6 h-6" />
              Brain Structure Overview
            </h3>
            <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 mb-4`}>
              The brain is divided into two hemispheres - left and right. The top surface layer of the brain is called the cerebral cortex, which appears gray due to the location of cell bodies (called "gray matter").
            </p>
            <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300`}>
              The cerebral cortex is divided into four lobes, each with different functions. Click on each lobe below to explore:
            </p>
          </div>

          <div className="space-y-3">
            {lobes.map((lobe) => (
              <button
                key={lobe.id}
                onClick={() => setSelectedLobe(lobe)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                  selectedLobe?.id === lobe.id 
                    ? `${lobe.borderColor} ${lobe.bgColor}` 
                    : 'border-slate-700 bg-slate-800/50 hover:border-yellow-600'
                }`}
              >
                <div className="flex items-center gap-3">
                  <lobe.icon className={`w-5 h-5 ${lobe.color}`} />
                  <span className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold ${lobe.color}`}>
                    {lobe.name}
                  </span>
                </div>
              </button>
            ))}
            <button
              onClick={() => setSelectedLobe(cerebellum)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedLobe?.name === cerebellum.name 
                  ? `${cerebellum.borderColor} ${cerebellum.bgColor}` 
                  : 'border-slate-700 bg-slate-800/50 hover:border-yellow-600'
              }`}
            >
              <div className="flex items-center gap-3">
                <Brain className={`w-5 h-5 ${cerebellum.color}`} />
                <span className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold ${cerebellum.color}`}>
                  {cerebellum.name}
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Right: Selected Lobe Details */}
        <div>
          {selectedLobe ? (
            <div className={`${selectedLobe.bgColor} border ${selectedLobe.borderColor} rounded-lg p-6 h-full`}>
              <div className="flex items-center gap-3 mb-4">
                {selectedLobe.icon && <selectedLobe.icon className={`w-8 h-8 ${selectedLobe.color}`} />}
                <h4 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold ${selectedLobe.color}`}>
                  {selectedLobe.name}
                </h4>
              </div>
              <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 leading-relaxed`}>
                {selectedLobe.description}
              </p>

              {/* Visual removed */}
            </div>
          ) : (
            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 h-full flex items-center justify-center">
              <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-500 text-center`}>
                Select a brain structure to view its function
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Key Terms */}
      <div className="mt-6 bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-yellow-400 mb-3`}>
          Key Terms
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">Cerebral Cortex:</span> The outer layer of the brain, approximately 3mm thick, responsible for higher-level thinking.
            </p>
          </div>
          <div>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">Hemispheres:</span> The brain is divided into left and right hemispheres, connected by the corpus callosum.
            </p>
          </div>
          <div>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">Gray Matter:</span> The regions of the brain where neuron cell bodies are located, giving it a grayish appearance.
            </p>
          </div>
          <div>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">Contralateral:</span> Each hemisphere controls the opposite side of the body (e.g., left hemisphere controls right side).
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
