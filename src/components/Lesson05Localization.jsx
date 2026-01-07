import React, { useState } from 'react'
import { Activity, Eye, Ear, MessageSquare, Hand, AlertCircle } from 'lucide-react'

export default function Lesson05Localization({ isPresentation }) {
  const [selectedArea, setSelectedArea] = useState(null)

  const functionalAreas = [
    {
      id: 'motor',
      name: 'Motor Area',
      location: 'Frontal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Activity,
      function: 'Controls voluntary movement',
      details: 'The motor area is located in the frontal lobe and controls voluntary movements on the opposite side of the body. This means damage to the left hemisphere motor area would affect movement on the right side of the body.',
      damage: 'Damage may result in loss of control over fine motor movements.'
    },
    {
      id: 'somatosensory',
      name: 'Somatosensory Area',
      location: 'Parietal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Hand,
      function: 'Processes sensory information',
      details: 'The somatosensory area is in the parietal lobe and processes sensory information from the skin. It receives input about pressure, pain, and temperature to produce sensations in different parts of the body.',
      damage: 'Damage could result in numbness or altered sensation in specific body regions.'
    },
    {
      id: 'visual',
      name: 'Visual Area',
      location: 'Occipital Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Eye,
      function: 'Processes visual information',
      details: 'The visual area is in the occipital lobe at the back of the brain. Each eye sends information from both the left and right visual fields to both visual cortices. The right visual cortex receives information from the left visual field and vice versa.',
      damage: 'Damage to the left hemisphere may result in blindness in the right visual field of both eyes.'
    },
    {
      id: 'auditory',
      name: 'Auditory Area',
      location: 'Temporal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: Ear,
      function: 'Processes sound information',
      details: 'The auditory area is located in the temporal lobe and analyzes speech-based information. Damage to this area may produce partial hearing loss - the more extensive the damage, the more serious the loss.',
      damage: 'Damage may cause partial hearing loss; severity depends on extent of damage.'
    },
    {
      id: 'broca',
      name: "Broca's Area",
      location: 'Left Frontal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: MessageSquare,
      function: 'Speech production',
      details: "Broca's area is found in the left frontal lobe and is responsible for speech production. Identified by Paul Broca in the 1880s, damage to this area causes difficulty speaking but understanding remains relatively unaffected.",
      damage: "Broca's aphasia: slow, laborious speech that lacks fluency. Patients understand language but struggle to produce it."
    },
    {
      id: 'wernicke',
      name: "Wernicke's Area",
      location: 'Left Temporal Lobe',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-900/20',
      borderColor: 'border-yellow-800',
      icon: MessageSquare,
      function: 'Language comprehension',
      details: "Wernicke's area is in the left temporal lobe and is responsible for language comprehension. Patients with damage to Wernicke's area produce fluent but meaningless speech and have difficulty understanding language.",
      damage: "Wernicke's aphasia: fluent but nonsensical speech. Patients speak easily but struggle to understand language or use the correct words."
    }
  ]

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-6xl mx-auto`}>
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6 mb-6">
        <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400 mb-4`}>
          Localisation of Function in the Brain
        </h3>
        <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300 mb-4`}>
          Localisation of function refers to the principle that specific areas of the brain are responsible for particular functions. This means that particular areas of the brain do particular jobs - for example, the visual area processes visual information.
        </p>
        <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300`}>
          If a specific brain area becomes damaged through illness or injury, the function associated with that area will also be affected.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Function Areas List */}
        <div className="space-y-3">
          <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-semibold text-yellow-400 mb-3`}>
            Functional Areas
          </h4>
          {functionalAreas.map((area) => (
            <button
              key={area.id}
              onClick={() => setSelectedArea(area)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedArea?.id === area.id 
                  ? `${area.borderColor} ${area.bgColor}` 
                  : 'border-slate-700 bg-slate-800/50 hover:border-yellow-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <area.icon className={`w-5 h-5 ${area.color} mt-1`} />
                <div>
                  <div className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold ${area.color}`}>
                    {area.name}
                  </div>
                  <div className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-400 mt-1`}>
                    {area.location} • {area.function}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Area Details */}
        <div>
          {selectedArea ? (
            <div className={`${selectedArea.bgColor} border ${selectedArea.borderColor} rounded-lg p-6`}>
              <div className="flex items-center gap-3 mb-4">
                <selectedArea.icon className={`w-8 h-8 ${selectedArea.color}`} />
                <div>
                  <h4 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold ${selectedArea.color}`}>
                    {selectedArea.name}
                  </h4>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-400`}>
                    {selectedArea.location}
                  </p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h5 className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-yellow-300 mb-2`}>
                    Function
                  </h5>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                    {selectedArea.details}
                  </p>
                </div>

                <div className="bg-red-900/20 border border-red-800 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-5 h-5 text-red-400 mt-0.5" />
                    <div>
                      <h5 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-red-400 mb-1`}>
                        Effects of Damage
                      </h5>
                      <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-300`}>
                        {selectedArea.damage}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 h-full flex items-center justify-center">
              <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-500 text-center`}>
                Select a functional area to explore its role
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Language Areas Comparison */}
      <div className="mt-6 bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-yellow-400 mb-4`}>
          Language Areas: Broca's vs Wernicke's
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h5 className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-yellow-400 mb-2`}>
              Broca's Area
            </h5>
            <ul className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 space-y-2`}>
              <li>• <span className="font-semibold">Location:</span> Left frontal lobe</li>
              <li>• <span className="font-semibold">Function:</span> Speech production</li>
              <li>• <span className="font-semibold">Damage effect:</span> Slow, laborious speech</li>
              <li>• <span className="font-semibold">Comprehension:</span> Remains intact</li>
            </ul>
          </div>
          <div className="bg-slate-800/50 rounded-lg p-4">
            <h5 className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-yellow-400 mb-2`}>
              Wernicke's Area
            </h5>
            <ul className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300 space-y-2`}>
              <li>• <span className="font-semibold">Location:</span> Left temporal lobe</li>
              <li>• <span className="font-semibold">Function:</span> Language comprehension</li>
              <li>• <span className="font-semibold">Damage effect:</span> Fluent but nonsensical speech</li>
              <li>• <span className="font-semibold">Comprehension:</span> Severely impaired</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
