import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Palette, Gamepad2, FlaskConical, ChefHat, BookOpen, 
  Star, Heart, Sparkles, ArrowLeft, ArrowRight, 
  Printer, Scissors, Monitor, Lightbulb, Check,
  X, ExternalLink
} from 'lucide-react';

// ============ DATA ============

interface Activity {
  id: number;
  title: string;
  description: string;
  materials: string[];
  steps: string[];
  emoji: string;
  tip: string;
  onlineLink?: string;
  printable?: boolean;
}

interface Category {
  id: number;
  name: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  borderColor: string;
  activities: Activity[];
}

const categories: Category[] = [
  {
    id: 1,
    name: "🎨 Arte & Criatividade",
    icon: <Palette className="w-8 h-8" />,
    color: "text-pink-500",
    bgColor: "bg-pink-50",
    borderColor: "border-pink-300",
    activities: [
      {
        id: 1,
        title: "Álbum de Figurinhas da Família",
        description: "Crie um álbum personalizado com figurinhas desenhadas de todos da família! Cada pessoa vira uma figurinha especial com superpoderes.",
        materials: ["Papel A4", "Lápis de cor", "Tesoura", "Cola", "Caderno pequeno"],
        steps: [
          "Desenhe cada membro da família como se fosse uma figurinha",
          "Dê superpoderes engraçados para cada um (ex: mamãe raio-laser de abraços!)",
          "Recorte as figurinhas com cuidado",
          "Cole no caderno criando seu álbum especial",
          "Decore a capa com glitter e adesivos!"
        ],
        emoji: "📔",
        tip: "Cada figurinha pode ter uma 'habilidade especial' baseada no que a pessoa faz de melhor!",
        printable: true
      },
      {
        id: 2,
        title: "Mandala Mágica de Papel",
        description: "Crie mandalas coloridas usando técnicas de dobradura e recorte - cada uma fica única e mágica!",
        materials: ["Papel colorido", "Tesoura", "Cola", "Glitter", "Lápis"],
        steps: [
          "Dobre um papel quadrado ao meio 3 vezes (triângulo)",
          "Desenhe formas no triângulo (corações, estrelas, ondas)",
          "Recorte os desenhos com cuidado",
          "Abra o papel devagar - SURPRESA! Uma mandala aparece!",
          "Cole em papel preto e adicione glitter para brilhar"
        ],
        emoji: "🌸",
        tip: "Faça várias mandalas diferentes e pendure na janela - o sol vai brilhar através dos buraquinhos!",
        printable: true
      },
      {
        id: 3,
        title: "Máscara de Animal Fantástico",
        description: "Invente um animal que não existe e crie uma máscara dele! Pode ter asas de borboleta e chifres de unicórnio ao mesmo tempo!",
        materials: ["Prato de papel", "Tintas", "Penas (ou papel colorido)", "Elástico", "Cola", "Brilhos"],
        steps: [
          "Pense no seu animal fantástico - como ele é?",
          "Corte o prato de papel no formato da máscara",
          "Pinte com as cores que imaginar",
          "Cole penas, papéis brilhantes e decorações",
          "Faça furinhos e coloque o elástico",
          "Agora é só brincar de ser o animal!"
        ],
        emoji: "🦄",
        tip: "Dê um nome engraçado para o animal e invente uma história sobre ele!",
        printable: true
      }
    ]
  },
  {
    id: 2,
    name: "🎮 Jogos & Diversão",
    icon: <Gamepad2 className="w-8 h-8" />,
    color: "text-purple-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-300",
    activities: [
      {
        id: 4,
        title: "Caça ao Tesouro em Casa",
        description: "Crie um mapa do tesouro pela casa com pistas engraçadas e um prêmio no final!",
        materials: ["Papel", "Canetinhas", "Um 'tesouro' (pode ser um chocolate!)"],
        steps: [
          "Esconda o tesouro em algum lugar da casa",
          "Crie 5-7 pistas escritas (ou desenhadas para quem ainda não lê bem)",
          "Cada pista leva ao próximo esconderijo",
          "A última pista leva ao tesouro!",
          "Faça um mapa decorado para ficar mais divertido"
        ],
        emoji: "🗺️",
        tip: "Use rimas nas pistas! Ex: 'Para me encontrar, vá até onde a água cai e você se molha todo dia!'",
        printable: true
      },
      {
        id: 5,
        title: "Jogo da Memória Gigante",
        description: "Faça um jogo da memória COMPLETAMENTE MALUCO com pares impossíveis e engraçados!",
        materials: ["Cartolina ou papelão", "Canetinhas", "Tesoura"],
        steps: [
          "Corte 20 retângulos iguais de cartolina",
          "Desenhe 10 pares MALUCOS (ex: gato de chapéu, pizza voando, unicórnio dançando)",
          "Cada par deve ter 2 cartas iguais",
          "Misture todas e coloque viradas para baixo",
          "Joguem alternando - quem achar mais pares ganha!"
        ],
        emoji: "🃏",
        tip: "Quanto mais maluco o desenho, mais divertido! Desenhem juntas rindo muito!",
        printable: true
      },
      {
        id: 6,
        title: "Jogos Online Divertidos",
        description: "Sites seguros e educativos para brincar online juntas!",
        materials: ["Computador ou tablet", "Internet"],
        steps: [
          "Acessem juntos os sites recomendados abaixo",
          "Escolham um jogo para jogar juntas",
          "Revezem quem joga e quem ajuda",
          "Comentem o que está acontecendo no jogo!",
          "Façam um desenho do jogo favorito depois"
        ],
        emoji: "💻",
        tip: "Sites recomendados: pbskids.org (jogos educativos), scratch.mit.edu (criar seus próprios jogos!), poki.com/kids (jogos variados para crianças)",
        onlineLink: "https://scratch.mit.edu/",
        printable: false
      }
    ]
  },
  {
    id: 3,
    name: "🔬 Ciência & Experiências",
    icon: <FlaskConical className="w-8 h-8" />,
    color: "text-blue-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-300",
    activities: [
      {
        id: 7,
        title: "Vulcão de Bicarbonato",
        description: "Faça um vulcão ERUPCIONAR na cozinha! É mágica... quer dizer, CIÊNCIA! 🌋",
        materials: ["Bicarbonato de sódio", "Vinagre", "Corante vermelho", "Detergente", "Garrafinha", "Massinha ou areia"],
        steps: [
          "Faça uma montanha com massinha ao redor da garrafinha",
          "Coloque 3 colheres de bicarbonato dentro",
          "Adicione uma gota de detergente",
          "Coloque corante vermelho",
          "Contem até 3... e JOGUEM O VINAGRE! 🌋💥",
          "O 'lava' vai espumar e transbordar!"
        ],
        emoji: "🌋",
        tip: "Faça ao ar livre ou em cima de uma bandeja! E repita quantas vezes quiserem - nunca cansa!",
        printable: false
      },
      {
        id: 8,
        title: "Arco-Íris em um Pote",
        description: "Crie um arco-íris líquido com líquidos de densidades diferentes - cada camada de uma cor!",
        materials: ["Pote transparente alto", "Mel", "Detergente azul", "Óleo", "Água com corante", "Álcool com corante"],
        steps: [
          "Coloque mel no fundo do pote (camada 1)",
          "Adicione detergente azul devagar (camada 2)",
          "Coloque água com corante verde bem devagar (camada 3)",
          "Adicione óleo (camada 4)",
          "Por último, álcool com corante roxo (camada 5)",
          "Veja o arco-íris se formar! Cada líquido fica separado!"
        ],
        emoji: "🌈",
        tip: "Use um conta-gotas ou seringa para colocar os líquidos bem devagar - assim as camadas ficam perfeitas!",
        printable: false
      },
      {
        id: 9,
        title: "Borboleta que Anda (Capilaridade)",
        description: "Veja a água 'andar' pelo papel e criar uma borboleta colorida como mágica!",
        materials: ["Filtro de café ou papel toalha", "Canetinhas coloridas", "Água", "Prato"],
        steps: [
          "Corte o filtro de café em formato de borboleta",
          "Desenhe padrões com canetinhas coloridas nas asas",
          "Coloque a borboleta sobre o prato",
          "Pingue água devagar nas asas",
          "VEJA A MÁGICA: as cores se espalham e se misturam!",
          "Cada borboleta fica diferente e única!"
        ],
        emoji: "🦋",
        tip: "Deixe secar e cole na janela - ficam lindas com a luz do sol passando!",
        printable: false
      }
    ]
  },
  {
    id: 4,
    name: "🍪 Culinária Divertida",
    icon: <ChefHat className="w-8 h-8" />,
    color: "text-orange-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-300",
    activities: [
      {
        id: 10,
        title: "Pizza de Pão de Forma",
        description: "Façam mini pizzas divertidas com formatos de bichinhos e carinhas! 🍕",
        materials: ["Pão de forma", "Molho de tomate", "Queijo", "Presunto", "Azeitonas", "Milho"],
        steps: [
          "Use um copo para cortar o pão em círculos",
          "Passem molho de tomate em cada 'mini pizza'",
          "Façam carinhas com os ingredientes! (azeitona = olhos, milho = nariz)",
          "Coloquem queijo por cima",
          "Peçam para um adulto colocar no forno",
          "Enquanto espera, desenhem a pizza dos sonhos!"
        ],
        emoji: "🍕",
        tip: "Cada uma faz a sua pizza com a cara que quiser! Pode fazer pizza de princesa, de dinossauro, de gato...",
        printable: false
      },
      {
        id: 11,
        title: "Biscoitos Decorados com Glacê",
        description: "Façam biscoitos e decorem como se fossem telas de pintura! Cada um é uma obra de arte comestível! 🎨🍪",
        materials: ["Biscoito tipo maizena", "Açúcar de confeiteiro", "Suco de limão", "Corantes alimentares", "Sacos plásticos pequenos"],
        steps: [
          "Misture açúcar de confeiteiro com gotinhas de limão até virar glacê",
          "Divida em potinhos e coloque corantes diferentes",
          "Coloque cada glacê num saquinho plástico e corte a pontinha",
          "Agora é só DECORAR os biscoitos como se fosse um pincel!",
          "Façam flores, estrelas, corações, carinhas...",
          "Deixe secar e PRONTO! Arte comestível!"
        ],
        emoji: "🍪",
        tip: "Façam uma 'exposição de arte' na mesa e depois comam as obras-primas!",
        printable: false
      },
      {
        id: 12,
        title: "Sorvete Mágico no Saquinho",
        description: "Façam sorvete em 5 minutos usando apenas um saquinho e muito balanço! É ciência + sobremesa! 🍦",
        materials: ["2 sacos zip grandes", "1 saco zip pequeno", "Leite", "Açúcar", "Baunilha", "Muito gelo", "Sal grosso"],
        steps: [
          "No saco pequeno: misture leite + açúcar + baunilha e feche bem",
          "No saco grande: coloque MUITO gelo + 3 colheres de sal",
          "Coloque o saco pequeno DENTRO do saco grande com gelo",
          "Feche tudo e BALANCEM COM FORÇA por 5 minutos!",
          "Abram e VEJAM: virou sorvete! 🍦✨",
          "Adicione granulados e aproveitem!"
        ],
        emoji: "🍦",
        tip: "Coloquem uma música animada e dancem enquanto balançam! O exercício faz parte da receita!",
        printable: false
      }
    ]
  },
  {
    id: 5,
    name: "📚 Histórias & Imaginação",
    icon: <BookOpen className="w-8 h-8" />,
    color: "text-green-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-300",
    activities: [
      {
        id: 13,
        title: "Teatro de Sombras",
        description: "Transformem o quarto num cinema mágico com sombras de animais e personagens! 🎭",
        materials: ["Lanterna ou lanterna do celular", "Papelão", "Palitos de churrasco", "Tesoura", "Lençol branco"],
        steps: [
          "Recortem silhuetas no papelão (borboleta, cachorro, princesa, dragão)",
          "Colem cada silhueta num palito",
          "Pendurem o lençol branco na parede",
          "Apaguem as luzes e liguem a lanterna atrás do lençol",
          "Movam as silhuetas entre a luz e o lençol",
          "INVENTEM UMA HISTÓRIA com os personagens!"
        ],
        emoji: "🎭",
        tip: "Gravem a história no celular! Vocês criaram um FILME juntas!",
        printable: false
      },
      {
        id: 14,
        title: "Livro de Histórias Malucas",
        description: "Criem um livro DO ZERO onde vocês são as autoras! Com direito a capa bonita e dedicatória!",
        materials: ["Folhas A4 dobradas ao meio", "Grampeador", "Lápis de cor", "Canetinhas", "Adesivos"],
        steps: [
          "Dobrem 5 folhas ao meio e grampeiem - virou um livrinho!",
          "Façam uma capa bonita com o título da história",
          "Inventem a história juntas (uma começa, outra continua)",
          "Desenhem as cenas em cada página",
          "Escrevam (ou ditem para o adulto escrever)",
          "Leiam o livro prontinho para toda a família!"
        ],
        emoji: "📖",
        tip: "Usem 'Era uma vez...' para começar! E deixem a história ter um final SURPREENDENTE!",
        printable: true
      },
      {
        id: 15,
        title: "Mapa do Mundo Imaginário",
        description: "Criem um mapa de um mundo que só existe na imaginação de vocês! Com países malucos e criaturas!",
        materials: ["Cartolina grande", "Canetinhas", "Lápis de cor", "Cola", "Papel colorido"],
        steps: [
          "Desenhem o formato dos continentes (podem ser malucos!)",
          "Criem nomes engraçados para cada lugar (País do Chocolate, Ilha dos Gatos...)",
          "Desenhem as criaturas que moram em cada lugar",
          "Façam legendas com rios, montanhas, florestas",
          "Adicionem uma bússola e título bonito",
          "Usem o mapa para jogar RPG - inventem aventuras!"
        ],
        emoji: "🗺️",
        tip: "Esse mapa pode virar um JOGO! Cada lugar tem um desafio para completar!",
        printable: true
      }
    ]
  }
];

// ============ COMPONENTS ============

function FloatingEmoji({ emoji, delay, x }: { emoji: string; delay: number; x: number }) {
  return (
    <motion.div
      className="absolute text-2xl pointer-events-none select-none"
      initial={{ opacity: 0, y: 100, x }}
      animate={{ 
        opacity: [0, 1, 1, 0], 
        y: [100, -200],
        x: [x, x + Math.random() * 50 - 25],
        rotate: [0, 360]
      }}
      transition={{ 
        duration: 4, 
        delay, 
        repeat: Infinity,
        repeatDelay: Math.random() * 3 + 2
      }}
    >
      {emoji}
    </motion.div>
  );
}

function CategoryCard({ category, onClick, index }: { category: Category; onClick: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: -5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ delay: index * 0.15, type: "spring", stiffness: 100 }}
      whileHover={{ scale: 1.05, rotate: 2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`cursor-pointer rounded-3xl p-6 ${category.bgColor} border-4 ${category.borderColor} card-hover transition-all duration-300 relative overflow-hidden`}
    >
      <div className="absolute top-2 right-2 opacity-20 text-6xl">
        {category.activities[0].emoji}
      </div>
      <div className={`${category.color} mb-3`}>
        {category.icon}
      </div>
      <h3 className={`text-xl font-bold ${category.color} mb-2`}>
        {category.name}
      </h3>
      <p className="text-gray-600 text-sm">
        {category.activities.length} atividades incríveis!
      </p>
      <div className="flex gap-1 mt-3">
        {category.activities.map((act) => (
          <span key={act.id} className="text-lg">{act.emoji}</span>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs text-gray-500">
        <Sparkles className="w-3 h-3" />
        <span>Clique para ver!</span>
      </div>
    </motion.div>
  );
}

function ActivityCard({ activity, category, onClose }: { activity: Activity; category: Category; onClose: () => void }) {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);

  const toggleStep = (index: number) => {
    setCompletedSteps(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
    if (completedSteps.length === activity.steps.length - 1) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
      exit={{ opacity: 0, scale: 0.8, rotateY: -90 }}
      transition={{ type: "spring", stiffness: 100 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        onClick={(e) => e.stopPropagation()}
        className={`bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 relative ${category.bgColor} border-4 ${category.borderColor}`}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-white/80 rounded-full p-2 hover:bg-red-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Confetti effect */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({length: 20}).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-2xl"
                initial={{ y: -20, x: Math.random() * 300, opacity: 1 }}
                animate={{ y: 600, opacity: 0, rotate: Math.random() * 720 }}
                transition={{ duration: 2, delay: Math.random() * 0.5 }}
              >
                {['⭐', '🎉', '✨', '🌟', '💫'][Math.floor(Math.random() * 5)]}
              </motion.div>
            ))}
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-4">
          <motion.span 
            className="text-5xl inline-block"
            animate={{ rotate: [0, -10, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            {activity.emoji}
          </motion.span>
          <h2 className={`text-2xl font-bold ${category.color} mt-2`}>
            {activity.title}
          </h2>
        </div>

        {/* Description */}
        <p className="text-gray-700 text-center mb-4 bg-white/60 rounded-xl p-3">
          {activity.description}
        </p>

        {/* Materials */}
        <div className="bg-white/70 rounded-xl p-4 mb-4">
          <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-2">
            <Lightbulb className="w-4 h-4 text-yellow-500" />
            Materiais necessários:
          </h4>
          <div className="flex flex-wrap gap-2">
            {activity.materials.map((mat, i) => (
              <span key={i} className="bg-white rounded-full px-3 py-1 text-xs border border-gray-200 text-gray-700">
                {mat}
              </span>
            ))}
          </div>
        </div>

        {/* Steps - Interactive Checklist */}
        <div className="bg-white/70 rounded-xl p-4 mb-4">
          <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
            <Star className="w-4 h-4 text-purple-500" />
            Passo a passo (clique para marcar!):
          </h4>
          <div className="space-y-2">
            {activity.steps.map((step, i) => (
              <motion.div
                key={i}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleStep(i)}
                className={`flex items-start gap-3 p-2 rounded-lg cursor-pointer transition-all ${
                  completedSteps.includes(i) 
                    ? 'bg-green-100 border border-green-300' 
                    : 'bg-white/50 border border-transparent hover:bg-white/80'
                }`}
              >
                <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                  completedSteps.includes(i)
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-200 text-gray-400'
                }`}>
                  {completedSteps.includes(i) ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span className="text-xs font-bold">{i + 1}</span>
                  )}
                </div>
                <span className={`text-sm ${completedSteps.includes(i) ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                  {step}
                </span>
              </motion.div>
            ))}
          </div>
          {completedSteps.length === activity.steps.length && (
            <motion.p
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center text-green-600 font-bold mt-3 text-lg"
            >
              🎉 PARABÉNS! Vocês completaram! 🌟
            </motion.p>
          )}
        </div>

        {/* Tip */}
        <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-4">
          <h4 className="font-bold text-yellow-700 flex items-center gap-2 mb-1">
            💡 Dica especial:
          </h4>
          <p className="text-yellow-800 text-sm">{activity.tip}</p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 justify-center">
          {activity.printable && (
            <span className="bg-pink-100 text-pink-700 rounded-full px-3 py-1 text-xs flex items-center gap-1">
              <Printer className="w-3 h-3" /> Pode imprimir!
            </span>
          )}
          {activity.onlineLink && (
            <a 
              href={activity.onlineLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-blue-100 text-blue-700 rounded-full px-3 py-1 text-xs flex items-center gap-1 hover:bg-blue-200 transition-colors"
            >
              <Monitor className="w-3 h-3" /> Jogar Online!
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
          <span className="bg-green-100 text-green-700 rounded-full px-3 py-1 text-xs flex items-center gap-1">
            <Scissors className="w-3 h-3" /> Mãos à obra!
          </span>
        </div>

        {/* Completion progress */}
        <div className="mt-4 bg-white/50 rounded-full h-3 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${(completedSteps.length / activity.steps.length) * 100}%` }}
            transition={{ type: "spring" }}
          />
        </div>
        <p className="text-center text-xs text-gray-500 mt-1">
          {completedSteps.length}/{activity.steps.length} passos completos
        </p>
      </motion.div>
    </motion.div>
  );
}

function CategoryView({ category, onBack, onSelectActivity }: { category: Category; onBack: () => void; onSelectActivity: (activity: Activity) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="w-full"
    >
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 mb-6 text-gray-600 hover:text-gray-800 transition-colors bg-white/80 rounded-full px-4 py-2 shadow-md"
      >
        <ArrowLeft className="w-4 h-4" />
        <span className="text-sm font-medium">Voltar ao índice</span>
      </button>

      {/* Category header */}
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className={`${category.bgColor} border-4 ${category.borderColor} rounded-3xl p-6 mb-6 text-center`}
      >
        <div className={`${category.color} flex justify-center mb-2`}>
          {category.icon}
        </div>
        <h2 className={`text-3xl font-bold ${category.color}`}>{category.name}</h2>
        <p className="text-gray-600 mt-2">Escolha uma atividade para começar a diversão!</p>
      </motion.div>

      {/* Activity cards */}
      <div className="space-y-4">
        {category.activities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectActivity(activity)}
            className="bg-white rounded-2xl p-5 border-2 border-gray-100 cursor-pointer card-hover transition-all duration-300 shadow-md"
          >
            <div className="flex items-start gap-4">
              <motion.span 
                className="text-4xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              >
                {activity.emoji}
              </motion.span>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800 text-lg">{activity.title}</h3>
                <p className="text-gray-600 text-sm mt-1">{activity.description}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {activity.printable && (
                    <span className="bg-pink-50 text-pink-600 rounded-full px-2 py-0.5 text-xs flex items-center gap-1">
                      <Printer className="w-3 h-3" /> Imprimir
                    </span>
                  )}
                  {activity.onlineLink && (
                    <span className="bg-blue-50 text-blue-600 rounded-full px-2 py-0.5 text-xs flex items-center gap-1">
                      <Monitor className="w-3 h-3" /> Online
                    </span>
                  )}
                  <span className="bg-green-50 text-green-600 rounded-full px-2 py-0.5 text-xs flex items-center gap-1">
                    <Scissors className="w-3 h-3" /> Fazer
                  </span>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ============ MAIN APP ============

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const totalPages = 5;

  const emojis = ['🌟', '⭐', '✨', '💫', '🎨', '🎮', '🔬', '🍪', '📚', '🦋', '🌈', '🎭', '🍕', '🍦', '📖'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden">
      {/* Floating background emojis */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {emojis.map((emoji, i) => (
          <FloatingEmoji key={i} emoji={emoji} delay={i * 0.8} x={Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 400)} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-8">
        {/* Title / Cover */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-block"
          >
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              📖 Livro Mágico de Férias
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gray-600 mt-3 text-lg"
          >
            ✨ 15 ideias incríveis para fazer com a mamãe! ✨
          </motion.p>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            className="mt-4 inline-flex items-center gap-2 bg-white/80 rounded-full px-4 py-2 shadow-md"
          >
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            <span className="text-sm text-gray-600">Para minha filha maravilhosa de 7 anos</span>
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
          </motion.div>
        </motion.div>

        {/* Page indicator */}
        <div className="flex justify-center gap-2 mb-6">
          {Array.from({length: totalPages}).map((_, i) => (
            <motion.div
              key={i}
              animate={{ 
                scale: selectedCategory?.id === i + 1 ? 1.3 : 1,
                backgroundColor: selectedCategory?.id === i + 1 ? '#C44DFF' : '#e5e7eb'
              }}
              className="w-3 h-3 rounded-full"
            />
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {!selectedCategory ? (
            <motion.div
              key="index"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Index page */}
              <motion.div
                className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 border-2 border-white/80 book-shadow mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="text-xl font-bold text-center text-gray-700 mb-4">
                  📋 Índice de Atividades
                </h2>
                <p className="text-center text-gray-500 text-sm mb-6">
                  Escolha uma categoria e descubra 3 atividades incríveis!
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categories.map((category, index) => (
                    <CategoryCard
                      key={category.id}
                      category={category}
                      index={index}
                      onClick={() => setSelectedCategory(category)}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-3 gap-3"
              >
                <div className="bg-white/70 rounded-2xl p-4 text-center border border-pink-100">
                  <div className="text-2xl font-bold text-pink-500">5</div>
                  <div className="text-xs text-gray-500">Categorias</div>
                </div>
                <div className="bg-white/70 rounded-2xl p-4 text-center border border-purple-100">
                  <div className="text-2xl font-bold text-purple-500">15</div>
                  <div className="text-xs text-gray-500">Atividades</div>
                </div>
                <div className="bg-white/70 rounded-2xl p-4 text-center border border-blue-100">
                  <div className="text-2xl font-bold text-blue-500">∞</div>
                  <div className="text-xs text-gray-500">Diversão!</div>
                </div>
              </motion.div>

              {/* Online games section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-3xl p-6 border-2 border-blue-200"
              >
                <h3 className="text-lg font-bold text-blue-700 flex items-center gap-2 mb-3">
                  <Monitor className="w-5 h-5" />
                  🎮 Jogos Online Recomendados
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <a href="https://scratch.mit.edu/" target="_blank" rel="noopener noreferrer" 
                    className="bg-white rounded-xl p-3 flex items-center gap-3 hover:shadow-md transition-shadow border border-blue-100">
                    <span className="text-2xl">🐱</span>
                    <div>
                      <p className="font-bold text-sm text-gray-800">Scratch</p>
                      <p className="text-xs text-gray-500">Crie seus próprios jogos e animações!</p>
                    </div>
                  </a>
                  <a href="https://www.pbskids.org/games" target="_blank" rel="noopener noreferrer"
                    className="bg-white rounded-xl p-3 flex items-center gap-3 hover:shadow-md transition-shadow border border-blue-100">
                    <span className="text-2xl">🧩</span>
                    <div>
                      <p className="font-bold text-sm text-gray-800">PBS Kids</p>
                      <p className="text-xs text-gray-500">Jogos educativos e divertidos!</p>
                    </div>
                  </a>
                  <a href="https://poki.com/en/c/kids" target="_blank" rel="noopener noreferrer"
                    className="bg-white rounded-xl p-3 flex items-center gap-3 hover:shadow-md transition-shadow border border-blue-100">
                    <span className="text-2xl">🎯</span>
                    <div>
                      <p className="font-bold text-sm text-gray-800">Poki Kids</p>
                      <p className="text-xs text-gray-500">Centenas de jogos para crianças!</p>
                    </div>
                  </a>
                  <a href="https://www.nationalgeographic.com/kids/" target="_blank" rel="noopener noreferrer"
                    className="bg-white rounded-xl p-3 flex items-center gap-3 hover:shadow-md transition-shadow border border-blue-100">
                    <span className="text-2xl">🌍</span>
                    <div>
                      <p className="font-bold text-sm text-gray-800">Nat Geo Kids</p>
                      <p className="text-xs text-gray-500">Jogos sobre animais e natureza!</p>
                    </div>
                  </a>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <CategoryView
              key={selectedCategory.id}
              category={selectedCategory}
              onBack={() => setSelectedCategory(null)}
              onSelectActivity={(activity) => setSelectedActivity(activity)}
            />
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-8 pb-4"
        >
          <p className="text-gray-400 text-sm">
            Feito com 💜 para as melhores férias de todas!
          </p>
          <div className="flex justify-center gap-1 mt-2">
            {['🌟', '💜', '🎨', '💜', '🌟'].map((e, i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
              >
                {e}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Activity Modal */}
      <AnimatePresence>
        {selectedActivity && selectedCategory && (
          <ActivityCard
            activity={selectedActivity}
            category={selectedCategory}
            onClose={() => setSelectedActivity(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
