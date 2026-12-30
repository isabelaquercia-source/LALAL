import { useEffect, useState } from 'react'
import { Badge, Card, CardTitle, NoteBox } from './ui'
import TableMap from './TableMap'
import { heroClasses, missions } from '../data/gameData'
import { DIE_DEFS } from '../utils/dice'
import {
  ATTACK_INFO,
  MARKER_INFO,
  PHASE_LABELS,
  activeHero,
  advanceDarkness,
  changeHeroClass,
  closeTrade,
  checkTarget,
  createInitialState,
  cycleZoneMarker,
  endHeroMove,
  endHeroTurn,
  enemiesInZone,
  finishEnemyPhase,
  finishLevelPhase,
  getEnemy,
  getHero,
  getZone,
  giveItem,
  heroesInZone,
  interactHero,
  levelCost,
  levelUpHero,
  moveHero,
  performEnemyActivation,
  performHeroAttack,
  recoverHero,
  removeEnemy,
  reviveHero,
  selectHero,
  spawnEnemy,
  startHeroMove,
  startNewRound,
  startTrade,
  toggleEquip,
  toggleZoneDoor,
  toggleZoneShadow,
  applySpecialAction,
  type AttackType,
  type EnemyKind,
  type TableState,
} from '../utils/tableGame'

const STORAGE_KEY = 'hellscape-table-state-v1'
type Mode = 'inspect' | 'move' | 'attack'
type DarknessEvent = 'none' | 'portal' | 'vagante' | 'tesouro'

function loadState(): TableState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved) as TableState
      if (Array.isArray(parsed.heroes) && Array.isArray(parsed.zones) && Array.isArray(parsed.enemies)) {
        return { ...parsed, darknessAdvanced: parsed.darknessAdvanced ?? false, treasureBag: parsed.treasureBag ?? 0 }
      }
    }
  } catch {
    return createInitialState()
  }
  return createInitialState()
}

function saveState(state: TableState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    return
  }
}

const actionClass = 'min-h-12 rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-ember-300/70'
const enabledAction = 'border-abyss-600 bg-abyss-800 text-gray-100 hover:border-ember-400/70 hover:bg-abyss-700'
const disabledAction = 'cursor-not-allowed border-abyss-700 bg-abyss-900/50 text-gray-600'

export default function TableSimulator() {
  const [state, setState] = useState<TableState>(loadState)
  const [selectedZoneId, setSelectedZoneId] = useState('z0')
  const [selectedEnemyId, setSelectedEnemyId] = useState<string | null>(null)
  const [mode, setMode] = useState<Mode>('inspect')
  const [attackType, setAttackType] = useState<AttackType>('melee')
  const [masterMode, setMasterMode] = useState(false)
  const [setupOpen, setSetupOpen] = useState(false)
  const [playerCount, setPlayerCount] = useState(2)
  const [solo, setSolo] = useState(false)
  const [infernal, setInfernal] = useState(false)
  const [missionId, setMissionId] = useState('tutorial')
  const [darknessEvent, setDarknessEvent] = useState<DarknessEvent>('none')

  useEffect(() => saveState(state), [state])

  const hero = activeHero(state)
  const missionName = missions.find((mission) => (mission.id === 0 ? 'tutorial' : `mission-${mission.id}`) === state.missionId)?.name ?? 'Missão de treino'
  const selectedZone = getZone(state, selectedZoneId) ?? state.zones[0]
  const selectedEnemy = selectedEnemyId ? getEnemy(state, selectedEnemyId) : undefined
  const canAct = !!hero && state.phase === 'heroes' && !hero.downed && hero.actions > 0
  const nextEnemy = state.enemies.find((enemy) => !enemy.activated)
  const pendingLevels = state.heroes.filter((candidate) => {
    const cost = levelCost(candidate.level)
    return cost !== null && candidate.exp >= cost
  })

  const update = (operation: (current: TableState) => TableState) => setState((current) => operation(current))

  const handleZoneClick = (zoneId: string) => {
    setSelectedZoneId(zoneId)
    if (!masterMode && mode === 'move') update((current) => moveHero(current, current.activeHeroId, zoneId))
  }

  const handleHeroClick = (heroId: string) => {
    const clicked = getHero(state, heroId)
    if (clicked) setSelectedZoneId(clicked.zoneId)
    if (state.phase === 'heroes' && !masterMode) {
      update((current) => selectHero(current, heroId))
      setMode('inspect')
    }
  }

  const handleEnemyClick = (enemyId: string) => {
    const enemy = getEnemy(state, enemyId)
    setSelectedEnemyId(enemyId)
    if (enemy) setSelectedZoneId(enemy.zoneId)
  }

  const handleStartMove = () => {
    update((current) => startHeroMove(current, current.activeHeroId))
    setMode('move')
  }

  const handleAttack = (enemyId: string) => {
    update((current) => performHeroAttack(current, current.activeHeroId, enemyId, attackType))
    setSelectedEnemyId(enemyId)
    setMode('inspect')
  }

  const handleEndTurn = () => {
    update(endHeroTurn)
    setMode('inspect')
  }

  const handleAllEnemies = () => {
    setState((current) => {
      let next = current
      const ids = current.enemies.map((enemy) => enemy.id)
      ids.forEach((id) => {
        next = performEnemyActivation(next, id)
      })
      return next
    })
  }

  const handleNewGame = () => {
    setState(createInitialState(playerCount, solo, missionId, infernal))
    setSelectedZoneId('z0')
    setSelectedEnemyId(null)
    setMode('inspect')
    setMasterMode(false)
    setSetupOpen(false)
  }

  const handleReset = () => {
    setState(createInitialState(state.heroes.length, state.solo, state.missionId, state.infernal))
    setSelectedZoneId('z0')
    setSelectedEnemyId(null)
    setMode('inspect')
    setMasterMode(false)
    setSetupOpen(false)
  }

  const handleGiveItem = (toId: string, item: string) => {
    if (!hero) return
    update((current) => giveItem(current, hero.id, toId, item))
  }

  const phaseColor = state.phase === 'heroes' ? '#fbbf24' : state.phase === 'enemies' ? '#ef4444' : state.phase === 'level' ? '#a78bfa' : state.phase === 'darkness' ? '#8b5cf6' : state.phase === 'victory' ? '#34d399' : '#ef4444'

  return (
    <div className="space-y-5">
      <Card className="border-ember-400/40">
        <div className="flex flex-wrap items-center gap-2">
          <Badge color={phaseColor}>Rodada {state.round} · {PHASE_LABELS[state.phase]}</Badge>
          <Badge color="#8b5cf6">🌑 Escuridão {state.darkness}/9</Badge>
          <Badge color="#f87171">💗 Portadores {state.lifebringers}</Badge>
          <Badge color="#34d399">🎒 Bolsa {state.treasureBag}</Badge>
          <Badge color="#fbbf24">🎯 {missionName} · Objetivo {state.objectiveStep}/2</Badge>
          <Badge color="#60a5fa">{state.solo ? 'Modo Solo' : `${state.heroes.length} heróis`}{state.infernal ? ' · Infernal' : ''}</Badge>
          <div className="ml-auto flex flex-wrap gap-2">
            <button type="button" onClick={() => setMasterMode((value) => !value)} className={`min-h-11 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${masterMode ? 'border-ember-400 bg-ember-500/20 text-ember-300' : 'border-abyss-600 bg-abyss-800 text-gray-300 hover:border-ember-400/60'}`}>
              🛠️ Modo Mestre: {masterMode ? 'ativo' : 'inativo'}
            </button>
            <button type="button" onClick={() => setSetupOpen((value) => !value)} className="min-h-11 rounded-lg border border-abyss-600 bg-abyss-800 px-3 py-2 text-xs font-bold text-gray-300 transition-colors hover:border-spectral-400/60">
              ⚙️ Configurar
            </button>
            <button type="button" onClick={handleReset} className="min-h-11 rounded-lg border border-blood-400/50 bg-blood-500/10 px-3 py-2 text-xs font-bold text-blood-400 transition-colors hover:bg-blood-500/20">
              ↺ Reiniciar
            </button>
          </div>
        </div>
        {setupOpen && (
          <div className="mt-5 grid gap-4 border-t border-abyss-600/60 pt-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-200">Quantidade de heróis</label>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <button key={count} type="button" disabled={solo} onClick={() => setPlayerCount(count)} className={`h-11 w-11 rounded-lg border font-bold ${playerCount === count && !solo ? 'border-ember-400 bg-ember-500/20 text-ember-300' : 'border-abyss-600 bg-abyss-800 text-gray-300'} disabled:opacity-40`}>
                    {count}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="table-mission" className="mb-2 block text-sm font-semibold text-gray-200">Missão de treino</label>
              <select id="table-mission" value={missionId} onChange={(event) => setMissionId(event.target.value)} className="min-h-11 w-full rounded-lg border border-abyss-600 bg-abyss-800 px-3 py-2 text-sm text-gray-100">
                {missions.map((mission) => <option key={mission.id} value={mission.id === 0 ? 'tutorial' : `mission-${mission.id}`}>{mission.name}</option>)}
              </select>
            </div>
            <label className="flex min-h-11 items-center gap-3 rounded-lg border border-abyss-600 bg-abyss-900/50 px-3 py-2 text-sm text-gray-200">
              <input type="checkbox" checked={solo} onChange={(event) => setSolo(event.target.checked)} className="h-5 w-5 accent-ember-400" /> Modo Solo (1 herói, 4 ações)
            </label>
            <label className="flex min-h-11 items-center gap-3 rounded-lg border border-abyss-600 bg-abyss-900/50 px-3 py-2 text-sm text-gray-200">
              <input type="checkbox" checked={infernal} onChange={(event) => setInfernal(event.target.checked)} className="h-5 w-5 accent-blood-500" /> Desafio Infernal (−1 Portador)
            </label>
            <button type="button" onClick={handleNewGame} className="min-h-12 rounded-xl bg-ember-400 px-4 py-3 font-bold text-abyss-950 sm:col-span-2">Aplicar configuração e reiniciar mesa</button>
            <p className="text-xs leading-relaxed text-gray-400 sm:col-span-2">A configuração reinicia o estado atual. As classes podem ser trocadas nos cartões dos heróis antes da primeira ativação.</p>
          </div>
        )}
      </Card>

      {(state.phase === 'victory' || state.phase === 'defeat') && (
        <Card className={state.phase === 'victory' ? 'border-emerald-400/70 bg-emerald-500/10' : 'border-blood-400/70 bg-blood-500/10'}>
          <div className="text-center">
            <div className="text-5xl" aria-hidden>{state.phase === 'victory' ? '🏆' : '💀'}</div>
            <h2 className="mt-2 font-display text-3xl font-bold" style={{ color: phaseColor }}>{state.phase === 'victory' ? 'Missão concluída!' : 'A Escuridão venceu...'}</h2>
            <p className="mt-2 text-gray-300">{state.phase === 'victory' ? 'Todos os heróis vencem imediatamente. Registre a missão e escolha a próxima.' : 'Reinicie para tentar outra estratégia ou reduza o Desafio Infernal.'}</p>
            <button type="button" onClick={handleReset} className="mt-4 min-h-12 rounded-xl bg-ember-400 px-6 py-3 font-bold text-abyss-950">Jogar novamente</button>
          </div>
        </Card>
      )}

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.75fr)]">
        <div className="min-w-0 space-y-5">
          <Card>
            <CardTitle icon="🗺️">Masmorra de treino</CardTitle>
            <TableMap state={state} selectedZoneId={selectedZoneId} moveMode={mode === 'move' && !masterMode} masterMode={masterMode} onZoneClick={handleZoneClick} onHeroClick={handleHeroClick} onEnemyClick={handleEnemyClick} />
          </Card>

          <Card>
            <CardTitle icon="🔎">Zona selecionada: {selectedZone.name}</CardTitle>
            <div className="mb-4 flex flex-wrap gap-2">
              <Badge color={selectedZone.shadow ? '#a78bfa' : '#fbbf24'}>{selectedZone.shadow ? '🌑 Sombra' : '☀️ Luz'}</Badge>
              <Badge color="#60a5fa">{MARKER_INFO[selectedZone.marker].icon} {MARKER_INFO[selectedZone.marker].label}</Badge>
              {selectedZone.chamber && <Badge color="#f87171">{selectedZone.doorOpen ? 'Porta aberta' : '🔒 Porta fechada'}</Badge>}
            </div>
            <p className="text-sm leading-relaxed text-gray-300">{MARKER_INFO[selectedZone.marker].description}</p>
            <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              <p className="rounded-lg bg-abyss-900/60 p-3 text-gray-300"><strong className="text-sky-300">Heróis:</strong> {heroesInZone(state, selectedZone.id).map((candidate) => candidate.name).join(', ') || 'nenhum'}</p>
              <p className="rounded-lg bg-abyss-900/60 p-3 text-gray-300"><strong className="text-blood-400">Inimigos:</strong> {enemiesInZone(state, selectedZone.id).map((candidate) => candidate.name).join(', ') || 'nenhum'}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {hero && selectedZone.id === hero.zoneId && state.phase === 'heroes' && (
                <button type="button" disabled={hero.pm <= 0 || hero.downed} onClick={() => update((current) => interactHero(current, current.activeHeroId))} className={`${actionClass} ${hero.pm > 0 && !hero.downed ? enabledAction : disabledAction}`}>
                  👉 Interagir com o marcador (1 PM)
                </button>
              )}
              {hero && mode === 'move' && selectedZone.chamber && !selectedZone.doorOpen && (
                <button type="button" onClick={() => update((current) => moveHero(current, current.activeHeroId, selectedZone.id))} className={`${actionClass} ${enabledAction}`}>
                  🚪 Abrir porta e revelar (1 PM)
                </button>
              )}
            </div>
            {masterMode && (
              <div className="mt-5 rounded-xl border border-ember-400/40 bg-ember-500/5 p-4">
                <h3 className="mb-3 font-bold text-ember-300">🛠️ Editar esta zona</h3>
                <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => update((current) => cycleZoneMarker(current, selectedZone.id))} className={`${actionClass} ${enabledAction}`}>Trocar marcador</button>
                  <button type="button" onClick={() => update((current) => toggleZoneShadow(current, selectedZone.id))} className={`${actionClass} ${enabledAction}`}>Alternar Luz/Sombra</button>
                  <button type="button" onClick={() => update((current) => toggleZoneDoor(current, selectedZone.id))} className={`${actionClass} ${enabledAction}`}>Alternar Câmara/corredor</button>
                  {(['turba', 'vagante', 'chefe'] as EnemyKind[]).map((kind) => (
                    <button key={kind} type="button" onClick={() => update((current) => spawnEnemy(current, selectedZone.id, kind))} className={`${actionClass} ${enabledAction}`}>+ {kind === 'turba' ? 'Turba' : kind === 'vagante' ? 'Vagante' : 'Chefe'}</button>
                  ))}
                </div>
              </div>
            )}
          </Card>

          <Card>
            <CardTitle icon="📜">Diário da mesa</CardTitle>
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {state.log.slice(-12).reverse().map((entry) => (
                <p key={entry.id} className={`rounded-lg border-l-2 bg-abyss-900/50 px-3 py-2 text-xs leading-relaxed sm:text-sm ${entry.tone === 'good' ? 'border-emerald-400 text-emerald-200' : entry.tone === 'bad' ? 'border-blood-400 text-red-200' : 'border-spectral-400 text-gray-300'}`}>
                  {entry.text}
                </p>
              ))}
            </div>
          </Card>
        </div>

        <div className="min-w-0 space-y-5">
          <Card className="border-spectral-400/50">
            <CardTitle icon="🦸">Herói ativo</CardTitle>
            {hero ? (
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-4xl" aria-hidden>{heroClasses.find((candidate) => candidate.id === hero.classId)?.icon}</span>
                  <div className="min-w-0">
                    <h3 className="font-display text-xl font-bold text-gray-100">{hero.name}</h3>
                    <p className="text-sm text-spectral-300">{heroClasses.find((candidate) => candidate.id === hero.classId)?.name} · nível {hero.level} · {getZone(state, hero.zoneId)?.name}</p>
                  </div>
                </div>
                <div className="mb-4 grid grid-cols-2 gap-2 text-center text-sm">
                  <div className="rounded-lg bg-blood-500/10 p-2"><strong className="text-blood-400">❤️ {hero.life}/{hero.maxLife}</strong><span className="block text-xs text-gray-400">Vida</span></div>
                  <div className="rounded-lg bg-sky-500/10 p-2"><strong className="text-sky-300">✦ {hero.mana}/{hero.maxMana}</strong><span className="block text-xs text-gray-400">Mana</span></div>
                  <div className="rounded-lg bg-ember-500/10 p-2"><strong className="text-ember-300">⭐ {hero.exp} EXP</strong><span className="block text-xs text-gray-400">Experiência</span></div>
                  <div className="rounded-lg bg-spectral-500/10 p-2"><strong className="text-spectral-300">🎮 {hero.actions} ações · {hero.pm} PM</strong><span className="block text-xs text-gray-400">Recursos do turno</span></div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" disabled={!canAct} onClick={handleStartMove} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>🏃 Mover<br /><span className="text-xs font-normal">1 ação → 2 PM</span></button>
                  <button type="button" disabled={!canAct} onClick={() => { setMode('attack'); setSelectedEnemyId(null) }} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>⚔️ Atacar<br /><span className="text-xs font-normal">escolha o alvo</span></button>
                  <button type="button" disabled={!canAct} onClick={() => update((current) => recoverHero(current, current.activeHeroId, 'life'))} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>💚 +2 Vida<br /><span className="text-xs font-normal">Recuperar</span></button>
                  <button type="button" disabled={!canAct} onClick={() => update((current) => recoverHero(current, current.activeHeroId, 'mana'))} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>✦ +2 Mana<br /><span className="text-xs font-normal">Recuperar</span></button>
                  <button type="button" disabled={!canAct} onClick={() => update((current) => recoverHero(current, current.activeHeroId, 'both'))} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>💚✦ +1 de cada<br /><span className="text-xs font-normal">Recuperar</span></button>
                  <button type="button" disabled={!canAct} onClick={() => update((current) => startTrade(current, current.activeHeroId))} className={`${actionClass} ${canAct ? enabledAction : disabledAction}`}>🎒 Trocar/Equipar<br /><span className="text-xs font-normal">1 ação</span></button>
                  <button type="button" disabled={!canAct} onClick={() => update((current) => applySpecialAction(current, current.activeHeroId))} className={`${actionClass} ${canAct ? enabledAction : disabledAction} col-span-2`}>✨ Ação Especial (simplificada)<br /><span className="text-xs font-normal">efeito didático de {heroClasses.find((candidate) => candidate.id === hero.classId)?.name}</span></button>
                </div>
                {hero.resource > 0 && <p className="mt-3 rounded-lg bg-abyss-900/60 p-2 text-center text-xs text-spectral-300">Recurso de classe de treino: <strong>{hero.resource}</strong></p>}
                {mode === 'move' && <button type="button" onClick={() => { update((current) => endHeroMove(current, current.activeHeroId)); setMode('inspect') }} className="mt-3 min-h-12 w-full rounded-xl border border-spectral-400/60 px-4 py-3 text-sm font-bold text-spectral-300">Encerrar movimento (PM restante é perdido)</button>}
                <button type="button" onClick={handleEndTurn} disabled={state.phase !== 'heroes'} className="mt-3 min-h-12 w-full rounded-xl border border-ember-400/60 bg-ember-500/15 px-4 py-3 font-bold text-ember-300 transition-colors hover:bg-ember-500/25 disabled:opacity-30">Encerrar turno de {hero.name} →</button>
              </div>
            ) : (
              <p className="text-gray-300">Todos os heróis estão derrubados. Use um Portador da Vida na lista abaixo ou reinicie a mesa.</p>
            )}
          </Card>

          {mode === 'attack' && hero && (
            <Card className="border-blood-400/50">
              <CardTitle icon="⚔️" color="text-blood-400">Escolha o ataque e o alvo</CardTitle>
              <div className="mb-4 grid grid-cols-3 gap-2">
                {(Object.keys(ATTACK_INFO) as AttackType[]).map((type) => (
                  <button key={type} type="button" onClick={() => setAttackType(type)} className={`min-h-16 rounded-lg border px-2 py-2 text-center text-xs font-bold transition-colors ${attackType === type ? 'border-blood-400 bg-blood-500/20 text-blood-400' : 'border-abyss-600 bg-abyss-800 text-gray-300'}`}>
                    <span className="block text-xl" aria-hidden>{ATTACK_INFO[type].icon}</span>{ATTACK_INFO[type].label}
                  </button>
                ))}
              </div>
              <p className="mb-3 text-xs leading-relaxed text-gray-400">{ATTACK_INFO[attackType].description} A ação só é gasta ao rolar contra um alvo válido.</p>
              <div className="space-y-2">
                {state.enemies.length === 0 && <p className="text-sm text-gray-400">Não há inimigos na mesa. Use o Modo Mestre para adicionar um.</p>}
                {state.enemies.map((enemy) => {
                  const check = checkTarget(state, hero, enemy, attackType)
                  return (
                    <div key={enemy.id} className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0"><p className="truncate text-sm font-bold text-gray-100">{enemy.name}</p><p className="text-xs text-gray-400">{getZone(state, enemy.zoneId)?.name} · Vida {enemy.life}/{enemy.maxLife}{enemy.servos ? ` · ${enemy.servos} Servos` : ''}</p></div>
                        <button type="button" disabled={!check.ok || !canAct} onClick={() => handleAttack(enemy.id)} className={`min-h-11 shrink-0 rounded-lg px-3 py-2 text-xs font-bold ${check.ok && canAct ? 'bg-blood-500 text-white hover:bg-blood-400' : 'cursor-not-allowed bg-abyss-700 text-gray-500'}`}>Rolar</button>
                      </div>
                      <p className={`mt-1 text-xs ${check.ok ? 'text-emerald-300' : 'text-gray-500'}`}>{check.reason}</p>
                    </div>
                  )
                })}
              </div>
              <button type="button" onClick={() => setMode('inspect')} className="mt-3 min-h-11 w-full rounded-lg border border-abyss-600 text-sm text-gray-300">Cancelar ataque</button>
            </Card>
          )}

          {state.lastRoll && (
            <Card>
              <CardTitle icon="🎲">Última rolagem</CardTitle>
              <p className="mb-3 text-sm text-gray-300">{state.lastRoll.description}</p>
              <div className="flex flex-wrap gap-2">
                {state.lastRoll.results.map((result, index) => {
                  const def = DIE_DEFS.find((candidate) => candidate.kind === result.kind)
                  return <span key={`${result.kind}-${index}`} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-lg font-bold" style={{ backgroundColor: def?.color, color: def?.textColor }} title={def?.name}>{result.face}</span>
                })}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-gray-400">⚔ {state.lastRoll.totals.damage} · 🛡 {state.lastRoll.totals.blocks} · ✦ {state.lastRoll.totals.mana} · ☾ {state.lastRoll.totals.shadow} · 💀 {state.lastRoll.totals.skulls} · 6 {state.lastRoll.totals.sixes}</p>
            </Card>
          )}

          {state.tradeMode && hero && (
            <Card className="border-emerald-400/50">
              <CardTitle icon="🎒" color="text-emerald-300">Trocas e inventário</CardTitle>
              <p className="mb-3 text-xs text-gray-400">Clique em um item para equipar/desequipar. Itens fora do equipamento ficam inativos.</p>
              <div className="space-y-2">
                {hero.items.map((item, index) => (
                  <div key={`${item}-${index}`} className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-2">
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => update((current) => toggleEquip(current, current.activeHeroId, item))} className={`min-h-11 flex-1 rounded-lg px-3 py-2 text-left text-sm ${hero.equipped.includes(item) ? 'bg-emerald-500/20 text-emerald-300' : 'bg-abyss-800 text-gray-300'}`}>
                        {hero.equipped.includes(item) ? '✅' : '⬜'} {item}
                      </button>
                    </div>
                    {state.heroes.filter((candidate) => candidate.id !== hero.id && candidate.zoneId === hero.zoneId && !candidate.downed).map((candidate) => (
                      <button key={candidate.id} type="button" onClick={() => handleGiveItem(candidate.id, item)} className="mt-2 min-h-11 w-full rounded-lg border border-spectral-400/40 px-3 py-2 text-xs text-spectral-300">Dar para {candidate.name}</button>
                    ))}
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => update(closeTrade)} className="mt-3 min-h-11 w-full rounded-lg border border-emerald-400/50 px-3 py-2 text-sm font-bold text-emerald-300">Fechar trocas</button>
            </Card>
          )}

          <Card>
            <CardTitle icon="🔄">Controles da fase</CardTitle>
            {state.phase === 'heroes' && <p className="text-sm leading-relaxed text-gray-300">Ative cada herói uma vez. Ao encerrar o último turno, a fase inimiga começa automaticamente. Heróis derrubados podem ser reerguidos na lista abaixo.</p>}
            {state.phase === 'enemies' && (
              <div className="space-y-3">
                <p className="text-sm text-gray-300">Ative os inimigos um por um ou resolva todos. Cada Turba tem 2 ações; Vagantes e Chefes usam padrões simplificados de treino.</p>
                <button type="button" disabled={!nextEnemy} onClick={() => nextEnemy && update((current) => performEnemyActivation(current, nextEnemy.id))} className="min-h-12 w-full rounded-xl bg-blood-500 px-4 py-3 font-bold text-white disabled:opacity-30">👹 Ativar próximo inimigo{nextEnemy ? `: ${nextEnemy.name}` : ''}</button>
                <button type="button" disabled={state.enemies.length === 0} onClick={handleAllEnemies} className="min-h-12 w-full rounded-xl border border-blood-400/60 px-4 py-3 font-bold text-blood-400 disabled:opacity-30">Resolver todos os inimigos</button>
                <button type="button" onClick={() => update(finishEnemyPhase)} disabled={!!nextEnemy && state.heroes.some((candidate) => !candidate.downed)} className="min-h-12 w-full rounded-xl border border-spectral-400/60 px-4 py-3 font-bold text-spectral-300 disabled:opacity-30">Ir para Subir de Nível →</button>
              </div>
            )}
            {state.phase === 'level' && (
              <div className="space-y-3">
                <p className="text-sm text-gray-300">Subir é obrigatório quando há EXP suficiente. Escolha um talento na mesa real após cada evolução.</p>
                {state.heroes.map((candidate) => {
                  const cost = levelCost(candidate.level)
                  const eligible = cost !== null && candidate.exp >= cost
                  return <button key={candidate.id} type="button" disabled={!eligible} onClick={() => update((current) => levelUpHero(current, candidate.id))} className={`min-h-12 w-full rounded-xl border px-3 py-2 text-left text-sm ${eligible ? 'border-emerald-400/60 bg-emerald-500/15 text-emerald-300' : 'border-abyss-700 text-gray-500'}`}>⬆️ {candidate.name}: nível {candidate.level} → {candidate.level + 1} · {cost ?? 'máx.'} EXP <span className="float-right">{candidate.exp}EXP</span></button>
                })}
                <button type="button" onClick={() => update(finishLevelPhase)} disabled={pendingLevels.length > 0} className="min-h-12 w-full rounded-xl bg-spectral-500 px-4 py-3 font-bold text-white disabled:opacity-30">Ir para a Escuridão →</button>
              </div>
            )}
            {state.phase === 'darkness' && (
              <div className="space-y-3">
                <label htmlFor="darkness-event" className="block text-sm font-semibold text-gray-200">Evento do espaço no indicador físico</label>
                <select id="darkness-event" value={darknessEvent} onChange={(event) => setDarknessEvent(event.target.value as DarknessEvent)} className="min-h-11 w-full rounded-lg border border-abyss-600 bg-abyss-800 px-3 py-2 text-sm text-gray-100">
                  <option value="none">Nenhum / apenas avançar</option>
                  <option value="portal">Portal: fazer aparecer Turba</option>
                  <option value="vagante">Portal de Monstros Vagantes</option>
                  <option value="tesouro">Adicionar Tesouro à Bolsa</option>
                </select>
                <button type="button" disabled={state.darknessAdvanced} onClick={() => update((current) => advanceDarkness(current, darknessEvent))} className="min-h-12 w-full rounded-xl bg-spectral-500 px-4 py-3 font-bold text-white disabled:opacity-30">🌑 Avançar Escuridão e aplicar evento</button>
                <button type="button" disabled={!state.darknessAdvanced} onClick={() => update(startNewRound)} className="min-h-12 w-full rounded-xl bg-ember-400 px-4 py-3 font-bold text-abyss-950 disabled:opacity-30">Começar rodada {state.round + 1} →</button>
              </div>
            )}
            {(state.phase === 'victory' || state.phase === 'defeat') && <p className="text-sm text-gray-300">A partida terminou. Reinicie para testar outra configuração.</p>}
          </Card>

          <Card>
            <CardTitle icon="🧍">Heróis e classes</CardTitle>
            <div className="space-y-3">
              {state.heroes.map((candidate) => (
                <div key={candidate.id} className={`rounded-xl border p-3 ${state.activeHeroId === candidate.id ? 'border-ember-400/70 bg-ember-500/5' : 'border-abyss-600/60 bg-abyss-900/40'}`}>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => handleHeroClick(candidate.id)} className="min-h-11 flex-1 rounded-lg px-2 py-2 text-left text-sm font-bold text-gray-100 hover:bg-abyss-700/60">{candidate.name} <span className="float-right text-xs font-normal text-gray-400">{candidate.downed ? '💀 derrubado' : `${candidate.life}/${candidate.maxLife} Vida`}</span></button>
                  </div>
                  <select aria-label={`Classe de ${candidate.name}`} value={candidate.classId} disabled={state.round !== 1 || candidate.activated} onChange={(event) => update((current) => changeHeroClass(current, candidate.id, event.target.value))} className="mt-2 min-h-11 w-full rounded-lg border border-abyss-600 bg-abyss-800 px-2 py-2 text-xs text-gray-200 disabled:opacity-50">
                    {heroClasses.map((classInfo) => <option key={classInfo.id} value={classInfo.id}>{classInfo.icon} {classInfo.name}</option>)}
                  </select>
                  <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-400"><span>⭐ {candidate.exp} EXP</span><span>🎮 {candidate.actions} ações</span><span>✨ recurso {candidate.resource}</span></div>
                  {candidate.downed && <button type="button" onClick={() => update((current) => reviveHero(current, candidate.id))} className="mt-2 min-h-11 w-full rounded-lg bg-emerald-500/20 px-3 py-2 text-xs font-bold text-emerald-300">💗 Reerguer com Portador da Vida ({state.lifebringers})</button>}
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardTitle icon="👹">Inimigos na mesa</CardTitle>
            <div className="space-y-2">
              {state.enemies.length === 0 && <p className="text-sm text-gray-400">Nenhum inimigo. Use o Modo Mestre para adicionar.</p>}
              {state.enemies.map((enemy) => (
                <div key={enemy.id} className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-3">
                  <button type="button" onClick={() => handleEnemyClick(enemy.id)} className="flex min-h-11 w-full items-center gap-2 text-left">
                    <span className="text-2xl" aria-hidden>{enemy.kind === 'chefe' ? '👑' : enemy.kind === 'vagante' ? '🐗' : '👹'}</span>
                    <span className="min-w-0 flex-1"><span className="block truncate text-sm font-bold text-gray-100">{enemy.name}</span><span className="block text-xs text-gray-400">{getZone(state, enemy.zoneId)?.name} · {enemy.life}/{enemy.maxLife} Vida{enemy.servos ? ` · ${enemy.servos} Servos (${enemy.servoLife}/2)` : ''}</span></span>
                    <span className={`text-xs ${enemy.activated ? 'text-gray-500' : 'text-ember-300'}`}>{enemy.activated ? 'ativado' : 'pronto'}</span>
                  </button>
                  <div className="mt-2 flex gap-2">
                    {state.phase === 'enemies' && !enemy.activated && <button type="button" onClick={() => update((current) => performEnemyActivation(current, enemy.id))} className="min-h-11 flex-1 rounded-lg bg-blood-500/20 px-3 py-2 text-xs font-bold text-blood-400">Ativar</button>}
                    {masterMode && <button type="button" onClick={() => update((current) => removeEnemy(current, enemy.id))} className="min-h-11 flex-1 rounded-lg border border-blood-400/50 px-3 py-2 text-xs text-blood-400">Remover</button>}
                  </div>
                </div>
              ))}
            </div>
            {selectedEnemy && <p className="mt-3 rounded-lg bg-abyss-900/60 p-3 text-xs text-spectral-300">Selecionado: {selectedEnemy.name}. Use o painel de ataque para verificar alcance e visão.</p>}
          </Card>
        </div>
      </div>

      <NoteBox type="info">
        <strong>Como usar sem confundir com a partida real:</strong> este mapa de 9 zonas e os valores de Vida são uma mesa de treino. No jogo físico, siga a Missão, as cartas de inimigo, os itens e os ícones do indicador. O Modo Mestre serve para testar possibilidades, não para alterar regras oficiais.
      </NoteBox>
    </div>
  )
}
