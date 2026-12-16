import { useEffect, useState } from 'react'
import { Vote, Check, Share2, MessageCircle, RotateCcw } from 'lucide-react'
import { routes, getRouteStats } from '../data/routesData'

const VOTES_KEY = 'toscana-bici:votes'
const MY_VOTE_KEY = 'toscana-bici:my-vote'

const read = (key, fallback) => {
  try {
    const v = localStorage.getItem(key)
    return v ? JSON.parse(v) : fallback
  } catch {
    return fallback
  }
}

const routeUrl = (id) => `${window.location.origin}${window.location.pathname}?ruta=${id}`

export default function VoteShare({ route }) {
  const [votes, setVotes] = useState(() => read(VOTES_KEY, {}))
  const [myVote, setMyVote] = useState(() => read(MY_VOTE_KEY, null))
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(VOTES_KEY, JSON.stringify(votes))
      localStorage.setItem(MY_VOTE_KEY, JSON.stringify(myVote))
    } catch { /* modo privado: sin persistencia */ }
  }, [votes, myVote])

  const vote = (id) => {
    setVotes((v) => {
      const next = { ...v }
      if (myVote) next[myVote] = Math.max(0, (next[myVote] ?? 0) - 1)
      if (myVote !== id) next[id] = (next[id] ?? 0) + 1
      return next
    })
    setMyVote((cur) => (cur === id ? null : id))
  }

  // Contar votos de amigos que te los dicen por WhatsApp (contador local de "mesa")
  const addTally = (id, delta) =>
    setVotes((v) => ({ ...v, [id]: Math.max(0, (v[id] ?? 0) + delta) }))

  const reset = () => { setVotes({}); setMyVote(null) }

  const s = getRouteStats(route)
  const shareText =
    `🚲 Toscana en bici (abril) — voto por la *Alt. ${route.number}: ${route.name}*\n` +
    `${route.subtitle}\n${s.km} km en 5 días · +${s.gain.toLocaleString('es-ES')} m · pedaleo 07:30–12:30\n` +
    `Mírala y vota la tuya 👉 ${routeUrl(route.id)}`
  const waHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`

  const nativeShare = async () => {
    const data = { title: 'Toscana en bici', text: shareText.replace(/\n👉.*$/, ''), url: routeUrl(route.id) }
    if (navigator.share) {
      try { await navigator.share(data) } catch { /* cancelado */ }
    } else {
      await navigator.clipboard?.writeText(routeUrl(route.id))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const total = Object.values(votes).reduce((a, b) => a + b, 0)
  const isMine = myVote === route.id

  return (
    <section id="votar" className="rounded-3xl bg-cypress-800 p-4 text-cream-50 shadow-sm sm:p-5">
      <h2 className="flex items-center gap-2 font-display text-xl font-bold">
        <Vote size={20} /> ¿Cuál hacemos?
      </h2>
      <p className="mt-1 text-sm text-cream-200">
        Vota en este dispositivo y comparte tu elección en el grupo. El recuento es local: si quieres hacer de
        "mesa electoral", suma con +/− los votos que vayan llegando por WhatsApp.
      </p>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <button
          onClick={() => vote(route.id)}
          className={`flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 font-semibold transition ${
            isMine ? 'bg-cream-50 text-cypress-900' : 'text-white hover:brightness-110'
          }`}
          style={isMine ? undefined : { background: route.color }}
        >
          {isMine ? <Check size={18} /> : <Vote size={18} />}
          {isMine ? `Has votado la Alt. ${route.number} (toca para quitar)` : `Votar esta ruta (Alt. ${route.number})`}
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-4 py-3 font-semibold text-cypress-900 hover:brightness-105"
        >
          <MessageCircle size={18} /> Compartir por WhatsApp
        </a>
        <button
          onClick={nativeShare}
          className="flex items-center justify-center gap-2 rounded-2xl border border-cream-50/30 px-4 py-3 font-semibold hover:bg-white/10"
        >
          <Share2 size={18} /> {copied ? '¡Enlace copiado!' : 'Enlace'}
        </button>
      </div>

      <ul className="mt-4 space-y-2">
        {routes.map((r) => {
          const n = votes[r.id] ?? 0
          const pct = total ? (n / total) * 100 : 0
          return (
            <li key={r.id} className="flex items-center gap-3 text-sm">
              <span className="w-28 shrink-0 truncate sm:w-44">{r.number}. {r.name}</span>
              <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/15">
                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: r.color }} />
              </div>
              <span className="w-5 text-right font-bold">{n}</span>
              <span className="flex gap-1">
                <button aria-label={`Restar voto a ${r.name}`} onClick={() => addTally(r.id, -1)} className="h-6 w-6 rounded-full bg-white/10 hover:bg-white/20">−</button>
                <button aria-label={`Sumar voto a ${r.name}`} onClick={() => addTally(r.id, 1)} className="h-6 w-6 rounded-full bg-white/10 hover:bg-white/20">+</button>
              </span>
            </li>
          )
        })}
      </ul>
      <div className="mt-3 flex items-center justify-between text-xs text-cream-200">
        <span>{total} {total === 1 ? 'voto' : 'votos'} de 7 amigos</span>
        <button onClick={reset} className="flex items-center gap-1 hover:text-white"><RotateCcw size={12} /> Reiniciar</button>
      </div>
    </section>
  )
}
