import { SectionTitle, Card, BulletList, NoteBox } from '../components/ui'
import { advancedRules } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

export default function Advanced() {
  return (
    <div>
      <SectionTitle
        icon="🌑"
        title="Regras Avançadas"
        subtitle="Sombra e Luz, Chefes, condições, marcadores especiais, Modo Solo e tudo mais que separa um novato de um verdadeiro Portador da Luz."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <ManualFigure src="/manual/darkness-track.jpg" alt="Indicador de Escuridão" caption="Acompanhe o avanço e os eventos da Escuridão." page={26} />
        <ManualFigure src="/manual/boss-board.jpg" alt="Tabuleiro de Chefe" caption="Chefes substituem o indicador comum pelas próprias regras." page={27} />
      </div>

      <div className="space-y-6">
        {advancedRules.map((group) => (
          <Card key={group.category}>
            <h2 className="font-display text-2xl font-bold text-ember-300 mb-4 flex items-center gap-2">
              <span aria-hidden>{group.icon}</span>
              {group.category}
            </h2>
            <div className="space-y-4">
              {group.items.map((item, i) => (
                <div key={i} className="rounded-lg border border-abyss-600/50 bg-abyss-900/40 p-4">
                  <h3 className="font-bold text-spectral-300 mb-1.5">{item.title}</h3>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Victory & defeat */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <Card className="border-emerald-400/50 bg-emerald-500/5">
          <h2 className="font-display text-2xl font-bold text-emerald-300 mb-3 flex items-center gap-2">
            <span aria-hidden>🏆</span> Vitória
          </h2>
          <BulletList
            items={[
              'Concluam o objetivo descrito na Missão escolhida.',
              'Quando a condição de vitória é satisfeita, o jogo termina IMEDIATAMENTE.',
              'Todos os jogadores vencem juntos — é um jogo cooperativo.',
            ]}
            icon="✅"
          />
        </Card>
        <Card className="border-blood-400/50 bg-blood-500/5">
          <h2 className="font-display text-2xl font-bold text-blood-400 mb-3 flex items-center gap-2">
            <span aria-hidden>💀</span> Derrota
          </h2>
          <BulletList
            items={[
              'Qualquer condição de derrota específica da Missão for atendida.',
              'Precisar gastar um Marcador de Portador da Vida e não houver mais nenhum disponível.',
              'Alguns exemplos: a 4ª rodada consecutiva com a Espada Amaldiçoada; uma Chave D\'Alma desaparecendo; o Invocador morrendo.',
            ]}
            icon="❌"
          />
        </Card>
      </div>

      <div className="mt-6">
        <NoteBox type="tip">
          <strong>Resumo de bolso:</strong> a última página do manual (pág. 52) traz o "Resumo do Jogo" com toda a
          estrutura da rodada e do combate. Use a seção <strong>Glossário</strong> deste app como referência rápida
          durante as partidas!
        </NoteBox>
      </div>
    </div>
  )
}
