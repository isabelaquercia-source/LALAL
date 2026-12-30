import { useState, type ReactNode } from 'react'

export interface NavItem {
  id: string
  label: string
  icon: string
}

const navItems: NavItem[] = [
  { id: 'inicio', label: 'Início', icon: '🏠' },
  { id: 'guia', label: 'Guia passo a passo', icon: '🧭' },
  { id: 'mesa', label: 'Mesa interativa', icon: '🎮' },
  { id: 'historia', label: 'A História', icon: '📜' },
  { id: 'componentes', label: 'Componentes', icon: '🧩' },
  { id: 'preparacao', label: 'Preparação', icon: '📋' },
  { id: 'turno', label: 'Como Jogar', icon: '🔄' },
  { id: 'combate', label: 'Combate & Simulador', icon: '🎲' },
  { id: 'classes', label: 'Classes de Herói', icon: '🦸' },
  { id: 'avancado', label: 'Regras Avançadas', icon: '🌑' },
  { id: 'missoes', label: 'Missões', icon: '🗺️' },
  { id: 'quiz', label: 'Quiz', icon: '🧠' },
  { id: 'glossario', label: 'Glossário', icon: '📖' },
]

export default function Layout({
  active,
  onNavigate,
  children,
}: {
  active: string
  onNavigate: (id: string) => void
  children: ReactNode
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleNav = (id: string) => {
    onNavigate(id)
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-abyss-600/60 bg-abyss-900/95 backdrop-blur px-4 py-3">
        <button onClick={() => handleNav('inicio')} className="flex items-center gap-2">
          <span className="text-2xl" aria-hidden>🌑</span>
          <span className="font-display font-bold text-ember-300 text-lg">Hellscape Academy</span>
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-abyss-600 bg-abyss-800 px-3 py-2 text-xl"
          aria-label="Abrir menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="lg:hidden fixed inset-x-0 top-[57px] z-40 border-b border-abyss-600/60 bg-abyss-900/98 backdrop-blur px-4 py-3 grid grid-cols-2 gap-2 max-h-[70vh] overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                active === item.id
                  ? 'bg-ember-500/20 text-ember-300 border border-ember-500/40'
                  : 'text-gray-300 hover:bg-abyss-700 border border-transparent'
              }`}
            >
              <span aria-hidden>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      )}

      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex lg:flex-col w-72 shrink-0 border-r border-abyss-600/60 bg-abyss-900/80 backdrop-blur min-h-screen sticky top-0 max-h-screen overflow-y-auto">
        <button onClick={() => handleNav('inicio')} className="p-6 text-left border-b border-abyss-600/40">
          <div className="flex items-center gap-3">
            <span className="text-4xl pulse-glow rounded-full" aria-hidden>🌑</span>
            <div>
              <div className="font-display font-bold text-ember-300 text-xl leading-tight">Hellscape</div>
              <div className="font-display font-bold text-spectral-300 text-xl leading-tight -mt-0.5">Academy</div>
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-400 leading-relaxed">
            Guia interativo de <span className="text-spectral-300">Massive Darkness 2: Hellscape</span>
          </p>
        </button>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium transition-all ${
                active === item.id
                  ? 'bg-gradient-to-r from-ember-500/25 to-transparent text-ember-300 border-l-2 border-ember-400'
                  : 'text-gray-300 hover:bg-abyss-700/70 hover:text-gray-100 border-l-2 border-transparent'
              }`}
            >
              <span className="text-lg" aria-hidden>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-abyss-600/40">
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Material de estudo baseado no Livro de Regras e Missões. Sempre consulte o manual oficial durante as partidas.
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <div className={`mx-auto px-4 sm:px-8 py-8 sm:py-12 ${active === 'mesa' || active === 'guia' ? 'max-w-7xl' : 'max-w-5xl'}`}>{children}</div>
        <footer className="border-t border-abyss-600/40 py-6 text-center text-xs text-gray-500 px-4">
          <p>
            Hellscape Academy — projeto de fã para aprender <span className="text-spectral-400">Massive Darkness 2: Hellscape</span> (jogo de tabuleiro cooperativo, 1–6 jogadores).
          </p>
          <p className="mt-1">Massive Darkness é marca da CMON. Este guia não substitui o manual oficial.</p>
        </footer>
      </main>
    </div>
  )
}
