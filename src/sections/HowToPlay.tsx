import { useState } from 'react'
import { SectionTitle, Card, CardTitle, BulletList, NoteBox, Badge } from '../components/ui'
import { gamePhases, heroActions, levelCosts, expRules } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'
import { RoundFlowDiagram } from '../components/Diagrams'

export default function HowToPlay() {
  const [activePhase, setActivePhase] = useState(0)
  const [walkthroughStep, setWalkthroughStep] = useState(0)

  const walkthroughSteps = [
    {
      phase: 'Fase dos Heróis',
      icon: '🛡️',
      color: '#fbbf24',
      title: 'Rodada 1 — Os heróis agem',
      text: 'O grupo decide a ordem de ativação. Gheta (Berserker) é ativada primeiro: realiza 3 ações — Move-se 2 Zonas (1 Ação de Mover, 2 PM), abre a porta da Câmara (1 PM, revelando a Câmara: compra Carta de Porta, fazem aparecer uma Turba de Esqueletos e colocam Tesouros) e Ataca os Esqueletos (1 Ação de Atacar). Depois, Mathrin (Mago) é ativado e faz suas 3 ações. Quando todos os heróis jogaram, a fase termina.',
    },
    {
      phase: 'Fase dos Inimigos',
      icon: '👹',
      color: '#ef4444',
      title: 'Os inimigos revidam',
      text: 'A Turba de Esqueletos é ativada: realiza 2 ações. Na primeira, ataca Gheta (que está na mesma Zona) — rola os Dados de Inimigo e os Dados de Defesa dela. Na segunda ação, como o outro herói está fora de alcance, move 1 Zona em direção ao herói mais próximo. A fase termina quando todos os inimigos foram ativados.',
    },
    {
      phase: 'Fase de Subir de Nível',
      icon: '⬆️',
      color: '#a78bfa',
      title: 'EXP gasta, heróis evoluem',
      text: 'Gheta matou 2 Servos (2 EXP) e o grupo matou o Líder (+2 EXP para todos). Com 5 EXP acumulados, Gheta DEVE subir para o nível 2: gasta 5 EXP, aumenta seu limite de Vida ou Mana, adiciona marcadores de Tesouro à Bolsa e escolhe um novo talento de Berserker.',
    },
    {
      phase: 'Fase da Escuridão',
      icon: '🌑',
      color: '#8b5cf6',
      title: 'A Escuridão avança',
      text: 'O Marcador de Escuridão avança do espaço 1 para o 2. Se caísse em um espaço de Portal, uma nova Turba apareceria em cada Zona com Portal. Ao final, todos os Marcadores de Ativação voltam para o lado azul. Rodada 2 começa — e a pressão aumenta a cada rodada!',
    },
  ]

  return (
    <div>
      <SectionTitle
        icon="🔄"
        title="Como Jogar"
        subtitle="A estrutura completa de uma rodada: as 4 fases, as 5 ações dos heróis e um walkthrough interativo de uma rodada inteira."
      />

      <div className="mb-8"><RoundFlowDiagram /></div>

      {/* Phase stepper */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">As 4 fases em detalhe</h2>
      <div className="flex flex-wrap gap-2 mb-4">
        {gamePhases.map((phase, i) => (
          <button
            key={phase.number}
            onClick={() => setActivePhase(i)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all border flex items-center gap-2 ${
              activePhase === i
                ? 'text-gray-900 border-transparent shadow-lg'
                : 'bg-abyss-800/60 text-gray-300 border-abyss-600/60 hover:border-spectral-400/50'
            }`}
            style={activePhase === i ? { backgroundColor: phase.color } : undefined}
          >
            <span aria-hidden>{phase.icon}</span>
            {phase.number}. {phase.name}
          </button>
        ))}
      </div>
      <Card className="mb-10 fade-up" >
        <div className="flex items-center gap-3 mb-3">
          <span className="text-3xl" aria-hidden>{gamePhases[activePhase].icon}</span>
          <h3 className="font-display text-2xl font-bold" style={{ color: gamePhases[activePhase].color }}>
            {gamePhases[activePhase].name}
          </h3>
        </div>
        <p className="text-gray-200 mb-4 font-medium">{gamePhases[activePhase].summary}</p>
        <BulletList items={gamePhases[activePhase].details} />
      </Card>

      {/* Hero actions */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">As 5 ações do herói</h2>
      <p className="text-gray-300 mb-4 max-w-3xl">
        Na Fase dos Heróis, cada herói ativado realiza <strong className="text-ember-300">3 ações em qualquer combinação</strong> —
        pode repetir a mesma ação. No Modo Solo, são 4 ações.
      </p>
      <div className="space-y-4 mb-10">
        {heroActions.map((action) => (
          <Card key={action.name}>
            <CardTitle icon={action.icon}>{action.name}</CardTitle>
            <p className="text-gray-200 text-sm sm:text-base mb-3">{action.description}</p>
            {action.options.length > 0 && <BulletList items={action.options} />}
            <NoteBox type="warning">{action.warning}</NoteBox>
          </Card>
        ))}
      </div>

      <ManualFigure className="mb-8" src="/manual/level-panel.jpg" alt="Painel de nível e experiência" caption="Consulte o Painel de Nível antes de gastar EXP." page={25} />

      {/* EXP & Leveling */}
      <div className="grid lg:grid-cols-2 gap-4 mb-10">
        <Card>
          <CardTitle icon="⭐">Ganhar EXP</CardTitle>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-spectral-300 border-b border-abyss-600">
                  <th className="py-2 pr-3">Ação</th>
                  <th className="py-2 pr-3">EXP</th>
                  <th className="py-2">Quem ganha</th>
                </tr>
              </thead>
              <tbody>
                {expRules.map((rule, i) => (
                  <tr key={i} className="border-b border-abyss-700/60 text-gray-300">
                    <td className="py-2.5 pr-3">{rule.action}</td>
                    <td className="py-2.5 pr-3 font-bold text-ember-300 whitespace-nowrap">{rule.exp}</td>
                    <td className="py-2.5 text-xs sm:text-sm">{rule.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <Card>
          <CardTitle icon="⬆️">Custo de subir de nível</CardTitle>
          <div className="space-y-2 mb-4">
            {levelCosts.map((lvl) => (
              <div key={lvl.from} className="flex items-center gap-3 rounded-lg bg-abyss-900/60 border border-abyss-600/50 px-4 py-2.5">
                <Badge color="#a78bfa">Nível {lvl.from}</Badge>
                <span className="text-gray-400" aria-hidden>→</span>
                <Badge color="#fbbf24">Nível {lvl.to}</Badge>
                <span className="ml-auto font-bold text-ember-300">{lvl.cost} EXP</span>
              </div>
            ))}
          </div>
          <NoteBox type="danger">
            <strong>Subir de nível NÃO é opcional.</strong> Se o herói tiver EXP suficiente, ele DEVE subir — quantas
            vezes for possível. Ao subir: aumente Vida/Mana máxima, adicione Tesouros à Bolsa (conforme o Painel de
            Nível) e ganhe um novo Talento.
          </NoteBox>
        </Card>
      </div>

      <ManualFigure className="mb-8" src="/manual/movement.jpg" alt="Exemplo de movimento com pontos de movimento" caption="Visualize os caminhos ortogonais antes de gastar os PM." page={16} />

      {/* Interactive round walkthrough */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">🎮 Walkthrough interativo: uma rodada completa</h2>
      <Card className="border-spectral-400/40">
        <div className="flex gap-2 mb-5 flex-wrap">
          {walkthroughSteps.map((s, i) => (
            <button
              key={i}
              onClick={() => setWalkthroughStep(i)}
              className={`flex-1 min-w-[120px] rounded-lg border px-3 py-2.5 text-center transition-all ${
                walkthroughStep === i
                  ? 'border-transparent text-gray-900 font-bold shadow-lg'
                  : walkthroughStep > i
                    ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                    : 'border-abyss-600/60 bg-abyss-900/50 text-gray-400 hover:border-spectral-400/50'
              }`}
              style={walkthroughStep === i ? { backgroundColor: s.color } : undefined}
            >
              <div className="text-xl mb-0.5" aria-hidden>{walkthroughStep > i ? '✅' : s.icon}</div>
              <div className="text-xs font-semibold leading-tight">{s.phase}</div>
            </button>
          ))}
        </div>
        <div className="rounded-lg bg-abyss-900/70 border border-abyss-600/50 p-5 fade-up" key={walkthroughStep}>
          <h3 className="font-display text-xl font-bold mb-2" style={{ color: walkthroughSteps[walkthroughStep].color }}>
            {walkthroughSteps[walkthroughStep].title}
          </h3>
          <p className="text-gray-200 leading-relaxed text-sm sm:text-base">{walkthroughSteps[walkthroughStep].text}</p>
        </div>
        <div className="flex justify-between mt-4">
          <button
            onClick={() => setWalkthroughStep((s) => Math.max(0, s - 1))}
            disabled={walkthroughStep === 0}
            className="rounded-lg border border-abyss-600 bg-abyss-800 px-4 py-2 text-sm font-semibold text-gray-300 disabled:opacity-30 hover:border-spectral-400/60 transition-colors"
          >
            ← Anterior
          </button>
          <button
            onClick={() => setWalkthroughStep((s) => Math.min(walkthroughSteps.length - 1, s + 1))}
            disabled={walkthroughStep === walkthroughSteps.length - 1}
            className="rounded-lg border border-ember-400/60 bg-ember-500/15 px-4 py-2 text-sm font-semibold text-ember-300 disabled:opacity-30 hover:bg-ember-500/30 transition-colors"
          >
            Próximo →
          </button>
        </div>
      </Card>
    </div>
  )
}
