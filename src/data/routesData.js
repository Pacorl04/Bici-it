/**
 * Datos de las 4 alternativas de cicloturismo por la Toscana (abril, 5 días, 7 personas).
 *
 * Convenciones:
 *  - coords: [latitud, longitud] (WGS84). Coordenadas reales del centro de cada pueblo.
 *  - stage.waypoints: puntos de paso intermedios (pueblos reales) para dibujar un trazado orientativo.
 *  - stage.gain / stage.loss: desnivel positivo / negativo acumulado en metros (estimado sobre la variante ciclable).
 *  - stage.ridingMinutes: tiempo en movimiento estimado para un grupo de nivel bajo/medio
 *    (≈15 km/h en llano + ≈10 min por cada 100 m de subida; con e-bike algo menos).
 *  - stage.surface: % de strade bianche/caminos, % de carretera secundaria y % de carril bici/paseo.
 *  - Precios de alojamiento: orientativos por persona y noche (temporada media, abril).
 *    Confirmad siempre disponibilidad y precio antes de reservar: los albergues de peregrinos
 *    suelen pedir credencial y donativo, y las plazas para 7 personas se agotan en Semana Santa y el 25 de abril.
 */

export const TRIP = {
  title: 'Toscana en bici · 5 días',
  group: 7,
  month: 'Abril',
  maxKmPerDay: 50,
  rideStart: '07:30',
  rideEnd: '12:30',
  midMorningStopMinutes: 30,
}

export const BIKE_TYPES = {
  ebike: {
    label: 'E-Bike trekking',
    short: 'E-Bike',
    description:
      'Bici eléctrica de trekking con alforjas. Imprescindible cuando hay más de ~500 m de subida para un nivel bajo/medio: todo el grupo llega junto y fresco.',
  },
  gravel: {
    label: 'Gravel',
    short: 'Gravel',
    description:
      'Bici gravel muscular con neumático 40 mm o más. Perfecta en etapas llanas o con poca subida y mucha strada bianca.',
  },
}

export const routes = [
  // ───────────────────────────────────────────────────────────────────────────
  // ALTERNATIVA 1 · VÍA FRANCÍGENA
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'francigena',
    number: 1,
    name: 'Vía Francígena',
    tag: 'Clásica',
    subtitle: 'Lucca → Buonconvento',
    color: '#b5532f',
    circular: false,
    difficulty: 3,
    logistics: 5,
    tagline:
      'La ruta de los peregrinos: la mejor red de albergues económicos de Toscana, torres medievales y tren directo al inicio y al final.',
    pros: [
      'Albergues de peregrinos baratos en cada final de etapa',
      'Tren directo a Lucca (desde Pisa/Florencia) y desde Buonconvento (a Siena)',
      'Señalización oficial Francígena también para bicis',
    ],
    cons: [
      'Día 2 con ~820 m de subida (mejor con e-bike)',
      'Algunos tramos compartidos con peregrinos a pie: ir despacio',
    ],
    transport: {
      start: 'Tren a Lucca: desde Pisa Centrale (~30 min) o Firenze SMN (~1 h 20 min). Recoger las bicis en Lucca la tarde del día 0.',
      end: 'Tren regional Buonconvento → Siena (~30 min) y de ahí a Florencia (~1 h 30 min). Devolución de bicis en Buonconvento o Siena (acordarlo con la empresa).',
    },
    rentals: [
      { name: 'CCT Bike Rental · Vía Francígena', where: 'Entrega en tu hotel de salida', url: 'https://cctbikerental.com/rentals/via-francigena-bike-hire', oneWay: true, note: 'Llevan las bicis al hotel de Lucca y las recogen en cualquier hotel de la ruta: ideal para terminar en Buonconvento. Mínimo 5 días de alquiler y reservar con al menos 5 días de antelación. Gravel/allroad; preguntad por e-bikes.' },
      { name: 'Tourist Center Lucca', where: 'Piazzale Ricasoli 203 (frente a la estación)', url: 'https://www.lokki.rent/en/rental-point/tourist-center-lucca-bike-rental', oneWay: false, note: 'Bicis de paseo, trekking y e-bikes. Normalmente se devuelven en Lucca: preguntad si recogen en Buonconvento o Siena con suplemento.' },
      { name: 'Turismo de Lucca · todas las tiendas de alquiler', where: 'Listado oficial con teléfonos', url: 'https://turismo.lucca.it/en/bicycle-rentals', oneWay: false, note: 'Útil para pedir presupuesto a varias tiendas a la vez para 7 bicis.' },
    ],
    towns: [
      {
        id: 'lucca',
        name: 'Lucca',
        coords: [43.8429, 10.5027],
        day: 0,
        role: 'start',
        description: 'Ciudad amurallada perfecta para el primer paseo en bici y la recogida del material.',
        mustSee: [
          { name: 'Paseo por las murallas', desc: '4,2 km de muralla renacentista arbolada: la vuelta de prueba ideal con las bicis recién recogidas.' },
          { name: 'Piazza dell\'Anfiteatro', desc: 'Plaza ovalada construida sobre el anfiteatro romano. Aperitivo al atardecer.' },
          { name: 'Torre Guinigi', desc: 'La torre con encinas en la azotea; vistas a los tejados y los Alpes Apuanos.' },
        ],
        hostels: [
          { name: 'Lucca Hostel & Rooms San Frediano', bookQuery: 'Lucca Hostel & Rooms San Frediano', type: 'Hostel', price: '≈ 28–38 €', note: 'Antiguo albergue juvenil San Frediano (Via della Cavallerizza 12), dentro de las murallas. Confirmad que está abierto y que hay sitio para las bicis.' },
          { name: 'Apartamento entero en el centro histórico', type: 'Apartamento 7–8 plazas', price: '≈ 35–45 €', note: 'Buena opción para cocinar la cena de bienvenida; pedir planta baja o garaje para las bicis.' },
        ],
        logistics: 'Varias tiendas de alquiler junto a Piazza Santa Maria. Reservad 7 bicis + alforjas con 3–4 semanas de antelación y pedid recogida final en Buonconvento.',
      },
      {
        id: 'sanminiato',
        name: 'San Miniato',
        coords: [43.6797, 10.8493],
        day: 1,
        role: 'stage',
        description: 'Pueblo en lo alto de una colina, capital de la trufa blanca, a mitad de camino entre Pisa y Florencia.',
        mustSee: [
          { name: 'Rocca di Federico II', desc: 'Torre en la cima con vistas de 360° sobre el valle del Arno.' },
          { name: 'Prato del Duomo', desc: 'Explanada de la catedral, con la fachada de cerámicas medievales.' },
          { name: 'Merienda de trufa', desc: 'Crostini o tagliolini al tartufo en cualquier trattoria del centro (en abril, trufa marzuolo).' },
        ],
        hostels: [
          { name: 'Accoglienza pellegrini Convento di San Francesco', type: 'Albergue de peregrinos', price: '≈ 15–25 € (donativo)', note: 'Pide credencial del peregrino. Habitaciones compartidas, ideal para grupos.' },
          { name: 'Affittacamere en San Miniato Alto', type: 'Pensión', price: '≈ 35–45 €', note: 'Habitaciones dobles/triples; confirmar sitio cubierto para bicis.' },
        ],
        logistics: 'La subida final al casco alto es corta pero empinada (~120 m). Supermercado en San Miniato Basso.',
      },
      {
        id: 'sangimignano',
        name: 'San Gimignano',
        coords: [43.4677, 11.0432],
        day: 2,
        role: 'stage',
        description: 'El "Manhattan medieval": 14 torres en pie sobre los viñedos de Vernaccia.',
        mustSee: [
          { name: 'Torre Grossa', desc: 'La única torre que se puede subir: mejor a última hora para evitar grupos.' },
          { name: 'Piazza della Cisterna', desc: 'Helado en la heladería campeona del mundo y fotos del pozo del siglo XIII.' },
          { name: 'Rocca di Montestaffoli', desc: 'Jardín con olivos y la mejor vista del atardecer sobre las torres.' },
        ],
        hostels: [
          { name: 'Monastero di San Girolamo', type: 'Acogida religiosa', price: '≈ 30–40 €', note: 'Monjas que acogen peregrinos dentro de las murallas. Horario de cierre nocturno.' },
          { name: 'Agriturismo a las afueras (casale entero)', type: 'Agriturismo', price: '≈ 35–45 €', note: 'A 2–3 km del centro, con piscina y desayuno; útil si las plazas del centro están llenas.' },
        ],
        logistics: 'Coches prohibidos en el centro: las bicis pueden entrar empujando por Porta San Giovanni. Mucho turismo por la tarde-noche: reservad mesa para 7.',
      },
      {
        id: 'monteriggioni',
        name: 'Monteriggioni',
        coords: [43.3900, 11.2234],
        day: 3,
        role: 'stage',
        description: 'Castillo amurallado circular con 14 torres, citado por Dante en la Divina Comedia.',
        mustSee: [
          { name: 'Camino de ronda de la muralla', desc: 'Pasarela sobre las murallas con vistas a la Montagnola senese.' },
          { name: 'Abbadia a Isola', desc: 'Abadía románica a 3 km (por pista llana) donde empieza el tramo más bonito hacia Siena.' },
          { name: 'Museo de armaduras', desc: 'Pequeño museo donde se pueden probar cascos y cotas de malla. Muy de grupo.' },
        ],
        hostels: [
          { name: 'Ostello Contessa Ava dei Lambardi (Abbadia a Isola)', url: 'https://monteriggioniturismo.it/en/hospitality/contessa-ava-dei-lambardi-hostel', urlLabel: 'Web de turismo de Monteriggioni', type: 'Albergue de peregrinos', price: '≈ 15–20 € (donativo)', note: 'En la abadía, literas, cocina compartida. Plazas limitadas: llamad con antelación.' },
          { name: 'Accoglienza Parrocchia di Monteriggioni', type: 'Albergue de peregrinos', price: '≈ 15–25 €', note: 'Dentro del recinto amurallado, con credencial.' },
        ],
        logistics: 'Dentro del castillo solo hay un par de restaurantes y no hay supermercado: comprad provisiones en Colle Val d\'Elsa.',
      },
      {
        id: 'siena',
        name: 'Siena',
        coords: [43.3188, 11.3308],
        day: 4,
        role: 'stage',
        description: 'La ciudad gótica por excelencia, con la plaza más bonita de Italia.',
        mustSee: [
          { name: 'Piazza del Campo y Torre del Mangia', desc: '400 escalones para ver la plaza en forma de concha desde arriba.' },
          { name: 'Duomo y suelo de mármol', desc: 'Catedral blanquinegra; en abril el pavimento suele estar parcialmente descubierto.' },
          { name: 'Santa Maria della Scala', desc: 'Antiguo hospital de peregrinos convertido en museo: cierre perfecto para la Francígena.' },
        ],
        hostels: [
          { name: 'Siena Hostel Guidoriccio', url: 'https://es.hoteles.com/ho442795/siena-hostel-guidoriccio-siena-italia/', urlLabel: 'Ver y reservar en Hoteles.com', type: 'Hostel', price: '≈ 25–35 €', note: 'Fuera del centro (bus 10 min), aparcamiento seguro para bicis.' },
          { name: 'Alma Domus', url: 'https://www.booking.com/hotel/it/alma-domus.es.html', urlLabel: 'Ver y reservar en Booking', type: 'Casa religiosa', price: '≈ 40–50 €', note: 'Junto a San Domenico, con vistas al Duomo. Habitaciones triples.' },
          { name: 'Apartamento en Contrada', type: 'Apartamento 7–8 plazas', price: '≈ 35–45 €', note: 'Buscad uno con bajo o patio: en Siena no se puede circular por muchas calles del centro.' },
        ],
        logistics: 'Llegada muy temprano (~10:30): hay tiempo para todo. Centro ZTL y con cuestas fuertes: dejad las bicis en el alojamiento y moveos a pie.',
      },
      {
        id: 'buonconvento',
        name: 'Buonconvento',
        coords: [43.1336, 11.4836],
        day: 5,
        role: 'end',
        description: 'Pequeño burgo amurallado en la confluencia del Arbia y el Ombrone; final de etapa y estación de tren.',
        mustSee: [
          { name: 'Museo d\'Arte Sacra della Val d\'Arbia', desc: 'Pequeño museo con tablas sienesas de primer nivel.' },
          { name: 'Museo della Mezzadria', desc: 'Museo etnográfico sobre la vida rural toscana; muy recomendable.' },
          { name: 'Comida de despedida', desc: 'Pici al ragù o cacio e pepe en las trattorie de Via Soccini antes del tren.' },
        ],
        hostels: [
          { name: 'Accoglienza pellegrini parroquial', type: 'Albergue de peregrinos', price: '≈ 15–20 € (donativo)', note: 'Solo si alargáis una noche más.' },
          { name: 'Agriturismo en la Val d\'Arbia', type: 'Agriturismo', price: '≈ 35–45 €', note: 'Opción para una última noche tranquila antes de volver.' },
        ],
        logistics: 'Estación a 5 min del centro (línea Siena–Grosseto). Trenes cada 1–2 h: consultad horarios de Trenitalia el día antes.',
      },
    ],
    stages: [
      {
        id: 'f1', day: 1, from: 'lucca', to: 'sanminiato',
        km: 44, gain: 380, loss: 250, ridingMinutes: 200,
        surface: { bianca: 35, secondary: 50, cyclepath: 15 },
        bike: 'gravel',
        bikeReason: 'Etapa casi llana por el valle del Arno: una gravel basta; e-bike opcional para quien quiera ir más cómodo.',
        difficulty: 'Fácil',
        stop: { name: 'Ponte a Cappiano', km: 27, desc: 'Puente-fortaleza de los Medici sobre el canal Usciana. Café y cornetto.' },
        waypoints: [[43.8166, 10.6779], [43.7486, 10.7562], [43.7315, 10.8086]],
        notes: 'Salida por la vía Francígena hacia Altopascio (antiguo hospital de peregrinos). Atención al cruce de la SP 436 en Fucecchio.',
      },
      {
        id: 'f2', day: 2, from: 'sanminiato', to: 'sangimignano',
        km: 42, gain: 820, loss: 550, ridingMinutes: 245,
        surface: { bianca: 55, secondary: 45, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'La etapa reina: crestas de colinas con rampas de hasta el 12 % en tierra. Con e-bike el grupo no se rompe.',
        difficulty: 'Exigente',
        stop: { name: 'Gambassi Terme', km: 24, desc: 'Pieve de Santa Maria a Chianni (s. XII) y bar en la plaza para recargar agua.' },
        waypoints: [[43.6150, 10.8950], [43.5370, 10.9510], [43.4950, 11.0100]],
        notes: 'Tramo de strade bianche muy fotogénico entre Coiano y Gambassi. En caso de lluvia, variante por carretera SP 4.',
      },
      {
        id: 'f3', day: 3, from: 'sangimignano', to: 'monteriggioni',
        km: 34, gain: 520, loss: 600, ridingMinutes: 195,
        surface: { bianca: 50, secondary: 50, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Sube y baja constante entre Colle y Strove: e-bike recomendada, gravel viable para los más en forma.',
        difficulty: 'Moderada',
        stop: { name: 'Colle di Val d\'Elsa', km: 14, desc: 'Colle Alta y su calle medieval; tiendas de cristal artesano.' },
        waypoints: [[43.4430, 11.0900], [43.4227, 11.1257], [43.3810, 11.2030]],
        notes: 'Paso por la abadía de Abbadia a Isola en el km 30. Llegada a Monteriggioni por camino de tierra con su silueta al frente.',
      },
      {
        id: 'f4', day: 4, from: 'monteriggioni', to: 'siena',
        km: 24, gain: 430, loss: 380, ridingMinutes: 150,
        surface: { bianca: 60, secondary: 30, cyclepath: 10 },
        bike: 'ebike',
        bikeReason: 'Corta pero con el repecho final a Porta Camollia: e-bike o gravel con desarrollos cortos.',
        difficulty: 'Moderada',
        stop: { name: 'Pian del Lago', km: 10, desc: 'Llanura de un antiguo lago desecado y Castello della Chiocciola; parada para fotos.' },
        waypoints: [[43.3620, 11.2550], [43.3500, 11.2800], [43.3350, 11.3050]],
        notes: 'Entrada a Siena por Porta Camollia, como los peregrinos. Llegada sobre las 10:30: tarde muy larga en Siena.',
      },
      {
        id: 'f5', day: 5, from: 'siena', to: 'buonconvento',
        km: 28, gain: 300, loss: 420, ridingMinutes: 145,
        surface: { bianca: 45, secondary: 55, cyclepath: 0 },
        bike: 'gravel',
        bikeReason: 'Etapa en ligero descenso por la Val d\'Arbia: perfecta para gravel.',
        difficulty: 'Fácil',
        stop: { name: 'Grancia di Cuna', km: 13, desc: 'Granero fortificado medieval del hospital de Santa Maria della Scala; único en Europa.' },
        waypoints: [[43.2690, 11.3990], [43.2550, 11.4150], [43.2069, 11.4422]],
        notes: 'Salida por Porta Romana. Las primeras horas son las más tranquilas de tráfico en la Via Cassia: preferid el trazado Francígena paralelo.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ALTERNATIVA 2 · CHIANTI CIRCULAR
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'chianti',
    number: 2,
    name: 'Colinas del Chianti',
    tag: 'Circular',
    subtitle: 'Florencia → Greve → Castellina → Radda → Impruneta → Florencia',
    color: '#7b2d43',
    circular: true,
    difficulty: 4,
    logistics: 4,
    tagline:
      'Circular desde Florencia entre viñedos de Chianti Classico: sin trenes intermedios, mismo punto de alquiler al inicio y al final.',
    pros: [
      'Sin traslados: se recogen y devuelven las bicis en el mismo sitio',
      'Paisaje de viñedos y castillos todo el rato; catas cada tarde',
      'Florencia al principio y al final',
    ],
    cons: [
      'La ruta con más desnivel (~3.200 m): e-bike casi obligatoria',
      'Pocos albergues: más agriturismi y apartamentos (algo más caros)',
    ],
    transport: {
      start: 'Vuelo/tren a Florencia. Recoger las 7 bicis la tarde del día 0 en una tienda del centro (zona Santa Croce/San Niccolò).',
      end: 'Fin en Florencia: devolución de bicis en el mismo punto. Ninguna conexión adicional necesaria.',
    },
    rentals: [
      { name: 'Florence by Bike', where: 'Florencia (cerca de la estación SMN)', url: 'https://www.lokki.rent/it/punto-noleggio/florencebybike', oneWay: false, note: 'Tienda con 30 años de experiencia: e-bikes de trekking y gravel, y rutas de varios días por el Chianti. Al ser circular, recogéis y devolvéis en el mismo sitio.' },
      { name: 'E-Bike Travel', where: 'Florencia y Siena', url: 'https://ebiketravel.it/en/', oneWay: false, note: 'Alquiler y tours de e-bike; preguntad por alquiler de 5 días con alforjas para 7 personas.' },
      { name: 'Freedome · e-bike en Florencia', where: 'Florencia', url: 'https://freedome.it/en/activity/ebike-rental-florence/', oneWay: false, note: 'Plataforma de reservas online de e-bikes con track en el móvil. Plan B si las tiendas no tienen 7 bicis libres.' },
    ],
    towns: [
      {
        id: 'florencia',
        name: 'Florencia',
        coords: [43.7696, 11.2558],
        day: 0,
        endDay: 5,
        role: 'start-end',
        description: 'Cuna del Renacimiento: punto de salida (día 0) y de llegada (día 5) del circuito.',
        mustSee: [
          { name: 'Piazzale Michelangelo y San Miniato al Monte', desc: 'Atardecer sobre el Duomo; en bici es el último repecho del viaje.' },
          { name: 'Mercato Centrale', desc: 'Planta alta con puestos de comida: cena fácil para 7 sin reservar.' },
          { name: 'Oltrarno y Santo Spirito', desc: 'Talleres artesanos y la plaza con más ambiente local para el spritz.' },
        ],
        hostels: [
          { name: 'Plus Florence', url: 'https://www.hostelworld.com/hosteldetails.php/PLUS-Florence/Florence/22996', urlLabel: 'Ver y reservar en Hostelworld', type: 'Hostel', price: '≈ 30–45 €', note: 'Habitaciones de 6–8 camas, piscina cubierta y garaje.' },
          { name: 'Ostello Bello Firenze', bookQuery: 'Ostello Bello Firenze', type: 'Hostel', price: '≈ 35–50 €', note: 'Junto a la estación SMN, ambiente social, desayuno incluido.' },
          { name: 'Hostel Archi Rossi', url: 'https://www.booking.com/hotel/it/ostello-archi-rossi.es.html', urlLabel: 'Ver y reservar en Booking', type: 'Hostel', price: '≈ 30–45 €', note: 'Jardín interior, habitaciones privadas para grupos.' },
        ],
        logistics: 'Centro histórico en ZTL; las bicis sí pueden circular. Reservad Uffizi/Accademia con antelación si queréis visitarlos el día 0 o 5.',
      },
      {
        id: 'greve',
        name: 'Greve in Chianti',
        coords: [43.5852, 11.3168],
        day: 1,
        role: 'stage',
        description: 'Capital comercial del Chianti Classico, con su plaza triangular porticada.',
        mustSee: [
          { name: 'Piazza Matteotti', desc: 'Plaza con soportales y la Antica Macelleria Falorni (finocchiona y salami de jabalí).' },
          { name: 'Montefioralle', desc: 'Aldea fortificada a 2 km, una de las más bonitas de Italia. Paseo a pie al atardecer.' },
          { name: 'Cata en enoteca', desc: 'Enotecas con dispensadores de vino por copa: 20–30 vinos de la DOCG para comparar.' },
        ],
        hostels: [
          { name: 'Albergo del Chianti', bookQuery: 'Albergo del Chianti Greve', type: 'Hotel sencillo', price: '≈ 45–55 €', note: 'En la misma plaza, habitaciones triples.' },
          { name: 'Agriturismo con casale entero', type: 'Agriturismo', price: '≈ 35–50 €', note: 'Varios en las colinas a 2–4 km; buscad uno para 8 con cocina.' },
        ],
        logistics: 'Supermercado y tiendas de bici en el pueblo. Reservad cata en bodega (muchas cierran el domingo).',
      },
      {
        id: 'castellina',
        name: 'Castellina in Chianti',
        coords: [43.4703, 11.2873],
        day: 2,
        role: 'stage',
        description: 'Pueblo fortificado sobre la cresta entre los valles del Arbia, Elsa y Pesa.',
        mustSee: [
          { name: 'Via delle Volte', desc: 'Pasadizo medieval cubierto que recorre la muralla.' },
          { name: 'Rocca y Museo Archeologico del Chianti', desc: 'Torre con vistas y hallazgos etruscos de la zona.' },
          { name: 'Tumulo di Montecalvario', desc: 'Túmulo etrusco transitable del s. VII a. C. a 10 min a pie.' },
        ],
        hostels: [
          { name: 'Affittacamere en el centro histórico', type: 'Pensión', price: '≈ 40–50 €', note: 'Habitaciones dobles/triples en casas de piedra.' },
          { name: 'Casa vacanze en Fonterutoli', type: 'Apartamento 7–8 plazas', price: '≈ 40–50 €', note: 'A 5 km, en la aldea de la bodega Mazzei; muy tranquila.' },
        ],
        logistics: 'Pequeño supermercado (Coop) en el pueblo. Muchos restaurantes cierran entre semana en abril: reservad.',
      },
      {
        id: 'radda',
        name: 'Radda in Chianti',
        coords: [43.4862, 11.3739],
        day: 3,
        role: 'stage',
        description: 'Antigua capital de la Liga del Chianti, a 530 m entre bosques y viñas.',
        mustSee: [
          { name: 'Palazzo del Podestà', desc: 'Fachada cubierta de escudos de los antiguos podestà.' },
          { name: 'Castello di Volpaia', desc: 'Aldea-castillo intacta a 7 km (o a pie 1 h) con bodega en antiguas iglesias.' },
          { name: 'Ghiacciaia y camminamento', desc: 'Antigua nevera medieval y paseo por el camino de ronda de la muralla.' },
        ],
        hostels: [
          { name: 'Casa per ferie / affittacamere en Radda', type: 'Pensión', price: '≈ 35–50 €', note: 'Pocas plazas: es el alojamiento a reservar primero.' },
          { name: 'Agriturismo en Volpaia o La Villa', type: 'Agriturismo', price: '≈ 40–50 €', note: 'Apartamentos para 4 + 4; cena casera bajo petición.' },
        ],
        logistics: 'Pueblo pequeño: un solo minimarket. Llevad cena resuelta o reservad trattoria con antelación.',
      },
      {
        id: 'impruneta',
        name: 'Impruneta',
        coords: [43.6855, 11.2549],
        day: 4,
        role: 'stage',
        description: 'Pueblo del cotto (terracota) toscano a las puertas de Florencia.',
        mustSee: [
          { name: 'Basilica di Santa Maria', desc: 'Santuario con templetes de Michelozzo y cerámicas de Della Robbia.' },
          { name: 'Talleres de cotto', desc: 'Fornaci centenarias donde aún se hacen macetas y baldosas a mano.' },
          { name: 'Peposo dell\'Impruneta', desc: 'Guiso de ternera con pimienta y Chianti, el plato local por excelencia.' },
        ],
        hostels: [
          { name: 'Agriturismo en Impruneta', type: 'Agriturismo', price: '≈ 35–45 €', note: 'Numerosos en las colinas, muchos con apartamentos para grupos.' },
          { name: 'Apartamento en el centro', type: 'Apartamento 7–8 plazas', price: '≈ 35–45 €', note: 'Junto a la plaza de la basílica.' },
        ],
        logistics: 'Bus urbano a Florencia (~30 min) por si alguien prefiere adelantar la vuelta o tiene un problema mecánico.',
      },
    ],
    stages: [
      {
        id: 'c1', day: 1, from: 'florencia', to: 'greve',
        km: 38, gain: 780, loss: 590, ridingMinutes: 235,
        surface: { bianca: 30, secondary: 60, cyclepath: 10 },
        bike: 'ebike',
        bikeReason: 'Salir de Florencia ya implica subir a San Polo: e-bike para que el primer día no queme al grupo.',
        difficulty: 'Exigente',
        stop: { name: 'San Polo in Chianti', km: 20, desc: 'Campos de lirios (iris) que florecen a finales de abril; bar en la plaza.' },
        waypoints: [[43.7580, 11.3200], [43.7090, 11.3330], [43.6750, 11.3420], [43.6260, 11.3260]],
        notes: 'Salida a las 07:30 por Bagno a Ripoli para evitar el tráfico. Desde San Polo, carretera estrecha y muy tranquila por Dudda.',
      },
      {
        id: 'c2', day: 2, from: 'greve', to: 'castellina',
        km: 34, gain: 720, loss: 380, ridingMinutes: 220,
        surface: { bianca: 45, secondary: 55, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Subida a Panzano y crestas hasta Castellina, rampas en tierra: e-bike recomendada.',
        difficulty: 'Exigente',
        stop: { name: 'Panzano in Chianti', km: 9, desc: 'Pieve di San Leolino y la famosa carnicería de Dario Cecchini.' },
        waypoints: [[43.5450, 11.3140], [43.5180, 11.3250], [43.4950, 11.3050]],
        notes: 'Variante por Lucarelli en strada bianca con vistas a la Conca d\'Oro. Con lluvia, usad la SR 222 (más tráfico).',
      },
      {
        id: 'c3', day: 3, from: 'castellina', to: 'radda',
        km: 32, gain: 680, loss: 730, ridingMinutes: 215,
        surface: { bianca: 50, secondary: 50, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Bucle por el sur del Chianti con subidas cortas y repetidas: e-bike.',
        difficulty: 'Moderada',
        stop: { name: 'Vagliagli', km: 16, desc: 'Aldea entre viñas con un bar-alimentari y una pequeña iglesia románica.' },
        waypoints: [[43.4380, 11.2970], [43.4110, 11.3730], [43.4450, 11.3900]],
        notes: 'Pasa por la bodega de Fonterutoli (km 5). Directo serían 11 km; el bucle da sentido a la mañana y deja la tarde libre en Radda.',
      },
      {
        id: 'c4', day: 4, from: 'radda', to: 'impruneta',
        km: 46, gain: 760, loss: 1010, ridingMinutes: 255,
        surface: { bianca: 35, secondary: 65, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'La etapa más larga del viaje con subida a Volpaia: e-bike con batería cargada al 100 %.',
        difficulty: 'Exigente',
        stop: { name: 'Greve in Chianti', km: 23, desc: 'Segunda pasada por la plaza: café y avituallamiento en Falorni.' },
        waypoints: [[43.5150, 11.3700], [43.5450, 11.3140], [43.5852, 11.3168], [43.6600, 11.2930]],
        notes: 'Salid puntuales a las 07:30: es la única etapa que apura el horario (llegada ≈ 12:15). Descenso largo desde Strada in Chianti.',
      },
      {
        id: 'c5', day: 5, from: 'impruneta', to: 'florencia',
        km: 15, gain: 260, loss: 470, ridingMinutes: 85,
        surface: { bianca: 20, secondary: 60, cyclepath: 20 },
        bike: 'gravel',
        bikeReason: 'Corta y casi toda en bajada: cualquier bici vale.',
        difficulty: 'Fácil',
        stop: { name: 'Certosa del Galluzzo', km: 8, desc: 'Monasterio cartujo del s. XIV con visita guiada por los monjes.' },
        waypoints: [[43.7150, 11.2400], [43.7360, 11.2350], [43.7629, 11.2650]],
        notes: 'Entrada triunfal por Piazzale Michelangelo. Devolución de bicis antes de comer: tarde libre en Florencia.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ALTERNATIVA 3 · CRETE SENESI Y VAL D'ORCIA
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'valdorcia',
    number: 3,
    name: 'Crete Senesi y Val d\'Orcia',
    tag: 'Postal icónica',
    subtitle: 'Siena → Asciano → San Quirico d\'Orcia → Pienza → Montalcino → Buonconvento',
    color: '#b7801a',
    circular: false,
    difficulty: 4,
    logistics: 3,
    tagline:
      'La Toscana de las postales: colinas de arcilla, cipreses en fila, Brunello y aguas termales en Bagno Vignoni.',
    pros: [
      'Los paisajes más famosos de Toscana (Patrimonio UNESCO)',
      'Termas al aire libre en Bagno Vignoni y Bagni San Filippo',
      'Inicio y fin en estaciones de tren (Siena / Buonconvento)',
    ],
    cons: [
      'Albergues escasos: sobre todo agriturismi y affittacamere',
      'Día 4 con ~850 m de subida (Montalcino está a 560 m)',
    ],
    transport: {
      start: 'Tren o bus a Siena (desde Florencia ~1 h 20 min). Recogida de bicis en Siena la tarde del día 0.',
      end: 'Tren Buonconvento → Siena (~30 min). Muchas empresas de alquiler de Siena recogen las bicis en Buonconvento con suplemento.',
    },
    rentals: [
      { name: 'E-Bike Siena', where: 'Siena', url: 'https://www.lokki.rent/en/rental-point/ebikesiena', oneWay: true, note: 'Especialistas en e-bikes y strade bianche; ofrecen entrega. Preguntad por recogida en Buonconvento al final.' },
      { name: 'CCT Bike Rental · Siena', where: 'Entrega en tu hotel de Siena', url: 'https://cctbikerental.com/rentals/siena-roma-via-francigena-bike-rentals', oneWay: true, note: 'Entregan en el hotel y recogen en otro hotel del recorrido. Mínimo 5 días; reservar con al menos 5 días de antelación.' },
      { name: 'E-Bike Travel Siena', where: 'Via Mentana 38, Siena', url: 'https://ebiketravel.it/en/', oneWay: false, note: 'Alquiler y tours de e-bike por las strade bianche.' },
      { name: 'Freedome · e-bike en la Val d\'Orcia', where: 'Pienza, Montalcino y alrededores', url: 'https://freedome.it/noleggio-e-bike/val-orcia/', oneWay: false, note: 'Alquiler por días en la zona: plan B si una bici se estropea durante el viaje.' },
    ],
    towns: [
      {
        id: 'siena3',
        name: 'Siena',
        coords: [43.3188, 11.3308],
        day: 0,
        role: 'start',
        description: 'Punto de partida: ciudad gótica y puerta de entrada a las Crete Senesi.',
        mustSee: [
          { name: 'Piazza del Campo', desc: 'La plaza en forma de concha: picnic sentados en el ladrillo al atardecer.' },
          { name: 'Duomo y Biblioteca Piccolomini', desc: 'Frescos de Pinturicchio en colores intactos.' },
          { name: 'Fortezza Medicea', desc: 'Paseo por los bastiones y Enoteca Italiana para la primera copa.' },
        ],
        hostels: [
          { name: 'Siena Hostel Guidoriccio', url: 'https://es.hoteles.com/ho442795/siena-hostel-guidoriccio-siena-italia/', urlLabel: 'Ver y reservar en Hoteles.com', type: 'Hostel', price: '≈ 25–35 €', note: 'Garaje para bicis, habitaciones de grupo.' },
          { name: 'Alma Domus', url: 'https://www.booking.com/hotel/it/alma-domus.es.html', urlLabel: 'Ver y reservar en Booking', type: 'Casa religiosa', price: '≈ 40–50 €', note: 'Céntrica, habitaciones triples, desayuno.' },
        ],
        logistics: 'Recoged las bicis el día 0 por la tarde y probad ajustes de sillín y alforjas en la Fortezza (zona llana y sin coches).',
      },
      {
        id: 'asciano',
        name: 'Asciano',
        coords: [43.2343, 11.5605],
        day: 1,
        role: 'stage',
        description: 'Corazón de las Crete Senesi: colinas lunares de arcilla gris y trigales verdes en abril.',
        mustSee: [
          { name: 'Museo Civico Archeologico e d\'Arte Sacra', desc: 'Pintura sienesa y ajuares etruscos de la necrópolis de Poggio Pinci.' },
          { name: 'Collegiata di Sant\'Agata', desc: 'Iglesia románica de travertino en la parte alta.' },
          { name: 'Atardecer en la Lauretana', desc: 'Volved 3 km por la SP 438 (en coche de apoyo o a pie) para la foto de las Crete al ocaso.' },
        ],
        hostels: [
          { name: 'Agriturismo en las Crete', type: 'Agriturismo', price: '≈ 35–50 €', note: 'Varios casales con apartamentos para grupos alrededor del pueblo.' },
          { name: 'Affittacamere en el centro', type: 'Pensión', price: '≈ 35–45 €', note: 'Opción sencilla a pie de estación.' },
        ],
        logistics: 'Asciano tiene estación de tren (línea Siena–Chiusi): vía de escape si alguien se lesiona.',
      },
      {
        id: 'sanquirico',
        name: 'San Quirico d\'Orcia',
        coords: [43.0583, 11.6053],
        day: 2,
        role: 'stage',
        description: 'Pueblo de la Francígena en plena Val d\'Orcia, base perfecta para las termas.',
        mustSee: [
          { name: 'Horti Leonini', desc: 'Jardín renacentista italiano de setos geométricos, gratuito.' },
          { name: 'Bagno Vignoni', desc: 'A 5 km: plaza-piscina termal del s. XVI. Baño en la Piscina Val di Sole o gratis en el Parco dei Mulini.' },
          { name: 'Capilla de Vitaleta', desc: 'La capillita entre cipreses más fotografiada de Toscana (a 5 km).' },
        ],
        hostels: [
          { name: 'Affittacamere en Via Dante Alighieri', type: 'Pensión', price: '≈ 35–45 €', note: 'Habitaciones sencillas en el eje Francígena.' },
          { name: 'Agriturismo entre San Quirico y Bagno Vignoni', type: 'Agriturismo', price: '≈ 40–50 €', note: 'Ideal para ir a las termas a pie por la tarde.' },
        ],
        logistics: 'Llevad bañador y toalla en las alforjas. La Piscina Val di Sole requiere gorro de baño.',
      },
      {
        id: 'pienza',
        name: 'Pienza',
        coords: [43.0766, 11.6790],
        day: 3,
        role: 'stage',
        description: 'La "ciudad ideal" del Renacimiento, diseñada por el papa Pío II.',
        mustSee: [
          { name: 'Piazza Pio II', desc: 'Plaza renacentista perfecta con Duomo, Palazzo Piccolomini y su jardín colgado.' },
          { name: 'Via dell\'Amore y mirador sur', desc: 'Callejuelas románticas y el paseo de ronda sobre la Val d\'Orcia.' },
          { name: 'Pecorino di Pienza', desc: 'Cata de quesos de oveja (fresco, curado, con trufa) en las tiendas del Corso.' },
        ],
        hostels: [
          { name: 'Affittacamere en el centro histórico', type: 'Pensión', price: '≈ 40–50 €', note: 'Muy demandado: reservad 2 meses antes.' },
          { name: 'Agriturismo en Monticchiello', type: 'Agriturismo', price: '≈ 40–50 €', note: 'Más barato y tranquilo, a 7 km; en la propia etapa.' },
        ],
        logistics: 'Pienza es pequeña y muy turística: cena temprano o reserva obligatoria.',
      },
      {
        id: 'montalcino',
        name: 'Montalcino',
        coords: [43.0577, 11.4890],
        day: 4,
        role: 'stage',
        description: 'La colina del Brunello, coronada por una fortaleza del s. XIV.',
        mustSee: [
          { name: 'Fortezza di Montalcino', desc: 'Camino de ronda con vistas y enoteca dentro del patio.' },
          { name: 'Tempio del Brunello', desc: 'Museo multimedia del vino en el antiguo convento de Sant\'Agostino.' },
          { name: 'Cata de Brunello y Rosso', desc: 'Varias bodegas a pie del centro; el Rosso di Montalcino es más asequible.' },
        ],
        hostels: [
          { name: 'Affittacamere en el centro', type: 'Pensión', price: '≈ 40–50 €', note: 'Pocas habitaciones por casa: tal vez haya que repartirse en 2.' },
          { name: 'Agriturismo en Castelnuovo dell\'Abate', type: 'Agriturismo', price: '≈ 35–45 €', note: 'Junto a Sant\'Antimo, más económico.' },
        ],
        logistics: 'Llegada tras la subida más dura: descansad en la fortaleza. Supermercado en la parte baja del pueblo.',
      },
      {
        id: 'buonconvento3',
        name: 'Buonconvento',
        coords: [43.1336, 11.4836],
        day: 5,
        role: 'end',
        description: 'Burgo amurallado de la Via Cassia, final del viaje con estación de tren.',
        mustSee: [
          { name: 'Museo della Mezzadria', desc: 'La vida campesina de la Val d\'Arbia.' },
          { name: 'Murallas y Porta Senese', desc: 'Paseo corto por el burgo medieval.' },
          { name: 'Comida de despedida', desc: 'Pici cacio e pepe y Brunello por copas antes del tren.' },
        ],
        hostels: [
          { name: 'Agriturismo en la Val d\'Arbia', type: 'Agriturismo', price: '≈ 35–45 €', note: 'Solo si alargáis una noche.' },
          { name: 'Accoglienza pellegrini parroquial', type: 'Albergue de peregrinos', price: '≈ 15–20 €', note: 'Con credencial de peregrino.' },
        ],
        logistics: 'Tren a Siena cada 1–2 h. Coordinad con la empresa de alquiler la hora de recogida de las bicis.',
      },
    ],
    stages: [
      {
        id: 'v1', day: 1, from: 'siena3', to: 'asciano',
        km: 34, gain: 620, loss: 740, ridingMinutes: 205,
        surface: { bianca: 40, secondary: 60, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Sube y baja continuo por las Crete: e-bike para disfrutar del paisaje sin sufrir.',
        difficulty: 'Moderada',
        stop: { name: 'Site Transitoire (Leonina)', km: 21, desc: 'Obra de land art en mitad de las Crete: la foto icónica de la ruta.' },
        waypoints: [[43.2900, 11.3950], [43.2600, 11.4700], [43.2480, 11.5100]],
        notes: 'Tramo por la Lauretana (SP 438), carretera escénica con poco tráfico a primera hora.',
      },
      {
        id: 'v2', day: 2, from: 'asciano', to: 'sanquirico',
        km: 42, gain: 680, loss: 470, ridingMinutes: 245,
        surface: { bianca: 45, secondary: 55, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Etapa larga con rampas en tierra hasta Monte Oliveto: e-bike.',
        difficulty: 'Exigente',
        stop: { name: 'Abbazia di Monte Oliveto Maggiore', km: 12, desc: 'Claustro con los frescos de Signorelli y Sodoma; entrada gratuita.' },
        waypoints: [[43.1751, 11.5442], [43.1530, 11.5900], [43.0900, 11.5480]],
        notes: 'Después de la abadía, strade bianche por San Giovanni d\'Asso (pueblo de la trufa) y Torrenieri.',
      },
      {
        id: 'v3', day: 3, from: 'sanquirico', to: 'pienza',
        km: 28, gain: 560, loss: 480, ridingMinutes: 180,
        surface: { bianca: 50, secondary: 50, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'Corta pero con la subida a Monticchiello: e-bike o gravel con desarrollo corto.',
        difficulty: 'Moderada',
        stop: { name: 'Monticchiello', km: 19, desc: 'Aldea fortificada; justo antes, la famosa carretera de curvas entre cipreses.' },
        waypoints: [[43.0280, 11.6170], [43.0450, 11.6800], [43.0670, 11.7230]],
        notes: 'Paso por Bagno Vignoni en el km 6 (fotos de la plaza termal). Dejad el baño para la tarde.',
      },
      {
        id: 'v4', day: 4, from: 'pienza', to: 'montalcino',
        km: 40, gain: 850, loss: 780, ridingMinutes: 255,
        surface: { bianca: 35, secondary: 65, cyclepath: 0 },
        bike: 'ebike',
        bikeReason: 'La etapa más dura del viaje: subida final a Montalcino (560 m). E-bike imprescindible para nivel bajo/medio.',
        difficulty: 'Exigente',
        stop: { name: 'Abbazia di Sant\'Antimo', km: 28, desc: 'Abadía románica entre olivos; si coincide, canto gregoriano de los monjes.' },
        waypoints: [[43.0583, 11.6053], [43.0180, 11.5650], [42.9947, 11.5160]],
        notes: 'Bajada por la Val d\'Orcia hasta el río y subida por Castelnuovo dell\'Abate. Salid a las 07:30 en punto.',
      },
      {
        id: 'v5', day: 5, from: 'montalcino', to: 'buonconvento3',
        km: 24, gain: 240, loss: 650, ridingMinutes: 120,
        surface: { bianca: 70, secondary: 30, cyclepath: 0 },
        bike: 'gravel',
        bikeReason: 'Mayoritariamente bajada por strade bianche de L\'Eroica: diversión gravel pura.',
        difficulty: 'Fácil',
        stop: { name: 'Torrenieri', km: 10, desc: 'Antiguo pueblo de posta de la Francígena; bar para el último café del viaje.' },
        waypoints: [[43.0800, 11.5150], [43.0900, 11.5480], [43.1150, 11.5100]],
        notes: 'Bajada con frenos a punto: tierra suelta en algunas curvas. Llegada sobre las 10:00.',
      },
    ],
  },

  // ───────────────────────────────────────────────────────────────────────────
  // ALTERNATIVA 4 · COSTA DE LOS ETRUSCOS
  // ───────────────────────────────────────────────────────────────────────────
  {
    id: 'costa',
    number: 4,
    name: 'Costa de los Etruscos',
    tag: 'Suave y costera',
    subtitle: 'Pisa → Livorno → Castiglioncello → Bolgheri → Populonia → Campiglia Marittima',
    color: '#2b7a8c',
    circular: false,
    difficulty: 2,
    logistics: 4,
    tagline:
      'La más suave: pinares, mar Tirreno y pueblos medievales sobre la costa. Menos de la mitad de desnivel que las demás.',
    pros: [
      'Menor desnivel acumulado (~1.200 m): apta para todo el grupo',
      'Carriles bici y pinares junto al mar; posibilidad de baño (agua fría en abril)',
      'Tren directo en el inicio (Pisa) y final (Campiglia Marittima)',
    ],
    cons: [
      'Tramo Livorno–Castiglioncello por la vieja Aurelia con algo de tráfico',
      'Viento de mar por la tarde (por eso se pedalea de mañana)',
    ],
    transport: {
      start: 'Llegada al aeropuerto de Pisa (a 2 km del centro en PisaMover). Recogida de bicis en Pisa la tarde del día 0.',
      end: 'Estación Campiglia Marittima (en Venturina, 4 km bajando) → Pisa Centrale directo (~1 h 15 min). Devolución de bicis acordada en la estación.',
    },
    rentals: [
      { name: 'Freedome · e-bike en Pisa', where: 'Pisa', url: 'https://freedome.it/en/activity/daily-ebike-rental-pisa', oneWay: false, note: 'Alquiler diario de e-bikes; preguntad por 5 días y devolución en Campiglia o en Pisa (volvéis en tren con las bicis).' },
      { name: 'CCT Bike Rental', where: 'Entrega en hoteles de Toscana', url: 'https://cctbikerental.com/', oneWay: true, note: 'Alquiler con entrega y recogida en hotel; pedid presupuesto para Pisa → Campiglia Marittima.' },
      { name: 'Tourist Center Lucca', where: 'Lucca (a 30 min de Pisa en tren)', url: 'https://www.lokki.rent/en/rental-point/tourist-center-lucca-bike-rental', oneWay: false, note: 'Alternativa con trekking y e-bikes si en Pisa no hay 7 bicis disponibles.' },
    ],
    towns: [
      {
        id: 'pisa',
        name: 'Pisa',
        coords: [43.7228, 10.4017],
        day: 0,
        role: 'start',
        description: 'Ciudad universitaria, aeropuerto cercano y punto de partida perfecto.',
        mustSee: [
          { name: 'Piazza dei Miracoli', desc: 'Torre inclinada, Duomo y Baptisterio; subid a la torre con reserva.' },
          { name: 'Lungarni al atardecer', desc: 'Paseo junto al Arno y la iglesia gótica de Santa Maria della Spina.' },
          { name: 'Borgo Stretto y mercado delle Vettovaglie', desc: 'Soportales y aperitivo con ambiente estudiantil.' },
        ],
        hostels: [
          { name: 'Hostel Pisa Tower', url: 'https://www.booking.com/hotel/it/hostel-pisa-tower.es.html', urlLabel: 'Ver y reservar en Booking', type: 'Hostel', price: '≈ 28–40 €', note: 'A 2 min de la torre, habitaciones de 6–8 camas.' },
          { name: 'Apartamento en el centro', type: 'Apartamento 7–8 plazas', price: '≈ 35–45 €', note: 'Muy buena oferta junto al Arno.' },
        ],
        logistics: 'Varias empresas de alquiler en Pisa entregan en el hotel. Ciclovía Pisa–Marina sale del barrio de Porta a Mare.',
      },
      {
        id: 'livorno',
        name: 'Livorno',
        coords: [43.5485, 10.3106],
        day: 1,
        role: 'stage',
        description: 'Ciudad portuaria medicea, canales venecianos y la mejor comida de mar de la costa.',
        mustSee: [
          { name: 'Quartiere Venezia', desc: 'Barrio de canales del s. XVII; paseo en barco por los fosos.' },
          { name: 'Terrazza Mascagni', desc: 'Paseo marítimo ajedrezado de 8.700 baldosas sobre el mar.' },
          { name: 'Cacciucco y torta di ceci', desc: 'Sopa de pescado livornesa y "cinque e cinque" (bocadillo de torta de garbanzos).' },
        ],
        hostels: [
          { name: 'Hostel en el centro de Livorno', type: 'Hostel', price: '≈ 25–35 €', note: 'Opciones junto al puerto, cerca del ferry.' },
          { name: 'Apartamento en Quartiere Venezia', type: 'Apartamento 7–8 plazas', price: '≈ 30–40 €', note: 'La opción más barata de toda la ruta.' },
        ],
        logistics: 'Ciudad grande: candad las bicis dentro del alojamiento. Mercato Centrale (cubierto) para el picnic del día siguiente.',
      },
      {
        id: 'castiglioncello',
        name: 'Castiglioncello',
        coords: [43.4040, 10.4110],
        day: 2,
        role: 'stage',
        description: 'Promontorio de pinos y calas, refugio de pintores macchiaioli y del cine italiano de los 60.',
        mustSee: [
          { name: 'Castello Pasquini', desc: 'Castillo neomedieval rodeado de parque junto al mar.' },
          { name: 'Baia del Quercetano', desc: 'Calas de roca y agua turquesa; paseo panorámico sobre el acantilado.' },
          { name: 'Pineta Marradi', desc: 'Pinar en pleno pueblo, perfecto para la siesta tras la etapa.' },
        ],
        hostels: [
          { name: 'Pensión familiar en Castiglioncello', type: 'Pensión', price: '≈ 40–50 €', note: 'En abril hay buena disponibilidad y precios de temporada baja.' },
          { name: 'Apartamento en Rosignano Solvay', type: 'Apartamento 7–8 plazas', price: '≈ 30–40 €', note: 'A 3 km, más económico y ya en el camino del día 3.' },
        ],
        logistics: 'Estación de tren en el propio pueblo (línea Pisa–Roma): fácil recambio si alguien abandona.',
      },
      {
        id: 'bolgheri',
        name: 'Bolgheri',
        coords: [43.2310, 10.6170],
        day: 3,
        role: 'stage',
        description: 'Aldea del Supertoscano, al final de la avenida de cipreses más famosa de Italia.',
        mustSee: [
          { name: 'Viale dei Cipressi', desc: '5 km de cipreses centenarios desde San Guido (Carducci): la foto del viaje.' },
          { name: 'Castello di Bolgheri', desc: 'Puerta-castillo de ladrillo rojo por la que se entra a la aldea.' },
          { name: 'Cata de Bolgheri DOC', desc: 'Enotecas de la plaza con vinos de Sassicaia, Ornellaia y bodegas pequeñas.' },
        ],
        hostels: [
          { name: 'Agriturismo entre Bolgheri y Donoratico', type: 'Agriturismo', price: '≈ 40–50 €', note: 'Bolgheri tiene pocas camas: dormid en las granjas de alrededor.' },
          { name: 'Apartamento en Marina di Castagneto', type: 'Apartamento 7–8 plazas', price: '≈ 30–40 €', note: 'A 8 km en la costa, abierto ya en abril.' },
        ],
        logistics: 'No hay supermercado en Bolgheri; sí en Donoratico (6 km). Taxis escasos: planificad la cena cerca del alojamiento.',
      },
      {
        id: 'populonia',
        name: 'Populonia',
        coords: [42.9870, 10.4930],
        day: 4,
        role: 'stage',
        description: 'La única ciudad etrusca construida junto al mar, sobre el golfo de Baratti.',
        mustSee: [
          { name: 'Parco Archeologico di Baratti e Populonia', desc: 'Necrópolis etrusca de San Cerbone con túmulos junto a la playa.' },
          { name: 'Rocca di Populonia', desc: 'Torre del s. XV con vista sobre la isla de Elba.' },
          { name: 'Golfo di Baratti al atardecer', desc: 'Playa de arena oscura (escoria de hierro etrusca) y pescado frito en el chiringuito.' },
        ],
        hostels: [
          { name: 'Bungalows en camping de Baratti', type: 'Camping-bungalow', price: '≈ 25–35 €', note: 'Bungalows para 4–6 personas; abren en abril (confirmar fecha).' },
          { name: 'Affittacamere en Populonia Alta', type: 'Pensión', price: '≈ 40–50 €', note: 'Muy pocas habitaciones dentro de la aldea.' },
        ],
        logistics: 'Aldea minúscula: comprad comida en San Vincenzo (km 20 de la etapa). El parque arqueológico cierra antes en temporada baja.',
      },
      {
        id: 'campiglia',
        name: 'Campiglia Marittima',
        coords: [43.0590, 10.6140],
        day: 5,
        role: 'end',
        description: 'Pueblo medieval colgado sobre la llanura costera; fin de ruta con tren directo a Pisa.',
        mustSee: [
          { name: 'Rocca di Campiglia', desc: 'Castillo en lo alto del pueblo con vistas a Elba y Córcega en días claros.' },
          { name: 'Parco Archeominerario di San Silvestro', desc: 'Minas etruscas y aldea minera medieval de Rocca San Silvestro.' },
          { name: 'Calidario Terme Etrusche', desc: 'Lago termal a 36 °C en Venturina, junto a la estación: baño final antes del tren.' },
        ],
        hostels: [
          { name: 'Agriturismo en Campiglia', type: 'Agriturismo', price: '≈ 35–45 €', note: 'Si alargáis una noche.' },
          { name: 'Apartamento en Venturina Terme', type: 'Apartamento 7–8 plazas', price: '≈ 30–40 €', note: 'Junto a la estación y las termas.' },
        ],
        logistics: 'La estación "Campiglia Marittima" está en Venturina, 4 km por debajo del pueblo. Trenes directos a Pisa y Roma.',
      },
    ],
    stages: [
      {
        id: 'p1', day: 1, from: 'pisa', to: 'livorno',
        km: 28, gain: 40, loss: 40, ridingMinutes: 120,
        surface: { bianca: 5, secondary: 25, cyclepath: 70 },
        bike: 'gravel',
        bikeReason: 'Llana y por carril bici: gravel o incluso trekking muscular.',
        difficulty: 'Fácil',
        stop: { name: 'Marina di Pisa', km: 12, desc: 'Desembocadura del Arno con los "retoni", cabañas de pesca sobre pilotes.' },
        waypoints: [[43.6720, 10.2770], [43.6290, 10.2930], [43.5900, 10.2950]],
        notes: 'Ciclovía Pisa–Marina y paseo marítimo por Tirrenia y Calambrone, entre pinares. Día de rodaje perfecto.',
      },
      {
        id: 'p2', day: 2, from: 'livorno', to: 'castiglioncello',
        km: 24, gain: 320, loss: 300, ridingMinutes: 135,
        surface: { bianca: 0, secondary: 80, cyclepath: 20 },
        bike: 'gravel',
        bikeReason: 'Todo asfalto con un par de repechos en los acantilados de Calafuria: gravel sobrada.',
        difficulty: 'Moderada',
        stop: { name: 'Calafuria y Castello del Boccale', km: 13, desc: 'Acantilados de arenisca y torres de vigía sobre el mar.' },
        waypoints: [[43.4960, 10.3260], [43.4740, 10.3360], [43.4580, 10.3720]],
        notes: 'Vieja Aurelia (SP 1) con tráfico moderado: id en fila, con luces y chaleco. A las 07:30 apenas hay coches.',
      },
      {
        id: 'p3', day: 3, from: 'castiglioncello', to: 'bolgheri',
        km: 42, gain: 180, loss: 80, ridingMinutes: 180,
        surface: { bianca: 15, secondary: 45, cyclepath: 40 },
        bike: 'gravel',
        bikeReason: 'Llana por la costa y entre pinares: gravel.',
        difficulty: 'Fácil',
        stop: { name: 'Marina di Cecina', km: 21, desc: 'Paseo marítimo y pineta; bar de playa para el café.' },
        waypoints: [[43.3880, 10.4380], [43.3520, 10.4560], [43.3010, 10.4900], [43.2420, 10.5300], [43.2440, 10.5520]],
        notes: 'Paso por las Spiagge Bianche de Rosignano (km 4). Los últimos 5 km son el Viale dei Cipressi: id despacio y disfrutad.',
      },
      {
        id: 'p4', day: 4, from: 'bolgheri', to: 'populonia',
        km: 40, gain: 380, loss: 300, ridingMinutes: 190,
        surface: { bianca: 25, secondary: 50, cyclepath: 25 },
        bike: 'gravel',
        bikeReason: 'Subidas cortas a Castagneto y a Populonia: gravel o e-bike para quien vaya más justo.',
        difficulty: 'Moderada',
        stop: { name: 'San Vincenzo', km: 20, desc: 'Puerto deportivo y focaccerias; avituallamiento para la tarde en Populonia.' },
        waypoints: [[43.1610, 10.6100], [43.1000, 10.5390], [43.0500, 10.5200], [43.0000, 10.5100]],
        notes: 'Tramo precioso por el Parco di Rimigliano (pinar costero). Subida final de 2 km a Populonia Alta.',
      },
      {
        id: 'p5', day: 5, from: 'populonia', to: 'campiglia',
        km: 26, gain: 300, loss: 250, ridingMinutes: 145,
        surface: { bianca: 20, secondary: 70, cyclepath: 10 },
        bike: 'gravel',
        bikeReason: 'Llana hasta Venturina y subida final de 4 km: gravel; e-bike si hay piernas cansadas.',
        difficulty: 'Moderada',
        stop: { name: 'Venturina Terme', km: 18, desc: 'Café junto al Calidario; dejad las alforjas en consigna para el baño de la tarde.' },
        waypoints: [[43.0000, 10.5100], [43.0200, 10.5600], [43.0330, 10.6040]],
        notes: 'Subida a Campiglia por la SP 20. Para el tren, volved a bajar a la estación de Venturina (4 km).',
      },
    ],
  },
]

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

export const getRoute = (id) => routes.find((r) => r.id === id) ?? routes[0]

export const getTown = (route, townId) => route.towns.find((t) => t.id === townId)

export const getStagePath = (route, stage) => [
  getTown(route, stage.from).coords,
  ...stage.waypoints,
  getTown(route, stage.to).coords,
]

export function getRouteStats(route) {
  const km = route.stages.reduce((s, st) => s + st.km, 0)
  const gain = route.stages.reduce((s, st) => s + st.gain, 0)
  const minutes = route.stages.reduce((s, st) => s + st.ridingMinutes, 0)
  const bianca = Math.round(route.stages.reduce((s, st) => s + st.surface.bianca * st.km, 0) / km)
  const ebikeDays = route.stages.filter((st) => st.bike === 'ebike').length
  const maxKm = Math.max(...route.stages.map((st) => st.km))
  return { km, gain, minutes, bianca, ebikeDays, maxKm, days: route.stages.length }
}

export function formatMinutes(min) {
  const h = Math.floor(min / 60)
  const m = min % 60
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, '0')} min`
}

/** Hora estimada de llegada saliendo a las 07:30 con parada de media mañana. */
export function arrivalTime(stage) {
  const [h, m] = TRIP.rideStart.split(':').map(Number)
  const total = h * 60 + m + stage.ridingMinutes + TRIP.midMorningStopMinutes
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`
}

export const dayLabel = (town) => {
  if (town.role === 'start-end') return `Día ${town.day} (salida) y día ${town.endDay} (llegada)`
  if (town.role === 'start') return `Día ${town.day} · Llegada la víspera y recogida de bicis`
  if (town.role === 'end') return `Día ${town.day} · Fin del viaje`
  return `Día ${town.day} · Noche ${town.day}`
}

const bookingSearch = (query) =>
  `https://www.booking.com/searchresults.es.html?ss=${encodeURIComponent(query)}&group_adults=7&no_rooms=3&group_children=0`

/** Enlace de reserva de cada alojamiento: web/ficha directa si la hay; si no, búsqueda en Booking para 7 personas. */
export function lodgingLink(hostel, town) {
  if (hostel.url) return { href: hostel.url, label: hostel.urlLabel ?? 'Ver web' }
  if (hostel.bookQuery) return { href: bookingSearch(hostel.bookQuery), label: 'Ver y reservar en Booking' }
  if (/peregrinos|religiosa/i.test(hostel.type)) {
    return {
      href: `https://www.google.com/search?q=${encodeURIComponent(`${hostel.name} ${town.name} contatti`)}`,
      label: 'Buscar teléfono y contacto (se reserva llamando)',
    }
  }
  return { href: bookingSearch(`${town.name}, Toscana`), label: `Buscar en Booking en ${town.name} (7 personas)` }
}

export const APRIL_TIPS = [
  { title: 'Clima', text: 'Mañanas de 6–10 °C y tardes de 17–21 °C. Lluvia 6–8 días al mes: chubasquero y cubre-zapatillas en la alforja.' },
  { title: 'Luz', text: 'Amanece entre 06:45 (1 abril) y 06:15 (30 abril): a las 07:30 ya hay luz de sobra. Llevad igualmente luz trasera.' },
  { title: 'Festivos', text: 'Pascua 2027 cae el 28 de marzo, y el 25 de abril (Liberazione) es festivo nacional: evitad esas fechas o reservad muy pronto.' },
  { title: 'Grupo de 7', text: 'Haced 2 grupos (4 + 3) con un "escoba" en cada uno. Un kit de reparación compartido y una bomba por grupo.' },
  { title: 'Reservas', text: 'Bicis y albergues con 4–6 semanas de antelación. Pedid confirmación escrita del sitio para guardar 7 bicis bajo techo.' },
  { title: 'Seguro', text: 'Tarjeta sanitaria europea + seguro de viaje que cubra ciclismo. Casco obligatorio de facto en las empresas de alquiler.' },
]
