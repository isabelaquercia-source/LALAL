import { useState } from 'react'
import { SectionTitle, Card, CardTitle, BulletList, NoteBox, Badge } from '../components/ui'
import { heroClasses } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

const classImages: Record<string, { src: string; alt: string; caption: string; page: number }> = {
  mago: { src: '/manual/mage-amulet.jpg', alt: 'Amuleto Mágico do Mago', caption: 'Os quatro quadrantes do Amuleto controlam a rotação dos feitiços.', page: 30 },
  paladino: { src: '/manual/paladin-board.jpg', alt: 'Tabuleiro de Consagração do Paladino', caption: 'Os marcadores de Consagração ficam associados às colunas de talentos.', page: 32 },
  berserker: { src: '/manual/berserker-board.jpg', alt: 'Componentes de postura do Berserker', caption: 'A postura atual define quais habilidades e talentos podem ser usados.', page: 33 },
  ladino: { src: '/manual/ladino-bag.jpg', alt: 'Bolsa de Ferramentas de Roubo do Ladino', caption: 'Os marcadores comprados da bolsa determinam as ações e bônus do turno.', page: 33 },
  xama: { src: '/manual/shaman-elements.jpg', alt: 'Tabuleiro de Elementos do Xamã', caption: 'Os indicadores de Elemento avançam até MÁX. e podem conceder um poder especial.', page: 34 },
  patrulheiro: { src: '/manual/ranger-arrows.jpg', alt: 'Cartas de Flecha do Patrulheiro', caption: 'As cartas reveladas formam a fileira de mira do ataque à distância.', page: 35 },
}

export default function Classes() {
  const [selected, setSelected] = useState(0)
  const cls = heroClasses[selected]
  const classImage = classImages[cls.id]

  return (
    <div>
      <SectionTitle
        icon="🦸"
        title="Classes de Herói"
        subtitle="6 classes, cada uma com componentes únicos e jogabilidade assimétrica. Escolha a sua e domine sua mecânica exclusiva."
      />

      {/* Class picker */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {heroClasses.map((c, i) => (
          <button
            key={c.id}
            onClick={() => setSelected(i)}
            className={`rounded-xl border p-4 text-center transition-all ${
              selected === i
                ? 'border-transparent shadow-lg scale-[1.03]'
                : 'border-abyss-600/60 bg-abyss-800/60 hover:border-spectral-400/50'
            }`}
            style={selected === i ? { backgroundColor: `${c.color}26`, borderColor: c.color } : undefined}
          >
            <div className="text-3xl mb-1.5" aria-hidden>{c.icon}</div>
            <div className="font-display font-bold text-sm" style={{ color: selected === i ? c.color : '#d1d5db' }}>
              {c.name}
            </div>
            <div className="text-[11px] text-gray-400 mt-0.5">{c.hero}</div>
          </button>
        ))}
      </div>

      {/* Selected class detail */}
      <div key={cls.id} className="fade-up space-y-5">
        <Card className="border-2" >
          <div style={{ borderColor: `${cls.color}66` }} className="rounded-xl">
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="text-5xl" aria-hidden>{cls.icon}</span>
              <div>
                <h2 className="font-display text-3xl font-bold" style={{ color: cls.color }}>
                  {cls.name}
                </h2>
                <p className="text-gray-400 text-sm">
                  Herói: <strong className="text-gray-200">{cls.hero}</strong>
                </p>
              </div>
              <div className="ml-auto">
                <Badge color={cls.color}>{cls.mechanicName}</Badge>
              </div>
            </div>
            <p className="text-lg text-gray-200 font-medium mb-2">{cls.tagline}</p>
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">{cls.description}</p>
          </div>
        </Card>

        {classImage && <ManualFigure src={classImage.src} alt={classImage.alt} caption={classImage.caption} page={classImage.page} />}

        <Card>
          <CardTitle icon="⚙️" color="text-spectral-300">
            Mecânica exclusiva: {cls.mechanicName}
          </CardTitle>
          <p className="text-gray-200 leading-relaxed text-sm sm:text-base">{cls.mechanicSummary}</p>
        </Card>

        <div className="grid lg:grid-cols-2 gap-4">
          <Card>
            <CardTitle icon="📦" color="text-ember-300">Preparação</CardTitle>
            <BulletList items={cls.setup} />
          </Card>
          <Card>
            <CardTitle icon="🎮" color="text-ember-300">Como jogar</CardTitle>
            <BulletList items={cls.howToPlay} />
          </Card>
        </div>

        <Card className="border-emerald-400/40">
          <CardTitle icon="💡" color="text-emerald-300">Dicas de mestre</CardTitle>
          <BulletList items={cls.tips} icon="💡" />
        </Card>

        <div className="flex justify-between">
          <button
            onClick={() => setSelected((selected - 1 + heroClasses.length) % heroClasses.length)}
            className="rounded-lg border border-abyss-600 bg-abyss-800 px-4 py-2.5 text-sm font-semibold text-gray-300 hover:border-spectral-400/60 transition-colors"
          >
            ← {heroClasses[(selected - 1 + heroClasses.length) % heroClasses.length].name}
          </button>
          <button
            onClick={() => setSelected((selected + 1) % heroClasses.length)}
            className="rounded-lg border border-ember-400/60 bg-ember-500/15 px-4 py-2.5 text-sm font-semibold text-ember-300 hover:bg-ember-500/30 transition-colors"
          >
            {heroClasses[(selected + 1) % heroClasses.length].name} →
          </button>
        </div>
      </div>

      <div className="mt-8">
        <NoteBox type="info">
          Cada classe tem <strong>13 Cartas de Talento</strong>. Durante a preparação, separe todas as cartas da sua
          classe ao lado do Tabuleiro de Herói. No Modo Solo com Ladino, compra-se 4 marcadores por rodada em vez de 3.
        </NoteBox>
      </div>
    </div>
  )
}
