import { heroClasses } from '../data/gameData'
import {
  MARKER_INFO,
  activeHero,
  areAdjacent,
  enemiesInZone,
  type TableState,
} from '../utils/tableGame'

interface TableMapProps {
  state: TableState
  selectedZoneId: string
  moveMode: boolean
  masterMode: boolean
  onZoneClick: (zoneId: string) => void
  onHeroClick: (heroId: string) => void
  onEnemyClick: (enemyId: string) => void
}

export default function TableMap({ state, selectedZoneId, moveMode, masterMode, onZoneClick, onHeroClick, onEnemyClick }: TableMapProps) {
  const hero = activeHero(state)
  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-gray-300 sm:text-xs">
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-ember-400/70" /> Luz</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-sm bg-spectral-500/70" /> Sombra</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full bg-sky-400" /> Herói</span>
        <span className="flex items-center gap-1.5"><i className="h-3 w-3 rounded-full bg-blood-500" /> Inimigo</span>
        <span>🔒 porta fechada</span>
        <span>✨ consagrada</span>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {state.zones.map((zone) => {
          const marker = MARKER_INFO[zone.marker]
          const zoneHeroes = state.heroes.filter((candidate) => candidate.zoneId === zone.id)
          const zoneEnemies = enemiesInZone(state, zone.id)
          const selected = selectedZoneId === zone.id
          const canMove = !!hero && moveMode && hero.pm > 0 && areAdjacent(state, hero.zoneId, zone.id) && zone.marker !== 'abyss'
          return (
            <div
              key={zone.id}
              className={`relative min-h-[136px] overflow-hidden rounded-xl border-2 p-2 transition-colors duration-150 sm:min-h-[158px] sm:p-3 ${
                zone.marker === 'abyss'
                  ? 'border-gray-700 bg-gray-950/80 opacity-70'
                  : zone.shadow
                    ? 'border-spectral-500/60 bg-[#171129]'
                    : 'border-ember-500/45 bg-[#2b2118]'
              } ${selected ? 'ring-2 ring-ember-300 ring-offset-2 ring-offset-abyss-950' : ''} ${canMove ? 'border-emerald-400' : ''} ${zone.chamber ? 'border-dashed' : ''}`}
            >
              <button
                type="button"
                className="absolute inset-0 z-0 h-full w-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-ember-300"
                onClick={() => onZoneClick(zone.id)}
                aria-label={`${zone.name}, zona de ${zone.shadow ? 'Sombra' : 'Luz'}${zone.chamber && !zone.doorOpen ? ', porta fechada' : ''}, ${marker.label}`}
                aria-pressed={selected}
              />
              <div className="pointer-events-none relative z-10 flex h-full flex-col">
                <div className="flex items-start justify-between gap-1">
                  <span className="text-[10px] font-bold leading-tight text-gray-100 sm:text-xs">{zone.name}</span>
                  <span className="text-base sm:text-lg" title={marker.label} aria-hidden>{marker.icon}</span>
                </div>
                <div className="mt-1 flex flex-wrap gap-1 text-[9px] sm:text-[10px]">
                  <span className={zone.shadow ? 'text-spectral-300' : 'text-ember-300'}>{zone.shadow ? '🌑 Sombra' : '☀️ Luz'}</span>
                  {zone.chamber && <span className="text-gray-300">{zone.doorOpen ? '🚪 aberta' : '🔒 fechada'}</span>}
                  {state.consecratedZones.includes(zone.id) && <span title="Zona consagrada">✨</span>}
                </div>
                <div className="mt-auto flex flex-wrap items-end gap-1 pt-2">
                  {zoneHeroes.map((zoneHero) => {
                    const classInfo = heroClasses.find((candidate) => candidate.id === zoneHero.classId)
                    return (
                      <button
                        key={zoneHero.id}
                        type="button"
                        onClick={(event) => { event.stopPropagation(); onHeroClick(zoneHero.id) }}
                        className={`pointer-events-auto flex h-9 min-w-9 items-center justify-center rounded-full border-2 px-1 text-sm shadow-lg transition-transform hover:scale-110 sm:h-10 sm:min-w-10 ${zoneHero.downed ? 'rotate-90 opacity-50' : ''} ${state.activeHeroId === zoneHero.id ? 'ring-2 ring-white' : ''}`}
                        style={{ backgroundColor: `${classInfo?.color ?? '#60a5fa'}33`, borderColor: classInfo?.color ?? '#60a5fa' }}
                        title={`${zoneHero.name} · ${classInfo?.name ?? zoneHero.classId} · Vida ${zoneHero.life}/${zoneHero.maxLife}`}
                        aria-label={`Selecionar ${zoneHero.name}`}
                      >
                        <span aria-hidden>{zoneHero.downed ? '💀' : classInfo?.icon ?? '🦸'}</span>
                      </button>
                    )
                  })}
                  {zoneEnemies.map((enemy) => (
                    <button
                      key={enemy.id}
                      type="button"
                      onClick={(event) => { event.stopPropagation(); onEnemyClick(enemy.id) }}
                      className="pointer-events-auto relative flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-blood-400 bg-blood-500/25 px-1 text-sm shadow-lg transition-transform hover:scale-110 sm:h-10 sm:min-w-10"
                      title={`${enemy.name} · Vida ${enemy.life}/${enemy.maxLife}${enemy.servos ? ` · ${enemy.servos} Servos` : ''}`}
                      aria-label={`Selecionar ${enemy.name}`}
                    >
                      <span aria-hidden>{enemy.kind === 'chefe' ? '👑' : enemy.kind === 'vagante' ? '🐗' : '👹'}</span>
                      {enemy.servos > 0 && <span className="absolute -right-1 -top-1 rounded-full bg-abyss-950 px-1 text-[9px] font-bold text-blood-400">{enemy.servos}</span>}
                    </button>
                  ))}
                </div>
                {masterMode && <span className="mt-1 text-[9px] font-bold uppercase tracking-wide text-ember-300">Modo mestre</span>}
              </div>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-gray-400">
        {moveMode ? '🟢 Zonas verdes são adjacentes e podem receber o próximo PM. Clique em uma porta fechada para abri-la.' : 'Clique em uma zona para inspecionar. Use os botões de ação ao lado para mover, atacar ou interagir.'}
      </p>
    </div>
  )
}
