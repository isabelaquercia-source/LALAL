import { heroClasses } from '../data/gameData'
import {
  EMPTY_DICE,
  rollDice,
  summarizeRolls,
  type DieKind,
  type DiceTotals,
  type RollResult,
} from './dice'

export type Phase = 'heroes' | 'enemies' | 'level' | 'darkness' | 'victory' | 'defeat'
export type Marker = 'none' | 'treasure' | 'chest' | 'fountain' | 'forge' | 'trap' | 'portal' | 'spawn' | 'objective' | 'pillar' | 'abyss'
export type EnemyKind = 'turba' | 'vagante' | 'chefe'
export type AttackType = 'melee' | 'magic' | 'ranged'
export type LogTone = 'info' | 'good' | 'bad'

export interface Zone {
  id: string
  name: string
  shadow: boolean
  chamber: boolean
  doorOpen: boolean
  revealed: boolean
  marker: Marker
  triggered: boolean
}

export interface Hero {
  id: string
  name: string
  classId: string
  zoneId: string
  life: number
  maxLife: number
  mana: number
  maxMana: number
  exp: number
  level: number
  actions: number
  pm: number
  activated: boolean
  downed: boolean
  items: string[]
  equipped: string[]
  resource: number
}

export interface Enemy {
  id: string
  name: string
  kind: EnemyKind
  zoneId: string
  life: number
  maxLife: number
  servos: number
  servoLife: number
  activated: boolean
}

export interface LogEntry {
  id: number
  text: string
  tone: LogTone
}

export interface LastRoll {
  results: RollResult[]
  totals: DiceTotals
  description: string
}

export interface TableState {
  round: number
  phase: Phase
  heroes: Hero[]
  enemies: Enemy[]
  zones: Zone[]
  activeHeroId: string
  darkness: number
  darknessAdvanced: boolean
  lifebringers: number
  treasureBag: number
  log: LogEntry[]
  missionId: string
  objectiveStep: number
  solo: boolean
  infernal: boolean
  tradeMode: boolean
  consecratedZones: string[]
  lastRoll: LastRoll | null
  nextId: number
}

export const PHASE_LABELS: Record<Phase, string> = {
  heroes: 'Fase dos Heróis',
  enemies: 'Fase dos Inimigos',
  level: 'Subir de Nível',
  darkness: 'Fase da Escuridão',
  victory: 'Vitória',
  defeat: 'Derrota',
}

export const MARKER_INFO: Record<Marker, { icon: string; label: string; description: string }> = {
  none: { icon: '·', label: 'Sem marcador', description: 'Uma zona livre para movimento e combate.' },
  treasure: { icon: '💎', label: 'Tesouro', description: 'Interaja com 1 PM para comprar um item da raridade indicada.' },
  chest: { icon: '🧰', label: 'Baú', description: 'Interaja com 1 PM para receber itens; baús superiores dão mais itens.' },
  fountain: { icon: '⛲', label: 'Fonte', description: 'Interaja com 1 PM para recuperar Vida conforme o marcador.' },
  forge: { icon: '🔨', label: 'Forja', description: 'Descarta 3 itens para comprar 1 item de raridade superior.' },
  trap: { icon: '⚠️', label: 'Armadilha', description: 'Ao entrar, revele o marcador e aplique o efeito indicado.' },
  portal: { icon: '🌀', label: 'Portal', description: 'Na Escuridão, pode fazer aparecer uma Turba nesta zona.' },
  spawn: { icon: '👹', label: 'Aparecimento', description: 'Indica onde inimigos são colocados na preparação ou revelação.' },
  objective: { icon: '🎯', label: 'Objetivo', description: 'Interaja para avançar o objetivo da missão de treino.' },
  pillar: { icon: '🏛️', label: 'Pilar', description: 'Não bloqueia a visão, mas prejudica ataques Mágicos e À Distância.' },
  abyss: { icon: '🕳️', label: 'Abismo', description: 'Zona intransponível: ninguém pode entrar nela.' },
}

export const ATTACK_INFO: Record<AttackType, { label: string; icon: string; description: string }> = {
  melee: { label: 'Corpo a Corpo', icon: '🗡️', description: 'Somente alvos na mesma zona.' },
  magic: { label: 'Mágico', icon: '🔮', description: 'Mesma zona ou uma zona de distância, com visão.' },
  ranged: { label: 'À Distância', icon: '🏹', description: 'Uma ou mais zonas de distância, com visão; nunca na mesma zona.' },
}

const MARKER_CYCLE: Marker[] = ['none', 'treasure', 'chest', 'fountain', 'forge', 'trap', 'portal', 'spawn', 'objective', 'pillar', 'abyss']

export function createZones(): Zone[] {
  return [
    { id: 'z0', name: 'Entrada', shadow: false, chamber: false, doorOpen: true, revealed: true, marker: 'spawn', triggered: false },
    { id: 'z1', name: 'Corredor do Pergaminho', shadow: false, chamber: false, doorOpen: true, revealed: true, marker: 'objective', triggered: false },
    { id: 'z2', name: 'Câmara Norte', shadow: true, chamber: true, doorOpen: false, revealed: false, marker: 'spawn', triggered: false },
    { id: 'z3', name: 'Fonte', shadow: false, chamber: false, doorOpen: true, revealed: true, marker: 'fountain', triggered: false },
    { id: 'z4', name: 'Salão Central', shadow: false, chamber: false, doorOpen: true, revealed: true, marker: 'none', triggered: false },
    { id: 'z5', name: 'Câmara do Tesouro', shadow: true, chamber: true, doorOpen: false, revealed: false, marker: 'chest', triggered: false },
    { id: 'z6', name: 'Passagem', shadow: false, chamber: false, doorOpen: true, revealed: true, marker: 'trap', triggered: false },
    { id: 'z7', name: 'Portal', shadow: true, chamber: false, doorOpen: true, revealed: true, marker: 'portal', triggered: false },
    { id: 'z8', name: 'Fissura', shadow: true, chamber: true, doorOpen: false, revealed: false, marker: 'objective', triggered: false },
  ]
}

function statsForClass(classId: string): { life: number; mana: number } {
  switch (classId) {
    case 'mago': return { life: 5, mana: 5 }
    case 'paladino': return { life: 7, mana: 2 }
    case 'berserker': return { life: 7, mana: 2 }
    default: return { life: 6, mana: 3 }
  }
}

function makeHero(state: TableState, index: number): Hero {
  const classInfo = heroClasses[index % heroClasses.length]
  const stats = statsForClass(classInfo.id)
  const id = `h${state.nextId++}`
  return {
    id,
    name: classInfo.hero,
    classId: classInfo.id,
    zoneId: 'z0',
    life: stats.life,
    maxLife: stats.life,
    mana: stats.mana,
    maxMana: stats.mana,
    exp: 0,
    level: 1,
    actions: state.solo ? 4 : 3,
    pm: 0,
    activated: false,
    downed: false,
    items: ['Arma inicial', 'Armadura de Couro'],
    equipped: ['Arma inicial', 'Armadura de Couro'],
    resource: 0,
  }
}

function makeEnemy(state: TableState, kind: EnemyKind, zoneId: string): Enemy {
  const id = `e${state.nextId++}`
  const servoCount = kind === 'turba' ? (state.solo ? 2 : state.heroes.length) : 0
  const life = kind === 'turba' ? 4 : kind === 'vagante' ? 8 : 12
  return {
    id,
    name: kind === 'turba' ? 'Turba de Esqueletos' : kind === 'vagante' ? 'Monstro Vagante' : 'Chefe de Treino',
    kind,
    zoneId,
    life,
    maxLife: life,
    servos: servoCount,
    servoLife: 2,
    activated: false,
  }
}

function log(state: TableState, text: string, tone: LogTone = 'info'): void {
  state.log = [...state.log.slice(-39), { id: state.nextId++, text, tone }]
}

export function createInitialState(playerCount = 2, solo = false, missionId = 'tutorial', infernal = false): TableState {
  const count = solo ? 1 : Math.max(1, Math.min(6, playerCount))
  const state: TableState = {
    round: 1,
    phase: 'heroes',
    heroes: [],
    enemies: [],
    zones: createZones(),
    activeHeroId: '',
    darkness: 1,
    darknessAdvanced: false,
    lifebringers: Math.max(0, (count <= 2 ? 1 : count <= 4 ? 2 : 3) - (infernal ? 1 : 0)),
    treasureBag: 0,
    log: [],
    missionId,
    objectiveStep: 0,
    solo,
    infernal,
    tradeMode: false,
    consecratedZones: [],
    lastRoll: null,
    nextId: 1,
  }
  state.heroes = Array.from({ length: count }, (_, index) => makeHero(state, index))
  state.activeHeroId = state.heroes[0].id
  state.enemies.push(makeEnemy(state, 'turba', 'z4'))
  log(state, 'Mesa de treino pronta. Selecione um herói e escolha uma ação. O mapa e os valores são didáticos.', 'good')
  return state
}

export function cloneState(state: TableState): TableState {
  return {
    ...state,
    heroes: state.heroes.map((hero) => ({ ...hero, items: [...hero.items], equipped: [...hero.equipped] })),
    enemies: state.enemies.map((enemy) => ({ ...enemy })),
    zones: state.zones.map((zone) => ({ ...zone })),
    log: [...state.log],
    consecratedZones: [...state.consecratedZones],
    lastRoll: state.lastRoll ? { ...state.lastRoll, results: [...state.lastRoll.results], totals: { ...state.lastRoll.totals } } : null,
  }
}

export function getHero(state: TableState, id: string): Hero | undefined {
  return state.heroes.find((hero) => hero.id === id)
}

export function getZone(state: TableState, id: string): Zone | undefined {
  return state.zones.find((zone) => zone.id === id)
}

export function getEnemy(state: TableState, id: string): Enemy | undefined {
  return state.enemies.find((enemy) => enemy.id === id)
}

export function activeHero(state: TableState): Hero | undefined {
  return getHero(state, state.activeHeroId)
}

export function livingHeroes(state: TableState): Hero[] {
  return state.heroes.filter((hero) => !hero.downed)
}

export function enemiesInZone(state: TableState, zoneId: string): Enemy[] {
  return state.enemies.filter((enemy) => enemy.zoneId === zoneId)
}

export function heroesInZone(state: TableState, zoneId: string): Hero[] {
  return state.heroes.filter((hero) => hero.zoneId === zoneId && !hero.downed)
}

export function enemyMiniatures(enemy: Enemy): number {
  return enemy.kind === 'turba' ? 1 + enemy.servos : 1
}

export function areAdjacent(state: TableState, firstId: string, secondId: string): boolean {
  const first = state.zones.findIndex((zone) => zone.id === firstId)
  const second = state.zones.findIndex((zone) => zone.id === secondId)
  if (first < 0 || second < 0) return false
  const firstRow = Math.floor(first / 3)
  const firstCol = first % 3
  const secondRow = Math.floor(second / 3)
  const secondCol = second % 3
  return Math.abs(firstRow - secondRow) + Math.abs(firstCol - secondCol) === 1
}

export function gridDistance(state: TableState, firstId: string, secondId: string): number {
  const first = state.zones.findIndex((zone) => zone.id === firstId)
  const second = state.zones.findIndex((zone) => zone.id === secondId)
  if (first < 0 || second < 0) return 99
  return Math.abs(Math.floor(first / 3) - Math.floor(second / 3)) + Math.abs((first % 3) - (second % 3))
}

export function hasLineOfSight(state: TableState, firstId: string, secondId: string): boolean {
  if (firstId === secondId) return true
  const first = state.zones.findIndex((zone) => zone.id === firstId)
  const second = state.zones.findIndex((zone) => zone.id === secondId)
  if (first < 0 || second < 0) return false
  const firstRow = Math.floor(first / 3)
  const firstCol = first % 3
  const secondRow = Math.floor(second / 3)
  const secondCol = second % 3
  if (firstRow !== secondRow && firstCol !== secondCol) return false
  const step = firstRow === secondRow ? (firstCol < secondCol ? 1 : -1) : (firstRow < secondRow ? 3 : -3)
  for (let index = first + step; index !== second; index += step) {
    const zone = state.zones[index]
    if (!zone || zone.marker === 'abyss' || (zone.chamber && !zone.doorOpen)) return false
  }
  const target = state.zones[second]
  return !!target && target.marker !== 'abyss' && (!target.chamber || target.doorOpen)
}

export interface TargetCheck {
  ok: boolean
  reason: string
}

export function checkTarget(state: TableState, hero: Hero, enemy: Enemy, attackType: AttackType): TargetCheck {
  const distance = gridDistance(state, hero.zoneId, enemy.zoneId)
  if (attackType === 'melee' && distance !== 0) return { ok: false, reason: 'Requer a mesma zona.' }
  if (attackType === 'magic' && distance > 1) return { ok: false, reason: 'Alcance máximo de 1 zona.' }
  if (attackType === 'ranged' && distance < 1) return { ok: false, reason: 'Não pode atacar na mesma zona.' }
  if (attackType !== 'melee' && !hasLineOfSight(state, hero.zoneId, enemy.zoneId)) {
    return { ok: false, reason: 'Sem campo de visão.' }
  }
  return { ok: true, reason: 'Alvo válido.' }
}

function findPath(state: TableState, startId: string, goalId: string): string[] {
  if (startId === goalId) return [startId]
  const queue = [startId]
  const previous = new Map<string, string | null>([[startId, null]])
  while (queue.length > 0) {
    const current = queue.shift() as string
    for (const zone of state.zones) {
      if (previous.has(zone.id) || !areAdjacent(state, current, zone.id)) continue
      if (zone.marker === 'abyss' || (zone.chamber && !zone.doorOpen)) continue
      previous.set(zone.id, current)
      if (zone.id === goalId) {
        const path = [goalId]
        let cursor = current
        while (cursor !== startId) {
          path.unshift(cursor)
          cursor = previous.get(cursor) as string
        }
        path.unshift(startId)
        return path
      }
      queue.push(zone.id)
    }
  }
  return []
}

function nearestHero(state: TableState, enemy: Enemy): Hero | undefined {
  return livingHeroes(state)
    .map((hero) => ({ hero, path: findPath(state, enemy.zoneId, hero.zoneId) }))
    .sort((a, b) => {
      const aDistance = a.path.length || 999
      const bDistance = b.path.length || 999
      return aDistance - bDistance || gridDistance(state, enemy.zoneId, a.hero.zoneId) - gridDistance(state, enemy.zoneId, b.hero.zoneId)
    })[0]?.hero
}

function damageHero(state: TableState, hero: Hero, amount: number, source: string): void {
  if (hero.downed || amount <= 0) return
  hero.life = Math.max(0, hero.life - amount)
  log(state, `${hero.name} sofre ${amount} de Dano (${source}). Vida: ${hero.life}/${hero.maxLife}.`, 'bad')
  if (hero.life === 0) {
    hero.downed = true
    hero.actions = 0
    hero.pm = 0
    log(state, `${hero.name} foi derrubado. Use um Portador da Vida no início da rodada para reerguer.`, 'bad')
  }
}

function awardGroupExp(state: TableState, amount: number): void {
  state.heroes.forEach((hero) => {
    hero.exp += amount
  })
}

function applyDamageToEnemy(state: TableState, enemy: Enemy, amount: number, hero: Hero): void {
  let remaining = amount
  while (remaining > 0 && enemy.servos > 0) {
    const applied = Math.min(remaining, enemy.servoLife)
    enemy.servoLife -= applied
    remaining -= applied
    if (enemy.servoLife <= 0) {
      enemy.servos -= 1
      enemy.servoLife = 2
      hero.exp += 1
      log(state, `${hero.name} elimina 1 Servo de ${enemy.name} (+1 EXP).`, 'good')
    }
  }
  if (remaining > 0) {
    enemy.life = Math.max(0, enemy.life - remaining)
    log(state, `${enemy.name} recebe ${remaining} de Dano no Líder/alvo.`, 'good')
  }
  if (enemy.life > 0 || enemy.servos > 0) return
  hero.exp += 1
  const groupExp = enemy.kind === 'turba' ? 2 : enemy.kind === 'vagante' ? 4 : 0
  if (groupExp > 0) awardGroupExp(state, groupExp)
  hero.items.push(enemy.kind === 'turba' ? 'Item de Turba' : 'Tesouro Épico')
  state.enemies = state.enemies.filter((candidate) => candidate.id !== enemy.id)
  log(state, `${hero.name} derrota ${enemy.name}! +1 EXP e ${groupExp} EXP para o grupo; recompensa adicionada.`, 'good')
}

function resultDamage(results: RollResult[], kinds: DieKind[]): number {
  return results
    .filter((result) => kinds.includes(result.kind))
    .reduce((total, result) => total + (result.face === '⚔⚔' ? 2 : result.face.includes('⚔') ? 1 : 0), 0)
}

function resultBlocks(results: RollResult[], kinds: DieKind[]): number {
  return results.filter((result) => kinds.includes(result.kind) && result.face === '🛡').length
}

function invalid(state: TableState, text: string): TableState {
  const next = cloneState(state)
  log(next, text, 'bad')
  return next
}

export function selectHero(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || hero.activated || hero.downed) return invalid(state, 'Esse herói não pode ser ativado agora.')
  next.activeHeroId = heroId
  next.tradeMode = false
  log(next, `${hero.name} será o herói ativo.`)
  return next
}

export function startHeroMove(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.actions <= 0) {
    return invalid(state, 'Não há uma ação de Mover disponível para este herói.')
  }
  hero.actions -= 1
  hero.pm = 2
  next.tradeMode = false
  log(next, `${hero.name} gasta 1 ação e recebe 2 PM. Clique em uma zona adjacente ou interaja com o cenário.`)
  return next
}

function revealChamber(state: TableState, zone: Zone): void {
  zone.revealed = true
  zone.doorOpen = true
  log(state, `Câmara ${zone.name} revelada: resolva a Carta de Porta, apareça inimigos e coloque Tesouros.`)
  if (zone.marker === 'spawn' && state.enemies.filter((enemy) => enemy.zoneId === zone.id).length === 0) {
    state.enemies.push(makeEnemy(state, 'turba', zone.id))
    log(state, `Uma Turba aparece em ${zone.name}.`, 'bad')
  }
}

export function endHeroMove(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.activeHeroId !== heroId) return invalid(state, 'Não há um movimento ativo para encerrar.')
  const remaining = hero.pm
  hero.pm = 0
  log(next, `${hero.name} encerra o movimento; ${remaining} PM restante(s) são perdidos.`)
  return next
}

export function moveHero(state: TableState, heroId: string, zoneId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  const target = getZone(next, zoneId)
  if (!hero || !target || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.pm <= 0) {
    return invalid(state, 'Use primeiro uma Ação de Mover e tenha PM disponível.')
  }
  if (!areAdjacent(next, hero.zoneId, zoneId)) return invalid(state, 'Movimento somente para uma zona adjacente, nunca na diagonal.')
  if (target.marker === 'abyss') return invalid(state, 'Zonas de Abismo são intransponíveis.')
  if (target.chamber && !target.doorOpen) {
    hero.pm -= 1
    revealChamber(next, target)
    return next
  }
  const reaction = enemiesInZone(next, hero.zoneId).reduce((total, enemy) => total + enemyMiniatures(enemy), 0)
  if (reaction > 0) damageHero(next, hero, reaction, 'Dano de Reação ao sair da zona')
  hero.zoneId = zoneId
  hero.pm -= 1
  log(next, `${hero.name} move-se para ${target.name}. PM restante: ${hero.pm}.`)
  if (target.marker === 'trap' && !target.triggered) {
    target.triggered = true
    target.marker = 'none'
    damageHero(next, hero, 2, 'Armadilha de Espinhos de treino')
  }
  return next
}

function completeObjective(state: TableState, hero: Hero, zone: Zone): void {
  if (state.missionId === 'tutorial' && state.objectiveStep === 0 && zone.id === 'z1') {
    state.objectiveStep = 1
    zone.marker = 'none'
    awardGroupExp(state, 5)
    log(state, 'Pergaminho de Ritual obtido! Todos os heróis ganham 5 EXP. Agora alcance a Fissura.', 'good')
    return
  }
  if (state.missionId === 'tutorial' && state.objectiveStep === 1 && zone.id === 'z8') {
    state.phase = 'victory'
    zone.marker = 'none'
    log(state, 'Fissura destruída! Missão Tutorial concluída: vitória imediata para todos!', 'good')
    return
  }
  state.objectiveStep += 1
  zone.marker = 'none'
  log(state, `Objetivo de treino ${state.objectiveStep} concluído por ${hero.name}.`, 'good')
  if (state.objectiveStep >= 2) {
    state.phase = 'victory'
    log(state, 'Objetivos de treino concluídos: vitória!', 'good')
  }
}

export function interactHero(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.pm <= 0) {
    return invalid(state, 'Interações usam 1 PM durante uma Ação de Mover.')
  }
  const zone = getZone(next, hero.zoneId)
  if (!zone || zone.marker === 'none') return invalid(state, 'Não há um objeto interativo nesta zona.')
  if (enemiesInZone(next, hero.zoneId).length > 0 && zone.marker !== 'objective') {
    return invalid(state, 'Elimine os inimigos da zona antes de interagir com este objeto.')
  }
  if (zone.marker === 'forge' && hero.items.length < 3) return invalid(state, 'A Forja exige 3 Cartas de Item para fabricar um item.')
  hero.pm -= 1
  switch (zone.marker) {
    case 'treasure':
      hero.items.push('Tesouro Comum')
      zone.marker = 'none'
      log(next, `${hero.name} coleta um Tesouro Comum.`, 'good')
      break
    case 'chest':
      hero.items.push('Item do Baú', 'Item do Baú')
      zone.marker = 'none'
      log(next, `${hero.name} abre o baú e recebe 2 itens de treino.`, 'good')
      break
    case 'fountain':
      hero.life = Math.min(hero.maxLife, hero.life + 2)
      zone.marker = 'none'
      log(next, `${hero.name} bebe da Fonte e recupera até 2 de Vida.`, 'good')
      break
    case 'forge':
      hero.items = hero.items.slice(3)
      hero.equipped = hero.equipped.filter((item) => hero.items.includes(item))
      hero.items.push('Item Forjado Raro')
      zone.marker = 'none'
      log(next, `${hero.name} descarta 3 itens e forja um Item Raro.`, 'good')
      break
    case 'trap':
      zone.marker = 'none'
      zone.triggered = true
      damageHero(next, hero, 2, 'Armadilha')
      break
    case 'objective':
      completeObjective(next, hero, zone)
      break
    case 'portal':
      log(next, 'Portal ativado: na Fase da Escuridão, siga o evento indicado no indicador físico.')
      break
    default:
      log(next, 'Este marcador não possui uma interação de treino.')
  }
  return next
}

export function recoverHero(state: TableState, heroId: string, choice: 'life' | 'mana' | 'both'): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.actions <= 0) {
    return invalid(state, 'Não há uma ação de Recuperar disponível.')
  }
  hero.actions -= 1
  hero.pm = 0
  if (choice === 'life' || choice === 'both') hero.life = Math.min(hero.maxLife, hero.life + (choice === 'both' ? 1 : 2))
  if (choice === 'mana' || choice === 'both') hero.mana = Math.min(hero.maxMana, hero.mana + (choice === 'both' ? 1 : 2))
  log(next, `${hero.name} usa Recuperar: ${choice === 'both' ? '+1 Vida e +1 Mana' : choice === 'life' ? '+2 Vida' : '+2 Mana'}.`, 'good')
  return next
}

export function startTrade(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.actions <= 0) {
    return invalid(state, 'Não há uma ação de Trocar e Equipar disponível.')
  }
  hero.actions -= 1
  hero.pm = 0
  next.tradeMode = true
  log(next, `Zona de ${hero.name} ativada para trocas. Equipe, desequipe ou entregue itens a heróis na mesma zona.`)
  return next
}

export function closeTrade(state: TableState): TableState {
  const next = cloneState(state)
  next.tradeMode = false
  log(next, 'Modo de trocas encerrado. Os itens equipados permanecem ativos.')
  return next
}

export function toggleEquip(state: TableState, heroId: string, item: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || !next.tradeMode || next.activeHeroId !== heroId) return invalid(state, 'Ative Trocar e Equipar antes de alterar os itens.')
  if (hero.equipped.includes(item)) {
    hero.equipped = hero.equipped.filter((candidate) => candidate !== item)
    log(next, `${hero.name} desequipa ${item}; ele fica no inventário.`)
  } else if (hero.items.includes(item)) {
    hero.equipped.push(item)
    log(next, `${hero.name} equipa ${item}.`, 'good')
  }
  return next
}

export function giveItem(state: TableState, fromId: string, toId: string, item: string): TableState {
  const next = cloneState(state)
  const from = getHero(next, fromId)
  const to = getHero(next, toId)
  if (!from || !to || !next.tradeMode || from.zoneId !== to.zoneId || !from.items.includes(item)) {
    return invalid(state, 'A troca exige modo de troca, item disponível e heróis na mesma zona.')
  }
  from.items = from.items.filter((candidate) => candidate !== item)
  from.equipped = from.equipped.filter((candidate) => candidate !== item)
  to.items.push(item)
  log(next, `${from.name} entrega ${item} para ${to.name}.`, 'good')
  return next
}

export function applySpecialAction(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.actions <= 0) {
    return invalid(state, 'Não há uma Ação Especial disponível.')
  }
  hero.actions -= 1
  hero.pm = 0
  switch (hero.classId) {
    case 'mago':
      hero.mana = Math.min(hero.maxMana, hero.mana + 3)
      hero.resource = (hero.resource + 1) % 4
      log(next, `Mathrin lança o feitiço do quadrante ${hero.resource + 1} e recupera até 3 Mana; o indicador gira.`, 'good')
      break
    case 'paladino':
      if (!next.consecratedZones.includes(hero.zoneId)) next.consecratedZones.push(hero.zoneId)
      hero.resource += 1
      log(next, `Sir Ronen consagra ${getZone(next, hero.zoneId)?.name ?? 'a zona'}; aliados ali recebem o benefício de treino.`, 'good')
      break
    case 'berserker':
      hero.resource = Math.min(7, hero.resource + 1)
      log(next, `Gheta alterna a postura e ganha 1 de Fúria de treino (${hero.resource}/7).`, 'good')
      break
    case 'ladino':
      hero.resource += 1
      log(next, `Feydra compra um Marcador de Ladino (${hero.resource}); na mesa real, vire um marcador para cada ação.`, 'good')
      break
    case 'xama':
      hero.resource += 1
      log(next, `Nahias avança um Indicador de Elemento (${hero.resource}); ao chegar a MÁX., consulte o poder passivo.`, 'good')
      break
    case 'patrulheiro':
      hero.resource += 1
      if (hero.resource === 7) {
        log(next, 'Irk revela exatamente 7: NA MOSCA! Aplique os efeitos das barras brancas. Ative novamente para testar a SOBRECARGA.', 'good')
      } else if (hero.resource > 7) {
        log(next, 'Irk passa de 7: SOBRECARGA! Aplique os efeitos vermelhos.', 'bad')
        hero.resource = 0
      } else {
        log(next, `Irk revela uma Carta de Flecha (${hero.resource}/7); pare quando quiser.`, 'good')
      }
      break
    default:
      log(next, 'Ação Especial de treino ativada.')
  }
  return next
}

function attackCrossesPillar(state: TableState, hero: Hero, enemy: Enemy, attackType: AttackType): boolean {
  if (attackType === 'melee') return false
  const start = state.zones.findIndex((zone) => zone.id === hero.zoneId)
  const end = state.zones.findIndex((zone) => zone.id === enemy.zoneId)
  if (start < 0 || end < 0 || start === end) return false
  const startRow = Math.floor(start / 3)
  const startCol = start % 3
  const endRow = Math.floor(end / 3)
  const endCol = end % 3
  if (startRow !== endRow && startCol !== endCol) return getZone(state, enemy.zoneId)?.marker === 'pillar'
  const step = startRow === endRow ? (startCol < endCol ? 1 : -1) : (startRow < endRow ? 3 : -3)
  for (let index = start + step; ; index += step) {
    if (state.zones[index]?.marker === 'pillar') return true
    if (index === end) break
  }
  return false
}

export function performHeroAttack(state: TableState, heroId: string, enemyId: string, attackType: AttackType): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  const enemy = getEnemy(next, enemyId)
  if (!hero || !enemy || next.phase !== 'heroes' || next.activeHeroId !== heroId || hero.downed || hero.actions <= 0) {
    return invalid(state, 'Não há uma Ação de Atacar disponível.')
  }
  const hasWeapon = hero.equipped.some((item) => /arma|espada|machado|arco|cajado|adaga|lança|varinha|ocarina/i.test(item))
  if (!hasWeapon) return invalid(state, 'Equipe uma arma antes de realizar uma Ação de Atacar.')
  const targetCheck = checkTarget(next, hero, enemy, attackType)
  if (!targetCheck.ok) return invalid(state, `Ataque inválido: ${targetCheck.reason}`)
  hero.actions -= 1
  hero.pm = 0
  next.tradeMode = false
  const zone = getZone(next, hero.zoneId)
  const counts: Record<DieKind, number> = {
    ...EMPTY_DICE,
    yellow: attackType === 'magic' ? 1 : 2,
    orange: attackType === 'melee' ? 1 : attackType === 'magic' ? 2 : 0,
    blue: enemy.kind === 'turba' ? 1 : 2,
    shadow: zone?.shadow ? 1 : 0,
    enemy: Math.min(6, enemy.kind === 'turba' ? enemy.servos + 1 : enemy.kind === 'vagante' ? 2 : 3),
  }
  if (attackCrossesPillar(next, hero, enemy, attackType)) {
    if (counts.orange > 0) counts.orange -= 1
    else if (counts.yellow > 0) counts.yellow -= 1
    log(next, '🏛️ Pilar no caminho: o ataque Mágico/À Distância rola 1 dado a menos.')
  }
  const results = rollDice(counts)
  const totals = summarizeRolls(results)
  const attackDamage = resultDamage(results, ['yellow', 'orange', 'shadow'])
  const defenseBlocks = resultBlocks(results, ['blue', 'enemy'])
  const netDamage = Math.max(0, attackDamage - defenseBlocks)
  hero.mana = Math.min(hero.maxMana, hero.mana + totals.mana)
  next.lastRoll = { results, totals, description: `${hero.name} ataca ${enemy.name} (${ATTACK_INFO[attackType].label})` }
  log(next, `${hero.name} rola ${results.length} dados: ${attackDamage} ⚔ de ataque, ${defenseBlocks} 🛡 de defesa, ${netDamage} de Dano líquido.`)
  if (totals.shadow > 0) log(next, '☾ Resultado da Sombra: a Habilidade Sombria pode ser ativada!', 'good')
  if (totals.sixes > 0) log(next, `${totals.sixes} resultado(s) 6: consulte a habilidade especial do inimigo.`, 'bad')
  applyDamageToEnemy(next, enemy, netDamage, hero)
  if (totals.skulls > 0) damageHero(next, hero, totals.skulls, 'resultado 💀 inevitável')
  return next
}

function enemyAttack(state: TableState, enemy: Enemy, hero: Hero): void {
  const counts: Record<DieKind, number> = {
    ...EMPTY_DICE,
    blue: Math.min(5, hero.equipped.includes('Armadura de Couro') ? 3 : 2),
    enemy: Math.min(6, enemy.kind === 'turba' ? 1 + enemy.servos : enemy.kind === 'vagante' ? 3 : 4),
  }
  const results = rollDice(counts)
  const totals = summarizeRolls(results)
  const attackDamage = resultDamage(results, ['enemy'])
  const blocks = resultBlocks(results, ['blue'])
  const netDamage = Math.max(0, attackDamage - blocks) + totals.skulls
  state.lastRoll = { results, totals, description: `${enemy.name} ataca ${hero.name}` }
  log(state, `${enemy.name} ataca ${hero.name}: ${attackDamage} ⚔, ${blocks} 🛡 e ${totals.skulls} 💀.`, 'bad')
  if (totals.sixes > 0) log(state, 'Resultado 6: ative a Habilidade Especial descrita na carta do inimigo.', 'bad')
  damageHero(state, hero, netDamage, `ataque de ${enemy.name}`)
}

export function performEnemyActivation(state: TableState, enemyId: string): TableState {
  const next = cloneState(state)
  const enemy = getEnemy(next, enemyId)
  if (!enemy || next.phase !== 'enemies' || enemy.activated) return invalid(state, 'Este inimigo não pode ser ativado agora.')
  const actions = enemy.kind === 'chefe' ? 2 : 2
  for (let action = 0; action < actions; action += 1) {
    const target = nearestHero(next, enemy)
    if (!target) {
      log(next, 'Não há heróis de pé para ativar os inimigos.')
      break
    }
    if (enemy.kind === 'chefe') {
      const activation = rollDice({ ...EMPTY_DICE, enemy: 2 })
      const sixes = activation.filter((result) => result.face === '6').length
      if (sixes > 0) log(next, `Chefe: ${sixes} resultado(s) 6 na ativação; resolva a habilidade correspondente.`, 'bad')
    }
    const distance = gridDistance(next, enemy.zoneId, target.zoneId)
    const canAttack = enemy.zoneId === target.zoneId || (enemy.kind !== 'turba' && distance === 1 && hasLineOfSight(next, enemy.zoneId, target.zoneId))
    if (canAttack) {
      enemyAttack(next, enemy, target)
    } else {
      const path = findPath(next, enemy.zoneId, target.zoneId)
      if (path.length > 1) {
        enemy.zoneId = path[1]
        log(next, `${enemy.name} move 1 zona em direção a ${target.name} (${getZone(next, enemy.zoneId)?.name}).`, 'bad')
      } else {
        log(next, `${enemy.name} não consegue alcançar um herói; portas fechadas bloqueiam o caminho.`, 'bad')
      }
    }
  }
  enemy.activated = true
  log(next, `${enemy.name} termina sua ativação.`)
  if (next.enemies.every((candidate) => candidate.activated)) log(next, 'Todos os inimigos foram ativados. Avance para Subir de Nível.', 'good')
  return next
}

export function endHeroTurn(state: TableState): TableState {
  const next = cloneState(state)
  const hero = activeHero(next)
  if (!hero || next.phase !== 'heroes') return invalid(state, 'Não há um turno de herói para encerrar.')
  hero.activated = true
  hero.actions = 0
  hero.pm = 0
  next.tradeMode = false
  const nextHero = next.heroes.find((candidate) => !candidate.activated && !candidate.downed)
  if (nextHero) {
    next.activeHeroId = nextHero.id
    log(next, `${hero.name} encerra o turno. Próximo herói: ${nextHero.name}.`)
  } else {
    next.phase = 'enemies'
    next.enemies.forEach((enemy) => { enemy.activated = false })
    log(next, 'Todos os heróis foram ativados. Começa a Fase dos Inimigos.', 'bad')
  }
  return next
}

export function finishEnemyPhase(state: TableState): TableState {
  const next = cloneState(state)
  if (next.phase !== 'enemies') return invalid(state, 'A fase atual não é a Fase dos Inimigos.')
  const pending = next.enemies.filter((enemy) => !enemy.activated)
  if (pending.length > 0 && livingHeroes(next).length > 0) return invalid(state, `Ative todos os inimigos antes de avançar: ${pending.map((enemy) => enemy.name).join(', ')}.`)
  next.phase = 'level'
  log(next, 'Fase dos Inimigos encerrada. Gaste a EXP acumulada; subir de nível é obrigatório quando possível.', 'good')
  return next
}

export function levelCost(level: number): number | null {
  return ({ 1: 5, 2: 10, 3: 12, 4: 18 } as Record<number, number>)[level] ?? null
}

export function levelUpHero(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  const cost = hero ? levelCost(hero.level) : null
  if (!hero || next.phase !== 'level' || cost === null || hero.exp < cost) return invalid(state, 'Este herói não tem EXP suficiente ou já atingiu o nível máximo de treino.')
  hero.exp -= cost
  hero.level += 1
  hero.maxLife += 1
  hero.life += 1
  if (hero.level % 2 === 0) {
    hero.maxMana += 1
    hero.mana += 1
  }
  next.treasureBag += 1
  log(next, `${hero.name} sobe para o nível ${hero.level}! Gasta ${cost} EXP, aumenta atributos e escolhe um novo Talento na mesa real.`, 'good')
  return next
}

export function finishLevelPhase(state: TableState): TableState {
  const next = cloneState(state)
  if (next.phase !== 'level') return invalid(state, 'A fase atual não é Subir de Nível.')
  const pending = next.heroes.filter((hero) => {
    const cost = levelCost(hero.level)
    return cost !== null && hero.exp >= cost
  })
  if (pending.length > 0) return invalid(state, `Suba de nível obrigatóriamente: ${pending.map((hero) => hero.name).join(', ')}.`)
  next.phase = 'darkness'
  next.darknessAdvanced = false
  log(next, 'Progressão concluída. Começa a Fase da Escuridão.', 'bad')
  return next
}

export function advanceDarkness(state: TableState, event: 'none' | 'portal' | 'vagante' | 'tesouro'): TableState {
  const next = cloneState(state)
  if (next.phase !== 'darkness') return invalid(state, 'A Escuridão só avança na fase correspondente.')
  if (next.darknessAdvanced) return invalid(state, 'A Escuridão já avançou nesta rodada. Comece a próxima rodada.')
  next.darkness = next.darkness >= 9 ? 1 : next.darkness + 1
  next.darknessAdvanced = true
  log(next, `Indicador de Escuridão avança para ${next.darkness}. No jogo real, siga o ícone deste espaço.`, 'bad')
  if (event === 'portal') {
    const portals = next.zones.filter((zone) => zone.marker === 'portal')
    portals.forEach((zone) => {
      next.enemies.push(makeEnemy(next, 'turba', zone.id))
      log(next, `Uma Turba aparece no Portal em ${zone.name}.`, 'bad')
    })
    if (portals.length === 0) log(next, 'Nenhum Portal está presente no mapa de treino.')
  }
  if (event === 'vagante') {
    next.enemies.push(makeEnemy(next, 'vagante', 'z7'))
    log(next, 'Um Monstro Vagante aparece na zona do Portal de Monstros Vagantes (z7).', 'bad')
  }
  if (event === 'tesouro') {
    next.treasureBag += 1
    log(next, 'Um Marcador de Tesouro foi adicionado à Bolsa de treino; na mesa real, use o tipo indicado pelo ícone.', 'good')
  }
  next.enemies.forEach((enemy) => { enemy.activated = false })
  return next
}

export function startNewRound(state: TableState): TableState {
  const next = cloneState(state)
  if (next.phase !== 'darkness') return invalid(state, 'Termine a Fase da Escuridão antes de começar outra rodada.')
  if (!next.darknessAdvanced) return invalid(state, 'Avance o Indicador de Escuridão e aplique o evento antes de começar outra rodada.')
  const downed = next.heroes.filter((hero) => hero.downed)
  if (downed.length > 0 && next.lifebringers === 0) {
    next.phase = 'defeat'
    log(next, `A rodada começou com ${downed.map((hero) => hero.name).join(', ')} derrubado(s) e não há Portadores da Vida: derrota imediata!`, 'bad')
    return next
  }
  next.round += 1
  next.phase = 'heroes'
  next.darknessAdvanced = false
  next.tradeMode = false
  next.lastRoll = null
  next.heroes.forEach((hero) => {
    hero.activated = false
    hero.actions = hero.downed ? 0 : next.solo ? 4 : 3
    hero.pm = 0
  })
  next.enemies.forEach((enemy) => { enemy.activated = false })
  const first = next.heroes.find((hero) => !hero.downed)
  if (first) next.activeHeroId = first.id
  log(next, `Rodada ${next.round} começou. Reergua heróis derrubados com Portadores da Vida, se necessário.`, 'good')
  return next
}

export function reviveHero(state: TableState, heroId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  if (!hero || !hero.downed) return invalid(state, 'Este herói não está derrubado.')
  if (next.lifebringers <= 0) {
    next.phase = 'defeat'
    log(next, 'Não há Marcadores de Portador da Vida restantes: derrota imediata!', 'bad')
    return next
  }
  next.lifebringers -= 1
  hero.downed = false
  hero.life = 3
  hero.actions = next.solo ? 4 : 3
  hero.activated = false
  log(next, `${hero.name} é reerguido com 3 de Vida. O grupo ganha o bônus cumulativo de combate do Portador.`, 'good')
  return next
}

export function changeHeroClass(state: TableState, heroId: string, classId: string): TableState {
  const next = cloneState(state)
  const hero = getHero(next, heroId)
  const classInfo = heroClasses.find((candidate) => candidate.id === classId)
  if (!hero || !classInfo || next.round !== 1 || hero.activated) return invalid(state, 'Troque a classe apenas na configuração inicial, antes de ativar o herói.')
  const stats = statsForClass(classId)
  hero.classId = classId
  hero.name = classInfo.hero
  hero.maxLife = stats.life
  hero.life = stats.life
  hero.maxMana = stats.mana
  hero.mana = stats.mana
  hero.resource = 0
  log(next, `${hero.name} agora usa a classe ${classInfo.name}.`)
  return next
}

export function cycleZoneMarker(state: TableState, zoneId: string): TableState {
  const next = cloneState(state)
  const zone = getZone(next, zoneId)
  if (!zone) return state
  const current = MARKER_CYCLE.indexOf(zone.marker)
  zone.marker = MARKER_CYCLE[(current + 1) % MARKER_CYCLE.length]
  zone.triggered = false
  log(next, `Modo mestre: ${zone.name} agora tem ${MARKER_INFO[zone.marker].label}.`)
  return next
}

export function toggleZoneShadow(state: TableState, zoneId: string): TableState {
  const next = cloneState(state)
  const zone = getZone(next, zoneId)
  if (!zone) return state
  zone.shadow = !zone.shadow
  log(next, `Modo mestre: ${zone.name} agora é zona de ${zone.shadow ? 'Sombra' : 'Luz'}.`)
  return next
}

export function toggleZoneDoor(state: TableState, zoneId: string): TableState {
  const next = cloneState(state)
  const zone = getZone(next, zoneId)
  if (!zone) return state
  zone.chamber = !zone.chamber
  zone.doorOpen = !zone.chamber
  zone.revealed = !zone.chamber
  log(next, `Modo mestre: ${zone.name} ${zone.chamber ? 'virou uma Câmara com porta fechada' : 'virou um corredor aberto'}.`)
  return next
}

export function spawnEnemy(state: TableState, zoneId: string, kind: EnemyKind): TableState {
  const next = cloneState(state)
  const zone = getZone(next, zoneId)
  if (!zone || zone.marker === 'abyss') return invalid(state, 'Escolha uma zona válida para fazer aparecer o inimigo.')
  next.enemies.push(makeEnemy(next, kind, zoneId))
  log(next, `Modo mestre: ${kind === 'turba' ? 'Turba' : kind === 'vagante' ? 'Monstro Vagante' : 'Chefe'} aparece em ${zone.name}.`, 'bad')
  return next
}

export function removeEnemy(state: TableState, enemyId: string): TableState {
  const next = cloneState(state)
  const enemy = getEnemy(next, enemyId)
  if (!enemy) return state
  next.enemies = next.enemies.filter((candidate) => candidate.id !== enemyId)
  log(next, `Modo mestre: ${enemy.name} foi removido da mesa.`)
  return next
}
