import React, { useState } from 'react'
import { ThumbsUp, ThumbsDown, AlertTriangle } from 'lucide-react'

export default function Lesson05CritiqueGrid({ isPresentation }) {
  const [activeTab, setActiveTab] = useState('strengths')

  const strengths = [
    {
      id: 1,
      title: 'Strong Research Support',
      description: 'Localization theory is supported by extensive research evidence spanning from historical case studies (Broca, Wernicke, Phineas Gage) to modern brain imaging techniques (fMRI, PET scans). This convergence of evidence from different methodologies strengthens the validity of the theory.',
      example: 'Peterson et al. (1988) used PET scans to show activation in Broca\'s area during speech production and Wernicke\'s area during language comprehension, confirming findings from earlier case studies.'
    },
    {
      id: 2,
      title: 'Practical Applications',
      description: 'Understanding localization has led to significant medical advances. Surgeons can perform more precise brain surgery, targeting specific areas while avoiding critical functional regions. It also helps in rehabilitation planning for stroke patients.',
      example: 'Neurosurgeons use brain mapping before removing tumors to identify and preserve language areas, preventing permanent language deficits.'
    },
    {
      id: 3,
      title: 'Predictive Value',
      description: 'Knowledge of localization allows medical professionals to predict the effects of brain damage based on the location of injury. This helps in diagnosis, prognosis, and treatment planning.',
      example: 'A stroke affecting the left frontal lobe can be predicted to cause speech production difficulties but leave comprehension intact, guiding appropriate speech therapy interventions.'
    }
  ]

  const limitations = [
    {
      id: 1,
      title: 'Oversimplification',
      description: 'Localization theory may oversimplify brain function by suggesting that specific areas work in isolation. In reality, most complex behaviors involve communication between multiple brain regions working together as networks.',
      example: 'Language processing involves not just Broca\'s and Wernicke\'s areas, but also the motor cortex, auditory cortex, and connections between hemispheres. The arcuate fasciculus connects Broca\'s and Wernicke\'s areas, showing language requires integrated networks.'
    },
    {
      id: 2,
      title: 'Individual Differences',
      description: 'Brain organization varies between individuals. Factors like handedness, age, sex, and experience can affect how functions are localized. This means localization patterns are not universal.',
      example: 'While language is typically left-lateralized in right-handed people, some left-handed individuals show right-hemisphere or bilateral language representation, demonstrating individual variation in localization.'
    },
    {
      id: 3,
      title: 'Brain Plasticity Challenge',
      description: 'The brain\'s plasticity (ability to reorganize) challenges strict localization. Following damage, other brain areas can sometimes take over lost functions, especially in children, suggesting functions are not permanently fixed to specific locations.',
      example: 'Children who have an entire hemisphere removed (hemispherectomy) can still develop relatively normal language abilities, as the remaining hemisphere reorganizes to compensate. This demonstrates flexibility in brain organization.'
    },
    {
      id: 4,
      title: 'Methodological Issues',
      description: 'Early evidence for localization came from case studies of brain-damaged patients. These studies have methodological limitations including lack of control, inability to establish causation, and questions about generalizability from single cases.',
      example: 'Phineas Gage\'s case, while influential, is a single individual with unique circumstances. The exact extent of his brain damage was unknown until modern reconstructions, and his personality changes may have been exaggerated in historical accounts.'
    }
  ]

  const alternatives = [
    {
      id: 1,
      title: 'Holistic Theory',
      description: 'An alternative view suggests that brain functions are distributed across the brain rather than localized to specific areas. Karl Lashley proposed that the brain works as a whole, with the extent of deficit related to the amount of damage rather than location.',
      evidence: 'Lashley\'s research with rats showed that maze-learning performance was related to the total amount of cortex removed, not the specific location, supporting a more distributed view of brain function.'
    },
    {
      id: 2,
      title: 'Neural Network Theory',
      description: 'Modern neuroscience emphasizes distributed neural networks rather than discrete localized areas. This view suggests cognitive functions emerge from patterns of activation across interconnected brain regions working together.',
      evidence: 'Default Mode Network research shows that complex processes like self-reflection and mind-wandering involve coordinated activity across multiple brain regions including the prefrontal cortex, posterior cingulate, and medial temporal lobes.'
    }
  ]

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-6xl mx-auto`}>
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="w-6 h-6 text-yellow-400" />
          <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400`}>
            Critical Evaluation
          </h3>
        </div>
        <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300`}>
          Examine the strengths and limitations of localization theory, and consider alternative explanations.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('strengths')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'strengths'
              ? 'bg-green-600 text-white'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <ThumbsUp className="w-5 h-5" />
            Strengths
          </div>
        </button>
        <button
          onClick={() => setActiveTab('limitations')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'limitations'
              ? 'bg-red-600 text-white'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <ThumbsDown className="w-5 h-5" />
            Limitations
          </div>
        </button>
        <button
          onClick={() => setActiveTab('alternatives')}
          className={`px-6 py-3 rounded-lg font-semibold transition-all ${
            activeTab === 'alternatives'
              ? 'bg-purple-600 text-white'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
          }`}
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Alternatives
          </div>
        </button>
      </div>

      {/* Content */}
      <div className="space-y-4">
        {activeTab === 'strengths' && strengths.map((strength) => (
          <div key={strength.id} className="bg-green-900/20 border border-green-800 rounded-lg p-6">
            <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-green-400 mb-3`}>
              {strength.title}
            </h4>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 mb-3`}>
              {strength.description}
            </p>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-400`}>
                <span className="font-semibold text-green-300">Example:</span> {strength.example}
              </p>
            </div>
          </div>
        ))}

        {activeTab === 'limitations' && limitations.map((limitation) => (
          <div key={limitation.id} className="bg-red-900/20 border border-red-800 rounded-lg p-6">
            <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-red-400 mb-3`}>
              {limitation.title}
            </h4>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 mb-3`}>
              {limitation.description}
            </p>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-400`}>
                <span className="font-semibold text-red-300">Example:</span> {limitation.example}
              </p>
            </div>
          </div>
        ))}

        {activeTab === 'alternatives' && alternatives.map((alternative) => (
          <div key={alternative.id} className="bg-purple-900/20 border border-purple-800 rounded-lg p-6">
            <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-purple-400 mb-3`}>
              {alternative.title}
            </h4>
            <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 mb-3`}>
              {alternative.description}
            </p>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-400`}>
                <span className="font-semibold text-purple-300">Evidence:</span> {alternative.evidence}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Box */}
      <div className="mt-6 bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-yellow-400 mb-3`}>
          Evaluation Summary
        </h4>
        <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
          While localization theory has strong research support and practical applications, it may oversimplify the complex, interconnected nature of brain function. Modern neuroscience suggests a middle ground: specific brain areas do have specialized functions, but most complex behaviors require coordinated activity across multiple regions working as integrated networks. The degree of localization varies by function and individual.
        </p>
      </div>
    </div>
  )
}
