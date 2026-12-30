import { useEffect, useState } from 'react'

interface ManualFigureProps {
  src: string
  alt: string
  caption: string
  page?: number
  className?: string
}

export default function ManualFigure({ src, alt, caption, page, className = '' }: ManualFigureProps) {
  const [zoomed, setZoomed] = useState(false)

  useEffect(() => {
    if (!zoomed) return undefined
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoomed(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [zoomed])

  return (
    <figure className={`min-w-0 ${className}`}>
      <button
        type="button"
        onClick={() => setZoomed(true)}
        className="group relative block w-full overflow-hidden rounded-xl border border-abyss-600/70 bg-[#eee8db] p-2 text-left shadow-inner transition-colors duration-200 hover:border-ember-400/70 focus:outline-none focus:ring-2 focus:ring-ember-400/70"
        aria-label={`Ampliar imagem: ${alt}`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="mx-auto max-h-96 h-auto w-auto max-w-full object-contain transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-abyss-950/85 px-3 py-1.5 text-xs font-semibold text-ember-300 opacity-90 transition-opacity group-hover:opacity-100">
          🔍 Ampliar
        </span>
      </button>
      <figcaption className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-400">
        {caption}
        {page !== undefined && <span className="ml-1 text-spectral-300">· manual, pág. {page}</span>}
      </figcaption>
      {zoomed && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-abyss-950/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setZoomed(false)}
        >
          <div className="relative max-h-full w-full max-w-5xl overflow-auto rounded-2xl border border-ember-400/50 bg-[#eee8db] p-3" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="sticky left-full top-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-abyss-900 text-xl text-gray-100 shadow-lg transition-colors hover:bg-abyss-700"
              aria-label="Fechar imagem ampliada"
            >
              ✕
            </button>
            <img src={src} alt={alt} className="mx-auto h-auto w-auto max-w-full object-contain" />
            <p className="mt-3 text-center text-sm text-abyss-800">{caption}</p>
          </div>
        </div>
      )}
    </figure>
  )
}
