import type { ReactNode } from 'react'

export function SectionTitle({ icon, title, subtitle }: { icon: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-8 fade-up">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-4xl" aria-hidden>{icon}</span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-ember-300 tracking-wide">{title}</h1>
      </div>
      {subtitle && <p className="text-spectral-300/80 text-base sm:text-lg max-w-3xl">{subtitle}</p>}
      <div className="mt-4 h-px bg-gradient-to-r from-ember-500/60 via-spectral-500/40 to-transparent" />
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-abyss-600/60 bg-abyss-800/70 backdrop-blur-sm p-5 sm:p-6 shadow-lg shadow-black/30 ${className}`}>
      {children}
    </div>
  )
}

export function CardTitle({ icon, children, color = 'text-ember-300' }: { icon?: string; children: ReactNode; color?: string }) {
  return (
    <h3 className={`font-display text-xl font-bold mb-3 flex items-center gap-2 ${color}`}>
      {icon && <span aria-hidden>{icon}</span>}
      {children}
    </h3>
  )
}

export function Badge({ children, color = '#8b5cf6' }: { children: ReactNode; color?: string }) {
  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold tracking-wide"
      style={{ backgroundColor: `${color}22`, color, border: `1px solid ${color}55` }}
    >
      {children}
    </span>
  )
}

export function BulletList({ items, icon = '▸' }: { items: string[]; icon?: string }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2 text-sm sm:text-base text-gray-200/90 leading-relaxed">
          <span className="text-ember-400 mt-0.5 shrink-0" aria-hidden>{icon}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function NoteBox({ children, type = 'info' }: { children: ReactNode; type?: 'info' | 'warning' | 'danger' | 'tip' }) {
  const styles = {
    info: 'border-spectral-400/50 bg-spectral-500/10 text-spectral-300',
    warning: 'border-ember-400/50 bg-ember-500/10 text-ember-300',
    danger: 'border-blood-400/50 bg-blood-500/10 text-blood-400',
    tip: 'border-emerald-400/50 bg-emerald-500/10 text-emerald-300',
  }
  const icons = { info: 'ℹ️', warning: '⚠️', danger: '💀', tip: '💡' }
  return (
    <div className={`mt-4 rounded-lg border-l-4 p-4 text-sm sm:text-base leading-relaxed ${styles[type]}`}>
      <span className="mr-2" aria-hidden>{icons[type]}</span>
      {children}
    </div>
  )
}
