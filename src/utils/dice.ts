export type DieKind = 'yellow' | 'orange' | 'blue' | 'shadow' | 'enemy'

export interface DieDef {
  kind: DieKind
  name: string
  color: string
  textColor: string
  faces: string[]
  max: number
  hint: string
}

export interface RollResult {
  kind: DieKind
  face: string
}

export interface DiceTotals {
  damage: number
  blocks: number
  mana: number
  shadow: number
  skulls: number
  sixes: number
}

export const DIE_DEFS: DieDef[] = [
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

export const EMPTY_DICE: Record<DieKind, number> = {
  yellow: 0,
  orange: 0,
  blue: 0,
  shadow: 0,
  enemy: 0,
}

export function rollDice(counts: Record<DieKind, number>): RollResult[] {
  const results: RollResult[] = []
  for (const def of DIE_DEFS) {
    const amount = Math.max(0, Math.min(def.max, counts[def.kind] ?? 0))
    for (let i = 0; i < amount; i += 1) {
      results.push({ kind: def.kind, face: def.faces[Math.floor(Math.random() * def.faces.length)] })
    }
  }
  return results
}

export function summarizeRolls(results: RollResult[]): DiceTotals {
  return results.reduce<DiceTotals>(
    (acc, result) => {
      if (result.face.includes('⚔')) acc.damage += result.face === '⚔⚔' ? 2 : 1
      if (result.face === '🛡') acc.blocks += 1
      if (result.face === '✦') acc.mana += 1
      if (result.face === '☾') acc.shadow += 1
      if (result.face === '💀') acc.skulls += 1
      if (result.face === '6') acc.sixes += 1
      return acc
    },
    { damage: 0, blocks: 0, mana: 0, shadow: 0, skulls: 0, sixes: 0 },
  )
}
