import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, TileLayer, Polyline, Marker, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { getStagePath } from '../data/routesData'

// Marcadores 100 % HTML/CSS (divIcon): no dependen de las imágenes PNG de Leaflet,
// que suelen romperse al empaquetar con Vite en producción.
function townIcon(town, color, active) {
  const size = active ? 38 : 30
  const label = town.role === 'start-end' ? `${town.day}·${town.endDay}` : town.day
  const ring = active ? '0 0 0 4px rgba(255,255,255,.9), 0 4px 12px rgba(0,0,0,.35)' : '0 2px 6px rgba(0,0,0,.3)'
  return L.divIcon({
    className: 'town-marker',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${
      town.role === 'stage' ? '#fdf9f2' : color
    };border:3px solid ${color};box-shadow:${ring};display:flex;align-items:center;justify-content:center;font:700 ${
      town.role === 'start-end' ? 10 : 13
    }px Inter,sans-serif;color:${town.role === 'stage' ? color : '#fff'}">${label}</div>`,
  })
}

// Proveedores de mapa base sin clave de API. Si el primero falla (varios tiles con error
// y ninguno cargado), se pasa automáticamente al siguiente.
const TILE_PROVIDERS = [
  {
    id: 'osm',
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  },
  {
    id: 'esri',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap',
    maxZoom: 19,
  },
]

function BaseLayer() {
  const [idx, setIdx] = useState(0)
  const stats = useRef({ ok: 0, err: 0 })
  const provider = TILE_PROVIDERS[idx]
  return (
    <TileLayer
      key={provider.id}
      url={provider.url}
      attribution={provider.attribution}
      maxZoom={provider.maxZoom}
      eventHandlers={{
        tileload: () => { stats.current.ok += 1 },
        tileerror: () => {
          stats.current.err += 1
          if (stats.current.ok === 0 && stats.current.err >= 4 && idx < TILE_PROVIDERS.length - 1) {
            stats.current = { ok: 0, err: 0 }
            setIdx(idx + 1)
          }
        },
      }}
    />
  )
}

function FitBounds({ route }) {
  const map = useMap()
  useEffect(() => {
    const pts = route.stages.flatMap((s) => getStagePath(route, s))
    map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 11 })
  }, [route, map])
  return null
}

function FocusSelection({ route, selection }) {
  const map = useMap()
  useEffect(() => {
    if (!selection) return
    if (selection.type === 'town') {
      const t = route.towns.find((x) => x.id === selection.id)
      if (t) map.flyTo(t.coords, Math.max(map.getZoom(), 11), { duration: 0.6 })
    } else {
      const st = route.stages.find((x) => x.id === selection.id)
      if (st) map.flyToBounds(L.latLngBounds(getStagePath(route, st)), { padding: [50, 50], duration: 0.6 })
    }
  }, [selection, route, map])
  return null
}

export default function RouteMap({ route, selection, onSelect }) {
  const stagePaths = useMemo(
    () => route.stages.map((s) => ({ stage: s, path: getStagePath(route, s) })),
    [route],
  )

  return (
    <MapContainer
      center={route.towns[0].coords}
      zoom={9}
      scrollWheelZoom={false}
      className="h-full w-full"
      attributionControl
    >
      <BaseLayer />
      <FitBounds route={route} />
      <FocusSelection route={route} selection={selection} />

      {stagePaths.map(({ stage, path }) => {
        const active = selection?.type === 'stage' && selection.id === stage.id
        const select = () => onSelect({ type: 'stage', id: stage.id })
        return (
          <Fragment key={stage.id}>
            {/* halo blanco */}
            <Polyline positions={path} pathOptions={{ color: '#fff', weight: active ? 11 : 8, opacity: 0.9 }} interactive={false} />
            <Polyline
              positions={path}
              pathOptions={{
                color: route.color,
                weight: active ? 7 : 5,
                opacity: selection && !active ? 0.55 : 1,
                dashArray: stage.bike === 'ebike' ? null : '10 8',
                lineCap: 'round',
              }}
              interactive={false}
            />
            {/* zona táctil ancha e invisible para el móvil */}
            <Polyline
              positions={path}
              pathOptions={{ color: route.color, weight: 26, opacity: 0 }}
              eventHandlers={{ click: select }}
            >
              <Tooltip sticky direction="top">
                Día {stage.day} · {stage.km} km · +{stage.gain} m
              </Tooltip>
            </Polyline>
          </Fragment>
        )
      })}

      {route.towns.map((town) => {
        const active = selection?.type === 'town' && selection.id === town.id
        return (
          <Marker
            key={town.id}
            position={town.coords}
            icon={townIcon(town, route.color, active)}
            zIndexOffset={active ? 1000 : 0}
            eventHandlers={{ click: () => onSelect({ type: 'town', id: town.id }) }}
          >
            <Tooltip permanent direction="right" offset={[16, 0]} className="town-label">
              {town.name}
            </Tooltip>
          </Marker>
        )
      })}
    </MapContainer>
  )
}
