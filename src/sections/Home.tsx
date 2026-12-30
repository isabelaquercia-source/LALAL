import { SectionTitle, Card, CardTitle, Badge, BulletList } from '../components/ui'
import { gamePhases } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

export default function Home({ onNavigate }: { onNavigate: (id: string) => void }) {
  return (
    <div>
      <SectionTitle
        icon="🌑"
        title="Hellscape Academy"
        subtitle="Seu guia interativo completo para aprender Massive Darkness 2: Hellscape — da história às mecânicas, com simuladores, tutoriais passo a passo e quizzes."
      />

      {/* Hero banner */}
      <Card className="mb-8 relative overflow-hidden border-ember-500/30">
        <div className="absolute inset-0 bg-gradient-to-br from-spectral-500/10 via-transparent to-ember-500/10 pointer-events-none" />
        <div className="relative">
          <Badge color="#fbbf24">Jogo cooperativo · 1–6 jogadores · 14+ anos</Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-4 mb-3 text-gray-100">
            A Escuridão Esmagadora voltou. <span className="text-ember-300">E desta vez, vocês vão até o Inferno.</span>
          </h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">
            <strong className="text-spectral-300">Massive Darkness 2: Hellscape</strong> é um jogo cooperativo de
            hack and slash e exploração de masmorras (dungeon crawl). Os jogadores assumem o papel dos{' '}
            <strong className="text-ember-300">Portadores da Luz</strong> — heróis escolhidos e treinados para combater a
            Escuridão crescente. Cada jogador controla um herói com componentes únicos e jogabilidade assimétrica.
          </p>
          <p className="text-gray-300 leading-relaxed max-w-3xl mt-3">
            Para vencer, o grupo deve concluir o objetivo da Missão escolhida. O jogo termina imediatamente em vitória
            quando a condição é satisfeita — e em derrota se a Escuridão consumir os heróis.
          </p>
        </div>
      </Card>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <button type="button" onClick={() => onNavigate('guia')} className="group rounded-2xl border border-ember-400/60 bg-gradient-to-br from-ember-500/20 to-abyss-800 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-ember-300 hover:shadow-xl hover:shadow-ember-500/10">
          <span className="text-3xl" aria-hidden>🧭</span>
          <span className="mt-3 block font-display text-xl font-bold text-ember-300">Começar o Guia passo a passo</span>
          <span className="mt-2 block text-sm leading-relaxed text-gray-300">16 etapas com imagens, ações na mesa, possibilidades e progresso salvo. Ideal para a primeira partida.</span>
          <span className="mt-3 inline-block text-sm font-bold text-ember-300">Abrir trilha →</span>
        </button>
        <button type="button" onClick={() => onNavigate('mesa')} className="group rounded-2xl border border-spectral-400/60 bg-gradient-to-br from-spectral-500/20 to-abyss-800 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-spectral-300 hover:shadow-xl hover:shadow-spectral-500/10">
          <span className="text-3xl" aria-hidden>🎮</span>
          <span className="mt-3 block font-display text-xl font-bold text-spectral-300">Abrir a mesa interativa</span>
          <span className="mt-2 block text-sm leading-relaxed text-gray-300">Simule movimento, combate, inimigos, níveis e Escuridão com peças virtuais e Modo Mestre.</span>
          <span className="mt-3 inline-block text-sm font-bold text-spectral-300">Simular agora →</span>
        </button>
      </div>

      <div className="mb-8 grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_220px]">
        <Card className="border-spectral-400/40">
          <CardTitle icon="🖼️" color="text-spectral-300">Aprenda olhando os componentes</CardTitle>
          <p className="text-sm leading-relaxed text-gray-300">As imagens extraídas do manual aparecem com legenda e referências de página. Clique em qualquer figura para ampliar e comparar com a sua caixa.</p>
        </Card>
        <ManualFigure src="/manual/story-archangel.jpg" alt="Ilustração de um arcanjo alado do manual" caption="Os Portadores da Luz enfrentam a Escuridão." page={7} />
      </div>

      {/* Quick facts */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card className="text-center">
          <div className="text-4xl mb-2" aria-hidden>🎯</div>
          <CardTitle>Objetivo</CardTitle>
          <p className="text-sm text-gray-300">
            Concluir os objetivos da Missão antes que a Escuridão vos esmague. Todos vencem ou todos perdem juntos.
          </p>
        </Card>
        <Card className="text-center">
          <div className="text-4xl mb-2" aria-hidden>🔄</div>
          <CardTitle>Estrutura</CardTitle>
          <p className="text-sm text-gray-300">
            Rodadas com 4 fases: Heróis → Inimigos → Subir de Nível → Escuridão. Repita até a vitória ou a derrota.
          </p>
        </Card>
        <Card className="text-center">
          <div className="text-4xl mb-2" aria-hidden>🎲</div>
          <CardTitle>Sistema</CardTitle>
          <p className="text-sm text-gray-300">
            Combate por dados: Dados de Ataque (amarelos/laranjas), Defesa (azuis), Sombra (roxo) e Inimigo (pretos).
          </p>
        </Card>
      </div>

      {/* The 4 phases overview */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">As 4 fases de cada rodada</h2>
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {gamePhases.map((phase) => (
          <Card key={phase.number} className="hover:border-spectral-400/50 transition-colors">
            <div className="flex items-start gap-4">
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-2xl"
                style={{ backgroundColor: `${phase.color}22`, border: `2px solid ${phase.color}66` }}
                aria-hidden
              >
                {phase.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-lg" style={{ color: phase.color }}>
                  {phase.number}. {phase.name}
                </h3>
                <p className="text-sm text-gray-300 mt-1">{phase.summary}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Learning path */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">Trilha de aprendizado sugerida</h2>
      <Card>
        <CardTitle icon="🗺️">Por onde começar</CardTitle>
        <div className="space-y-3">
          {[
            { n: 1, label: 'Leia A História', desc: 'Entenda o mundo, a Companhia dos Portadores da Luz e por que vocês estão indo ao Inferno.', target: 'historia', icon: '📜' },
            { n: 2, label: 'Conheça os Componentes', desc: 'Dados, tabuleiros, cartas, tesouros e inimigos — o "vocabulário" do jogo.', target: 'componentes', icon: '🧩' },
            { n: 3, label: 'Siga a Preparação', desc: 'Checklist interativo passo a passo para montar a primeira partida sem erro.', target: 'preparacao', icon: '📋' },
            { n: 4, label: 'Aprenda o Turno', desc: 'As 4 fases em detalhe, com walkthrough interativo de uma rodada completa.', target: 'turno', icon: '🔄' },
            { n: 5, label: 'Treine no Simulador de Combate', desc: 'Role dados virtuais e veja o dano ser calculado em tempo real.', target: 'combate', icon: '🎲' },
            { n: 6, label: 'Escolha sua Classe', desc: 'Conheça as 6 classes de herói e encontre a que combina com seu estilo.', target: 'classes', icon: '🦸' },
            { n: 7, label: 'Veja as Missões', desc: 'A campanha completa, da Tutorial à Fuga do Inferno, com tracker de progresso.', target: 'missoes', icon: '🗺️' },
            { n: 8, label: 'Teste-se no Quiz', desc: '20 perguntas para confirmar que você dominou as regras.', target: 'quiz', icon: '🧠' },
          ].map((item) => (
            <button
              key={item.n}
              onClick={() => onNavigate(item.target)}
              className="w-full flex items-center gap-4 rounded-lg border border-abyss-600/50 bg-abyss-900/50 p-3 text-left hover:border-ember-400/50 hover:bg-abyss-700/50 transition-all group"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ember-500/15 text-ember-300 font-bold group-hover:bg-ember-500/30 transition-colors">
                {item.n}
              </span>
              <span className="text-2xl shrink-0" aria-hidden>{item.icon}</span>
              <span className="min-w-0">
                <span className="block font-semibold text-gray-100 group-hover:text-ember-300 transition-colors">{item.label}</span>
                <span className="block text-sm text-gray-400">{item.desc}</span>
              </span>
              <span className="ml-auto text-gray-500 group-hover:text-ember-300 transition-colors" aria-hidden>→</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Quick tips */}
      <div className="mt-8">
        <Card>
          <CardTitle icon="💡">Três dicas de ouro para iniciantes</CardTitle>
          <BulletList
            items={[
              'Comecem pela Missão Tutorial — ela foi desenhada para ensinar o fluxo básico do jogo.',
              'Lembrem-se: subir de nível é OBRIGATÓRIO quando houver EXP suficiente. Não acumulem EXP à toa.',
              'A Fase da Escuridão pune a demora: quanto mais rodadas passam, mais inimigos aparecem. Planejem cada turno com eficiência.',
            ]}
          />
        </Card>
      </div>
    </div>
  )
}
