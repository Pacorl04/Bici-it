import {
  X, MapPin, CalendarDays, Landmark, BedDouble, Info, Route, Mountain, Clock, Bike, Coffee,
  ExternalLink, ArrowRight, Flag,
} from 'lucide-react'
import { RentalList } from './BikeRental'
import {
  BIKE_TYPES, getTown, formatMinutes, arrivalTime, dayLabel, lodgingLink, TRIP,
} from '../data/routesData'

function Section({ icon: Icon, title, children }) {
  return (
    <section className="mt-5">
      <h4 className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cypress-600">
        <Icon size={15} /> {title}
      </h4>
      {children}
    </section>
  )
}

function Stat({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl bg-cream-100 p-3">
      <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wide text-cypress-600">
        <Icon size={13} /> {label}
      </div>
      <div className="mt-1 text-lg font-bold leading-tight" style={accent ? { color: accent } : undefined}>
        {value}
      </div>
    </div>
  )
}

function TownDetail({ route, town, onSelect }) {
  const arriving = route.stages.find((s) => s.to === town.id)
  const leaving = route.stages.find((s) => s.from === town.id)
  return (
    <>
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-full p-2 text-white" style={{ background: route.color }}>
          {town.role === 'stage' ? <MapPin size={18} /> : <Flag size={18} />}
        </div>
        <div>
          <h3 className="font-display text-2xl font-bold leading-tight">{town.name}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm font-medium" style={{ color: route.color }}>
            <CalendarDays size={14} /> {dayLabel(town)}
          </p>
        </div>
      </div>
      <p className="mt-3 text-sm text-cypress-800">{town.description}</p>

      <Section icon={Landmark} title="3 imprescindibles para la tarde">
        <ol className="space-y-2">
          {town.mustSee.map((p, i) => (
            <li key={p.name} className="flex gap-3 rounded-xl bg-cream-100 p-3">
              <span
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ background: route.color }}
              >
                {i + 1}
              </span>
              <div>
                <div className="text-sm font-semibold">{p.name}</div>
                <div className="text-sm text-cypress-700">{p.desc}</div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section icon={BedDouble} title="Alojamiento económico para 7">
        <ul className="space-y-2">
          {town.hostels.map((h) => (
            <li key={h.name} className="rounded-xl border border-cream-300 bg-white p-3">
              <div className="flex items-start justify-between gap-2">
                <div className="text-sm font-semibold">{h.name}</div>
                <span className="shrink-0 rounded-full bg-cypress-50 px-2 py-0.5 text-xs font-semibold text-cypress-700">
                  {h.price}
                </span>
              </div>
              <div className="mt-0.5 text-xs font-medium uppercase tracking-wide text-terra-600">{h.type}</div>
              <p className="mt-1 text-sm text-cypress-700">{h.note}</p>
              {(() => {
                const link = lodgingLink(h, town)
                return (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-cypress-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cypress-600"
                  >
                    {link.label} <ExternalLink size={12} />
                  </a>
                )
              })()}
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-cypress-600">Precios orientativos por persona y noche en abril.</p>
      </Section>

      <Section icon={Info} title="Notas logísticas">
        <p className="rounded-xl bg-ochre-400/15 p-3 text-sm text-cypress-900">{town.logistics}</p>
      </Section>

      {(town.role === 'start' || town.role === 'start-end') && (
        <Section icon={Bike} title="Dónde alquilar las bicis">
          <RentalList route={route} />
        </Section>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {arriving && (
          <button
            onClick={() => onSelect({ type: 'stage', id: arriving.id })}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-cream-100"
          >
            <Route size={14} /> Etapa de llegada (día {arriving.day})
          </button>
        )}
        {leaving && (
          <button
            onClick={() => onSelect({ type: 'stage', id: leaving.id })}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-cream-100"
          >
            Etapa siguiente (día {leaving.day}) <ArrowRight size={14} />
          </button>
        )}
      </div>
    </>
  )
}

function SurfaceBar({ surface }) {
  const parts = [
    { key: 'bianca', label: 'Strade bianche / camino', color: '#c9952e', value: surface.bianca },
    { key: 'secondary', label: 'Carretera secundaria', color: '#3c5a45', value: surface.secondary },
    { key: 'cyclepath', label: 'Carril bici / paseo', color: '#2b7a8c', value: surface.cyclepath },
  ].filter((p) => p.value > 0)
  return (
    <div>
      <div className="flex h-3 overflow-hidden rounded-full">
        {parts.map((p) => (
          <div key={p.key} style={{ width: `${p.value}%`, background: p.color }} title={`${p.label}: ${p.value} %`} />
        ))}
      </div>
      <ul className="mt-2 space-y-1">
        {parts.map((p) => (
          <li key={p.key} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
            <span className="flex-1 text-cypress-800">{p.label}</span>
            <span className="font-semibold">{p.value} %</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function StageDetail({ route, stage, onSelect }) {
  const from = getTown(route, stage.from)
  const to = getTown(route, stage.to)
  const bike = BIKE_TYPES[stage.bike]
  const diffColor = { Fácil: '#4f7259', Moderada: '#c9952e', Exigente: '#b5532f' }[stage.difficulty]
  return (
    <>
      <div className="flex items-start gap-3">
        <div className="mt-1 rounded-full p-2 text-white" style={{ background: route.color }}>
          <Route size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold" style={{ color: route.color }}>Etapa · Día {stage.day}</p>
          <h3 className="font-display text-xl font-bold leading-tight">
            {from.name} <span className="text-cypress-500">→</span> {to.name}
          </h3>
          <span
            className="mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-semibold text-white"
            style={{ background: diffColor }}
          >
            {stage.difficulty}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Stat icon={Route} label="Distancia" value={`${stage.km} km`} accent={route.color} />
        <Stat icon={Mountain} label="Desnivel +" value={`${stage.gain} m`} />
        <Stat icon={Clock} label="Pedaleo" value={formatMinutes(stage.ridingMinutes)} />
        <Stat icon={Flag} label="Llegada aprox." value={arrivalTime(stage)} />
      </div>
      <p className="mt-2 text-xs text-cypress-600">
        Salida {TRIP.rideStart} · incluye {TRIP.midMorningStopMinutes} min de parada · desnivel − {stage.loss} m
      </p>

      <Section icon={Route} title="Tipo de firme">
        <SurfaceBar surface={stage.surface} />
      </Section>

      <Section icon={Bike} title="Bicicleta recomendada">
        <div className="rounded-xl border-2 p-3" style={{ borderColor: route.color }}>
          <div className="font-semibold">{bike.label}</div>
          <p className="mt-1 text-sm text-cypress-700">{stage.bikeReason}</p>
        </div>
      </Section>

      <Section icon={Coffee} title="Parada de media mañana">
        <div className="rounded-xl bg-cream-100 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold">{stage.stop.name}</span>
            <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold">km {stage.stop.km}</span>
          </div>
          <p className="mt-1 text-sm text-cypress-700">{stage.stop.desc}</p>
        </div>
      </Section>

      <Section icon={Info} title="Notas de la etapa">
        <p className="rounded-xl bg-ochre-400/15 p-3 text-sm">{stage.notes}</p>
      </Section>

      <div className="mt-5 flex flex-wrap gap-2">
        {[from, to].map((t) => (
          <button
            key={t.id}
            onClick={() => onSelect({ type: 'town', id: t.id })}
            className="inline-flex items-center gap-1.5 rounded-full border border-cream-300 bg-white px-3 py-1.5 text-sm font-medium hover:bg-cream-100"
          >
            <MapPin size={14} /> {t.name}
          </button>
        ))}
      </div>
    </>
  )
}

export default function DetailPanel({ route, selection, onSelect, onClose }) {
  const town = selection.type === 'town' ? getTown(route, selection.id) : null
  const stage = selection.type === 'stage' ? route.stages.find((s) => s.id === selection.id) : null
  if (!town && !stage) return null

  return (
    <div
      role="dialog"
      aria-label={town ? town.name : `Etapa día ${stage.day}`}
      className="animate-sheet fixed inset-x-0 bottom-0 z-[1100] max-h-[66vh] overflow-y-auto rounded-t-3xl bg-cream-50 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_40px_rgba(0,0,0,.25)] lg:relative lg:z-auto lg:max-h-[calc(100vh-7rem)] lg:rounded-3xl lg:pt-5 lg:shadow-sm"
    >
      <div className="sticky top-0 z-10 -mx-5 -mt-3 mb-2 flex items-center justify-between bg-cream-50 px-5 pt-3 pb-1 lg:static lg:m-0 lg:h-0 lg:p-0">
        <div className="mx-auto h-1.5 w-12 rounded-full bg-cream-300 lg:hidden" />
        <button
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-2 rounded-full bg-cream-200 p-1.5 text-cypress-800 hover:bg-cream-300 lg:right-4 lg:top-4"
        >
          <X size={18} />
        </button>
      </div>
      {town && <TownDetail route={route} town={town} onSelect={onSelect} />}
      {stage && <StageDetail route={route} stage={stage} onSelect={onSelect} />}
    </div>
  )
}
