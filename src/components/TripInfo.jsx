import { Sun, CloudRain, CalendarX, Users, BedDouble, ShieldCheck, Clock } from 'lucide-react'
import { APRIL_TIPS, TRIP } from '../data/routesData'

const ICONS = [CloudRain, Sun, CalendarX, Users, BedDouble, ShieldCheck]

export default function TripInfo() {
  return (
    <section className="rounded-3xl bg-cream-50 p-4 shadow-sm sm:p-5">
      <h2 className="font-display text-xl font-bold">Claves del viaje en abril</h2>
      <div className="mt-3 flex items-center gap-3 rounded-2xl bg-terra-50 p-3 text-sm">
        <Clock size={20} className="shrink-0 text-terra-600" />
        <p>
          <b>Horario tipo:</b> desayuno 06:45 · salida {TRIP.rideStart} · parada de café ~10:00 · llegada antes de{' '}
          {TRIP.rideEnd} · comida, siesta y tarde libre para visitar.
        </p>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {APRIL_TIPS.map((t, i) => {
          const Icon = ICONS[i]
          return (
            <div key={t.title} className="rounded-2xl bg-cream-100 p-3">
              <div className="flex items-center gap-2 font-semibold"><Icon size={16} className="text-cypress-600" /> {t.title}</div>
              <p className="mt-1 text-sm text-cypress-800">{t.text}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
