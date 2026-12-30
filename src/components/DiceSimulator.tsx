import { useState } from 'react'
import { Card, CardTitle, NoteBox } from './ui'

type DieKind = 'yellow' | 'orange' | 'blue' | 'shadow' | 'enemy'

interface DieDef {
  kind: DieKind
  name: string
  color: string
  textColor: string
  faces: string[]
  max: number
  hint: string
}

const DIE_DEFS: DieDef[] = [
  {
    kind: 'yellow',
    name: 'Ataque Amarelo',
    color: '#facc15',
    textColor: '#1a1a1a',
    faces: ['⚔', '⚔', '✦', '✦', '✦', '—'],
    max: 3,
    hint: 'Mais Mana (✦) para o herói',
  },
  {
    kind: 'orange',
    name: 'Ataque Laranja',
    color: '#fb923c',
    textColor: '#1a1a1a',
    faces: ['⚔', '⚔', '⚔', '⚔⚔', '✦', '—'],
    max: 3,
    hint: 'Mais Dano (⚔)',
  },
  {
    kind: 'blue',
    name: 'Defesa Azul',
    color: '#60a5fa',
    textColor: '#1a1a1a',
    faces: ['🛡', '🛡', '🛡', '🛡', '—', '—'],
    max: 5,
    hint: 'Bloqueia Dano (🛡)',
  },
  {
    kind: 'shadow',
    name: 'Dado da Sombra',
    color: '#a78bfa',
    textColor: '#1a1a1a',
    faces: ['☾', '☾', '⚔', '✦', '🛡', '—'],
    max: 1,
    hint: '☾ ativa a Habilidade Sombria',
  },
  {
    kind: 'enemy',
    name: 'Dado de Inimigo',
    color: '#374151',
    textColor: '#ffffff',
    faces: ['💀', '💀', '6', '🛡', '⚔', '—'],
    max: 6,
    hint: '💀 = dano inevitável · 6 = habilidade especial',
  },
]

interface RollResult {
  kind: DieKind
  face: string
}

function rollDice(counts: Record<DieKind, number>): RollResult[] {
  const results: RollResult[] = []
  for (const def of DIE_DEFS) {
    for (let i = 0; i < counts[def.kind]; i++) {
      const face = def.faces[Math.floor(Math.random() * def.faces.length)]
      results.push({ kind: def.kind, face })
    }
  }
  return results
}

export default function DiceSimulator() {
  const [counts, setCounts] = useState<Record<DieKind, number>>({
    yellow: 2,
    orange: 1,
    blue: 2,
    shadow: 0,
    enemy: 1,
  })
  const [results, setResults] = useState<RollResult[] | null>(null)
  const [rolling, setRolling] = useState(false)
  const [rollId, setRollId] = useState(0)

  const totalDice = Object.values(counts).reduce((a, b) => a + b, 0)

  const setCount = (kind: DieKind, value: number) => {
    const def = DIE_DEFS.find((d) => d.kind === kind)!
    setCounts((prev) => ({ ...prev, [kind]: Math.max(0, Math.min(def.max, value)) }))
  }

  const roll = () => {
    setRolling(true)
    setResults(null)
    setTimeout(() => {
      setResults(rollDice(counts))
      setRolling(false)
      setRollId((id) => id + 1)
    }, 450)
  }

  // Compute totals
  const totals = results
    ? results.reduce(
        (acc, r) => {
          if (r.face.includes('⚔')) acc.damage += r.face === '⚔⚔' ? 2 : 1
          if (r.face === '🛡') acc.blocks += 1
          if (r.face === '✦') acc.mana += 1
          if (r.face === '☾') acc.shadow += 1
          if (r.face === '💀') acc.skulls += 1
          if (r.face === '6') acc.sixes += 1
          return acc
        },
        { damage: 0, blocks: 0, mana: 0, shadow: 0, skulls: 0, sixes: 0 },
      )
    : null

  const netDamage = totals ? Math.max(0, totals.damage - totals.blocks) : 0

  return (
    <Card className="border-ember-400/40">
      <CardTitle icon="🎲">Simulador de Combate</CardTitle>
      <p className="text-sm text-gray-300 mb-5">
        Monte o acervo de dados como faria em um ataque real e role! Veja os resultados e o cálculo de Dano em tempo
        real. <span className="text-gray-500">(Distribuições de faces simplificadas para aprendizado.)</span>
      </p>

      {/* Dice pool configuration */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
        {DIE_DEFS.map((def) => (
          <div
            key={def.kind}
            className="rounded-lg border border-abyss-600/60 bg-abyss-900/60 p-3 flex flex-col items-center gap-2"
          >
            <span
              className="inline-block h-8 w-8 rounded-lg shadow-inner"
              style={{ backgroundColor: def.color, border: '2px solid rgba(255,255,255,0.25)' }}
              aria-hidden
            />
            <div className="text-center">
              <div className="text-xs font-bold text-gray-100 leading-tight">{def.name}</div>
              <div className="text-[10px] text-gray-400 leading-tight mt-0.5">{def.hint}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCount(def.kind, counts[def.kind] - 1)}
                disabled={counts[def.kind] === 0}
                className="h-7 w-7 rounded-md bg-abyss-700 border border-abyss-600 text-gray-200 font-bold disabled:opacity-30 hover:border-spectral-400 transition-colors"
                aria-label={`Remover ${def.name}`}
              >
                −
              </button>
              <span className="w-6 text-center font-bold text-ember-300 text-lg">{counts[def.kind]}</span>
              <button
                onClick={() => setCount(def.kind, counts[def.kind] + 1)}
                disabled={counts[def.kind] >= def.max}
                className="h-7 w-7 rounded-md bg-abyss-700 border border-abyss-600 text-gray-200 font-bold disabled:opacity-30 hover:border-spectral-400 transition-colors"
                aria-label={`Adicionar ${def.name}`}
              >
                +
              </button>
            </div>
            <div className="text-[10px] text-gray-500">máx. {def.max}</div>
          </div>
        ))}
      </div>

      <button
        onClick={roll}
        disabled={totalDice === 0 || rolling}
        className="w-full rounded-xl bg-gradient-to-r from-ember-600 to-ember-400 py-4 font-display text-xl font-bold text-abyss-950 shadow-lg shadow-ember-500/25 hover:shadow-ember-500/50 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
      >
        {rolling ? '🎲 Rolando...' : `🎲 Rolar ${totalDice} ${totalDice === 1 ? 'dado' : 'dados'}!`}
      </button>

      {/* Results */}
      {results && totals && (
        <div key={rollId} className="mt-6 fade-up">
          <h4 className="font-bold text-gray-200 mb-3 text-sm uppercase tracking-widest">Resultados da rolagem</h4>
          <div className="flex flex-wrap gap-2 mb-5">
            {results.map((r, i) => {
              const def = DIE_DEFS.find((d) => d.kind === r.kind)!
              return (
                <div
                  key={i}
                  className="dice-rolling flex h-14 w-14 flex-col items-center justify-center rounded-lg text-2xl font-bold shadow-lg"
                  style={{
                    backgroundColor: def.color,
                    color: def.textColor,
                    animationDelay: `${i * 60}ms`,
                    border: '2px solid rgba(255,255,255,0.3)',
                  }}
                  title={def.name}
                >
                  {r.face}
                </div>
              )
            })}
          </div>

          {/* Totals */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-4">
            <div className="rounded-lg bg-blood-500/15 border border-blood-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-blood-400">{totals.damage}</div>
              <div className="text-[11px] text-gray-300 font-semibold">⚔ Dano rolado</div>
            </div>
            <div className="rounded-lg bg-sky-500/15 border border-sky-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-sky-300">{totals.blocks}</div>
              <div className="text-[11px] text-gray-300 font-semibold">🛡 Bloqueios</div>
            </div>
            <div className="rounded-lg bg-emerald-500/15 border border-emerald-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-emerald-300">{totals.mana}</div>
              <div className="text-[11px] text-gray-300 font-semibold">✦ Mana ganha</div>
            </div>
            <div className="rounded-lg bg-spectral-500/15 border border-spectral-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-spectral-300">{totals.shadow}</div>
              <div className="text-[11px] text-gray-300 font-semibold">☾ Sombra</div>
            </div>
            <div className="rounded-lg bg-gray-500/15 border border-gray-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-gray-200">{totals.skulls}</div>
              <div className="text-[11px] text-gray-300 font-semibold">💀 Dano inevitável</div>
            </div>
            <div className="rounded-lg bg-ember-500/15 border border-ember-400/40 p-3 text-center">
              <div className="text-2xl font-bold text-ember-300">{totals.sixes}</div>
              <div className="text-[11px] text-gray-300 font-semibold">6 = Habilidade inimiga</div>
            </div>
          </div>

          {/* Final verdict */}
          <div className="rounded-xl border-2 border-ember-400/60 bg-gradient-to-br from-abyss-800 to-abyss-900 p-5 text-center pulse-glow">
            <div className="text-sm text-gray-300 mb-1 uppercase tracking-widest font-semibold">
              {totals.damage} ⚔ − {totals.blocks} 🛡 ={' '}
            </div>
            <div className="font-display text-4xl font-bold text-ember-300">
              {netDamage} {netDamage === 1 ? 'Dano' : 'Danos'} no alvo
            </div>
            {totals.skulls > 0 && (
              <div className="mt-2 text-blood-400 font-semibold text-sm">
                💀 + {totals.skulls} {totals.skulls === 1 ? 'Dano' : 'Danos'} inevitável(is) ao herói (não bloqueável)
              </div>
            )}
            {totals.shadow > 0 && (
              <div className="mt-2 text-spectral-300 font-semibold text-sm">
                ☾ Habilidade Sombria do herói ativada!
              </div>
            )}
            {totals.sixes > 0 && (
              <div className="mt-2 text-ember-300 font-semibold text-sm">
                6️⃣ {totals.sixes} habilidade(s) especial(is) do inimigo disparada(s)!
              </div>
            )}
            {netDamage === 0 && totals.skulls === 0 && (
              <div className="mt-2 text-gray-400 text-sm">A defesa segurou tudo. Nenhum Dano líquido!</div>
            )}
          </div>
        </div>
      )}

      <NoteBox type="info">
        <strong>Lembrete dos limites:</strong> até 3 Dados de Ataque de cada cor, 5 Dados de Defesa azuis, 1 Dado da
        Sombra e 6 Dados de Inimigo por rolagem. Excedentes são perdidos. Na dúvida, consulte a seção Combate do manual
        (pág. 20).
      </NoteBox>
    </Card>
  )
}
