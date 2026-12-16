import { Bike, ExternalLink, MapPin, ArrowRightLeft } from 'lucide-react'

export function RentalList({ route }) {
  return (
    <ul className="space-y-2">
      {route.rentals.map((r) => (
        <li key={r.name} className="rounded-2xl border border-cream-300 bg-white p-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="font-semibold">{r.name}</div>
            {r.oneWay && (
              <span className="flex items-center gap-1 rounded-full bg-cypress-50 px-2 py-0.5 text-xs font-semibold text-cypress-700">
                <ArrowRightLeft size={12} /> Entrega/recogida en otro sitio
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-xs font-medium text-terra-600">
            <MapPin size={12} /> {r.where}
          </div>
          <p className="mt-1 text-sm text-cypress-700">{r.note}</p>
          <a
            href={r.url}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white hover:brightness-110"
            style={{ background: route.color }}
          >
            Ver web y reservar <ExternalLink size={12} />
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function BikeRental({ route }) {
  return (
    <section className="rounded-3xl bg-cream-50 p-4 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold">
        <Bike size={20} /> Dónde alquilar las bicis
      </h2>
      <p className="mt-1 text-sm text-cypress-700">{route.transport.start}</p>
      <div className="mt-3">
        <RentalList route={route} />
      </div>
      <p className="mt-3 text-xs text-cypress-600">
        Pedid presupuesto para 7 bicis con alforjas, casco y kit de reparación, con 4–6 semanas de antelación. Confirmad
        por escrito dónde se recogen y se devuelven.
      </p>
    </section>
  )
}
