import { useCallback, useEffect, useState } from 'react'
import { Bike, Users, CalendarDays, Clock, MousePointerClick, MapPin, Route as RouteIcon, Vote } from 'lucide-react'
import { routes, getRoute } from './data/routesData'
import RouteTabs from './components/RouteTabs'
import RouteHeader from './components/RouteHeader'
import RouteMap from './components/RouteMap'
import DetailPanel from './components/DetailPanel'
import DayTimeline from './components/DayTimeline'
import CompareTable from './components/CompareTable'
import VoteShare from './components/VoteShare'
import TripInfo from './components/TripInfo'
import BikeRental from './components/BikeRental'

const initialRouteId = () => {
  const q = new URLSearchParams(window.location.search).get('ruta')
  return routes.some((r) => r.id === q) ? q : routes[0].id
}

export default function App() {
  const [routeId, setRouteId] = useState(initialRouteId)
  const [selection, setSelection] = useState(null)
  const route = getRoute(routeId)

  const changeRoute = useCallback((id) => {
    setRouteId(id)
    setSelection(null)
    const url = new URL(window.location.href)
    url.searchParams.set('ruta', id)
    window.history.replaceState(null, '', url)
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setSelection(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const chips = [
    { icon: Users, text: '7 amigos' },
    { icon: CalendarDays, text: 'Abril · 5 días' },
    { icon: Bike, text: '≤ 50 km/día' },
    { icon: Clock, text: '07:30 – 12:30' },
  ]

  return (
    <div className="min-h-screen pb-10">
      <header className="bg-cypress-800 text-cream-50">
        <div className="mx-auto max-w-7xl px-4 pb-6 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-cream-200">
              <span className="rounded-lg bg-terra-600 p-1.5"><Bike size={18} className="text-white" /></span>
              Cicloturismo · Toscana
            </div>
            <nav className="flex gap-1 text-sm">
              <a href="#comparar" className="rounded-full px-3 py-1.5 hover:bg-white/10">Comparar</a>
              <a href="#votar" className="flex items-center gap-1 rounded-full bg-terra-600 px-3 py-1.5 font-semibold text-white hover:bg-terra-500">
                <Vote size={14} /> Votar
              </a>
            </nav>
          </div>
          <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Toscana en bici: <span className="text-ochre-400">elige nuestra ruta</span>
          </h1>
          <p className="mt-2 max-w-2xl text-cream-200">
            4 propuestas de 5 días, nivel bajo/medio, pedaleo por la mañana y tardes libres. Toca pueblos y etapas en el
            mapa para ver qué visitar, dónde dormir y cómo es cada tramo.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map(({ icon: Icon, text }) => (
              <span key={text} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm">
                <Icon size={14} /> {text}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-4 px-4 pt-4 sm:px-6">
        <div className="sticky top-0 z-[1050] -mx-4 bg-cream-100/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6">
          <RouteTabs activeId={routeId} onChange={changeRoute} />
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
          <div className="space-y-4">
            <RouteHeader route={route} />

            <div className="relative h-[58vh] min-h-[340px] overflow-hidden rounded-3xl shadow-sm ring-1 ring-cream-300 lg:h-[560px]">
              <RouteMap route={route} selection={selection} onSelect={setSelection} />
              <div className="pointer-events-none absolute bottom-6 left-2 z-[500] rounded-xl bg-cream-50/90 px-3 py-2 text-[11px] shadow">
                <div className="flex items-center gap-2">
                  <span className="h-1 w-6 rounded" style={{ background: route.color }} /> e-bike recomendada
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <span className="h-0 w-6 border-t-[3px] border-dashed" style={{ borderColor: route.color }} /> gravel suficiente
                </div>
              </div>
              <div className="pointer-events-none absolute right-2 top-2 z-[500] flex items-center gap-1.5 rounded-full bg-cream-50/90 px-3 py-1.5 text-xs font-medium shadow">
                <MousePointerClick size={13} /> Toca un pueblo o una etapa
              </div>
            </div>

            <DayTimeline route={route} selection={selection} onSelect={setSelection} />
            <BikeRental route={route} />
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            {selection ? (
              <DetailPanel
                key={`${selection.type}-${selection.id}`}
                route={route}
                selection={selection}
                onSelect={setSelection}
                onClose={() => setSelection(null)}
              />
            ) : (
              <div className="hidden rounded-3xl border-2 border-dashed border-cream-300 p-6 text-center text-cypress-700 lg:block">
                <MousePointerClick className="mx-auto mb-3" size={28} />
                <p className="font-display text-lg font-bold">Explora la ruta</p>
                <p className="mt-1 text-sm">
                  Pulsa un <MapPin size={13} className="inline" /> pueblo para ver qué visitar por la tarde y dónde dormir,
                  o una <RouteIcon size={13} className="inline" /> etapa para ver km, desnivel, firme y bici recomendada.
                </p>
              </div>
            )}
          </aside>
        </div>

        <CompareTable activeId={routeId} onChange={(id) => { changeRoute(id); window.scrollTo({ top: 0, behavior: 'smooth' }) }} />
        <VoteShare route={route} />
        <TripInfo />

        <footer className="px-2 pt-2 text-center text-xs text-cypress-600">
          Distancias y desniveles estimados para planificar; revisad el track definitivo (Komoot/RideWithGPS) antes de salir.
          Alojamientos y precios orientativos: confirmad disponibilidad para 7 personas y sitio para las bicis.
          <br />Mapa © colaboradores de OpenStreetMap.
        </footer>
      </main>
    </div>
  )
}
