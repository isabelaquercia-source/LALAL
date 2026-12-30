import { useState } from 'react'
import { SectionTitle, Card, NoteBox } from '../components/ui'
import { loreTimeline } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

export default function Story() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div>
      <SectionTitle
        icon="📜"
        title="A História Até Aqui"
        subtitle="Por que os Portadores da Luz estão descendo ao Inferno? Conheçam a lore que motiva cada Missão da campanha."
      />

      <Card className="mb-8 border-spectral-400/40">
        <p className="text-lg leading-relaxed text-gray-200 font-display italic">
          "Na década após a última invasão da Escuridão Esmagadora, os Portadores da Luz deixaram de ser um simples
          grupo de aventureiros..."
        </p>
        <p className="mt-3 text-gray-300 leading-relaxed">
          O Reino Primário é apenas um dos vários reinos que vagam pelo éter do multiverso. De vez em quando, esses
          reinos se cruzam e portais naturais se abrem entre eles — geralmente com efeitos catastróficos, mas por no
          máximo alguns dias. <strong className="text-ember-300">Ou assim costumava ser, até então.</strong>
        </p>
      </Card>

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <ManualFigure src="/manual/story-darkness.jpg" alt="Criatura das trevas diante de uma coluna de luz" caption="A Escuridão avança, mas a Luz ainda resiste." page={6} />
        <ManualFigure src="/manual/story-archangel.jpg" alt="Arcanjo alado da ilustração do manual" caption="A campanha leva os heróis ao próprio Inferno." page={7} />
      </div>

      {/* Interactive timeline */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mb-4">Linha do tempo</h2>
      <div className="relative space-y-4 mb-8 before:absolute before:left-[22px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-ember-400/60 before:via-spectral-500/40 before:to-transparent">
        {loreTimeline.map((event, i) => {
          const open = openIndex === i
          return (
            <div key={i} className="relative pl-14 fade-up" style={{ animationDelay: `${i * 80}ms` }}>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className={`absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-full border-2 text-lg transition-all ${
                  open
                    ? 'bg-ember-500/25 border-ember-400 text-ember-300 scale-110'
                    : 'bg-abyss-800 border-abyss-600 text-gray-400 hover:border-spectral-400'
                }`}
                aria-label={`Ver evento: ${event.title}`}
              >
                {open ? '▼' : i + 1}
              </button>
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                className={`w-full text-left rounded-xl border p-4 sm:p-5 transition-all ${
                  open
                    ? 'border-ember-400/50 bg-abyss-800/90 shadow-lg shadow-ember-500/5'
                    : 'border-abyss-600/60 bg-abyss-800/50 hover:border-spectral-400/40'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-spectral-400">{event.era}</span>
                </div>
                <h3 className={`font-display text-xl font-bold ${open ? 'text-ember-300' : 'text-gray-100'}`}>
                  {event.title}
                </h3>
                {open && <p className="mt-3 text-gray-300 leading-relaxed text-sm sm:text-base">{event.text}</p>}
              </button>
            </div>
          )
        })}
      </div>

      <NoteBox type="warning">
        <strong>A Escuridão Esmagadora voltou.</strong> Agora, demônios e anjos surgem de fissuras recém-abertas,
        enfrentando tudo e todos que encontram pela frente. Desta vez, os heróis levarão a batalha até o próprio
        Inferno para encontrar a origem desta Escuridão — mais intensa do que nunca.
      </NoteBox>

      {/* Worlds */}
      <h2 className="font-display text-2xl font-bold text-ember-300 mt-10 mb-4">Os mundos do jogo</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <h3 className="font-display text-xl font-bold text-ember-300 mb-2">🏛️ Crondar — A Encruzilhada do Mundo</h3>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Nação pequena, mas lar da hidrovia e rodovia mais movimentadas do mundo. Sua Imperatriz apoia causas de
            justiça e igualdade há muito tempo. Aqui fica a sede da Companhia dos Portadores da Luz e do Conselho de
            Crondar, formado pelos chefes de Estado de todas as nações.
          </p>
        </Card>
        <Card>
          <h3 className="font-display text-xl font-bold text-blood-400 mb-2">🔥 O Reino Infernal (Hellscape)</h3>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            O destino final dos heróis. Cheio de artefatos ocultos de poderes sombrios, câmaras ritualísticas, prisões
            de almas e habitantes terríveis. É aqui que a origem da Escuridão deve ser encontrada — e destruída.
          </p>
        </Card>
      </div>

      <div className="mt-8">
        <Card>
          <h3 className="font-display text-xl font-bold text-spectral-300 mb-3">🛡️ Quem são os Portadores da Luz?</h3>
          <p className="text-gray-300 leading-relaxed">
            Heróis escolhidos e treinados para combater a Escuridão crescente. Com os tesouros da primeira vitória,
            fundaram uma guilda dedicada a trazer união ao mundo — guerreiros, pesquisadores, diplomatas e aventureiros
            que recorrem à força somente em último caso. Cada um tem componentes únicos e jogabilidade assimétrica:
            escolha o seu na seção <strong className="text-ember-300">Classes de Herói</strong>.
          </p>
        </Card>
      </div>
    </div>
  )
}
