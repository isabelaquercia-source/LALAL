import { useEffect, useState } from 'react'
import { SectionTitle, Card, CardTitle, Badge, BulletList, NoteBox } from '../components/ui'
import ManualFigure from '../components/ManualFigure'
import { AttackRangeDiagram, RoundFlowDiagram, ZoneAnatomyDiagram } from '../components/Diagrams'
import { guideModules, guideSteps } from '../data/guideData'

const STORAGE_KEY = 'hellscape-guide-progress-v1'

interface GuideProgress {
  current: number
  completed: string[]
}

function readProgress(): GuideProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<GuideProgress>
      return {
        current: Math.max(0, Math.min(guideSteps.length - 1, Number(parsed.current) || 0)),
        completed: Array.isArray(parsed.completed) ? parsed.completed.filter((id) => guideSteps.some((step) => step.id === id)) : [],
      }
    }
  } catch {
    return { current: 0, completed: [] }
  }
  return { current: 0, completed: [] }
}

export default function Guide({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [progress, setProgress] = useState<GuideProgress>(readProgress)
  const current = Math.max(0, Math.min(guideSteps.length - 1, progress.current))
  const step = guideSteps[current]
  const module = guideModules.find((candidate) => candidate.id === step.module)
  const completedCount = progress.completed.length
  const percentage = Math.round((completedCount / guideSteps.length) * 100)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      return undefined
    }
    return undefined
  }, [progress])

  const goTo = (index: number) => {
    setProgress((previous) => ({ ...previous, current: Math.max(0, Math.min(guideSteps.length - 1, index)) }))
  }

  const toggleComplete = () => {
    setProgress((previous) => ({
      ...previous,
      completed: previous.completed.includes(step.id)
        ? previous.completed.filter((id) => id !== step.id)
        : [...previous.completed, step.id],
    }))
  }

  const completeAndNext = () => {
    setProgress((previous) => ({
      current: Math.min(guideSteps.length - 1, previous.current + 1),
      completed: previous.completed.includes(step.id) ? previous.completed : [...previous.completed, step.id],
    }))
  }

  const reset = () => setProgress({ current: 0, completed: [] })

  return (
    <div>
      <SectionTitle
        icon="🧭"
        title="Guia passo a passo"
        subtitle="Uma trilha guiada por tudo o que você precisa para sair da caixa e jogar: prepare, entenda, decida, pratique e continue a campanha."
      />

      <Card className="mb-6 border-ember-400/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-gray-100">Seu progresso no Guia</span>
              <span className="font-bold text-ember-300">{completedCount}/{guideSteps.length} etapas · {percentage}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-abyss-700">
              <div className="h-full rounded-full bg-gradient-to-r from-spectral-500 to-ember-400 transition-all duration-300" style={{ width: `${percentage}%` }} />
            </div>
            <p className="mt-2 text-xs text-gray-400">O progresso fica salvo neste navegador. Você pode voltar a qualquer etapa.</p>
          </div>
          <button type="button" onClick={reset} className="min-h-11 rounded-lg border border-abyss-600 bg-abyss-800 px-4 py-2 text-sm font-semibold text-gray-300 transition-colors hover:border-blood-400/60 hover:text-blood-400">
            ↺ Começar de novo
          </button>
        </div>
      </Card>

      <div className="grid items-start gap-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="min-w-0 space-y-4 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
          {guideModules.map((guideModule) => {
            const moduleSteps = guideSteps.map((candidate, index) => ({ candidate, index })).filter(({ candidate }) => candidate.module === guideModule.id)
            return (
              <Card key={guideModule.id} className="p-3 sm:p-4">
                <h2 className="mb-2 flex items-center gap-2 px-1 font-display text-sm font-bold text-spectral-300">
                  <span aria-hidden>{guideModule.icon}</span>{guideModule.title}
                </h2>
                <div className="space-y-1">
                  {moduleSteps.map(({ candidate, index }) => {
                    const isCurrent = index === current
                    const isComplete = progress.completed.includes(candidate.id)
                    return (
                      <button
                        key={candidate.id}
                        type="button"
                        onClick={() => goTo(index)}
                        className={`flex min-h-11 w-full items-center gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition-colors duration-150 ${
                          isCurrent
                            ? 'border-ember-400/70 bg-ember-500/15 text-ember-300'
                            : 'border-transparent text-gray-300 hover:border-abyss-600 hover:bg-abyss-700/70'
                        }`}
                        aria-current={isCurrent ? 'step' : undefined}
                      >
                        <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${isComplete ? 'bg-emerald-500/20 text-emerald-300' : 'bg-abyss-700 text-gray-300'}`}>
                          {isComplete ? '✓' : index + 1}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{candidate.title}</span>
                        <span aria-hidden>{candidate.icon}</span>
                      </button>
                    )
                  })}
                </div>
              </Card>
            )
          })}
        </aside>

        <div className="min-w-0 space-y-5">
          <Card className="fade-up border-spectral-400/50" >
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <Badge color="#a78bfa">{module?.icon} {module?.title}</Badge>
              <Badge color="#fbbf24">Etapa {current + 1} de {guideSteps.length}</Badge>
              {progress.completed.includes(step.id) && <Badge color="#34d399">✓ Concluída</Badge>}
            </div>
            <div className="flex items-start gap-3">
              <span className="text-4xl" aria-hidden>{step.icon}</span>
              <div className="min-w-0">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-100">{step.title}</h2>
                <p className="mt-2 text-spectral-300">{step.summary}</p>
              </div>
            </div>
          </Card>

          {step.diagram === 'round' && <RoundFlowDiagram />}
          {step.diagram === 'attack' && <AttackRangeDiagram />}
          {step.diagram === 'zones' && <ZoneAnatomyDiagram />}
          {step.image && step.imageAlt && step.imageCaption && (
            <ManualFigure src={step.image} alt={step.imageAlt} caption={step.imageCaption} page={step.page} />
          )}

          <Card className="border-emerald-400/40 bg-emerald-500/5">
            <CardTitle icon="🎯" color="text-emerald-300">Objetivo desta etapa</CardTitle>
            <p className="leading-relaxed text-gray-100">{step.objective}</p>
          </Card>

          <Card>
            <CardTitle icon="👉">Faça agora na mesa</CardTitle>
            <BulletList items={step.actions} icon="▸" />
          </Card>

          <Card>
            <CardTitle icon="🔀" color="text-spectral-300">Possibilidades e decisões</CardTitle>
            <div className="grid gap-3 sm:grid-cols-2">
              {step.options.map((option) => (
                <div key={option.title} className="rounded-xl border border-abyss-600/60 bg-abyss-900/50 p-4">
                  <h3 className="mb-1.5 font-bold text-ember-300">{option.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-300">{option.text}</p>
                </div>
              ))}
            </div>
          </Card>

          {step.warning && <NoteBox type="warning">{step.warning}</NoteBox>}
          {step.tip && <NoteBox type="tip">{step.tip}</NoteBox>}

          {step.link && (
            <button type="button" onClick={() => onNavigate(step.link!.target)} className="min-h-12 w-full rounded-xl border border-spectral-400/60 bg-spectral-500/15 px-4 py-3 font-semibold text-spectral-300 transition-colors hover:bg-spectral-500/25">
              {step.link.label} →
            </button>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={() => goTo(current - 1)} disabled={current === 0} className="min-h-12 rounded-xl border border-abyss-600 bg-abyss-800 px-5 py-3 font-semibold text-gray-300 transition-colors hover:border-spectral-400/60 disabled:cursor-not-allowed disabled:opacity-30">
              ← Etapa anterior
            </button>
            <button type="button" onClick={toggleComplete} className={`min-h-12 rounded-xl border px-5 py-3 font-semibold transition-colors ${progress.completed.includes(step.id) ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300' : 'border-abyss-600 bg-abyss-800 text-gray-300 hover:border-emerald-400/60 hover:text-emerald-300'}`}>
              {progress.completed.includes(step.id) ? '✓ Etapa concluída' : 'Marcar como concluída'}
            </button>
            <button type="button" onClick={current === guideSteps.length - 1 ? toggleComplete : completeAndNext} className="min-h-12 rounded-xl bg-gradient-to-r from-ember-600 to-ember-400 px-5 py-3 font-display font-bold text-abyss-950 shadow-lg shadow-ember-500/20 transition hover:brightness-110">
              {current === guideSteps.length - 1 ? (progress.completed.includes(step.id) ? '✓ Guia concluído 🏁' : 'Concluir Guia 🏁') : 'Concluir e avançar →'}
            </button>
          </div>

          {current === guideSteps.length - 1 && completedCount === guideSteps.length && (
            <Card className="border-ember-400/70 bg-ember-500/10 text-center">
              <div className="text-5xl" aria-hidden>🏆</div>
              <h2 className="mt-3 font-display text-2xl font-bold text-ember-300">Guia completo, Portador da Luz!</h2>
              <p className="mx-auto mt-2 max-w-xl text-gray-300">Você percorreu todas as etapas. Agora escolha uma Missão, monte a mesa física e use este app como referência durante a partida.</p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <button type="button" onClick={() => onNavigate('mesa')} className="min-h-12 rounded-xl bg-ember-400 px-4 py-3 font-bold text-abyss-950">🎮 Jogar na mesa virtual</button>
                <button type="button" onClick={() => onNavigate('quiz')} className="min-h-12 rounded-xl border border-spectral-400/60 px-4 py-3 font-bold text-spectral-300">🧠 Testar conhecimento</button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
