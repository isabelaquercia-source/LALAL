interface DiagramProps {
  className?: string
}

const textStyle = { fontFamily: 'ui-sans-serif, system-ui, sans-serif' }

export function RoundFlowDiagram({ className = '' }: DiagramProps) {
  const phases = [
    { x: 20, color: '#fbbf24', icon: '🛡️', title: '1. HERÓIS', subtitle: '3 ações por herói' },
    { x: 215, color: '#ef4444', icon: '👹', title: '2. INIMIGOS', subtitle: 'Turbas e vagantes' },
    { x: 410, color: '#a78bfa', icon: '⬆️', title: '3. NÍVEL', subtitle: 'Gaste a EXP' },
    { x: 605, color: '#8b5cf6', icon: '🌑', title: '4. ESCURIDÃO', subtitle: 'Avance o indicador' },
  ]
  return (
    <svg viewBox="0 0 800 220" className={`h-auto w-full ${className}`} role="img" aria-label="Fluxo das quatro fases de uma rodada">
      <rect x="1" y="1" width="798" height="218" rx="20" fill="#140d21" stroke="#3b2a5e" />
      {phases.map((phase, index) => (
        <g key={phase.title}>
          <rect x={phase.x} y="42" width="165" height="125" rx="16" fill={`${phase.color}18`} stroke={phase.color} strokeWidth="2" />
          <text x={phase.x + 82.5} y="82" textAnchor="middle" fontSize="30" style={textStyle}>{phase.icon}</text>
          <text x={phase.x + 82.5} y="116" textAnchor="middle" fontSize="15" fontWeight="700" fill={phase.color} style={textStyle}>{phase.title}</text>
          <text x={phase.x + 82.5} y="143" textAnchor="middle" fontSize="12" fill="#d1d5db" style={textStyle}>{phase.subtitle}</text>
          {index < phases.length - 1 && (
            <g stroke="#fbbf24" strokeWidth="3" fill="none">
              <path d={`M ${phase.x + 170} 105 L ${phase.x + 185} 105`} />
              <path d={`M ${phase.x + 179} 99 L ${phase.x + 185} 105 L ${phase.x + 179} 111`} />
            </g>
          )}
        </g>
      ))}
      <text x="400" y="198" textAnchor="middle" fontSize="13" fill="#c4b5fd" style={textStyle}>Repita a rodada até a vitória ou a derrota · a Escuridão pressione a cada volta</text>
    </svg>
  )
}

export function AttackRangeDiagram({ className = '' }: DiagramProps) {
  const rows = [
    { y: 38, color: '#f87171', icon: '🗡️', title: 'CORPO A CORPO', rule: 'mesma zona · alcance 0', active: [1] },
    { y: 128, color: '#a78bfa', icon: '🔮', title: 'MÁGICO', rule: 'mesma zona ou 1 zona · com visão', active: [1, 2] },
    { y: 218, color: '#fbbf24', icon: '🏹', title: 'À DISTÂNCIA', rule: '1+ zonas · com visão · nunca na mesma', active: [2, 3] },
  ]
  return (
    <svg viewBox="0 0 800 310" className={`h-auto w-full ${className}`} role="img" aria-label="Comparação dos três tipos de ataque e seus alcances">
      <rect x="1" y="1" width="798" height="308" rx="20" fill="#140d21" stroke="#3b2a5e" />
      {rows.map((row) => (
        <g key={row.title}>
          <text x="28" y={row.y + 24} fontSize="25" style={textStyle}>{row.icon}</text>
          <text x="70" y={row.y + 18} fontSize="16" fontWeight="700" fill={row.color} style={textStyle}>{row.title}</text>
          <text x="70" y={row.y + 40} fontSize="12" fill="#d1d5db" style={textStyle}>{row.rule}</text>
          {[0, 1, 2, 3].map((zone) => (
            <g key={zone}>
              <rect x={450 + zone * 78} y={row.y} width="62" height="62" rx="10" fill={row.active.includes(zone) ? `${row.color}35` : '#1d1430'} stroke={row.active.includes(zone) ? row.color : '#3b2a5e'} strokeWidth="2" />
              <text x={481 + zone * 78} y={row.y + 38} textAnchor="middle" fontSize="18" fill={row.active.includes(zone) ? row.color : '#6b7280'} style={textStyle}>{zone === 1 ? '◆' : zone === 2 ? '●' : '·'}</text>
            </g>
          ))}
          <text x="450" y={row.y + 82} fontSize="11" fill="#9ca3af" style={textStyle}>herói</text>
          <text x="684" y={row.y + 82} fontSize="11" fill="#9ca3af" style={textStyle}>alvo / distância</text>
        </g>
      ))}
    </svg>
  )
}

export function ZoneAnatomyDiagram({ className = '' }: DiagramProps) {
  const zones = [
    { x: 90, y: 35, label: 'Luz', fill: '#fbbf24' },
    { x: 240, y: 35, label: 'Corredor', fill: '#60a5fa' },
    { x: 390, y: 35, label: 'Sombra', fill: '#a78bfa' },
    { x: 90, y: 145, label: 'Porta', fill: '#f87171' },
    { x: 240, y: 145, label: 'Câmara', fill: '#34d399' },
    { x: 390, y: 145, label: 'Abismo', fill: '#6b7280' },
  ]
  return (
    <svg viewBox="0 0 800 260" className={`h-auto w-full ${className}`} role="img" aria-label="Anatomia de uma peça com zonas de luz, sombra, corredores, câmaras e abismo">
      <rect x="1" y="1" width="798" height="258" rx="20" fill="#140d21" stroke="#3b2a5e" />
      <text x="30" y="32" fontSize="16" fontWeight="700" fill="#fcd34d" style={textStyle}>UMA PEÇA = 9 ZONAS · MOVIMENTO ORTOGONAL, NUNCA NA DIAGONAL</text>
      {zones.map((zone) => (
        <g key={zone.label}>
          <rect x={zone.x} y={zone.y} width="125" height="82" rx="12" fill={`${zone.fill}18`} stroke={zone.fill} strokeWidth="2" strokeDasharray={zone.label === 'Câmara' ? '7 5' : undefined} />
          <circle cx={zone.x + 62.5} cy={zone.y + 32} r="12" fill={zone.fill} opacity="0.85" />
          <text x={zone.x + 62.5} y={zone.y + 65} textAnchor="middle" fontSize="14" fontWeight="600" fill={zone.fill} style={textStyle}>{zone.label}</text>
        </g>
      ))}
      <text x="585" y="75" fontSize="14" fill="#d1d5db" style={textStyle}>Zonas adjacentes</text>
      <text x="585" y="100" fontSize="14" fill="#d1d5db" style={textStyle}>compartilham uma lateral.</text>
      <text x="585" y="145" fontSize="14" fill="#d1d5db" style={textStyle}>Paredes e portas fechadas</text>
      <text x="585" y="170" fontSize="14" fill="#d1d5db" style={textStyle}>bloqueiam movimento e visão.</text>
      <text x="585" y="215" fontSize="14" fill="#c4b5fd" style={textStyle}>Sem limite de miniaturas por zona.</text>
    </svg>
  )
}
