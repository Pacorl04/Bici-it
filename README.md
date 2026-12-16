# 🚲 Toscana en bici · 5 días · Grupo de 7

App web mobile-first para elegir entre 4 rutas de cicloturismo por la Toscana (abril, nivel bajo/medio, máx. 50 km/día, pedaleo de 07:30 a 12:30, albergues económicos).

- **4 alternativas**: Vía Francígena (172 km) · Chianti circular (165 km) · Crete Senesi y Val d'Orcia (168 km) · Costa de los Etruscos (160 km).
- **Mapa interactivo** (Leaflet + OpenStreetMap): toca un pueblo (imprescindibles, albergues, logística) o una etapa (km, desnivel, tiempo, firme, bici y parada de media mañana).
- **Dónde alquilar las bicis** en cada ruta y **enlaces de reserva** de cada alojamiento.
- **Comparativa**, **votación** (contador local) y **compartir por WhatsApp** con enlace directo a cada ruta (`?ruta=francigena|chianti|valdorcia|costa`).
- Todos los datos en [`src/data/routesData.js`](src/data/routesData.js).

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera ./dist
```

## Despliegue en Render

`render.yaml` define un Static Site (`npm install && npm run build`, publica `./dist`, rewrite `/* → /index.html`).
En dashboard.render.com: **New → Blueprint** → elige este repositorio → **Apply**.

> Distancias, desniveles y alojamientos son orientativos: revisad el track final y confirmad plazas para 7 personas y sitio para las bicis.
