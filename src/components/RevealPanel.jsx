import React, { useState } from 'react'
import { Unlock, Lock } from 'lucide-react'

export default function RevealPanel({
  title,
  children,
  isPresentation,
  initiallyRevealed = false,
  revealLabel = 'Reveal',
  hideLabel = 'Hide',
}) {
  const [revealed, setRevealed] = useState(initiallyRevealed)

  return (
    <div className="bg-slate-800/40 border border-slate-700 rounded-lg overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/40 border-b border-slate-700">
        <div className={`${isPresentation ? 'text-lg' : 'text-base'} font-semibold text-yellow-300`}>
          {title}
        </div>
        <button
          onClick={() => setRevealed(!revealed)}
          className="flex items-center gap-2 px-3 py-2 bg-yellow-600 text-white rounded hover:bg-yellow-500 transition-all"
        >
          {revealed ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
          <span className={`${isPresentation ? 'text-base' : 'text-sm'} font-semibold`}>
            {revealed ? hideLabel : revealLabel}
          </span>
        </button>
      </div>

      {revealed && (
        <div className="p-4">
          {children}
        </div>
      )}
    </div>
  )
}
