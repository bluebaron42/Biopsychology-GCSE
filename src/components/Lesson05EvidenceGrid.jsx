import React, { useState } from 'react'
import { FileText, Users, TrendingUp } from 'lucide-react'

export default function Lesson05EvidenceGrid({ isPresentation }) {
  const [selectedStudy, setSelectedStudy] = useState(null)

  const studies = [
    {
      id: 1,
      name: 'Phineas Gage (1848)',
      type: 'Case Study',
      sample: 'Single case - railway worker',
      method: 'Naturalistic observation following accident',
      findings: 'An iron rod passed through Gage\'s left frontal lobe during an explosion. He survived but experienced dramatic personality changes - became impulsive, aggressive, and unable to plan. His physical abilities remained intact.',
      relevance: 'Demonstrated that the frontal lobe is responsible for higher-level thinking, planning, and personality. Provided early evidence for localization of function, showing that damage to specific brain areas affects specific functions while leaving others intact.',
      citation: 'Harlow, J.M. (1868). Recovery from the passage of an iron bar through the head. Publications of the Massachusetts Medical Society, 2, 327-347.'
    },
    {
      id: 2,
      name: 'Paul Broca\'s Patients (1861)',
      type: 'Case Studies',
      sample: 'Multiple patients with speech difficulties',
      method: 'Post-mortem examination of brain tissue',
      findings: 'Broca studied patients who could understand language but struggled to produce speech. Post-mortem examinations revealed damage to the same area of the left frontal lobe in all cases. His first patient, "Tan", could only say the word "tan".',
      relevance: 'Identified Broca\'s area as critical for speech production. Established that language functions are localized to specific brain regions and are typically lateralized to the left hemisphere. This was groundbreaking evidence for localization of function.',
      citation: 'Broca, P. (1861). Remarques sur le siège de la faculté du langage articulé, suivies d\'une observation d\'aphémie. Bulletin de la Société Anatomique, 6, 330-357.'
    },
    {
      id: 3,
      name: 'Wernicke\'s Area Discovery (1874)',
      type: 'Case Studies', 
      sample: 'Patients with language comprehension deficits',
      method: 'Clinical observation and post-mortem analysis',
      findings: 'Carl Wernicke identified patients who could produce fluent speech but couldn\'t understand language or use meaningful words. Post-mortem showed damage to the left temporal lobe, a different location from Broca\'s area.',
      relevance: 'Demonstrated that different aspects of language (production vs. comprehension) are controlled by different brain areas. Further supported localization theory by showing that specific brain regions have specialized functions. Highlighted the complexity of language processing in the brain.',
      citation: 'Wernicke, C. (1874). Der aphasische Symptomencomplex. Breslau: Cohn & Weigert.'
    },
    {
      id: 4,
      name: 'Peterson et al. (1988)',
      type: 'Brain Imaging Study',
      sample: '9 right-handed participants',
      method: 'PET scans during language tasks',
      findings: 'Used PET scans to show brain activity during different language tasks. Found that Wernicke\'s area was active during listening tasks, while Broca\'s area was active during speech production tasks. Different areas activated for different aspects of language processing.',
      relevance: 'Provided modern neuroimaging evidence supporting the localization of language functions identified through earlier case studies. Showed that specific brain areas are activated during specific cognitive tasks, validating the concept of functional specialization in the brain.',
      citation: 'Peterson, S.E., Fox, P.T., Posner, M.I., Mintun, M., & Raichle, M.E. (1988). Positron emission tomographic studies of the cortical anatomy of single-word processing. Nature, 331, 585-589.'
    }
  ]

  return (
    <div className={`${isPresentation ? 'p-8' : 'p-6'} max-w-6xl mx-auto`}>
      <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-6 h-6 text-yellow-400" />
          <h3 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400`}>
            Research Evidence
          </h3>
        </div>
        <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-300`}>
          Explore the key research studies that have established our understanding of brain localization and structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Cards */}
        <div className="space-y-4">
          {studies.map((study) => (
            <button
              key={study.id}
              onClick={() => setSelectedStudy(study)}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                selectedStudy?.id === study.id
                  ? 'border-yellow-500 bg-yellow-900/20'
                  : 'border-slate-700 bg-slate-800/50 hover:border-yellow-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <Users className={`w-5 h-5 text-yellow-400 flex-shrink-0 mt-1`} />
                <div className="flex-1">
                  <h4 className={`${isPresentation ? 'text-lg' : 'text-base'} font-bold text-yellow-400 mb-1`}>
                    {study.name}
                  </h4>
                  <p className={`${isPresentation ? 'text-sm' : 'text-xs'} text-gray-400`}>
                    {study.type} • {study.sample}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Study Details */}
        <div>
          {selectedStudy ? (
            <div className="bg-yellow-900/20 border border-yellow-800 rounded-lg p-6 sticky top-4">
              <div className="mb-4">
                <h4 className={`${isPresentation ? 'text-2xl' : 'text-xl'} font-bold text-yellow-400 mb-2`}>
                  {selectedStudy.name}
                </h4>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {selectedStudy.type}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <h5 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-yellow-300 mb-2`}>
                    Sample
                  </h5>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                    {selectedStudy.sample}
                  </p>
                </div>

                <div className="bg-slate-800/50 rounded-lg p-4">
                  <h5 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-yellow-300 mb-2`}>
                    Method
                  </h5>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                    {selectedStudy.method}
                  </p>
                </div>

                <div className="bg-slate-800/50 rounded-lg p-4">
                  <h5 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-yellow-300 mb-2 flex items-center gap-2`}>
                    <TrendingUp className="w-4 h-4" />
                    Key Findings
                  </h5>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                    {selectedStudy.findings}
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-800 rounded-lg p-4">
                  <h5 className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold text-green-300 mb-2`}>
                    Relevance to Localization
                  </h5>
                  <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
                    {selectedStudy.relevance}
                  </p>
                </div>

                <div className="bg-slate-900/50 rounded-lg p-3">
                  <p className={`${isPresentation ? 'text-xs' : 'text-[10px]'} text-gray-500 italic`}>
                    {selectedStudy.citation}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-slate-800/30 border border-slate-700 rounded-lg p-6 h-full flex items-center justify-center">
              <p className={`${isPresentation ? 'text-lg' : 'text-base'} text-gray-500 text-center`}>
                Select a study to view detailed information
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <div className="mt-6 bg-yellow-900/20 border border-yellow-800 rounded-lg p-6">
        <h4 className={`${isPresentation ? 'text-xl' : 'text-lg'} font-bold text-yellow-400 mb-3`}>
          Research Timeline
        </h4>
        <div className="space-y-2">
          <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
            <span className="font-semibold text-yellow-400">1848:</span> Phineas Gage's accident provided the first major evidence for frontal lobe function
          </p>
          <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
            <span className="font-semibold text-yellow-400">1861:</span> Paul Broca identified the speech production area (Broca's area)
          </p>
          <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
            <span className="font-semibold text-yellow-400">1874:</span> Carl Wernicke discovered the language comprehension area (Wernicke's area)
          </p>
          <p className={`${isPresentation ? 'text-base' : 'text-sm'} text-gray-300`}>
            <span className="font-semibold text-yellow-400">1988:</span> Modern brain imaging (PET scans) confirmed localization with living participants
          </p>
        </div>
      </div>
    </div>
  )
}
