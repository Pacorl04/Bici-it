import { useEffect, useRef } from 'react'
import { routes } from '../data/routesData'

export default function RouteTabs({ activeId, onChange }) {
  const navRef = useRef(null)
  // En móvil, desplaza horizontalmente la pestaña activa a la vista (p. ej. al abrir ?ruta=costa)
  useEffect(() => {
    const nav = navRef.current
    const btn = nav?.querySelector('[aria-pressed="true"]')
    if (nav && btn && nav.scrollWidth > nav.clientWidth) {
      nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.clientWidth) / 2, behavior: 'smooth' })
    }
  }, [activeId])
  return (
    <nav ref={navRef} aria-label="Alternativas de ruta" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:grid sm:grid-cols-4 sm:px-0">
      {routes.map((r) => {
        const active = r.id === activeId
        return (
          <button
            key={r.id}
            onClick={() => onChange(r.id)}
            aria-pressed={active}
            className={`min-w-[10.5rem] shrink-0 rounded-2xl border-2 px-3 py-2.5 text-left transition sm:min-w-0 ${
              active ? 'text-white shadow-md' : 'border-cream-300 bg-cream-50 text-cypress-900 hover:border-cream-300 hover:bg-white'
            }`}
            style={active ? { background: r.color, borderColor: r.color } : undefined}
          >
            <div className={`text-[11px] font-semibold uppercase tracking-wider ${active ? 'text-white/80' : 'text-cypress-600'}`}>
              Alt. {r.number} · {r.tag}
            </div>
            <div className="font-display text-[15px] font-bold leading-tight">{r.name}</div>
          </button>
        )
      })}
    </nav>
  )
}
