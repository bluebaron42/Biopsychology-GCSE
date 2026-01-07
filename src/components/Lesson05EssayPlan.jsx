import React, { useState } from 'react'
import { GraduationCap, CheckCircle, BookOpen, Lock, Unlock } from 'lucide-react'

export default function Lesson05EssayPlan({ isPresentation }) {
  const [expandedSection, setExpandedSection] = useState(null)
  const [showContent, setShowContent] = useState(false)

  const essayStructure = {
    question: 'Outline and evaluate research into localization of function in the brain. (8 marks)',
    timeAllocation: '12 minutes recommended',
    breakdown: {
      ao1: '4 marks - Knowledge and Understanding',
      ao3: '4 marks - Evaluation and Critical Analysis'
    }
  }

  const ao1Content = [
    {
      id: 1,
      title: 'Introduction - Define Localization',
      points: [
        'Define localization of function: specific areas of the brain are responsible for specific functions',
        'Mention the cerebral cortex is divided into four lobes',
        'Introduce concept that damage to specific areas affects specific functions'
      ],
      example: 'Localization of function refers to the principle that particular areas of the brain are responsible for particular functions, such as the motor area in the frontal lobe controlling voluntary movement.'
    },
    {
      id: 2,
      title: 'Brain Structure Overview',
      points: [
        'Four lobes: frontal, parietal, temporal, occipital',
        'Motor area (frontal lobe) - voluntary movement',
        'Somatosensory area (parietal lobe) - sensory information',
        'Visual area (occipital lobe) - visual processing',
        'Auditory area (temporal lobe) - sound processing',
        'Cerebellum - motor skills and balance'
      ],
      example: 'The motor area in the frontal lobe controls voluntary movements on the opposite (contralateral) side of the body. The visual area in the occipital lobe processes visual information, with each hemisphere receiving input from both eyes.'
    },
    {
      id: 3,
      title: 'Language Areas',
      points: [
        'Broca\'s area (left frontal lobe) - speech production',
        'Damage causes Broca\'s aphasia: slow, laborious speech but comprehension intact',
        'Wernicke\'s area (left temporal lobe) - language comprehension',
        'Damage causes Wernicke\'s aphasia: fluent but meaningless speech, poor comprehension'
      ],
      example: 'Broca\'s area, identified by Paul Broca in 1861, is responsible for speech production. His patient "Tan" could understand language but could only produce the word "tan" due to damage to this area.'
    }
  ]

  const ao3Content = [
    {
      id: 1,
      title: 'Research Evidence (+)',
      points: [
        'Case study: Phineas Gage (1848) - frontal lobe damage caused personality changes',
        'Broca\'s patients (1861) - speech production deficits from left frontal damage',
        'Wernicke\'s patients (1874) - comprehension deficits from left temporal damage',
        'Modern evidence: Peterson et al. (1988) PET scans confirmed activation patterns'
      ],
      elaboration: 'Evaluate: Convergence of evidence from different methods (case studies + brain imaging) strengthens validity. However, case studies have limitations (individual differences, cannot establish causation).'
    },
    {
      id: 2,
      title: 'Practical Applications (+)',
      points: [
        'Neurosurgery - brain mapping before operations to preserve critical areas',
        'Rehabilitation - predicting effects of stroke based on damage location',
        'Diagnosis - understanding symptoms based on injury site'
      ],
      elaboration: 'Evaluate: Real-world value demonstrates practical validity of localization theory. Successful medical applications support the accuracy of localization research.'
    },
    {
      id: 3,
      title: 'Limitation: Oversimplification (-)',
      points: [
        'Brain functions involve networks, not isolated areas',
        'Language requires Broca\'s area, Wernicke\'s area, motor cortex, and connections',
        'Complex behaviors need multiple regions working together'
      ],
      elaboration: 'Counter-argument: While areas have specialized functions, most behaviors require integrated brain networks. Localization may be too simplistic a view of brain organization.'
    },
    {
      id: 4,
      title: 'Limitation: Brain Plasticity (-)',
      points: [
        'Brain can reorganize after damage, especially in children',
        'Other areas can compensate for lost functions',
        'Challenges idea of fixed localization'
      ],
      elaboration: 'Evidence: Children who have hemispherectomy can still develop language abilities as the remaining hemisphere reorganizes. This demonstrates functions are not permanently fixed to specific locations.'
    },
    {
      id: 5,
      title: 'Alternative: Holistic/Network Theory',
      points: [
        'Lashley proposed distributed rather than localized functions',
        'Modern view: neural networks across multiple regions',
        'Default Mode Network shows coordination across distant brain areas'
      ],
      elaboration: 'Conclusion: Modern neuroscience suggests a middle ground - specific areas are specialized but work as part of larger integrated networks.'
    }
  ]

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-5xl mx-auto`}>
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="w-6 h-6 text-yellow-400" />
          <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400`}>
            8-Mark Essay Plan
          </h3>
        </div>
        
        <div className="bg-slate-800/50 rounded-lg p-4 mb-4">
          <p className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-white mb-2`}>
            {essayStructure.question}
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-400">
            <span>⏱️ {essayStructure.timeAllocation}</span>
            <span>📝 {essayStructure.breakdown.ao1}</span>
            <span>🔍 {essayStructure.breakdown.ao3}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-900/20 border border-blue-800 rounded-lg p-4">
            <h4 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-blue-400 mb-2`}>
              AO1: Knowledge (4 marks)
            </h4>
            <ul className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-300 space-y-1`}>
              <li>• Define localization</li>
              <li>• Describe brain structures</li>
              <li>• Explain functional areas</li>
              <li>• Detail language areas</li>
            </ul>
          </div>
          <div className="bg-purple-900/20 border border-purple-800 rounded-lg p-4">
            <h4 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-purple-400 mb-2`}>
              AO3: Evaluation (4 marks)
            </h4>
            <ul className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-300 space-y-1`}>
              <li>• Research evidence analysis</li>
              <li>• Strengths & applications</li>
              <li>• Limitations & critiques</li>
              <li>• Alternative theories</li>
            </ul>
          </div>
        </div>

        {/* Decrypt Button */}
        <div className="mt-6">
          <button
            onClick={() => setShowContent(!showContent)}
            className="w-full px-6 py-3 bg-yellow-600 text-white rounded-lg hover:bg-yellow-500 font-semibold transition-all flex items-center justify-center gap-2"
          >
            {showContent ? (
              <>
                <Lock className="w-5 h-5" />
                Hide Essay Plan
              </>
            ) : (
              <>
                <Unlock className="w-5 h-5" />
                Decrypt Essay Plan
              </>
            )}
          </button>
        </div>
      </div>

      {/* AO1 Section */}
      {showContent && (
      <div className="mb-6">
        <div className="bg-blue-900/20 border-2 border-blue-800 rounded-lg overflow-hidden">
          <div className="bg-blue-900/40 p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-blue-400" />
              <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-blue-400`}>
                AO1: Description & Knowledge (4 marks)
              </h4>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {ao1Content.map((section) => (
              <div key={section.id} className="border border-blue-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedSection(expandedSection === `ao1-${section.id}` ? null : `ao1-${section.id}`)}
                  className="w-full text-left p-4 bg-slate-800/50 hover:bg-slate-800 transition-all flex items-center justify-between"
                >
                  <span className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-blue-300`}>
                    {section.title}
                  </span>
                  <CheckCircle className={`w-4 h-4 text-blue-400`} />
                </button>
                {expandedSection === `ao1-${section.id}` && (
                  <div className="p-4 bg-slate-900/30">
                    <ul className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 space-y-2 mb-3`}>
                      {section.points.map((point, idx) => (
                        <li key={idx}>• {point}</li>
                      ))}
                    </ul>
                    <div className="bg-blue-900/20 border border-blue-800 rounded p-3">
                      <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-300 italic`}>
                        <span className="font-semibold text-blue-300">Example: </span>
                        {section.example}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* AO3 Section */}
      {showContent && (
      <div className="mb-6">
        <div className="bg-purple-900/20 border-2 border-purple-800 rounded-lg overflow-hidden">
          <div className="bg-purple-900/40 p-4">
            <div className="flex items-center gap-3">
              <BookOpen className="w-5 h-5 text-purple-400" />
              <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-purple-400`}>
                AO3: Evaluation & Analysis (4 marks)
              </h4>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {ao3Content.map((section) => (
              <div key={section.id} className="border border-purple-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedSection(expandedSection === `ao3-${section.id}` ? null : `ao3-${section.id}`)}
                  className="w-full text-left p-4 bg-slate-800/50 hover:bg-slate-800 transition-all flex items-center justify-between"
                >
                  <span className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-purple-300`}>
                    {section.title}
                  </span>
                  <CheckCircle className={`w-4 h-4 text-purple-400`} />
                </button>
                {expandedSection === `ao3-${section.id}` && (
                  <div className="p-4 bg-slate-900/30">
                    <ul className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 space-y-2 mb-3`}>
                      {section.points.map((point, idx) => (
                        <li key={idx}>• {point}</li>
                      ))}
                    </ul>
                    <div className="bg-purple-900/20 border border-purple-800 rounded p-3">
                      <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-300 italic`}>
                        <span className="font-semibold text-purple-300">Elaboration: </span>
                        {section.elaboration}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      )}

      {/* Exam Tips */}
      {showContent && (
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-yellow-400 mb-4`}>
          Exam Strategy Tips
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">✓ Do:</span> Use specific research examples (Broca, Wernicke, Phineas Gage, Peterson et al.)
            </p>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">✓ Do:</span> Balance AO1 and AO3 - equal weight (4 marks each)
            </p>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-yellow-400">✓ Do:</span> Use specialist terminology (contralateral, aphasia, lateralization)
            </p>
          </div>
          <div className="space-y-2">
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-red-400">✗ Don't:</span> Just describe - always analyze and evaluate
            </p>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-red-400">✗ Don't:</span> Forget to include both strengths and limitations
            </p>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
              <span className="font-semibold text-red-400">✗ Don't:</span> Write everything you know - stay focused on the question
            </p>
          </div>
        </div>
      </div>
      )}
    </div>
  )
}
