import { SectionTitle, Card, CardTitle, BulletList, NoteBox } from '../components/ui'
import TableSimulator from '../components/TableSimulator'

export default function Table() {
  return (
    <div>
      <SectionTitle
        icon="🎮"
        title="Mesa interativa"
        subtitle="Simule uma rodada completa com peças virtuais, decisões de ação e um Modo Mestre para testar possibilidades."
      />
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="p-4">
          <CardTitle icon="1️⃣" >Prepare</CardTitle>
          <p className="text-sm text-gray-300">Escolha heróis, modo Solo, desafio e missão. Depois use Configurar para reiniciar.</p>
        </Card>
        <Card className="p-4">
          <CardTitle icon="2️⃣">Jogue</CardTitle>
          <p className="text-sm text-gray-300">Clique nos heróis e zonas, gaste ações e PM, ataque alvos válidos e ative os inimigos.</p>
        </Card>
        <Card className="p-4">
          <CardTitle icon="3️⃣">Experimente</CardTitle>
          <p className="text-sm text-gray-300">Ative o Modo Mestre para trocar marcadores, Luz/Sombra, câmaras e tipos de inimigo.</p>
        </Card>
      </div>
      <Card className="mb-6 border-spectral-400/40">
        <CardTitle icon="🧭" color="text-spectral-300">Sequência recomendada para a primeira simulação</CardTitle>
        <BulletList
          items={[
            'Selecione o herói ativo e clique em Mover; use os 2 PM para alcançar o Salão Central.',
            'Clique em Atacar, escolha Corpo a Corpo e role contra a Turba quando estiver na mesma zona.',
            'Encerre os turnos, ative a Turba e observe o movimento ou contra-ataque.',
            'Conclua a fase inimiga, faça as subidas de nível obrigatórias e avance a Escuridão.',
            'No Modo Mestre, adicione um Vagante ou Chefe e teste os outros tipos de ataque.',
          ]}
        />
      </Card>
      <TableSimulator />
      <div className="mt-6">
        <NoteBox type="warning">
          O simulador é uma ferramenta de aprendizagem. Ele não contém todas as cartas, talentos e exceções das 11 missões; para a partida oficial, use os componentes e o manual. As faces dos dados também são distribuições didáticas simplificadas.
        </NoteBox>
      </div>
    </div>
  )
}
