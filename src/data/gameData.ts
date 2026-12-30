export interface DiceFace {
  symbol: string
  label: string
  description: string
  color: string
}

export const diceTypes = [
  {
    name: 'Dados de Ataque Amarelos',
    color: '#facc15',
    textColor: '#1a1a1a',
    usage: 'Heróis e inimigos',
    description: 'Tendem a gerar mais Mana para o atacante. Usados por armas e habilidades de heróis.',
    faces: [
      { symbol: '⚔', label: 'Dano', description: 'Cada ⚔ causa 1 de Dano se não for bloqueado.' },
      { symbol: '✦', label: 'Mana', description: 'Cada ✦ restaura 1 Mana do herói atacante.' },
      { symbol: '—', label: 'Vazio', description: 'Sem efeito.' },
    ],
  },
  {
    name: 'Dados de Ataque Laranjas',
    color: '#fb923c',
    textColor: '#1a1a1a',
    usage: 'Heróis e inimigos',
    description: 'Tendem a causar mais Dano. Dados de armas pesadas e ataques poderosos.',
    faces: [
      { symbol: '⚔', label: 'Dano', description: 'Cada ⚔ causa 1 de Dano se não for bloqueado.' },
      { symbol: '⚔⚔', label: 'Dano duplo', description: 'Alguns faces causam 2 de Dano.' },
      { symbol: '—', label: 'Vazio', description: 'Sem efeito.' },
    ],
  },
  {
    name: 'Dados de Defesa Azuis',
    color: '#60a5fa',
    textColor: '#1a1a1a',
    usage: 'Heróis e inimigos (defesa)',
    description: 'Rolados pelo defensor para bloquear o ataque recebido.',
    faces: [
      { symbol: '🛡', label: 'Bloqueio', description: 'Cada 🛡 bloqueia 1 de Dano do ataque.' },
      { symbol: '—', label: 'Vazio', description: 'Sem efeito.' },
    ],
  },
  {
    name: 'Dado da Sombra (Roxo)',
    color: '#a78bfa',
    textColor: '#1a1a1a',
    usage: 'Somente heróis, ao atacar em Zona de Sombra',
    description: 'Adicionado ao acervo quando o herói ataca na Sombra. Ativa a Habilidade Sombria do herói.',
    faces: [
      { symbol: '☾', label: 'Sombra', description: 'Permite ativar a Habilidade Sombria do herói.' },
      { symbol: '⚔', label: 'Dano', description: 'Causa 1 de Dano.' },
      { symbol: '✦', label: 'Mana', description: 'Restaura 1 Mana.' },
    ],
  },
  {
    name: 'Dados de Inimigo (Pretos)',
    color: '#4b5563',
    textColor: '#ffffff',
    usage: 'Somente inimigos (ataque e defesa)',
    description: 'Usados apenas pelos inimigos. O resultado 6 ativa habilidades especiais.',
    faces: [
      { symbol: '💀', label: 'Perigo', description: 'Sempre causa 1 de Dano ao herói atacante ou defensor. Não pode ser bloqueado.' },
      { symbol: '6', label: 'Habilidade', description: 'Ativa as habilidades especiais dos inimigos conforme suas cartas.' },
      { symbol: '🛡', label: 'Bloqueio', description: 'Bloqueia 1 de Dano quando o inimigo se defende.' },
    ],
  },
]

export const loreTimeline = [
  {
    era: 'Há 10 anos',
    title: 'A Fundação da Companhia',
    text: 'Após derrotarem a primeira Escuridão Esmagadora, os Portadores da Luz usaram os tesouros acumulados para fundar a Companhia dos Portadores da Luz em Crondar, a "Encruzilhada do Mundo". Uma guilda de heróis, aventureiros, artistas, pesquisadores, guerreiros e diplomatas dedicada a trazer união ao mundo — e à força apenas em último caso.',
  },
  {
    era: 'Há 2 anos',
    title: 'A Era de Paz',
    text: 'Com o apoio das igrejas e da Imperatriz de Crondar, a paz reinou. As nações deixaram de brigar por território, nenhum déspota surgiu, e até os monstros dos recônditos pareciam apaziguados. O Conselho de Crondar promovia a paz entre todas as nações.',
  },
  {
    era: 'Então',
    title: 'Os Sonhos Começam',
    text: 'Magos, bruxos e feiticeiros — todos com talento para a magia — passaram a sonhar com o mundo caindo em um buraco enorme e infernal. O fogo ardia nos oceanos, as cinzas saturavam o ar, e todas as raças queimavam nas chamas. Não era fantasia: era uma premonição. Um aviso.',
  },
  {
    era: 'Agora',
    title: 'A Conjunção dos Reinos',
    text: 'O Reino Primário é apenas um dos vários reinos que vagam pelo éter do multiverso. De vez em quando eles se cruzam, abrindo portais naturais entre os reinos — geralmente por apenas alguns dias. Mas agora as conjunções não param: demônios e anjos surgem de fissuras recém-abertas, enfrentando tudo e todos pela frente.',
  },
  {
    era: 'Hoje',
    title: 'A Escuridão Esmagadora Voltou',
    text: 'Mais intensa do que nunca. Desta vez, os Portadores da Luz não esperarão a Escuridão chegar até eles: escolherão uma Missão, explorarão masmorras, enfrentarão monstros, equipar-se — e levarão a batalha até o próprio Inferno para encontrar a origem de tudo e acabar com a Escuridão de uma vez por todas.',
  },
]

export const gamePhases = [
  {
    number: 1,
    name: 'Fase dos Heróis',
    icon: '🛡️',
    color: '#fbbf24',
    summary: 'Cada jogador ativa seu herói e realiza 3 ações à sua escolha.',
    details: [
      'Os jogadores decidem juntos a ordem de ativação dos heróis.',
      'Ao ser ativado, o herói realiza 3 ações em qualquer combinação (pode repetir a mesma ação).',
      'Ações disponíveis: Mover, Atacar, Recuperar, Trocar e Equipar, Ação Especial.',
      'O herói vira seu Marcador de Ativação para o lado cinza após jogar.',
      'A fase acaba quando todos os heróis tiverem sido ativados.',
    ],
  },
  {
    number: 2,
    name: 'Fase dos Inimigos',
    icon: '👹',
    color: '#ef4444',
    summary: 'Cada Turba e Monstro Vagante é ativado separadamente e revida.',
    details: [
      'Os jogadores escolhem a ordem de ativação dos inimigos.',
      'Turbas realizam 2 ações: atacam um alvo ao alcance, se possível; senão, movem 1 Zona em direção ao herói mais próximo.',
      'Monstros Vagantes seguem as instruções de suas cartas (primeira condição atendida é resolvida e encerra a ativação); se nenhuma se aplicar, agem como uma Turba.',
      'Chefes (em Luta de Chefe) são ativados após o turno de CADA herói, rolando Dados de Ativação.',
      'Heróis descartam 1 Marcador de Vida para cada Dano sofrido.',
    ],
  },
  {
    number: 3,
    name: 'Fase de Subir de Nível',
    icon: '⬆️',
    color: '#a78bfa',
    summary: 'Os heróis gastam EXP acumulada para subir de nível — é obrigatório!',
    details: [
      'Subir de nível NÃO é opcional: se o herói tiver EXP suficiente, DEVE subir.',
      'Custos: nível 1→2 = 5 EXP · 2→3 = 10 EXP · 3→4 = 12 EXP · 4→5 = 18 EXP.',
      'Ao subir: aumente o limite de Vida e/ou Mana, adicione Marcadores de Tesouro à Bolsa (conforme o Painel de Nível) e ganhe um novo Talento.',
      'Talentos com numerais romanos (I, II, III) devem ser adquiridos em ordem, substituindo a categoria anterior.',
    ],
  },
  {
    number: 4,
    name: 'Fase da Escuridão',
    icon: '🌑',
    color: '#8b5cf6',
    summary: 'A Escuridão avança e fica mais forte, trazendo mais inimigos.',
    details: [
      'O Indicador de Escuridão avança 1 espaço a cada rodada.',
      'Ao alcançar certos espaços: aparece uma Turba em cada Zona com Portal; aparece um Monstro Vagante no Portal de Monstros Vagantes; ou adicione Marcadores de Tesouro à Bolsa.',
      'Ao ultrapassar o espaço 9, vire o indicador para o outro lado (4 espaços, que reinicia ao ultrapassar o 4).',
      'Ao final, vire o Marcador de Ativação de todos os heróis para o lado azul — uma nova rodada começa!',
    ],
  },
]

export const heroActions = [
  {
    name: 'Mover',
    icon: '🏃',
    description: 'Ganhe 2 Pontos de Movimento (PM). Cada PM pode ser gasto para:',
    options: [
      'Mover-se para uma Zona adjacente (nunca na diagonal, nunca através de paredes ou portas fechadas).',
      'Abrir uma porta na sua Zona atual (revela a Câmara: compre uma Carta de Porta, faça aparecer inimigos e coloque Tesouros).',
      'Interagir com 1 objeto na sua Zona atual (baú, fonte, forja, tesouro, marcadores de objetivo...).',
    ],
    warning: 'Sair de uma Zona com inimigos causa Dano de Reação: 1 de Dano por miniatura de inimigo na Zona. PMs não usados são perdidos no fim da ação.',
  },
  {
    name: 'Atacar',
    icon: '⚔️',
    description: 'Requer uma arma equipada e um alvo válido. 3 tipos de ataque:',
    options: [
      'Corpo a Corpo: atacante e defensor na mesma Zona.',
      'Mágico: mesma Zona ou a 1 Zona de distância, com Campo de Visão.',
      'À Distância: a 1 ou mais Zonas de distância, com Campo de Visão. Não pode atacar na mesma Zona.',
    ],
    warning: 'Ataques nunca atravessam paredes ou portas fechadas (isso bloqueia o Campo de Visão). Outros heróis e inimigos NÃO bloqueiam o Campo de Visão.',
  },
  {
    name: 'Recuperar',
    icon: '💚',
    description: 'O herói ganha até 2 Vidas ou Manas em qualquer combinação: 2 Vidas, 2 Manas ou 1 de cada.',
    options: [],
    warning: 'Nunca exceda o limite máximo de Vida e Mana do herói.',
  },
  {
    name: 'Trocar e Equipar',
    icon: '🎒',
    description: 'Ative a Zona do herói para trocas: todos os heróis na Zona podem trocar e equipar itens livremente.',
    options: [
      'Itens não equipados ficam no Inventário (ao lado do tabuleiro) e estão inativos.',
      'Mesmo para apenas equipar itens do próprio inventário, um herói da Zona precisa realizar esta ação.',
    ],
    warning: 'Itens de duas mãos ocupam ambos os espaços de Mão do tabuleiro.',
  },
  {
    name: 'Ação Especial',
    icon: '✨',
    description: 'Talentos, habilidades e itens com a palavra AÇÃO escrito neles permitem gastar 1 ação para ativar o efeito listado.',
    options: [
      'Exemplo: a habilidade da Carta de Herói de Mathrin concede 3 Manas.',
      'Exemplo: o Anel de Prata permite Curar 3.',
    ],
    warning: 'Consumíveis (cartas cinzas) podem ser usados a qualquer momento, antes ou depois de ações — inclusive na Fase dos Inimigos — e são descartados após o uso.',
  },
]

export const combatSteps = [
  {
    step: 1,
    title: 'Monte o acervo de dados',
    items: [
      'Reúna os dados indicados na arma do atacante (tipo e quantidade).',
      'Se o herói atacante estiver na Sombra, adicione o Dado da Sombra (roxo).',
      'Junte todos os Dados de Defesa do defensor.',
      'Se uma Turba estiver em combate, adicione 1 Dado de Inimigo para cada Servo.',
      'Adicione dados bônus de talentos, habilidades e itens.',
    ],
    note: 'Limites por rolagem: até 3 Dados de Ataque de cada cor, 5 Dados de Defesa azuis, 1 Dado da Sombra e 6 Dados de Inimigo. Excedentes são perdidos.',
  },
  {
    step: 2,
    title: 'Role todos os dados juntos',
    items: [
      'Role Dados de Ataque, Defesa, Sombra e Inimigo tudo de uma vez.',
    ],
    note: '',
  },
  {
    step: 3,
    title: 'Aplique habilidades e efeitos',
    items: [
      'Resolva todos os resultados de dados com efeitos (✦ Mana, ☾ Sombra, 💀 Perigo, 6 Habilidade).',
      'O jogador que rolou escolhe a ordem de resolução, mas depois de resolver um dado ele não pode ser rerrolado ou modificado.',
    ],
    note: 'Heróis sempre sofrem Dano de 💀, mesmo que o inimigo defensor não tenha alcance.',
  },
  {
    step: 4,
    title: 'Some ⚔ e subtraia 🛡',
    items: [
      'Some todos os resultados de Dano (⚔).',
      'Para cada Bloqueio (🛡), remova 1 Dano.',
      'O restante é o Dano causado ao alvo, além de danos por efeitos.',
    ],
    note: 'Inimigos acumulam Marcadores de Vida ao sofrer Dano; heróis descartam Marcadores de Vida.',
  },
]

export const expRules = [
  { action: 'Matar 1 miniatura de inimigo', exp: '1 EXP', who: 'Somente o herói que deu o golpe fatal' },
  { action: 'Matar o Líder de uma Turba', exp: '+2 EXP', who: 'Todos os heróis' },
  { action: 'Matar um Monstro Vagante', exp: '+4 EXP', who: 'Todos os heróis' },
  { action: 'Inimigo morto por habilidade/efeito (não ataque)', exp: '1 EXP', who: 'Quem ativou o efeito (ou escolha do grupo)' },
]

export const levelCosts = [
  { from: 1, to: 2, cost: 5 },
  { from: 2, to: 3, cost: 10 },
  { from: 3, to: 4, cost: 12 },
  { from: 4, to: 5, cost: 18 },
]

export interface HeroClass {
  id: string
  name: string
  hero: string
  icon: string
  color: string
  tagline: string
  description: string
  mechanicName: string
  mechanicSummary: string
  setup: string[]
  howToPlay: string[]
  tips: string[]
}

export const heroClasses: HeroClass[] = [
  {
    id: 'mago',
    name: 'Mago',
    hero: 'Mathrin',
    icon: '🔮',
    color: '#8b5cf6',
    tagline: 'Feiticeiro poderoso que distorce a magia, o fogo, o gelo e até o tempo e o espaço.',
    description:
      'Magos são feiticeiros capazes de aumentar sua defesa, assolar inimigos com fogo ou gelo e alterar a trama do tempo e espaço a seu favor. Sua jogabilidade gira em torno do Amuleto Mágico e da rotação de feitiços.',
    mechanicName: 'Amuleto Mágico',
    mechanicSummary:
      'O Amuleto tem 4 quadrantes, cada um com um feitiço básico. Um Indicador de Preparação aponta para o único feitiço que pode ser lançado. Após cada lançamento, o indicador gira para o próximo quadrante no sentido horário.',
    setup: [
      'Pegue o Amuleto Mágico e fixe o Indicador de Preparação pelo conector de plástico.',
      'Gire o indicador até apontar para o quadrante escolhido.',
      'Escolha uma Carta de Talento de nível 1 e coloque-a em um quadrante (substituindo o feitiço básico).',
    ],
    howToPlay: [
      'Só pode lançar o feitiço para o qual o Indicador de Preparação está apontando no momento.',
      'Assim que o feitiço é lançado, o indicador gira para o próximo quadrante no sentido horário.',
      'Pode forçar a rotação gastando 1 Mana por quadrante (sempre no sentido horário).',
      'Todos os talentos são aprimoramentos dos 4 feitiços básicos: ao ganhar um talento, coloque a carta no quadrante escolhido, substituindo o feitiço anterior.',
      'Feitiços de Ataque só funcionam com uma arma equipada que tenha Ataque Mágico.',
    ],
    tips: [
      'Planeje a rotação: você sabe qual feitiço vem a seguir — use isso a seu favor.',
      'Gastar Mana para girar o amuleto pode valer a pena para alinhar o feitiço certo no momento certo.',
    ],
  },
  {
    id: 'paladino',
    name: 'Paladino',
    hero: 'Sir Ronen',
    icon: '✨',
    color: '#fbbf24',
    tagline: 'Guerreiro sagrado que consagra Zonas e abençoa aliados — linha de frente ou suporte.',
    description:
      'Paladinos são guerreiros sagrados capazes de reforçar aliados e a si mesmos ao consagrar as Zonas e conceder bênçãos. Flexíveis, servem tanto para a linha de frente quanto para o papel de suporte.',
    mechanicName: 'Consagração',
    mechanicSummary:
      'O Paladino possui 3 Marcadores de Consagração que podem ser colocados em Zonas dentro do seu Campo de Visão. Heróis em Zonas consagradas recebem os benefícios dos talentos associados.',
    setup: [
      'Pegue o Tabuleiro de Paladino e os 3 Marcadores de Consagração, colocando-os nos espaços designados.',
      'Escolha um talento de nível 1 e coloque-o embaixo de qualquer coluna do Tabuleiro de Paladino.',
    ],
    howToPlay: [
      'Durante seu turno, antes ou depois de uma ação, gaste 1 Mana para colocar um Marcador de Consagração em qualquer Zona dentro do seu Campo de Visão. Não custa uma ação.',
      'Heróis na Zona Consagrada recebem todos os benefícios dos talentos associados àquele marcador.',
      'Uma Zona só pode ter 1 Consagração por vez. Remova marcadores a qualquer momento, sem custo.',
      'Novos talentos são colocados embaixo das colunas de Consagração, adicionando efeitos àquele marcador.',
      'No início de cada rodada, vire 1 Carta de Talento para abençoá-la e aumentar seu poder temporariamente (só 1 talento abençoado por vez; vire de volta no fim da rodada).',
    ],
    tips: [
      'Consagre a Zona onde o grupo vai enfrentar a próxima Turba antes de abrir a porta.',
      'A bênção de talentos é poderosa — use-a na rodada decisiva.',
    ],
  },
  {
    id: 'berserker',
    name: 'Berserker',
    hero: 'Gheta',
    icon: '🪓',
    color: '#ef4444',
    tagline: 'Guerreira que usa a própria Fúria a seu favor — quanto mais dano sofre, mais poderosa fica.',
    description:
      'Berserkers são guerreiros que usam sua Fúria a seu favor, sem se importar com a própria segurança. Ganham benefícios ao se ferirem e alternam entre 3 posturas com benefícios diferentes.',
    mechanicName: 'Reserva de Fúria e Posturas',
    mechanicSummary:
      'Quando sofre Dano, o Berserker pode mover os Marcadores de Vida perdidos para sua Reserva de Fúria (máx. 7). A Fúria paga habilidades e trocas de postura.',
    setup: [
      'Coloque o Tabuleiro de Berserker ao lado do Tabuleiro de Herói, com o Marcador de Postura sobre a postura inicial escolhida.',
      'Após escolher o talento de nível 1, coloque a carta abaixo da postura correspondente.',
    ],
    howToPlay: [
      'Toda vez que sofre Dano, mova quaisquer Marcadores de Vida perdidos para a Reserva de Fúria (máx. 7; excedentes são descartados).',
      'Posturas: Fúria Sanguinária (poder de ataque), Destemor (mobilidade) e Provocação (pune quem o ataca).',
      'Cada postura começa com uma habilidade que custa 1 de Fúria para ativar.',
      'Só pode ativar habilidades e talentos da postura atual. Trocar de postura custa 1 de Fúria, antes ou depois de uma ação.',
      'Alguns efeitos permitem adicionar Fúria sem sofrer Dano (pegue marcadores do estoque geral).',
    ],
    tips: [
      'Não tema o Dano: cada ferimento é combustível para sua Fúria.',
      'Alterne posture conforme a situação: Destemor para alcançar o alvo, Fúria Sanguinária para explodir em dano.',
    ],
  },
  {
    id: 'ladino',
    name: 'Ladino',
    hero: 'Feydra',
    icon: '🗡️',
    color: '#34d399',
    tagline: 'Combatente sagaz com uma bolsa de truques — poderoso, mas imprevisível.',
    description:
      'Ladinos são combatentes sagazes literalmente equipados com uma bolsa de ferramentas e truques que concedem diversos bônus. Podem ser muito poderosos, mas também imprevisíveis.',
    mechanicName: 'Bolsa de Ferramentas de Roubo',
    mechanicSummary:
      'No início de cada rodada, o Ladino compra 3 Marcadores de Ladino da bolsa. Toda ação exige virar 1 marcador; se a cor corresponder à ação, ele recebe um bônus.',
    setup: [
      'Pegue as Cartas de Efeito de Ladino e a Bolsa de Ferramentas de Roubo, adicionando 9 Marcadores de Ladino iniciais (fundo preto).',
      'Escolha um talento de nível 1 e adicione os Marcadores de Ladino indicados na bolsa.',
    ],
    howToPlay: [
      'No início de cada rodada, compre 3 marcadores da bolsa e coloque-os virados para cima na mesa.',
      'Toda vez que realizar uma ação, DEVE selecionar 1 marcador e virá-lo para o lado de usado.',
      'Cores: vermelhos = Ações de Atacar · azuis = Ações de Mover · verdes = todas as ações.',
      'Marcador correspondente à ação: recebe o benefício (ex.: +1 PM, dados extras). Não correspondente: a ação ocurre normalmente, sem bônus.',
      'Marcadores não utilizados são virados no fim do turno e vão para a pilha de descarte. Se a bolsa esvaziar, devolva o descarte à bolsa e continue comprando.',
      'Marcadores especiais: Veneno (inimigo sofre efeitos ao ser ativado) e Sombra (Ladino conta como na Sombra para aquela ação).',
    ],
    tips: [
      'No Modo Solo, o Ladino compra 4 marcadores por rodada em vez de 3.',
      'A imprevisibilidade é parte do charme: adapte seu plano aos marcadores comprados.',
    ],
  },
  {
    id: 'xama',
    name: 'Xamã',
    hero: 'Nahias',
    icon: '🌿',
    color: '#4ade80',
    tagline: 'Sintonizado com a natureza e os elementos, invoca Espíritos de Fogo e Gelo.',
    description:
      'Xamãs são profundamente sintonizados com a natureza e, quanto mais se conectam com cada elemento básico, mais perto ficam de aproveitar ao máximo suas possibilidades.',
    mechanicName: 'Indicadores de Elemento e Espíritos',
    mechanicSummary:
      'Em vez de receber Mana, o Xamã pode avançar Indicadores de Elemento (Fogo, Gelo e outros). Elementos são gastos para ativar habilidades; ao chegar a MÁX., o marcador vira e concede um poder passivo pelo resto da Missão.',
    setup: [
      'Pegue a Carta de Efeitos de Xamã, o Tabuleiro de Elementos e os 4 Marcadores de Elemento, colocando cada um virado para cima no espaço inicial correspondente.',
      'Escolha um talento de nível 1 e coloque-o ao lado do Tabuleiro de Elementos.',
    ],
    howToPlay: [
      'Sempre que fosse ganhar Mana, o Xamã pode abrir mão desse efeito para avançar 1 espaço em qualquer Indicador de Elemento por cada Mana que teria ganhado.',
      'Elementos são gastos para ativar habilidades: mova o Marcador de Elemento para baixo conforme o custo.',
      'Quando um Elemento chega ao espaço MÁX., gaste todo o Elemento para virar o marcador e obter a habilidade passiva do topo do indicador até o fim da Missão (uma vez por marcador por Missão).',
      'Espíritos de Fogo e Gelo: aliados conjurados com Talentos de Espírito. O Xamã pode ter 1 de cada tipo na Masmorra.',
      'Em seu turno, ative cada Espírito uma vez (a primeira ativação não custa ação); gaste ações para ativa-los mais vezes. Espíritos movem (2 PM) e atacam, mas não interagem, abrem portas, recuperam ou carregam itens.',
      'Para determinar alvos de ataque, os Espíritos contam como Heróis (mas não para Servos de Turbas, Vida de Monstros etc.). Quando um Espírito mata um inimigo, o Xamã ganha a EXP.',
    ],
    tips: [
      'Os Espíritos atraem ataques inimigos — use isso para proteger os heróis de verdade.',
      'Guardar Mana em Elementos e chegar a MÁX. concede poderes passivos fortíssimos.',
    ],
  },
  {
    id: 'patrulheiro',
    name: 'Patrulheiro',
    hero: 'Irk',
    icon: '🏹',
    color: '#fb923c',
    tagline: 'Sobrevivente letal com armas à distância que calcula cada disparo com precisão.',
    description:
      'Patrulheiros são guerreiros especialmente treinados para derrubar inimigos com precisão e sagacidade. Letais com armas à distância, ponderam as chances de cada disparo que executam.',
    mechanicName: 'Baralho de Flechas',
    mechanicSummary:
      'Em todo Ataque À Distância, o Patrulheiro revela Cartas de Flecha uma a uma até decidir parar — ou até haver 7 ou mais cartas. O resultado depende da contagem: menos de 7, mais de 7 ou exatamente 7.',
    setup: [
      'Pegue as 14 Cartas de Flecha de Patrulheiro, embaralhe-as e forme o baralho de Flechas virado para baixo ao lado do Tabuleiro do Herói.',
      'Escolha um talento de nível 1 e coloque a carta perto do Tabuleiro do Herói.',
    ],
    howToPlay: [
      'Sempre que realizar um Ataque À Distância, revele cartas do baralho de Flecha, uma a uma, formando uma fileira, até decidir parar ou até haver 7 ou mais cartas reveladas.',
      'Menos de 7 símbolos: RÁPIDO NO GATILHO — aplique o efeito central (barras beges) de todas as cartas reveladas.',
      'Mais de 7 símbolos: SOBRECARGA! — aplique o efeito de todas as cartas (barras vermelhas).',
      'Exatamente 7 símbolos: NA MOSCA! — aplique o efeito de todas as cartas (barras brancas).',
      'Após resolver o ataque, descarte as cartas reveladas. Se o baralho acabar, embaralhe o descarte para formar um novo. Ao fim do turno, embaralhe todo o descarte de volta ao baralho.',
    ],
    tips: [
      'Parar cedo é seguro; buscar o "NA MOSCA" (exatamente 7) é arriscado mas potencialmente devastador.',
      'Cada carta revelada mostra símbolos — conte-os mentalmente para decidir quando parar.',
    ],
  },
]

export const advancedRules = [
  {
    category: 'Sombra e Luz',
    icon: '🌗',
    items: [
      { title: 'Zonas de Sombra', text: 'Zonas de arte escura. Miniaturas nelas estão "na Sombra". Heróis que atacam na Sombra adicionam o Dado da Sombra (roxo) ao acervo e podem ativar suas Habilidades Sombrias com o resultado ☾.' },
      { title: 'Zonas de Luz', text: 'Qualquer Zona que não for de Sombra. Alguns talentos e habilidades só funcionam na Luz.' },
      { title: 'Por que isso importa?', text: 'Mais cedo ou mais tarde, mesmo os Portadores da Luz terão que se esconder nas sombras para um jogo letal de esconde-esconde com seus oponentes.' },
    ],
  },
  {
    category: 'Nível da Masmorra',
    icon: '🏰',
    items: [
      { title: 'Como é definido', text: 'O nível da Masmorra é igual ao nível do herói de nível mais alto. Ex.: três heróis nível 2 e um nível 3 → Masmorra nível 3.' },
      { title: 'O que influencia', text: 'Quais Cartas de Turba, Monstro Vagante e Item de Turba aparecem. Inimigos e itens ficam mais fortes conforme o nível sobe.' },
    ],
  },
  {
    category: 'Chefes',
    icon: '👑',
    items: [
      { title: 'Quem são', text: 'Inimigos únicos com regras próprias, geralmente ligados ao objetivo da Missão. Não se movem nem são ativados até a Luta de Chefe começar.' },
      { title: 'Início da Luta de Chefe', text: 'Todos os heróis vão para a Câmara do Chefe, recuperam toda Vida e Mana, realizam uma Fase de Subir de Nível, e todas as outras peças são removidas. O Indicador de Escuridão é substituído pelo Indicador de Chefe.' },
      { title: 'Durante a luta', text: 'A Fase dos Inimigos do Chefe acontece após o turno de CADA herói. Para cada ação do Chefe, role os Dados de Ativação e resolva a Habilidade Especial correspondente à quantidade exata de 6s. Na Fase da Escuridão, avance o Indicador de Chefe (que geralmente o deixa mais forte).' },
    ],
  },
  {
    category: 'Marcadores de Condição',
    icon: '🔥',
    items: [
      { title: '🔥 Fogo', text: 'Quando a miniatura com Fogo é ativada, remova 1 marcador e role 1 dado: sofre 1 Dano para cada resultado de dano. Repita até não haver mais marcadores. O dano de todas as rolagens é sofrido de uma vez.' },
      { title: '🧊 Gelo', text: 'Se um herói ou Turba com Gelo for realizar uma ação, perde 1 marcador de Gelo em vez de realizar a ação. Monstros Vagantes com 2+ Gelo perdem toda a ativação (removem 2). Chefes removem todo o Gelo sem efeito ao serem ativados.' },
    ],
  },
  {
    category: 'Marcadores e Zonas Especiais',
    icon: '🕳️',
    items: [
      { title: 'Armadilha de Espinhos', text: 'Colocada virada para baixo. Ao entrar na Zona, vire o marcador e sofra o Dano indicado (se houver). Remova após revelar.' },
      { title: 'Armadilha de Urso', text: 'Ao entrar na Zona, vire e sofra o Dano indicado; pode trazer a instrução "Perca 1 ação" (encerra a Ação de Mover atual e perde 1 ação no turno). Remova após revelar.' },
      { title: 'Pilares', text: 'Não bloqueiam o Campo de Visão, mas prejudicam Ataques Mágicos e À Distância: se o ataque tem como alvo ou atravessar uma Zona com Pilar, role 1 dado a menos.' },
      { title: 'Fonte', text: 'Interaja (1 PM) para virar o marcador e curar a Vida no valor indicado. Remova após revelar.' },
      { title: 'Baús', text: 'Baú Normal: interaja (1 PM) para ganhar 2 itens da raridade indicada. Baú Superior: 3 itens. Remova após revelar.' },
      { title: 'Forja', text: 'Interaja (1 PM) para descartar 3 Cartas de Item e comprar 1 carta de 1 raridade acima da mais baixa descartada (Comum > Raro > Épico). Itens Iniciais e Consumíveis contam como Comuns.' },
      { title: 'Pontes', text: 'Funcionam como uma Zona adicional adjacente à peça. São Zonas de Sombra e contam como peça separada.' },
      { title: 'Abismo', text: 'Zonas sem chão: intransponíveis — nem heróis nem inimigos podem entrar nelas.' },
    ],
  },
  {
    category: 'Derrubado e Portadores da Vida',
    icon: '💀',
    items: [
      { title: 'Ficar derrubado', text: 'Quando um herói fica sem Marcadores de Vida, ele é derrubado: deite a miniatura e descarte todos os Marcadores de Condição. Heróis derrubados não realizam ações nem podem ser alvos.' },
      { title: 'Reerguer', text: 'No início de cada rodada, gaste 1 Marcador de Portador da Vida (vire para o lado cinza) para reerguer o herói com 3 Vidas e a Mana que tinha. Não custa ação.' },
      { title: 'Derrota', text: 'Se não houver mais Marcadores de Portador da Vida quando precisar gastar um, a Missão acaba em derrota imediatamente.' },
      { title: 'Bônus cumulativo', text: 'Depois que um Portador da Vida é gasto, todos os heróis recebem seu efeito de COMBATE (dado de ataque extra) até o fim do jogo — cumulativo.' },
      { title: 'Quantidade inicial', text: '1-2 heróis: 1 marcador · 3-4 heróis: 2 marcadores · 5-6 heróis: 3 marcadores.' },
    ],
  },
  {
    category: 'Modo Solo e Desafio Infernal',
    icon: '🧍',
    items: [
      { title: 'Modo Solo', text: 'Escolha 1 herói, mas siga todas as outras regras como se houvesse 2 heróis (Vida de Monstros Vagantes, número de Servos das Turbas etc.). O herói tem 4 ações por turno em vez de 3. O Ladino compra 4 marcadores por rodada.' },
      { title: 'Desafio Infernal', text: 'Para aumentar a dificuldade de qualquer Missão, reduza em 1 o número de Marcadores de Portador da Vida.' },
      { title: 'Resolver empates', text: 'Quando houver mais de uma opção válida para um efeito, os jogadores escolhem qual resolver (a menos que o jogo indique o contrário).' },
    ],
  },
]

export interface Mission {
  id: number
  name: string
  subtitle: string
  pieces: string
  icon: string
  difficulty: number
  intro: string
  objectives: string[]
  rules: { title: string; text: string }[]
  boss?: string
}

export const missions: Mission[] = [
  {
    id: 0,
    name: 'Tutorial',
    subtitle: 'Boas-vindas a Massive Darkness 2!',
    pieces: 'A1A, A4A',
    icon: '🎓',
    difficulty: 1,
    intro: 'Esta Missão permite que os novatos tenham uma noção da Escuridão que está por vir. Perfeita para a primeira partida.',
    objectives: [
      '1º — Pergaminho de Ritual: obtenha o Pergaminho (qualquer herói na Zona do marcador colorido gasta 1 PM para pegá-lo; todos ganham 5 EXP).',
      '2º — Feche a Fissura: com o Pergaminho, qualquer herói na Zona do marcador cinza gasta 1 ação para destruir a Fissura.',
    ],
    rules: [
      { title: 'Fluxo de aprendizado', text: 'Use esta missão para praticar: movimento, abertura de portas, revelação de Câmaras, combate básico e interação com objetivos.' },
    ],
  },
  {
    id: 1,
    name: 'Estrada para o Inferno',
    subtitle: 'Levem a batalha até eles desta vez.',
    pieces: 'A1A, A3A, A5A',
    icon: '🛤️',
    difficulty: 1,
    intro: 'A proliferação de portais na região de Crondar é indício de algum sacrifício horrendo. O lugar pode indicar o caminho para o Reino Infernal. Por mais louco que pareça, vamos levar a batalha até eles.',
    objectives: [
      '1º — Abra o Portão: pressione ambos os botões (Marcadores de Objetivo; gastar 1 PM para interagir; o herói ganha 3 EXP).',
      '2º — Entre no Inferno: qualquer herói na Zona do altar (marcador cinza) gasta 1 PM para sair. Vitória quando todos tiverem saído.',
    ],
    rules: [
      { title: 'O Portão', text: 'Porta com contorno branco por onde criaturas da Escuridão passam livremente. Não pode ser aberta por meios convencionais — apenas ativando os dois botões. Bloqueia o Campo de Visão.' },
      { title: 'Revelação Infernal', text: 'Assim que os dois Marcadores de Objetivo forem removidos, o Portão se abre: vire o marcador de porta de contorno branco e revele a Câmara normalmente.' },
    ],
  },
  {
    id: 2,
    name: 'A Passagem',
    subtitle: 'Protejam a vida do Invocador.',
    pieces: 'A2A, A4A, A5A',
    icon: '🧙',
    difficulty: 2,
    intro: 'O portal secreto não levou os heróis diretamente ao Reino Infernal. Um invocador oferece levá-los até a câmara ritualística e usar a energia do portal para mandá-los ao destino final. Tudo o que precisam fazer é proteger a vida do invocador no caminho.',
    objectives: [
      '1º — Proteja o Invocador: mantenha-o vivo até ele chegar à Fissura.',
      '2º — Entre no Inferno: após o Invocador canalizar a Fissura, qualquer herói na Zona da Fissura gasta 1 PM para sair. Vitória quando todos entrarem.',
    ],
    rules: [
      { title: 'O Invocador', text: 'Use uma miniatura de herói não utilizada (sem base). Vida 8, Defesa 2. Conta como herói para ser alvo, mas não realiza ações nem tem itens.' },
      { title: 'Movimento do Invocador', text: 'A partir da 2ª rodada, no início de cada Fase dos Heróis, move 2 Zonas na direção da porta de contorno branco (caminho mais curto). Não abre portas nem sai de Zonas com inimigos. Se alcançar a porta fechada, abre-a imediatamente e revela a Câmara.' },
    ],
  },
  {
    id: 3,
    name: 'O Artefato Demoníaco',
    subtitle: 'Poder incalculável, risco de corrupção.',
    pieces: 'A1B, A3B, A5B, A7B',
    icon: '🔮',
    difficulty: 2,
    intro: 'O Reino Infernal é cheio de artefatos ocultos ricos em poderes sombrios. O portador dessas relíquias dominará poderes demoníacos incalculáveis, mas correrá o risco de se transformar lentamente em um demônio!',
    objectives: [
      '1º — Obtenha os Fragmentos: colete todos os 3 Fragmentos na Masmorra (marcadores coloridos; quem coleta ganha 5 EXP).',
      '2º — Forje com Fogo do Inferno: com todos os Fragmentos e todos os portadores na Zona da Forja Demoníaca (marcador cinza), qualquer herói na Zona gasta 1 ação para forjar o Artefato.',
    ],
    rules: [
      { title: 'Exploração rica', text: 'Esta Missão tem baús, baú superior, fonte, 2 forjas, armadilhas e portais — excelente para praticar interação com objetos e a Forja.' },
    ],
  },
  {
    id: 4,
    name: 'A Espada Amaldiçoada',
    subtitle: 'Quem ficar com a espada por muito tempo sucumbirá!',
    pieces: 'A1B, A2B, A5B, A6A',
    icon: '🗡️',
    difficulty: 3,
    intro: 'Destruir os Cristais do Pecado enfraquecerá a conexão entre o Reino Infernal e o mundo de vocês. Somente um artefato é capaz de lhes causar dano — e o objeto é amaldiçoado.',
    objectives: [
      'Destrua os Cristais do Pecado: o portador da Espada Amaldiçoada, na mesma Zona de um Marcador de Objetivo, gasta 1 ação para destruir um Cristal (5 EXP). Vitória ao remover todos os 5.',
      'Divida o Fardo: não deixe a Espada Amaldiçoada derrotar nenhum herói.',
    ],
    rules: [
      { title: 'A Espada Amaldiçoada', text: 'Durante a preparação, procure a Espada Grandalhona no baralho de Tesouros Comuns: ela será a Espada Amaldiçoada, arma inicial de um herói escolhido. Não pode ser guardada no Inventário.' },
      { title: 'O peso da maldição', text: 'O portador sofre Dano no início de cada Fase dos Heróis: 1ª rodada consecutiva = 1 Dano · 2ª = 2 · 3ª = 3 · 4ª = DERROTA (a alma se perde para a Escuridão). Use Marcadores de Corrupção para registrar. Ao passar a espada para outro herói (Ação de Trocar), zere a contagem.' },
    ],
  },
  {
    id: 5,
    name: 'Labirinto Infernal',
    subtitle: 'Nada no Inferno é o que parece...',
    pieces: 'A3B, A4B, A5B, A6A',
    icon: '🌀',
    difficulty: 3,
    intro: 'Reza a lenda que as Quatro Bestas Infernais vagam por um canto obscuro do Reino Infernal. Quem derrotar todas as quatro receberia um poder supremo. Mas nós estamos no Inferno, e nada é o que parece...',
    objectives: [
      'Mate as Bestas Vagantes: elimine os 4 Monstros Vagantes Especiais.',
    ],
    rules: [
      { title: 'As Bestas Vagantes', text: 'Coloque 1 Marcador de Corrupção em cada uma das 4 Zonas indicadas. Toda vez que uma Câmara com Corrupção for revelada, faça aparecer um Monstro Vagante na Zona indicada — uma das Bestas.' },
      { title: 'O Labirinto', text: 'As peças não são conectadas: só se acessam por passagens mágicas (Marcadores de Objetivo). Gaste 1 PM em uma Zona com marcador para mover para qualquer outra Zona com marcador.' },
      { title: 'Monstros e Magia', text: 'Inimigos também usam as passagens: na Fase dos Inimigos, se não houver heróis em uma peça, todos os inimigos nela se movem na direção da Zona com marcador mais próxima. Zonas com marcadores contam como adjacentes para inimigos (mas não concedem Campo de Visão).' },
    ],
  },
  {
    id: 6,
    name: 'A Fera do Terror',
    subtitle: 'Nem todo método mortal é capaz de matá-la.',
    pieces: 'A1B, A4B, A5B, A7B',
    icon: '🦁',
    difficulty: 3,
    intro: 'Diz a lenda que existe uma Grande Fera vagando pelos recônditos do Inferno, e que nenhum método mortal é capaz de matá-la. Por sorte, existem áreas desse domínio em que a Fera evita entrar. Ao investigarmos, descobrimos penas de anjo espalhadas por todos esses lugares!',
    objectives: [
      'Derrote a Fera: use as Penas de Anjo para deixar a Fera vulnerável. Então, mate-a.',
    ],
    rules: [
      { title: 'A Fera', text: 'Durante a preparação, faça aparecer um Monstro Vagante aleatório de nível 5 na Zona indicada. Ela é ativada normalmente, mas é INVULNERÁVEL: não pode ser alvo de ataques, talentos, habilidades ou Dano.' },
      { title: 'Penas de Anjo', text: 'Marcadores de Objetivo. Gaste 1 PM para pegá-las (pode carregar várias). Um herói com Pena na Zona da Fera gasta 1 PM para colocar a Pena nela — enquanto houver uma Pena, a Fera fica vulnerável. No início de cada rodada, remova todas as Penas: ela volta a ser invulnerável.' },
    ],
  },
  {
    id: 7,
    name: 'A Libertação de Miguel',
    subtitle: 'Libertá-lo sem se tornarem as próximas vítimas!',
    pieces: 'A2B, A4B, A8A',
    icon: '😇',
    difficulty: 4,
    intro: 'Quando a Escuridão ressurgiu, o Arcanjo Miguel marchou para o Inferno para cortar o mal pela raiz. Infelizmente, ficou preso em um Inferno que ele mesmo criou. Lá, vê tudo e todos como ameaça, enfrentando uma onda infinita de inimigos pelo resto da eternidade.',
    objectives: [
      '1º — Acesse a Câmara Corrompida: rompa todos os Selos de Corrupção da Masmorra (1 ação na Zona do selo; cada herói ganha 5 EXP por selo rompido).',
      '2º — Liberte Miguel: derrote o Arcanjo Miguel na Luta de Chefe.',
    ],
    rules: [
      { title: 'A Câmara Corrompida', text: 'Peça 8A (Câmara do Chefe), acessível só pela porta de contorno branco, que só abre quando todos os Selos forem rompidos. Não revele Carta de Porta. A Luta de Chefe começa quando um herói entrar.' },
      { title: 'Luta de Chefe do Arcanjo Miguel', text: 'Para cada herói, coloque 2 Marcadores de Corrupção nas Zonas de Pedra de Corrupção (distribua uniformemente). Miguel é INVULNERÁVEL enquanto houver Corrupção na peça. Remover Corrupção (1 ação) exige rolar 1 dado: resultados podem causar Dano e/ou adicionar Corrupção ao seu tabuleiro. Se algum efeito adicionar Corrupção à peça, Miguel volta a ser invulnerável.' },
    ],
    boss: 'Arcanjo Miguel',
  },
  {
    id: 8,
    name: 'Colecionador de Almas',
    subtitle: 'Uma oferenda de Almas para desarmar a Barreira.',
    pieces: 'A2B, A3B, A5B, A6B',
    icon: '👻',
    difficulty: 3,
    intro: 'Os portões que dão no Vale das Almas estão bloqueados por uma Barreira Demoníaca. Para passar, a Barreira deve ser desarmada com uma oferenda de Almas. Capturar algo tão efêmero quanto uma alma é uma tarefa complicada...',
    objectives: [
      '1º — Colete as Almas: 10 Almas por herói.',
      '2º — Entre no Vale das Almas: com 10 Almas cada, saia pelo Portão (1 PM na Zona do Portão). Vitória quando todos saírem.',
    ],
    rules: [
      { title: 'Como coletar Almas', text: '1 Alma por Servo ou Líder morto · 3 Almas por Monstro Vagante eliminado · 5 Almas por Prisão D\'Alma (Marcador de Objetivo) destruída. Use Marcadores de Vida na Zona do Portão para registrar o total do grupo.' },
      { title: 'Prisões D\'Alma', text: 'Marcadores de Objetivo coloridos. Gaste 1 ação na Zona para destruí-la: o herói ganha 5 EXP e o grupo coleta 5 Almas.' },
    ],
  },
  {
    id: 9,
    name: "As Chaves D'Alma",
    subtitle: 'A própria Morte é a responsável. Mas pode a Morte ser morta?',
    pieces: 'A6B, A7A, A8B',
    icon: '🗝️',
    difficulty: 4,
    intro: 'Parece que a própria Morte é a responsável por esta nova Escuridão. Mas será que a Morte pode ser morta? Só existe uma forma de descobrir.',
    objectives: [
      "1º — Colete as Chaves D'Alma: pegue as 3 Chaves (1 ação na Zona; cada herói ganha 8 EXP) ANTES que desapareçam.",
      '2º — Derrote o Ceifador: mate o Ceifador na Luta de Chefe.',
    ],
    rules: [
      { title: 'O Tempo Está Passando', text: 'Coloque Marcadores de Tempo em cada Marcador de Objetivo conforme o mapa. Em cada Fase da Escuridão, remova 1 Marcador de Tempo de cada objetivo. Se um objetivo ficar sem marcadores, a Chave desaparece e a Missão acaba em DERROTA.' },
      { title: 'Planos Etéreos', text: 'Inimigos movem-se livremente por portas mesmo fechadas (portas fechadas ainda bloqueiam o Campo de Visão).' },
      { title: 'Luta de Chefe do Ceifador', text: 'Câmara do Tempo (peça 8B). Coloque 2 Marcadores de Tempo em cada Zona de Ampulheta. Heróis na Zona de Ampulheta podem gastar 1 ação para adicionar 1 Marcador de Tempo. As habilidades do Ceifador removem Tempo: se precisar remover de uma Ampulheta vazia, DERROTA.' },
    ],
    boss: 'O Ceifador',
  },
  {
    id: 10,
    name: 'Fuga do Inferno',
    subtitle: 'Perdidos e separados. Encontrem-se e derrotem o Monstro!',
    pieces: 'A2B, A3A, A5A, A6A, A7A',
    icon: '🏃',
    difficulty: 4,
    intro: 'Alguma coisa deu errado naquele último portal! Estamos perdidos e separados uns dos outros. Há um Monstro Vagante vigiando a única saída e não podemos arriscar permitir que ele nos siga até o Reino Primário. Temos que nos encontrar e dar um fim no Monstro para voltarmos para casa!',
    objectives: [
      '1º — A Reunião: todos os heróis devem chegar à peça 5A.',
      '2º — Derrote o Monstro: elimine o Monstro Vagante Final.',
    ],
    rules: [
      { title: 'Separados', text: 'Os heróis começam em Zonas Iniciais diferentes. Para todos os fins desta Missão, considere que há apenas 2 heróis jogando (Turbas com 2 Servos, Vida de Monstros como 2 heróis) — EXCETO no Monstro Vagante Final, que tem Vida equivalente ao número real de heróis.' },
      { title: 'Portais Dimensionais', text: 'A peça central 5A só é acessada por Portais Dimensionais (portas de contorno branco trancadas). Um portal abre quando sua peça correspondente fica sem inimigos e com todas as Câmaras reveladas. Ao abrir um, o herói pode mover-se por todos os outros portais fechados sem abri-los.' },
      { title: 'Interferência Demoníaca', text: 'Quando todas as 5 portas da peça 5A forem abertas, faça aparecer um Monstro Vagante de nível 5 na Zona central, com uma arma de Item de Turba de nível 5 do mesmo tipo de ataque anexada a ele.' },
    ],
    boss: 'Monstro Vagante Final',
  },
]

export const setupSteps = [
  {
    step: 1,
    title: 'Heróis e tabuleiros',
    items: [
      'Cada jogador escolhe um herói e pega a Carta de Herói e a miniatura correspondentes.',
      'Pegue um Tabuleiro de Herói e coloque a Carta de Herói no espaço correspondente.',
      'Encaixe a miniatura em uma base de plástico da cor escolhida.',
      'Coloque um Painel de Nível no espaço de nível do tabuleiro.',
      'Insira um pino de cor no espaço "0" do indicador de experiência e o pino restante no espaço "1" do indicador de nível.',
      'Pegue 1 Marcador de Tesouro Raro e 3 Épicos e coloque-os ao lado do Painel de Nível.',
      'Pegue um Marcador de Ativação com o lado azul virado para cima.',
      'Pegue Marcadores de Mana e Vida na quantidade indicada na Carta de Herói.',
      'Reúna os componentes específicos da classe do herói (ver seção Classes).',
    ],
  },
  {
    step: 2,
    title: 'Talentos iniciais',
    items: [
      'Cada jogador escolhe uma Carta de Talento de nível 1 da sua classe e a coloca no local adequado.',
      'As outras Cartas de Talento ficam reservadas para futuras Fases de Subir de Nível.',
    ],
  },
  {
    step: 3,
    title: 'Itens iniciais',
    items: [
      'Coloque todas as Cartas de Item Inicial viradas para cima na mesa.',
      'Cada herói escolhe 1 arma inicial (Espada Enferrujada, Machado Rudimentar, Arco Curto, Cajado de Madeira, Adaga, Varinha das Cinzas, Lança Tribal ou Ocarina Mágica).',
      'Cada herói pega também 1 Armadura de Couro Surrada e 1 Poção (de Vida ou Mana).',
      'Equipe a arma e a armadura nos espaços adequadas do Tabuleiro de Herói; a Poção fica ao lado do tabuleiro.',
      'Devolva as Cartas de Item Inicial restantes para a caixa.',
    ],
    note: 'A Armadura de Couro Surrada tem um lado especial para partidas com 5-6 heróis.',
  },
  {
    step: 4,
    title: 'Marcadores de Portador da Vida',
    items: [
      'Pegue Marcadores de Portador da Vida conforme o número de heróis, com o lado azul virado para cima:',
      '1 ou 2 heróis → 1 marcador · 3 ou 4 heróis → 2 marcadores · 5 ou 6 heróis → 3 marcadores.',
      'Devolva os restantes para a caixa.',
    ],
  },
  {
    step: 5,
    title: 'Organize os baralhos',
    items: [
      'Separe e embaralhe as Cartas de Turba pelo verso.',
      'Separe e embaralhe as Cartas de Monstro Vagante pelo verso.',
      'Separe e embaralhe as Cartas de Item pelo verso.',
      'Separe e embaralhe as Cartas de Item de Turba pelo verso.',
      'Embaralhe as Cartas de Porta em um baralho virado para baixo.',
      'Coloque todas as miniaturas de inimigo ao lado da área de jogo.',
    ],
  },
  {
    step: 6,
    title: 'Monte a Masmorra da Missão',
    items: [
      'Juntos, escolham uma Missão (veja a seção Missões).',
      'Organize as peças da Missão conforme suas instruções, formando a Masmorra.',
      'Coloque portas e outros marcadores conforme a Missão.',
      'Marcadores de Espólios por Zona indicada: 1-2 heróis → 1 · 3-4 heróis → 2 · 5-6 heróis → 3.',
      'Marcadores de Armadilha, Baú e Fonte são colocados virados para baixo (não olhe o efeito).',
      'Coloque Marcadores de Portal conforme a Missão e o número de heróis.',
    ],
  },
  {
    step: 7,
    title: 'Inimigos iniciais',
    items: [
      'Para cada marcador de Aparecimento no mapa, compre uma carta do baralho de Turba de níveis 1-2.',
      'Coloque as miniaturas: 1 Líder + um número de Servos equivalente ao número de heróis.',
      'Para cada Turba, compre 1 carta do baralho de Itens de Turba de níveis 1-2 e coloque-a embaixo da carta (mostrando só a parte inferior).',
      'Compre 1 Marcador de Tesouro da bolsa e coloque-o em cada Carta de Turba revelada.',
    ],
  },
  {
    step: 8,
    title: 'Posicione os heróis',
    items: [
      'Coloque todas as miniaturas de herói na Zona Inicial dos Heróis indicada na Missão.',
    ],
  },
  {
    step: 9,
    title: 'Reservas e dados',
    items: [
      'Crie uma reserva de Marcadores de Vida, Mana, Fogo e Gelo.',
      'Pegue todos os dados e coloque-os ao alcance de todos.',
    ],
  },
  {
    step: 10,
    title: 'Bolsa de Tesouros e Indicador de Escuridão',
    items: [
      'Coloque na Bolsa de Tesouros todos os Marcadores de Tesouro Comuns e 5 Raros (conforme indicados na preparação) e embaralhe. Reserve os restantes em um estoque.',
      'Coloque o Indicador de Escuridão ao lado da Masmorra com o lado de 9 espaços para cima e o Marcador de Escuridão no 1º espaço.',
      'Pronto — que comecem os jogos! A Escuridão os aguarda. 🌑',
    ],
  },
]

export interface QuizQuestion {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
  category: string
}

export const quizQuestions: QuizQuestion[] = [
  {
    category: 'Estrutura do jogo',
    question: 'Quantas fases compõem cada rodada de Massive Darkness 2: Hellscape?',
    options: ['2 fases', '3 fases', '4 fases', '5 fases'],
    correctIndex: 2,
    explanation: 'Cada rodada tem 4 fases: Fase dos Heróis, Fase dos Inimigos, Fase de Subir de Nível e Fase da Escuridão.',
  },
  {
    category: 'Estrutura do jogo',
    question: 'Quantas ações um herói realiza em seu turno (exceto no Modo Solo)?',
    options: ['2 ações', '3 ações', '4 ações', 'Depende da classe'],
    correctIndex: 1,
    explanation: 'Cada herói ativado realiza 3 ações em qualquer combinação. No Modo Solo, o herói único realiza 4 ações.',
  },
  {
    category: 'Ações',
    question: 'Quantos Pontos de Movimento (PM) um herói ganha ao realizar uma Ação de Mover?',
    options: ['1 PM', '2 PM', '3 PM', '4 PM'],
    correctIndex: 1,
    explanation: 'A Ação de Mover concede 2 PM. Cada PM serve para mover para Zona adjacente, abrir porta ou interagir com objeto. PMs não usados são perdidos.',
  },
  {
    category: 'Ações',
    question: 'O que acontece quando um herói sai de uma Zona onde há inimigos?',
    options: [
      'Nada acontece',
      'Ele sofre Dano de Reação: 1 de Dano por miniatura de inimigo na Zona',
      'Os inimigos são ativados imediatamente',
      'Ele perde sua próxima ação',
    ],
    correctIndex: 1,
    explanation: 'Sair de uma Zona com inimigos causa Dano de Reação: 1 de Dano por cada miniatura de inimigo presente na Zona.',
  },
  {
    category: 'Combate',
    question: 'Quais são os 3 tipos de ataque do jogo?',
    options: [
      'Corpo a Corpo, Mágico e À Distância',
      'Físico, Elemental e Sagrado',
      'Rápido, Forte e Preciso',
      'Corpo a Corpo, à Distância e em Área',
    ],
    correctIndex: 0,
    explanation: 'Corpo a Corpo (mesma Zona), Mágico (mesma Zona ou 1 Zona de distância com CdV) e À Distância (1+ Zonas de distância com CdV, nunca na mesma Zona).',
  },
  {
    category: 'Combate',
    question: 'Quando o Dado da Sombra (roxo) é adicionado ao acervo de dados?',
    options: [
      'Sempre que o herói ataca',
      'Quando o herói ataca estando em uma Zona de Sombra',
      'Quando o inimigo está na Sombra',
      'Apenas contra Chefes',
    ],
    correctIndex: 1,
    explanation: 'O Dado da Sombra só é rolado por heróis que atacam de uma Zona de Sombra. O resultado ☾ ativa a Habilidade Sombria do herói.',
  },
  {
    category: 'Combate',
    question: 'Ao atacar uma Turba, como o Dano é atribuído?',
    options: [
      'Todo o Dano vai para o Líder',
      'O Dano se divide igualmente entre as miniaturas',
      'Os Servos protegem o Líder: só depois de todos os Servos morrerem o Líder pode sofrer Dano',
      'Cada Servo absorve 1 de Dano e o resto vai para o Líder',
    ],
    correctIndex: 2,
    explanation: 'Os Servos sempre protegem seu Líder. O Dano mata uma miniatura por vez (e o excedente continua na próxima), mas o Líder só pode sofrer Dano depois que todos os Servos tiverem sido mortos.',
  },
  {
    category: 'Combate',
    question: 'O que o resultado 💀 nos Dados de Inimigo significa?',
    options: [
      'O inimigo morre',
      'Causa 1 de Dano ao herói atacante ou defensor, que não pode ser bloqueado',
      'Ativa a habilidade especial do inimigo',
      'Anula a rolagem',
    ],
    correctIndex: 1,
    explanation: 'Cada 💀 sempre causa 1 de Dano ao herói atacante ou defensor e não pode ser bloqueado. Heróis sempre sofrem Dano de 💀, mesmo sem alcance do inimigo.',
  },
  {
    category: 'Progressão',
    question: 'Quantos EXP são necessários para subir do nível 1 para o nível 2?',
    options: ['3 EXP', '5 EXP', '10 EXP', '12 EXP'],
    correctIndex: 1,
    explanation: 'A progressão de custos é: 1→2 = 5 EXP · 2→3 = 10 EXP · 3→4 = 12 EXP · 4→5 = 18 EXP.',
  },
  {
    category: 'Progressão',
    question: 'Subir de nível na Fase de Subir de Nível é...',
    options: [
      'Opcional, se o jogador quiser',
      'Obrigatório, se o herói tiver EXP suficiente',
      'Possível apenas uma vez por Missão',
      'Automático, sem gastar EXP',
    ],
    correctIndex: 1,
    explanation: 'Subir de nível NÃO é opcional: se o herói puder subir, ele DEVE fazê-lo, gastando a EXP necessária.',
  },
  {
    category: 'Progressão',
    question: 'Como o nível da Masmorra é determinado?',
    options: [
      'Pela rodada atual do jogo',
      'É sempre 1 no início e sobe a cada 3 rodadas',
      'É igual ao nível do herói de nível mais alto',
      'É definido pela Missão e não muda',
    ],
    correctIndex: 2,
    explanation: 'O nível da Masmorra é igual ao nível do herói de nível mais alto em jogo. Ele influencia quais inimigos e itens aparecem.',
  },
  {
    category: 'Inimigos',
    question: 'Quantas ações uma Turba realiza quando ativada?',
    options: ['1 ação', '2 ações', '3 ações', '1 ação por Servo'],
    correctIndex: 1,
    explanation: 'Toda Turba ativada realiza 2 ações: ataca um alvo ao alcance, se possível; senão, move 1 Zona em direção ao herói mais próximo.',
  },
  {
    category: 'Inimigos',
    question: 'Como um Monstro Vagante é ativado?',
    options: [
      'Sempre como uma Turba, com 2 ações',
      'Segue as condições de sua carta: a primeira condição atendida é resolvida e encerra a ativação; se nenhuma se aplicar, age como Turba',
      'Ele não é ativado nunca',
      ' Somente na Fase da Escuridão',
    ],
    correctIndex: 1,
    explanation: 'Monstros Vagantes verificam as condições listadas na carta em ordem. A primeira atendida é resolvida e encerra a ativação. Se nenhuma for atendida, age como uma Turba normal (2 ações).',
  },
  {
    category: 'Regras gerais',
    question: 'O que acontece quando um herói fica sem Marcadores de Vida?',
    options: [
      'Ele morre e sai do jogo',
      'Ele é derrubado e pode ser reerguido gastando um Marcador de Portador da Vida no início da próxima rodada',
      'Ele volta imediatamente com 1 de Vida',
      'A Missão termina em derrota na hora',
    ],
    correctIndex: 1,
    explanation: 'O herói é derrubado. No início de cada rodada, os jogadores podem gastar 1 Marcador de Portador da Vida para reerguê-lo com 3 Vidas. Se não houver marcadores disponíveis, a Missão termina em derrota.',
  },
  {
    category: 'Regras gerais',
    question: 'Como funciona a ação de Recuperar?',
    options: [
      'Recupera toda a Vida e Mana',
      'Ganha até 2 Vidas ou Manas em qualquer combinação',
      'Ganha 1 Vida e 1 Mana',
      'Remove todos os Marcadores de Condição',
    ],
    correctIndex: 1,
    explanation: 'A Ação de Se Recuperar concede até 2 Vidas ou Manas em qualquer combinação: 2 Vidas, 2 Manas ou 1 de cada — respeitando os limites máximos.',
  },
  {
    category: 'Regras gerais',
    question: 'No Modo Solo, como as regras se adaptam?',
    options: [
      'O herói tem 2 ações e os inimigos são mais fracos',
      'Joga-se com 1 herói, mas com regras de 2 heróis, e o herói tem 4 ações por turno',
      'O jogador controla 2 heróis normalmente',
      'Não existe Modo Solo',
    ],
    correctIndex: 1,
    explanation: 'No Modo Solo você escolhe 1 herói mas segue as regras como se houvesse 2 (Servos, Vida de Monstros etc.), e o herói realiza 4 ações por turno em vez de 3.',
  },
  {
    category: 'Missões',
    question: 'Qual é a condição de vitória em uma Missão?',
    options: [
      'Matar todos os inimigos da Masmorra',
      'Sobreviver por 10 rodadas',
      'Concluir o objetivo descrito na Missão — o jogo termina imediatamente e todos vencem',
      'Coletar todos os Tesouros',
    ],
    correctIndex: 2,
    explanation: 'Para vencer, os jogadores devem concluir o objetivo descrito na Missão. Quando a condição de vitória é satisfeita, o jogo termina imediatamente e todos vencem.',
  },
  {
    category: 'Itens',
    question: 'Quais são os 3 níveis de raridade de Tesouro?',
    options: [
      'Fraco, Médio e Forte',
      'Comum, Raro e Épico',
      'Prata, Ouro e Diamante',
      'Menor, Maior e Supremo',
    ],
    correctIndex: 1,
    explanation: 'Tesouros Comuns (verde), Raros (azul) e Épicos (roxo). Ao coletar um Marcador de Tesouro, compra-se uma carta do baralho de itens correspondente.',
  },
  {
    category: 'Itens',
    question: 'Como a Forja funciona?',
    options: [
      'Descarta 2 itens para comprar 1 do mesmo nível',
      'Descarta 3 Cartas de Item e compra 1 carta de 1 raridade acima da mais baixa descartada',
      'Transforma qualquer item em Épico',
      'Repara armas quebradas',
    ],
    correctIndex: 1,
    explanation: 'Na Forja, descarte 3 Cartas de Item e compre 1 carta de 1 raridade acima da mais baixa entre as descartadas (Comum > Raro > Épico). Itens Iniciais e Consumíveis contam como Comuns.',
  },
  {
    category: 'Classes',
    question: 'Como o Berserker ganha Fúria?',
    options: [
      'Ganhando 1 de Fúria por rodada',
      'Movendo Marcadores de Vida perdidos para a Reserva de Fúria sempre que sofre Dano',
      'Matando inimigos',
      'Gastando Mana',
    ],
    correctIndex: 1,
    explanation: 'Toda vez que o Berserker sofre Dano, pode mover os Marcadores de Vida perdidos para a Reserva de Fúria (máx. 7). A Fúria paga habilidades e trocas de postura.',
  },
]

export const glossaryTerms = [
  { term: 'Adjacente', def: 'Duas Zonas são adjacentes se forem perpendiculares uma à outra e não forem separadas por paredes ou portas fechadas. Nunca na diagonal.' },
  { term: 'Acervo de Dados', def: 'O conjunto de todos os dados rolados em um combate: dados de ataque do atacante, defesa do defensor, Dado da Sombra (se aplicável), Dados de Inimigo e bônus.' },
  { term: 'Câmara', def: 'Grupo de Zonas cercado de paredes em uma peça (geralmente 2-3 Zonas). Entrada apenas pelas portas com Marcadores de Porta. Revelada quando um herói abre sua porta pela primeira vez.' },
  { term: 'Campo de Visão (CdV)', def: 'O defensor só está no CdV do atacante se não houver paredes ou portas fechadas em linha reta entre os dois. Heróis e inimigos não bloqueiam o CdV.' },
  { term: 'Chefe', def: 'Inimigo único com regras próprias, geralmente ligado ao objetivo da Missão. Só age na Luta de Chefe, com Indicador de Chefe próprio.' },
  { term: 'Consumível', def: 'Item de carta cinza (ex.: poções). Não ocupa espaço de item, pode ser usado a qualquer momento (inclusive na Fase dos Inimigos) e é descartado após o uso.' },
  { term: 'Dano de Reação', def: '1 de Dano por miniatura de inimigo na Zona, sofrido quando um herói sai de uma Zona ocupada por inimigos.' },
  { term: 'Derrubado', def: 'Herói sem Marcadores de Vida. Não age nem pode ser alvo. Reergue no início da rodada gastando 1 Marcador de Portador da Vida (volta com 3 Vidas).' },
  { term: 'EXP (Experiência)', def: 'Ganha matando inimigos e concluindo objetivos. Gasta na Fase de Subir de Nível. 1 EXP por miniatura morta; +2 para todos ao matar Líder de Turba; +4 para todos ao matar Monstro Vagante.' },
  { term: 'Fase da Escuridão', def: '4ª fase da rodada. O Indicador de Escuridão avança 1 espaço, podendo fazer aparecer Turbas nos Portais, Monstros Vagantes e adicionar Tesouros à Bolsa.' },
  { term: 'Forja', def: 'Marcador de Zona onde se descarta 3 Cartas de Item para comprar 1 de raridade superior à mais baixa descartada.' },
  { term: 'Inventário', def: 'Itens não equipados ficam ao lado do Tabuleiro do Herói e estão inativos. Não há limite de quantidade.' },
  { term: 'Líder', def: 'A miniatura principal de uma Turba. Só sofre Dano depois que todos os Servos morrerem. Ao morrer, concede +2 EXP a todos os heróis e os Tesouros da carta.' },
  { term: 'Luz / Sombra', def: 'Toda Zona é de Luz ou de Sombra (pela arte). Na Sombra, heróis rolam o Dado da Sombra ao atacar e podem usar Habilidades Sombrias.' },
  { term: 'Monstro Vagante', def: 'Inimigo forte que age sozinho, com padrão de ativação própria em carta. Concede +4 EXP a todos ao ser morto, além de Recompensas Fixas.' },
  { term: 'Nível da Masmorra', def: 'Igual ao nível do herói mais alto em jogo. Define quais cartas de inimigos e itens são usadas.' },
  { term: 'PM (Ponto de Movimento)', def: 'A Ação de Mover concede 2 PM. Cada PM: mover para Zona adjacente, abrir porta ou interagir com 1 objeto. Não usados são perdidos.' },
  { term: 'Portador da Vida', def: 'Marcador que reergue heróis derrubados (no início da rodada, sem custo de ação). Se acabarem, a Missão termina em derrota. Cada um gasto concede bônus cumulativo de combate a todos.' },
  { term: 'Servo', def: 'Miniatura secundária de uma Turba. Protege o Líder: todos os Servos devem morrer antes de o Líder sofrer Dano. Cada Servo adiciona 1 Dado de Inimigo à defesa da Turba.' },
  { term: 'Tesouro', def: 'Termo coletivo para itens. Marcadores Comuns (verde), Raros (azul) e Épicos (roxo) são comprados da Bolsa de Tesouros e trocados por Cartas de Item correspondentes.' },
  { term: 'Turba', def: 'Grupo de inimigos composto de 1 Líder + Servos (um por herói em jogo). Ativada, realiza 2 ações: ataca se possível, senão move 1 Zona.' },
  { term: 'Zona', def: 'Cada um dos 9 quadrados de uma peça. Não há limite de miniaturas por Zona.' },
]
