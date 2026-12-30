import { useEffect, useState } from 'react'
import { SectionTitle, Card, Badge, BulletList, NoteBox } from '../components/ui'
import { missions } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

const missionVisuals: Record<number, { src: string; page: number }> = {
  0: { src: '/manual/tutorial-map.jpg', page: 37 },
  1: { src: '/manual/mission-road.jpg', page: 38 },
  2: { src: '/manual/mission-passage.jpg', page: 39 },
  3: { src: '/manual/mission-artifact.jpg', page: 40 },
  4: { src: '/manual/mission-cursed.jpg', page: 41 },
  5: { src: '/manual/mission-labyrinth.jpg', page: 42 },
  6: { src: '/manual/mission-beast.jpg', page: 43 },
  7: { src: '/manual/mission-miguel.jpg', page: 44 },
  8: { src: '/manual/mission-souls.jpg', page: 46 },
  9: { src: '/manual/mission-keys.jpg', page: 48 },
  10: { src: '/manual/mission-escape.jpg', page: 50 },
}

const STORAGE_KEY = 'hellscape-mission-progress'

function Difficulty({ level }: { level: number }) {
  return (
    <span className="inline-flex gap-0.5" title={`Dificuldade ${level}/4`}>
      {[1, 2, 3, 4].map((n) => (
        <span key={n} className={n <= level ? 'text-blood-400' : 'text-abyss-600'} aria-hidden>
          💀
        </span>
      ))}
    </span>
  )
}

export default function Missions() {
  const [completed, setCompleted] = useState<Record<number, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : {}
    } catch {
      return {}
    }
  })
  const [expanded, setExpanded] = useState<number | null>(0)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
  }, [completed])

  const doneCount = Object.values(completed).filter(Boolean).length
  const progress = Math.round((doneCount / missions.length) * 100)

  const toggleComplete = (id: number) => setCompleted((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <div>
      <SectionTitle
        icon="🗺️"
        title="Missões da Campanha"
        subtitle="11 missões desde o Tutorial até a Fuga do Inferno. Marque as concluídas — seu progresso fica salvo neste navegador."
      />

      {/* Campaign progress */}
      <Card className="mb-6 border-ember-400/40">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="font-semibold text-gray-200">Progresso da campanha</span>
              <span className="text-ember-300 font-bold">
                {doneCount}/{missions.length} missões · {progress}%
              </span>
            </div>
            <div className="h-3 rounded-full bg-abyss-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blood-500 via-spectral-500 to-ember-400 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          {progress === 100 && (
            <span className="text-2xl fade-up" title="Campanha completa!">🏆</span>
          )}
        </div>
        {progress === 100 && (
          <p className="mt-3 text-center text-ember-300 font-display font-bold fade-up">
            🎉 Campanha completa! A Escuridão foi derrotada. Os Portadores da Luz triunfam!
          </p>
        )}
      </Card>

      {/* Mission list */}
      <div className="space-y-4">
        {missions.map((mission) => {
          const isOpen = expanded === mission.id
          const isDone = !!completed[mission.id]
          const visual = missionVisuals[mission.id]
          return (
            <Card
              key={mission.id}
              className={`transition-all ${
                isDone ? 'border-emerald-400/50' : isOpen ? 'border-spectral-400/60' : ''
              }`}
            >
              <button
                onClick={() => setExpanded(isOpen ? null : mission.id)}
                className="w-full text-left flex items-start gap-4"
              >
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl border-2 transition-colors ${
                    isDone
                      ? 'bg-emerald-500/20 border-emerald-400/60'
                      : 'bg-abyss-900/70 border-abyss-600/70'
                  }`}
                  aria-hidden
                >
                  {isDone ? '✅' : mission.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-spectral-400">
                      {mission.id === 0 ? 'Missão inicial' : `Missão ${mission.id}`}
                    </span>
                    <Difficulty level={mission.difficulty} />
                    {mission.boss && <Badge color="#ef4444">👑 Chefe: {mission.boss}</Badge>}
                  </span>
                  <span
                    className={`block font-display text-xl font-bold ${
                      isDone ? 'text-emerald-300' : 'text-gray-100'
                    }`}
                  >
                    {mission.name}
                  </span>
                  <span className="block text-sm text-gray-400 italic">{mission.subtitle}</span>
                </span>
                <span className="text-gray-500 text-xl shrink-0 mt-2" aria-hidden>
                  {isOpen ? '▼' : '▶'}
                </span>
              </button>

              {isOpen && (
                <div className="mt-5 pt-5 border-t border-abyss-600/50 fade-up space-y-4">
                  <p className="text-gray-300 leading-relaxed text-sm sm:text-base italic">"{mission.intro}"</p>

                  {visual && <ManualFigure src={visual.src} alt={`Mapa e componentes da missão ${mission.name}`} caption={`Referência visual da missão ${mission.name}; confirme a montagem no mapa oficial.`} page={visual.page} />}
                  {mission.id === 10 && <ManualFigure src="/manual/mission-escape-final.jpg" alt="Complemento visual da missão Fuga do Inferno" caption="A fase final da Fuga do Inferno apresenta o Monstro Vagante Final e os Portais Dimensionais." page={51} />}

                  <div className="flex flex-wrap gap-2">
                    <Badge color="#a78bfa">🧩 Peças: {mission.pieces}</Badge>
                  </div>

                  <div>
                    <h4 className="font-bold text-ember-300 mb-2 flex items-center gap-2">
                      <span aria-hidden>🎯</span> Objetivos
                    </h4>
                    <BulletList items={mission.objectives} icon="🎯" />
                  </div>

                  <div>
                    <h4 className="font-bold text-spectral-300 mb-2 flex items-center gap-2">
                      <span aria-hidden>📜</span> Regras especiais
                    </h4>
                    <div className="space-y-2.5">
                      {mission.rules.map((rule, i) => (
                        <div key={i} className="rounded-lg border border-abyss-600/50 bg-abyss-900/50 p-3.5">
                          <h5 className="font-bold text-gray-100 text-sm mb-1">{rule.title}</h5>
                          <p className="text-sm text-gray-300 leading-relaxed">{rule.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => toggleComplete(mission.id)}
                    className={`w-full rounded-lg border py-3 font-bold text-sm transition-all ${
                      isDone
                        ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25'
                        : 'border-abyss-600 bg-abyss-800 text-gray-300 hover:border-emerald-400/60 hover:text-emerald-300'
                    }`}
                  >
                    {isDone ? '✅ Missão concluída! (clique para desmarcar)' : '⬜ Marcar como concluída'}
                  </button>
                </div>
              )}
            </Card>
          )
        })}
      </div>

      <div className="mt-8">
        <NoteBox type="warning">
          <strong>Ordem sugerida:</strong> sigam a ordem da campanha (Tutorial → Estrada para o Inferno → A Passagem →
          ... → Fuga do Inferno). As missões foram desenhadas em dificuldade crescente e contam a história em sequência.
          Consulte o mapa de cada missão no manual oficial para a montagem exata das peças e marcadores.
        </NoteBox>
      </div>
    </div>
  )
}
