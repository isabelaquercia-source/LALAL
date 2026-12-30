import { useState } from 'react'
import { SectionTitle, Card, CardTitle, Badge, BulletList, NoteBox } from '../components/ui'
import { diceTypes } from '../data/gameData'
import ManualFigure from '../components/ManualFigure'

const tabs = [
  { id: 'dados', label: '🎲 Dados', },
  { id: 'heroi', label: '🦸 Herói', },
  { id: 'itens', label: '💎 Itens & Tesouros', },
  { id: 'inimigos', label: '👹 Inimigos', },
  { id: 'mapa', label: '🗺️ Mapa & Peças', },
] as const

type TabId = (typeof tabs)[number]['id']

export default function ComponentsSection() {
  const [tab, setTab] = useState<TabId>('dados')

  return (
    <div>
      <SectionTitle
        icon="🧩"
        title="Componentes do Jogo"
        subtitle="Conheça cada peça da caixa: dados, tabuleiros, cartas, tesouros, inimigos e o mapa da masmorra."
      />

      {/* Tab bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition-all border ${
              tab === t.id
                ? 'bg-ember-500/20 text-ember-300 border-ember-400/60 shadow-lg shadow-ember-500/10'
                : 'bg-abyss-800/60 text-gray-300 border-abyss-600/60 hover:border-spectral-400/50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'dados' && (
        <div className="space-y-4 fade-up">
          <ManualFigure src="/manual/dice-pool.jpg" alt="Exemplo de acervo de dados do manual" caption="O acervo reúne ataque, defesa e dados especiais em uma única rolagem." page={20} />
          <Card>
            <CardTitle>Os 5 tipos de dados</CardTitle>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              Os dados são classificados por cores. Cada cor tem uma função diferente no combate:
            </p>
            <div className="space-y-4">
              {diceTypes.map((dice) => (
                <div
                  key={dice.name}
                  className="rounded-lg border border-abyss-600/50 bg-abyss-900/50 p-4"
                >
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span
                      className="inline-block h-6 w-6 rounded-md shadow-inner"
                      style={{ backgroundColor: dice.color, border: '2px solid rgba(255,255,255,0.25)' }}
                      aria-hidden
                    />
                    <h4 className="font-bold text-gray-100">{dice.name}</h4>
                    <Badge color={dice.color}>{dice.usage}</Badge>
                  </div>
                  <p className="text-sm text-gray-300 mb-3">{dice.description}</p>
                  <div className="grid sm:grid-cols-3 gap-2">
                    {dice.faces.map((face, i) => (
                      <div key={i} className="rounded-md bg-abyss-800/80 border border-abyss-600/40 p-3 text-center">
                        <div className="text-2xl mb-1" aria-hidden>{face.symbol}</div>
                        <div className="text-xs font-bold text-ember-300 uppercase tracking-wide">{face.label}</div>
                        <div className="text-xs text-gray-400 mt-1 leading-snug">{face.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <NoteBox type="tip">
              <strong>Resumo dos resultados:</strong> ⚔ = 1 Dano · ✦ = 1 Mana para o atacante · 🛡 = bloqueia 1 Dano ·
              ☾ = ativa a Habilidade Sombria · 💀 = 1 Dano inevitável ao herói · 6 = ativa habilidade especial do inimigo.
            </NoteBox>
          </Card>
        </div>
      )}

      {tab === 'heroi' && (
        <div className="space-y-4 fade-up">
          <div className="grid gap-4 sm:grid-cols-2">
            <ManualFigure src="/manual/hero-board.jpg" alt="Tabuleiro de herói" caption="Espaços de item, EXP e nível ficam visíveis." page={8} />
            <ManualFigure src="/manual/hero-card.jpg" alt="Carta de herói" caption="A carta apresenta classe, habilidades e atributos." page={9} />
          </div>
          <Card>
            <CardTitle>Tabuleiro de Herói</CardTitle>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              Cada jogador tem seu próprio tabuleiro para acompanhar a situação do herói:
            </p>
            <BulletList
              items={[
                'Espaço de Herói: recebe a Carta do Herói escolhido.',
                'Indicador de Experiência: registra a EXP acumulada (ganha matando inimigos e cumprindo objetivos; gasta para subir de nível).',
                'Indicador de Nível: todos começam no nível 1; registra a evolução do herói.',
                'Espaços de Item (6): Cabeça, Peito, Pernas, Diversos e 2 espaços de Mãos. Itens de duas mãos ocupam ambos os espaços de Mão. Somente itens equipados nesses espaços estão ativos.',
              ]}
            />
          </Card>
          <Card>
            <CardTitle>Carta de Herói</CardTitle>
            <BulletList
              items={[
                'Imagem e Nome: correspondem à miniatura do herói.',
                'Classe: afeta a jogabilidade e adiciona elementos específicos (veja a seção Classes).',
                'Habilidade de Herói: habilidade única de cada herói.',
                'Habilidade Sombria: habilidade única ativada quando o herói rola ☾ no Dado da Sombra.',
                'Atributos Iniciais: limite inicial de Vida e Mana. Nunca podem ser excedidos, mas aumentam ao subir de nível.',
              ]}
            />
          </Card>
          <Card>
            <CardTitle>Carta de Talento</CardTitle>
            <BulletList
              items={[
                'Nome do Talento: numerais romanos (I, II, III) indicam categorias que melhoram com o nível. Categorias superiores exigem as anteriores.',
                'Efeito: descreve o que o talento faz, com momento de ativação, custo e condição de uso.',
                'Classe de Herói: cada classe tem seu próprio conjunto de Cartas de Talento (13 por classe).',
                'Requisito de Nível: o herói precisa ter o nível mínimo indicado para adquirir o talento.',
              ]}
            />
            <NoteBox type="info">
              Exemplo: Fúria Fatal é um talento do Berserker. Começa como <strong>Fúria Fatal I</strong> e pode ser
              aprimorado para <strong>Fúria Fatal II</strong> conforme a partida avança.
            </NoteBox>
          </Card>
        </div>
      )}

      {tab === 'itens' && (
        <div className="space-y-4 fade-up">
          <div className="grid gap-4 sm:grid-cols-2">
            <ManualFigure src="/manual/treasure-markers.jpg" alt="Marcadores de tesouro" caption="As cores indicam a raridade do tesouro." page={9} />
            <ManualFigure src="/manual/item-card.jpg" alt="Carta de item" caption="A carta indica espaço de equipamento, habilidades e dados." page={10} />
          </div>
          <Card>
            <CardTitle>Bolsa de Tesouros</CardTitle>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">
              "Tesouro" é o termo coletivo para todos os itens: armas mágicas, armaduras, poções e mais. Quando as
              regras mandam adicionar Marcadores de Tesouro, compra-se da Bolsa de forma aleatória.
            </p>
            <div className="grid sm:grid-cols-3 gap-3 mb-4">
              <div className="rounded-lg border border-emerald-400/40 bg-emerald-500/10 p-4 text-center">
                <div className="text-3xl mb-1" aria-hidden>🟢</div>
                <h4 className="font-bold text-emerald-300">Comum</h4>
                <p className="text-xs text-gray-300 mt-1">Os mais predominantes. Úteis, mas de menor valor.</p>
              </div>
              <div className="rounded-lg border border-sky-400/40 bg-sky-500/10 p-4 text-center">
                <div className="text-3xl mb-1" aria-hidden>🔵</div>
                <h4 className="font-bold text-sky-300">Raro</h4>
                <p className="text-xs text-gray-300 mt-1">Mais difíceis de encontrar. Costumam conceder excelentes itens.</p>
              </div>
              <div className="rounded-lg border border-purple-400/40 bg-purple-500/10 p-4 text-center">
                <div className="text-3xl mb-1" aria-hidden>🟣</div>
                <h4 className="font-bold text-purple-300">Épico</h4>
                <p className="text-xs text-gray-300 mt-1">Muito especiais, com itens de poder incrível.</p>
              </div>
            </div>
            <p className="text-sm text-gray-300">
              Ao coletar um Marcador de Tesouro, o jogador compra 1 carta do baralho de itens correspondente e devolve
              o marcador à Bolsa. Durante o jogo, algumas regras mandam adicionar marcadores à Bolsa, aumentando as
              chances de encontrar tesouros superiores.
            </p>
          </Card>
          <Card>
            <CardTitle>Cartas de Item</CardTitle>
            <BulletList
              items={[
                'Espaço de Item: indica onde a carta deve ser colocada no Tabuleiro de Herói para estar equipada. O símbolo de duas mãos ocupa ambos os espaços de Mão.',
                'Consumíveis (carta cinza): não ocupam espaços nem precisam ser equipados; ficam ao lado do tabuleiro e são descartados após o uso.',
                'Habilidade: efeito especial do item, se houver.',
                'Dados de Ataque ou Defesa: armas adicionam Dados de Ataque; armaduras adicionam Dados de Defesa.',
                'Inventário: itens não equipados ficam ao lado do tabuleiro, inativos. Não há limite de quantidade.',
              ]}
            />
            <div className="mt-4">
              <h4 className="font-bold text-gray-100 mb-2 text-sm">Cores de fundo das cartas:</h4>
              <div className="flex flex-wrap gap-2">
                <Badge color="#34d399">Verde = Comum</Badge>
                <Badge color="#60a5fa">Azul = Raro</Badge>
                <Badge color="#a78bfa">Roxo = Épico</Badge>
                <Badge color="#d6c9a8">Bege = Item Inicial</Badge>
                <Badge color="#9ca3af">Cinza = Consumível</Badge>
                <Badge color="#f472b6">Cores únicas = Item de Conjunto</Badge>
              </div>
            </div>
            <NoteBox type="info">
              Existem 7 baralhos de itens: 1 de itens iniciais, 1 para cada raridade de Tesouro (Comum, Raro, Épico) e 3
              de Itens de Turba (vinculados às Turbas, saqueáveis após derrotá-las).
            </NoteBox>
          </Card>
          <Card>
            <CardTitle>Itens de Conjunto</CardTitle>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Itens com a palavra "Conjunto" pertencem a um conjunto de equipamento mágico (ex.: Conjunto da Ruína
              Sombria). Com <strong className="text-ember-300">2+ itens do mesmo conjunto equipados</strong>, o herói
              recebe a Carta de Poder de Conjunto da sua classe e usa o <strong>Poder Inferior</strong>. Com{' '}
              <strong className="text-ember-300">4+ itens</strong>, desbloqueia o <strong>Poder Superior</strong>. Se
              equipar menos peças que o exigido, perde o poder correspondente.
            </p>
          </Card>
        </div>
      )}

      {tab === 'inimigos' && (
        <div className="space-y-4 fade-up">
          <ManualFigure src="/manual/enemy-minis.jpg" alt="Miniaturas de inimigos e chefes" caption="Reconheça as miniaturas antes de posicionar os inimigos." page={4} />
          <div className="grid gap-4 sm:grid-cols-3">
            <ManualFigure src="/manual/turba-card.jpg" alt="Carta de Turba" caption="Turba: Líder, Servos, Vida, Defesa e recompensa." page={10} />
            <ManualFigure src="/manual/wandering-card.jpg" alt="Carta de Monstro Vagante" caption="Vagante: padrão de ativação e recompensas próprias." page={11} />
            <ManualFigure src="/manual/boss-card.jpg" alt="Carta de Chefe" caption="Chefe: ações, ativação e indicador próprios." page={11} />
          </div>
          <Card>
            <CardTitle>3 tipos de inimigo</CardTitle>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-4">
                <div className="text-3xl mb-2" aria-hidden>👺</div>
                <h4 className="font-bold text-blood-400 mb-1">Turbas</h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Grupos de criaturas compostos de 1 <strong>Líder</strong> e um ou mais <strong>Servos</strong> (um por
                  herói em jogo). Lutam em grupo e carregam Itens de Turba. O herói que mata o Líder leva os Tesouros da
                  carta.
                </p>
              </div>
              <div className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-4">
                <div className="text-3xl mb-2" aria-hidden>🐗</div>
                <h4 className="font-bold text-blood-400 mb-1">Monstros Vagantes</h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Inimigos fortes que vagam sozinhos. Têm padrão de ativação próprio, Recompensas Fixas além dos
                  Tesouros, e Vida baseada no número de heróis. Geralmente aparecem na Fase da Escuridão.
                </p>
              </div>
              <div className="rounded-lg border border-abyss-600/60 bg-abyss-900/50 p-4">
                <div className="text-3xl mb-2" aria-hidden>👑</div>
                <h4 className="font-bold text-blood-400 mb-1">Chefes</h4>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  Inimigos únicos com habilidades próprias, ações e Dados de Ativação. Só agem na Luta de Chefe, com um
                  Indicador de Chefe que substitui o de Escuridão e geralmente os deixa mais fortes.
                </p>
              </div>
            </div>
          </Card>
          <Card>
            <CardTitle>Anatomia de uma Carta de Turba</CardTitle>
            <BulletList
              items={[
                'Recompensa: quantidade de Marcadores de Tesouro comprados da Bolsa e colocados na carta quando a Turba aparece.',
                'Habilidade Especial: ativada por resultados de 6 nos Dados de Inimigo.',
                'Vida: quantidade de Vida de cada miniatura (Líder e Servos).',
                'Defesa: quantidade e cor dos Dados de Defesa ao se defender.',
                'Nível: indica em quais níveis da Masmorra a carta é usada (ex.: Níveis 1-2, 3-4, 5).',
                'Item de Turba: carta comprada e colocada embaixo da Carta de Turba; o Líder é considerado o portador do item.',
              ]}
            />
          </Card>
          <Card>
            <CardTitle>Cartas de Monstro Vagante e Chefe</CardTitle>
            <BulletList
              items={[
                'Monstro Vagante: Recompensa (Tesouros da Bolsa) + Recompensa Fixa (não comprada da Bolsa); Padrão de Ativação próprio; Dados de Ataque e Defesa listados na carta; Vida baseada no número de heróis.',
                'Chefe: Habilidades Especiais (ativadas por 6 nos Dados de Inimigo); número de Ações por ativação; Dados de Ativação; Habilidades de Combate; Habilidades Passivas; Indicador de Chefe próprio.',
              ]}
            />
          </Card>
        </div>
      )}

      {tab === 'mapa' && (
        <div className="space-y-4 fade-up">
          <ManualFigure src="/manual/tiles.jpg" alt="Conjunto de peças de jogo do manual" caption="As peças frente e verso formam a masmorra da Missão." page={4} />
          <ManualFigure src="/manual/map-zones.jpg" alt="Peças de masmorra com zonas e paredes" caption="Compare a arte das zonas e as paredes com a sua montagem." page={12} />
          <ManualFigure src="/manual/door-cards.jpg" alt="Cartas e marcadores de porta" caption="Portas fechadas bloqueiam movimento e Campo de Visão." page={12} />
          <Card>
            <CardTitle>Peças e Zonas</CardTitle>
            <BulletList
              items={[
                'Cada peça do jogo é um tabuleiro amplo dividido em 9 quadrados chamados Zonas.',
                'A arte de cada Zona indica se ela é de Luz ou de Sombra. Zonas de aspecto escuro são Zonas de Sombra.',
                'Não há limite de miniaturas por Zona.',
                'Duas Zonas são adjacentes se forem perpendiculares e não separadas por paredes ou portas fechadas. Nunca na diagonal.',
              ]}
            />
          </Card>
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardTitle>Corredores</CardTitle>
              <p className="text-sm sm:text-base text-gray-300">
                Toda Zona que não faz parte de uma Câmara é um corredor. Não existem regras especiais para corredores.
              </p>
            </Card>
            <Card>
              <CardTitle>Câmaras</CardTitle>
              <p className="text-sm sm:text-base text-gray-300">
                Grupo de Zonas cercado de paredes (geralmente 2-3 Zonas, mas pode ser maior). Heróis e inimigos entram
                pelas portas com Marcadores de Porta, colocados durante a preparação. Ao abrir a porta de uma Câmara pela
                primeira vez, ela é <strong className="text-ember-300">revelada</strong>.
              </p>
            </Card>
          </div>
          <Card>
            <CardTitle>Revelar uma Câmara — 3 passos</CardTitle>
            <div className="grid sm:grid-cols-3 gap-3">
              <div className="rounded-lg border border-spectral-400/40 bg-spectral-500/10 p-4 text-center">
                <div className="text-2xl mb-1" aria-hidden>🚪</div>
                <h4 className="font-bold text-spectral-300 text-sm">1. Carta de Porta</h4>
                <p className="text-xs text-gray-300 mt-1">Compre e resolva uma Carta de Porta (evento) antes de tudo. Depois descarte (ou reembaralhe o descarte se o baralho acabar).</p>
              </div>
              <div className="rounded-lg border border-blood-400/40 bg-blood-500/10 p-4 text-center">
                <div className="text-2xl mb-1" aria-hidden>👹</div>
                <h4 className="font-bold text-blood-400 text-sm">2. Inimigos</h4>
                <p className="text-xs text-gray-300 mt-1">Para cada marcador de Aparecimento, compre uma Turba do nível da Masmorra: 1 Líder + 1 Servo por herói, com Item de Turba e Tesouros.</p>
              </div>
              <div className="rounded-lg border border-ember-400/40 bg-ember-500/10 p-4 text-center">
                <div className="text-2xl mb-1" aria-hidden>💎</div>
                <h4 className="font-bold text-ember-300 text-sm">3. Tesouros</h4>
                <p className="text-xs text-gray-300 mt-1">Para cada marcador de Espólios, compre 1 Marcador de Tesouro da Bolsa e coloque na Zona.</p>
              </div>
            </div>
            <NoteBox type="warning">
              Se a Turba comprada for de um tipo que já está na Masmorra, não apareça outra: substitua a carta atual
              pela versão de nível superior e realize 1 ação com ela (sem remover Dano, Itens, Condições ou Tesouros
              existentes).
            </NoteBox>
          </Card>
          <Card>
            <CardTitle>Cartas de Porta</CardTitle>
            <p className="text-sm sm:text-base text-gray-300">
              Baralho próprio, embaralhado virado para baixo. Cada carta tem um evento resolvido ao revelar uma Câmara —
              por exemplo, a <em>Sala Armadilhada do Tesouro</em>: o herói sofre 2 Danos, mas coloca 1 Marcador de
              Tesouro extra no local. Risco e recompensa!
            </p>
          </Card>
        </div>
      )}
    </div>
  )
}
