import { BarChart3 } from 'lucide-react'
import { routes, getRouteStats } from '../data/routesData'
import { Dots } from './RouteHeader'

export default function CompareTable({ activeId, onChange }) {
  const rows = routes.map((r) => ({ r, s: getRouteStats(r) }))
  const maxGain = Math.max(...rows.map((x) => x.s.gain))

  return (
    <section id="comparar" className="rounded-3xl bg-cream-50 p-4 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold">
        <BarChart3 size={20} /> Comparativa de las 4 rutas
      </h2>

      {/* Tarjetas en móvil */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:hidden">
        {rows.map(({ r, s }) => (
          <button
            key={r.id}
            onClick={() => onChange(r.id)}
            className={`rounded-2xl border-2 bg-white p-3 text-left ${r.id === activeId ? '' : 'border-transparent'}`}
            style={r.id === activeId ? { borderColor: r.color } : undefined}
          >
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: r.color }} />
              <span className="font-semibold">Alt. {r.number} · {r.name}</span>
            </div>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-sm">
              <div><div className="text-lg font-bold">{s.km}</div><div className="text-xs text-cypress-600">km</div></div>
              <div><div className="text-lg font-bold">{s.gain.toLocaleString('es-ES')}</div><div className="text-xs text-cypress-600">m desnivel</div></div>
              <div><div className="text-lg font-bold">{s.bianca}%</div><div className="text-xs text-cypress-600">tierra</div></div>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-cream-200">
              <div className="h-full rounded-full" style={{ width: `${(s.gain / maxGain) * 100}%`, background: r.color }} />
            </div>
            <div className="mt-2 flex justify-between text-xs">
              <span className="flex items-center gap-1.5">Dificultad <Dots value={r.difficulty} color={r.color} /></span>
              <span className="flex items-center gap-1.5">Logística <Dots value={r.logistics} color="#3c5a45" /></span>
            </div>
          </button>
        ))}
      </div>

      {/* Tabla en escritorio */}
      <div className="mt-4 hidden overflow-x-auto lg:block">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-cypress-600">
            <tr className="border-b border-cream-300">
              <th className="py-2 pr-3">Ruta</th>
              <th className="py-2 pr-3 text-right">Km</th>
              <th className="py-2 pr-3">Desnivel +</th>
              <th className="py-2 pr-3 text-right">Etapa máx.</th>
              <th className="py-2 pr-3 text-right">% tierra</th>
              <th className="py-2 pr-3 text-right">Días e-bike</th>
              <th className="py-2 pr-3">Dificultad</th>
              <th className="py-2">Logística</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ r, s }) => (
              <tr
                key={r.id}
                onClick={() => onChange(r.id)}
                className={`cursor-pointer border-b border-cream-200 hover:bg-white ${r.id === activeId ? 'bg-white font-semibold' : ''}`}
              >
                <td className="py-2.5 pr-3">
                  <span className="mr-2 inline-block h-3 w-3 rounded-full align-middle" style={{ background: r.color }} />
                  {r.number}. {r.name}
                </td>
                <td className="py-2.5 pr-3 text-right">{s.km}</td>
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 rounded-full bg-cream-200">
                      <div className="h-full rounded-full" style={{ width: `${(s.gain / maxGain) * 100}%`, background: r.color }} />
                    </div>
                    {s.gain.toLocaleString('es-ES')} m
                  </div>
                </td>
                <td className="py-2.5 pr-3 text-right">{s.maxKm} km</td>
                <td className="py-2.5 pr-3 text-right">{s.bianca} %</td>
                <td className="py-2.5 pr-3 text-right">{s.ebikeDays}/{s.days}</td>
                <td className="py-2.5 pr-3"><Dots value={r.difficulty} color={r.color} /></td>
                <td className="py-2.5"><Dots value={r.logistics} color="#3c5a45" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-cypress-600">
        Desniveles estimados sobre la variante ciclable propuesta. Todas las etapas ≤ 50 km y con llegada antes de las 12:30.
      </p>
    </section>
  )
}
