import { SectionTitle, Card, CardTitle, BulletList, NoteBox } from '../components/ui'
import DiceSimulator from '../components/DiceSimulator'
import { combatSteps } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'
import { AttackRangeDiagram } from '../components/Diagrams'

export default function Combat() {
  return (
    <div>
      <SectionTitle
        icon="🎲"
        title="Combate & Simulador"
        subtitle="Aprenda a resolver um ataque passo a passo — e depois teste tudo no simulador de dados interativo."
      />

      {/* Attack types */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">Tipos de ataque e alcance</h2>
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card className="text-center border-blood-400/40">
          <div className="text-4xl mb-2" aria-hidden>🗡️</div>
          <h3 className="font-display font-bold text-lg text-blood-400 mb-1">Corpo a Corpo</h3>
          <p className="text-sm text-gray-300">Atacante e defensor na <strong>mesma Zona</strong>. Alcance 0.</p>
        </Card>
        <Card className="text-center border-spectral-400/40">
          <div className="text-4xl mb-2" aria-hidden>🔮</div>
          <h3 className="font-display font-bold text-lg text-spectral-300 mb-1">Mágico</h3>
          <p className="text-sm text-gray-300">
            Mesma Zona ou a <strong>1 Zona de distância</strong>, com Campo de Visão. Alcance 0–1.
          </p>
        </Card>
        <Card className="text-center border-ember-400/40">
          <div className="text-4xl mb-2" aria-hidden>🏹</div>
          <h3 className="font-display font-bold text-lg text-ember-300 mb-1">À Distância</h3>
          <p className="text-sm text-gray-300">
            A <strong>1 ou mais Zonas</strong> de distância, com Campo de Visão. <strong>Nunca</strong> na mesma Zona.
          </p>
        </Card>
      </div>
      <ManualFigure className="mb-8" src="/manual/attack-types.jpg" alt="Ícones dos três tipos de ataque do manual" caption="Corpo a Corpo, Mágico e À Distância têm alcances diferentes." page={19} />
      <div className="mb-8"><AttackRangeDiagram /></div>
      <div className="mb-10">
        <NoteBox type="warning">
          <strong>Campo de Visão (CdV):</strong> o alvo só está no CdV se não houver paredes ou portas fechadas em linha
          reta entre atacante e defensor. Outros heróis e inimigos <strong>não</strong> bloqueiam o CdV. Ataques nunca
          atravessam na diagonal. Pilares não bloqueiam o CdV, mas fazem o atacante rolar 1 dado a menos em ataques
          Mágicos e À Distância.
        </NoteBox>
      </div>

      <ManualFigure className="mb-8" src="/manual/line-of-sight.jpg" alt="Exemplo de campo de visão" caption="O campo de visão é verificado em linha reta, sem diagonais." page={19} />

      {/* Combat steps */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">Resolvendo um ataque — passo a passo</h2>
      <div className="space-y-4 mb-10">
        {combatSteps.map((step) => (
          <Card key={step.step}>
            <div className="flex items-start gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ember-500/20 border border-ember-400/50 text-ember-300 font-display font-bold text-lg">
                {step.step}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-xl font-bold text-gray-100 mb-2">{step.title}</h3>
                <BulletList items={step.items} />
                {step.note && <NoteBox type="info">{step.note}</NoteBox>}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Turba combat rules */}
      <div className="grid lg:grid-cols-2 gap-4 mb-10">
        <Card>
          <CardTitle icon="👺">Atacando Turbas</CardTitle>
          <BulletList
            items={[
              'Todas as miniaturas da mesma Turba contam como 1 defensor.',
              'Se o Dano exceder a Vida de uma miniatura, mate-a e continue causando Dano à próxima até atribuir todo o Dano.',
              'Os Servos SEMPRE protegem o Líder: o Líder só sofre Dano depois que todos os Servos morrerem — mesmo durante o mesmo ataque.',
              'Cada Servo adiciona 1 Dado de Inimigo à rolagem de defesa da Turba.',
              'Ao matar o Líder, o herói leva os Tesouros da carta e o Item de Turba que ele carregava.',
            ]}
          />
        </Card>
        <Card>
          <CardTitle icon="👹">Fase dos Inimigos (resumo)</CardTitle>
          <BulletList
            items={[
              'Turbas realizam 2 ações: atacam o herói mais próximo ao alcance; se não puderem, movem 1 Zona na direção dele (rota mais curta).',
              'Turbas não abrem portas, não interagem com objetos e não ativam armadilhas.',
              'Monstros Vagantes seguem o Padrão de Ativação da carta: primeira condição atendida é resolvida e encerra; se nenhuma, agem como Turba.',
              'Heróis descartam 1 Marcador de Vida por Dano sofrido (inimigos acumulam marcadores).',
              'Inimigos não ganham Mana (✦) nem rolam o Dado da Sombra.',
            ]}
          />
        </Card>
      </div>

      <ManualFigure className="mb-8" src="/manual/dice-pool.jpg" alt="Exemplo de acervo de dados" caption="Monte o acervo antes de rolar; depois aplique os efeitos na ordem escolhida." page={20} />

      {/* Simulator */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">Hora de praticar!</h2>
      <DiceSimulator />
    </div>
  )
}
