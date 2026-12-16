import { ChevronRight, Coffee, Bike, Zap } from 'lucide-react'
import { getTown, arrivalTime } from '../data/routesData'

export default function DayTimeline({ route, selection, onSelect }) {
  const start = route.towns.find((t) => t.day === 0)
  const isSel = (type, id) => selection?.type === type && selection.id === id

  const TownRow = ({ town, sub }) => (
    <button
      onClick={() => onSelect({ type: 'town', id: town.id })}
      className={`relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${
        isSel('town', town.id) ? 'bg-white shadow-sm ring-2' : 'hover:bg-white/70'
      }`}
      style={isSel('town', town.id) ? { '--tw-ring-color': route.color } : undefined}
    >
      <span
        className="z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[3px] bg-cream-50 text-xs font-bold"
        style={{ borderColor: route.color, color: route.color }}
      >
        {town.day}
      </span>
      <span className="flex-1">
        <span className="block font-semibold">{town.name}</span>
        <span className="block text-xs text-cypress-600">{sub}</span>
      </span>
      <ChevronRight size={18} className="text-cypress-500" />
    </button>
  )

  return (
    <div className="rounded-3xl bg-cream-50 p-3 shadow-sm sm:p-4">
      <h2 className="px-2 pb-2 font-display text-lg font-bold">Día a día</h2>
      <div className="relative">
        <div className="absolute bottom-6 left-[1.85rem] top-6 w-0.5" style={{ background: `${route.color}55` }} />
        <TownRow town={start} sub="Día 0 · Llegada, recogida de bicis y paseo" />
        {route.stages.map((st) => {
          const to = getTown(route, st.to)
          return (
            <div key={st.id}>
              <button
                onClick={() => onSelect({ type: 'stage', id: st.id })}
                className={`relative ml-12 my-1 flex w-[calc(100%-3rem)] items-center gap-2 rounded-xl border px-3 py-2 text-left text-sm transition ${
                  isSel('stage', st.id) ? 'border-transparent text-white' : 'border-cream-300 bg-cream-100 hover:bg-white'
                }`}
                style={isSel('stage', st.id) ? { background: route.color } : undefined}
              >
                {st.bike === 'ebike' ? <Zap size={15} /> : <Bike size={15} />}
                <span className="flex-1">
                  <b>{st.km} km</b> · +{st.gain} m · llegada ≈ {arrivalTime(st)}
                  <span className={`flex items-center gap-1 text-xs ${isSel('stage', st.id) ? 'text-white/85' : 'text-cypress-600'}`}>
                    <Coffee size={12} /> {st.stop.name}
                  </span>
                </span>
                <ChevronRight size={16} />
              </button>
              <TownRow
                town={{ ...to, day: st.day }}
                sub={to.role === 'start-end' ? 'Día 5 · Llegada a Florencia, fin del circuito' : `Día ${st.day} · Tarde libre`}
              />
            </div>
          )
        })}
      </div>
      <p className="mt-2 flex items-center gap-3 px-2 text-xs text-cypress-600">
        <span className="flex items-center gap-1"><Zap size={12} /> e-bike recomendada</span>
        <span className="flex items-center gap-1"><Bike size={12} /> gravel suficiente</span>
      </p>
    </div>
  )
}
