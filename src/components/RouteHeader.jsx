import { Route, Mountain, Clock, Bike, Train, RefreshCw, ThumbsUp, ThumbsDown } from 'lucide-react'
import { getRouteStats, formatMinutes } from '../data/routesData'

export function Dots({ value, color, max = 5 }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} de ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span key={i} className="h-2 w-2 rounded-full" style={{ background: i < value ? color : '#e2d1b0' }} />
      ))}
    </span>
  )
}

export default function RouteHeader({ route }) {
  const s = getRouteStats(route)
  const items = [
    { icon: Route, label: 'Total', value: `${s.km} km` },
    { icon: Mountain, label: 'Desnivel +', value: `${s.gain.toLocaleString('es-ES')} m` },
    { icon: Clock, label: 'Pedaleo', value: formatMinutes(s.minutes) },
    { icon: Bike, label: 'Días e-bike', value: `${s.ebikeDays} de ${s.days}` },
  ]
  return (
    <div className="rounded-3xl bg-cream-50 p-4 shadow-sm sm:p-5">
      <p className="text-sm font-medium" style={{ color: route.color }}>{route.subtitle}</p>
      <p className="mt-1 text-[15px] text-cypress-800">{route.tagline}</p>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="rounded-2xl bg-cream-100 px-3 py-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-cypress-600">
              <Icon size={13} /> {label}
            </div>
            <div className="text-lg font-bold">{value}</div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
        <span className="flex items-center gap-2">Dificultad <Dots value={route.difficulty} color={route.color} /></span>
        <span className="flex items-center gap-2">Facilidad logística <Dots value={route.logistics} color="#3c5a45" /></span>
        {route.circular && (
          <span className="flex items-center gap-1 font-medium text-cypress-700"><RefreshCw size={14} /> Circular</span>
        )}
      </div>

      <details className="group mt-3">
        <summary className="cursor-pointer list-none text-sm font-semibold text-cypress-700 underline-offset-2 hover:underline">
          <span className="group-open:hidden">Ver pros, contras y trenes ▾</span>
          <span className="hidden group-open:inline">Ocultar detalles ▴</span>
        </summary>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <ul className="space-y-1.5 text-sm">
            {route.pros.map((p) => (
              <li key={p} className="flex gap-2"><ThumbsUp size={15} className="mt-0.5 shrink-0 text-cypress-500" /> {p}</li>
            ))}
            {route.cons.map((p) => (
              <li key={p} className="flex gap-2"><ThumbsDown size={15} className="mt-0.5 shrink-0 text-terra-600" /> {p}</li>
            ))}
          </ul>
          <div className="space-y-2 text-sm">
            <p className="flex gap-2"><Train size={15} className="mt-0.5 shrink-0" /><span><b>Inicio:</b> {route.transport.start}</span></p>
            <p className="flex gap-2"><Train size={15} className="mt-0.5 shrink-0" /><span><b>Final:</b> {route.transport.end}</span></p>
          </div>
        </div>
      </details>
    </div>
  )
}
