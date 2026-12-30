import { useEffect, useState } from 'react'
import { SectionTitle, Card, CardTitle, NoteBox } from '../components/ui'
import { setupSteps } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

const STORAGE_KEY = 'hellscape-setup-progress'

export default function Setup() {
  const totalItems = setupSteps.reduce((acc, s) => acc + s.items.length, 0)
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked))
  }, [checked])

  const doneCount = Object.values(checked).filter(Boolean).length
  const progress = Math.round((doneCount / totalItems) * 100)

  const toggle = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }))

  const reset = () => {
    setChecked({})
    localStorage.removeItem(STORAGE_KEY)
  }

  return (
    <div>
      <SectionTitle
        icon="📋"
        title="Preparação da Partida"
        subtitle="Checklist interativo passo a passo. Marque cada item conforme monta a mesa — seu progresso fica salvo neste navegador."
      />

      <ManualFigure className="mb-6" src="/manual/setup-hero.jpg" alt="Componentes e tabuleiro usados na preparação do herói" caption="Confira os componentes de cada herói antes de iniciar a missão." page={13} />

      {/* Progress bar */}
      <Card className="mb-6 sticky top-[57px] lg:top-4 z-30 border-ember-400/40">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-semibold text-gray-200">Progresso da preparação</span>
              <span className="text-ember-300 font-bold">
                {doneCount}/{totalItems} · {progress}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-abyss-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-spectral-500 to-ember-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <button
            onClick={reset}
            className="rounded-lg border border-abyss-600 bg-abyss-800 px-4 py-2 text-xs font-semibold text-gray-300 hover:border-blood-400/60 hover:text-blood-400 transition-colors"
          >
            ↺ Reiniciar checklist
          </button>
        </div>
        {progress === 100 && (
          <p className="mt-3 text-center text-ember-300 font-display font-bold text-lg fade-up">
            🎉 Mesa pronta! Que a Luz guie os Portadores. Boa partida!
          </p>
        )}
      </Card>

      <div className="space-y-5">
        {setupSteps.map((step) => {
          const stepDone = step.items.every((_, i) => checked[`${step.step}-${i}`])
          return (
            <Card
              key={step.step}
              className={`transition-colors ${stepDone ? 'border-emerald-400/50' : ''}`}
            >
              <CardTitle icon={stepDone ? '✅' : '⬜'} color={stepDone ? 'text-emerald-300' : 'text-ember-300'}>
                Passo {step.step}: {step.title}
              </CardTitle>
              <ul className="space-y-2.5">
                {step.items.map((item, i) => {
                  const key = `${step.step}-${i}`
                  const isChecked = !!checked[key]
                  return (
                    <li key={i}>
                      <label
                        className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-all ${
                          isChecked
                            ? 'border-emerald-400/40 bg-emerald-500/10'
                            : 'border-abyss-600/50 bg-abyss-900/40 hover:border-spectral-400/40'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggle(key)}
                          className="mt-1 h-4 w-4 shrink-0 accent-emerald-400 cursor-pointer"
                        />
                        <span
                          className={`text-sm sm:text-base leading-relaxed ${
                            isChecked ? 'text-gray-400 line-through decoration-emerald-400/50' : 'text-gray-200'
                          }`}
                        >
                          {item}
                        </span>
                      </label>
                    </li>
                  )
                })}
              </ul>
              {step.note && (
                <NoteBox type="info">{step.note}</NoteBox>
              )}
            </Card>
          )
        })}
      </div>

      <div className="mt-8">
        <NoteBox type="tip">
          <strong>Dica:</strong> na dúvida sobre uma Missão específica, consulte a seção{' '}
          <strong>Missões</strong> — cada uma lista as peças necessárias e os marcadores de preparação.
        </NoteBox>
      </div>
    </div>
  )
}
