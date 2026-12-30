import { useMemo, useState } from 'react'
import { SectionTitle, Card, NoteBox } from '../components/ui'
import { glossaryTerms } from '../data/gameData'

export default function Glossary() {
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase()
    const sorted = [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'))
    if (!term) return sorted
    return sorted.filter(
      (t) => t.term.toLowerCase().includes(term) || t.def.toLowerCase().includes(term),
    )
  }, [search])

  return (
    <div>
      <SectionTitle
        icon="📖"
        title="Glossário & Referência Rápida"
        subtitle="Todos os termos do jogo em ordem alfabética, com busca instantânea. Perfeito para consultar durante a partida."
      />

      {/* Search */}
      <div className="relative mb-6">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" aria-hidden>🔍</span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar termo... (ex.: Sombra, Turba, EXP, Portal)"
          className="w-full rounded-xl border border-abyss-600 bg-abyss-800/80 py-3.5 pl-12 pr-4 text-gray-100 placeholder-gray-500 focus:border-ember-400/70 focus:outline-none focus:ring-2 focus:ring-ember-500/20 transition-all"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-200"
            aria-label="Limpar busca"
          >
            ✕
          </button>
        )}
      </div>

      <p className="text-sm text-gray-400 mb-4">
        {filtered.length} {filtered.length === 1 ? 'termo encontrado' : 'termos encontrados'}
      </p>

      {/* Terms */}
      <div className="grid sm:grid-cols-2 gap-3">
        {filtered.map((t) => (
          <Card key={t.term} className="p-4 hover:border-spectral-400/50 transition-colors">
            <h3 className="font-display font-bold text-lg text-ember-300 mb-1.5">{t.term}</h3>
            <p className="text-sm text-gray-300 leading-relaxed">{t.def}</p>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="text-center py-10">
          <div className="text-5xl mb-3" aria-hidden>🕸️</div>
          <p className="text-gray-400">Nenhum termo encontrado para "{search}".</p>
          <p className="text-gray-500 text-sm mt-1">Tente outra palavra ou limpe a busca.</p>
        </Card>
      )}

      <div className="mt-8">
        <NoteBox type="info">
          <strong>Folha de resumo:</strong> o manual termina com um "Resumo do Jogo" (pág. 52) cobrindo a estrutura da
          rodada, o combate, EXP, Fogo e Gelo em uma página. Recomendo tê-lo à mão durante as primeiras partidas!
        </NoteBox>
      </div>
    </div>
  )
}
