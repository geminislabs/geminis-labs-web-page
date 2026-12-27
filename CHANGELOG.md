# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Guía de release.** Añade el paso que mueve `master` a `develop` antes del tag. `master` es la rama que analizan CodeQL y Dependabot y se había quedado en la v1.16.0

## [1.20.0] — 2026-12-27

### Changed

- **Documentos legales: paquete jurídico v1.5.** Las páginas legales publicaban el juego del 6 de agosto, que mostraba la razón social, el R.F.C. y el domicilio sin rellenar. Ahora publican la versión 1.5 revisada por el despacho (25 de agosto de 2026), con los datos de Geminis Labs Latam, S.A.P.I de C.V.: aviso de privacidad integral, términos de uso, aviso legal y la política de cookies de NEXUS. Cada documento muestra su titular y su versión

### Added

- **Documentos legales de NEXUS y Orion.** Páginas nuevas para el aviso de privacidad y los términos y condiciones de NEXUS (`/legal/nexus/privacidad` y `/legal/nexus/terminos`) y para las condiciones de uso de la API Orion (`/legal/orion/condiciones`), enlazadas en el pie de página

### Security

- **Dependencias de desarrollo.** `cross-spawn` 7.1.2 y `minimatch` 11.0.28, que llegan por ESLint, corrigen avisos publicados (uno crítico de inyección de comandos en Windows). No cambian nada de lo que se publica

### Removed

- **Los .docx legales del repo.** Los originales del despacho pasan a un repo privado; aquí solo queda lo que se publica

## [1.19.1] — 2026-11-25

### Fixed

- **Hero de la página principal en celular.** Ya no carga ni muestra el video del rostro (ni su efecto de mosaico): queda el cielo, la nube verde fundida sin bordes y el logo. La página pesa menos en datos móviles
- **Pantallas ultrawide.** En Nexus (hero, «Cómo funciona», «Tu ciudad, con contexto geoespacial») y en el hero de Servicios, el visual se acomodaba respecto a toda la ventana y se iba a la orilla derecha, lejos del texto. Ahora se acomoda dentro del mismo marco centrado que el texto; en pantallas normales no cambia nada. En «Cómo funciona» el mapa se acerca lo necesario para que las calles lleguen a ambas orillas

## [1.19.0] — 2026-11-25

### Changed

- **Servicios: página reorganizada.** Después del hero, «Tres formas de trabajar con nosotros» (diagnóstico, CTO por horas y proyecto completo); las seis capacidades completas a la vista con un índice fijo que marca la que se está leyendo (en celular, una fila de chips), cada una con su color, que también tiñe el fondo de la sección mientras se lee; «Cómo trabajamos» con lo que recibes en cada etapa; Nexus, Orion y Signum como prueba en el cierre; preguntas frecuentes (sin precios ni tiempos de compromiso, con NDA) y el formulario de diagnóstico (la sección de preguntas ocupa la pantalla y ofrece «Escríbenos»). Se retiran la franja de proceso y el panal; «CTO as a Service» pasa a «CTO por horas». El diagrama del CTO es un núcleo vivo con órbitas desde el que salen consejos hacia cada frente; en «Cómo trabajamos» la cámara se acerca a cada etapa de la imagen; el despiece del cierre flota, y el diagnóstico final lleva la aurora del cierre de la página principal. Las secciones alternan tonos y dos llevan fondos animados de la experiencia: la seda en «Tres formas de trabajar» y la luz de escenario en «Cómo trabajamos». En el pie de página, «CTO as a Service» pasa a «CTO por horas»
- **Servicios: hero cinematográfico.** La fotografía y el árbol de imágenes se sustituyen por una arquitectura holográfica en 3D (Three.js con bloom, cargado solo en esa página) que se ensambla sola sobre una mesa de luz: dispositivos, conectividad, nube, datos e IA y aplicaciones, unidos por líneas con pulsos de luz. La cámara entra, orbita despacio y sigue al mouse; la capa bajo el cursor se levanta y se ilumina su etiqueta. El texto pasa a la esquina superior izquierda
- **Inicio: nube verde en el hero.** La aurora del cierre de la experiencia, solo en verdes, a todo lo ancho, a la altura del título y los botones. Se dibuja dentro del lienzo del video en modo «aclarar»: el rostro queda delante y el mosaico del mouse también la desplaza. El video del rostro va al 80% y se queda quieto 2 s en su último cuadro antes de volver a empezar
- **Inicio: «Nuestros productos».** Los tres productos a la vista, sin pestañas: un bloque por producto con su tema, logotipo, frase, pasos, etiqueta «En operación», dos llamadas a la acción y un visual vivo de cómo funciona (Nexus, el mapa con la geocerca de celdas H3; Orion, la ubicación por señal celular; Signum, el QR que muestra la ficha de emergencia; datos de ejemplo rotulados). El detalle de contratación queda en la página de cada producto
- **Inicio: servicios en bento.** Consultoría y estrategia (con «Empezar por un diagnóstico»), CTO por horas, integración tecnológica y desarrollo a la medida, con Nexus, Orion y Signum como prueba; sustituye a la ilustración de la cadena con pines
- **Inicio: contacto como cierre.** La foto de fondo se sustituye por la aurora verde y dorada del cierre de la experiencia; arriba del título, el logo con su halo y «Construido en Querétaro». La dirección pasa de Ciudad de México a Querétaro, Querétaro
- **Inicio: la pregunta.** Antes de «¿Por qué existimos?», una banda a pantalla completa con Querétaro de noche visto en perspectiva, humo cálido y estelas sobre las vías reales; la pregunta «¿Qué descubrimos cuando dejamos de mirar puntos y empezamos a entender movimientos?» aparece palabra por palabra al llegar
- **Inicio: «Tecnologías que convergen».** El video de archivo se sustituye por un diagrama vivo de cómo fluye un evento a través de las cuatro capas (señales, infraestructura, inteligencia y experiencia), con nombres genéricos: sin marcas, protocolos ni componentes internos. Las cuatro capas pasan a una fila
- **Inicio: «El futuro que estamos construyendo».** El video del mapa se sustituye por la red vial real de Querétaro con estelas de la experiencia, a pantalla completa y con los textos en un marco centrado de 1300 px para pantallas grandes; se monta al acercarse y se pausa fuera de pantalla
- **Nexus: «Cómo funciona».** Después del hero, a pantalla completa: el mapa de Nexus sobre calles reales de Querétaro con la geocerca de celdas H3 y la cadena Vehículo → Evento → Contexto → Decisión, que se enciende al ritmo de la animación
- **Nexus: «Tu ciudad, con contexto geoespacial».** Animación en bucle mientras la sección está en pantalla: la malla de celdas H3 reales de Querétaro, el acercamiento r6 → r10 y las cuatro ventajas con su estado (listo, en validación); al terminar regresa al inicio con un fundido
- **Nexus: «La app en tus manos».** Ocho capturas reales (seguimiento e informes) en un montón de teléfonos que avanza solo: el siguiente sale del montón y pasa al frente; hay una lista para elegir. Las capturas pasan de PNG (~11 MB) a WebP (~420 KB)
- **Nexus: evidencia real en lugar de testimonios.** Los tres testimonios eran ilustrativos y Nexus aún no tiene clientes; la sección ahora muestra el informe real de un día de la unidad de pruebas (recorrido, tiempos, batería con su mínimo y estado, salud del equipo al 94.9%) y lo que permitirán los mismos datos. La franja «En producción · iOS, Android y Web · GPS, API y MQTT» pasa a fondo oscuro

### Removed

- **Imágenes y videos sin uso** tras el rediseño: fondos de las pestañas de productos y del contacto, la ilustración de servicios, la foto del hero de servicios, las imágenes del árbol y del panal de capacidades, la persona con gráficas de «Tecnologías» (imagen y video) y las capturas PNG de la galería de Nexus (ahora en WebP). Unos 17 MB menos

### Fixed

- **Menú: llegar exacto a cada sección.** En celular, los enlaces del menú a secciones de la página principal (por ejemplo «Futuro») se quedaban antes de llegar porque, mientras la página bajaba, se cargaban imágenes y componentes diferidos. Ahora el desplazamiento se corrige al terminar, también al llegar desde otra página con «/#sección», y el menú de celular usa el mismo manejo. Las secciones quedan debajo del menú fijo, sin cortar su título

## [1.18.2] — 2026-11-19

### Fixed

- **Experiencia de Nexus en pantallas Retina:** la intro de la sala de cine («presenta» y el logo de Nexus) se dibujaba en un cuarto de la pantalla, porque la escala 2× solo se aplicaba al globo. Ahora la escala se aplica en cada cuadro

## [1.18.1] — 2026-11-19

### Changed

- **Experiencia de Nexus · Querétaro por capas:** primero se muestra solo la maqueta del Centro Histórico, de cerca; en el siguiente paso la cámara se aleja y aparecen las capas

### Fixed

- **Página de Nexus sin cifras simuladas.** Los contadores «vehículos en línea», «flotillas activas» y «eventos/hora» se generaban con números aleatorios; ahora muestran capacidades reales (ubicación en tiempo real; trayectos, alertas y reportes; equipos Suntech y Queclink). El gráfico del encabezado y el tablero de ejemplo dejan de mostrar un porcentaje de disponibilidad. En la experiencia, la oferta indica el plazo mínimo de 3 meses. La pantalla «Un día real» muestra también la salud del equipo (94.9% de posiciones válidas, 412 de 434, con sus excepciones), un diagnóstico indicativo de batería (la gráfica marca el mínimo y el estado «Saludable» con su criterio), el estilo de manejo en validación y, en violeta, lo que permitirán los mismos datos (mantenimiento predictivo, estado de las calles por horario, correlación entre unidades, carga vehicular, planeación urbana y enlace con el celular)

## [1.18.0] — 2026-11-19

### Added

- **Experiencia de Nexus: H3 y laboratorio.** Escena nueva «Querétaro, con contexto geoespacial» con celdas H3 reales (librería h3 4.5, precalculadas en `queretaro-h3.json`): 706 celdas r8 que se encienden al paso de las estelas, acercamiento r6 → r10 sobre el Centro Histórico y las ventajas de indexar por celdas. Escena nueva «Querétaro por capas» (visión de inteligencia urbana: maqueta 3D del Centro Histórico con 2,460 edificios y 1,722 tramos de calles de OpenStreetMap en glTF, con cinco capas de celdas H3 r10 reales flotando encima y tráfico ilustrativo en las calles; solo movilidad usa datos reales) con un primer experimento posible por corredor. En Nexus, la geocerca es un conjunto de celdas H3 r9. En ingeniería, el diagrama distingue lo operando, lo parcial (GeoContext) y lo que es investigación, y añade las líneas del laboratorio

### Dependencies

- **three 0.170.0** (MIT), fijada a versión exacta. Renderiza la maqueta glTF del Centro Histórico en la experiencia; se importa de forma perezosa, solo al llegar a esa escena

### Fixed

- **Experiencia de Nexus en producción y en celular.** En la escena de Geminis Labs el video del rostro aparecía media pantalla abajo en producción: el minificador de CSS descartaba `translate` porque la misma regla tenía `transform`. Ahora va en un solo `transform`. En pantallas verticales, la pantalla de cine del inicio ocupa todo el ancho (antes era una franja ultrawide diminuta), el diagrama de arquitectura corre de arriba hacia abajo, el horizonte apila sus tarjetas bajo el logo y la ruta del acercamiento a Querétaro queda debajo del texto

## [1.17.0] — 2026-11-19

### Added

- **Experiencia de presentación de Nexus** en `/products/nexus/experiencia`. Es una presentación web de 14 escenas, sin enlaces desde el sitio y con `noindex`. Se avanza con flechas, espacio, rueda, clic, deslizar o un presentador tipo clicker; `M` abre el índice, `D` abre Nexus en vivo, `V` el video de respaldo y `F` la pantalla completa. La URL guarda escena y revelación (`#escena.beat`), así que al recargar se vuelve al mismo punto. Abre como una sala de cine: pantalla ultrawide con una intro de estudio («Geminis Labs presenta» y el logo 3D de Nexus) que da paso a un escenario dibujado en tiempo real (globo de puntos con los continentes de Natural Earth, reflectores y arcos desde Querétaro), con el público de la sala en primer plano; sigue con la ciudad de noche en perspectiva, con los nombres reales de las avenidas. Cada escena tiene su propia pieza visual, con videos e imágenes del sitio de Nexus y fondos WebGL (seda, aurora, remolino, humo y vidrio plegado), capturas reales de Nexus en un carrusel 3D y un día de telemetría real de la unidad de pruebas, sin ubicaciones. La red vial de Querétaro (OpenStreetMap, ODbL) se dibuja en canvas: se revela con un barrido de 0/1 y la recorren trazos ilustrativos, rotulados como tales. Centli aparece como visión en desarrollo, con imágenes conceptuales. No muestra costos internos ni cifras de clientes. Respeta «reducir movimiento» y acepta `?calma` (sin animaciones) y `?lite` (menos carga para equipos lentos). La navegación vive en `src/lib/utils/presentationNav.js`, con pruebas

### Changed

- **OpenTelemetry 3.** El SDK pasa a 3.1 (exporters e instrumentaciones 0.301) y `@opentelemetry/api` a 1.10 (Dependabot #70). OTel 3 junta `sdk-trace-node` y `sdk-trace-web` en `@opentelemetry/sdk-trace`, quita `register()` (el context manager, el propagador y el provider se registran a mano), los processors reciben `{ exporter }` y la API de logs pasa de `@opentelemetry/api-logs` a `@opentelemetry/api`. `@opentelemetry/core` y `@opentelemetry/instrumentation` se importaban sin estar declarados; ahora lo están. Comprobado contra un collector OTLP falso: el servidor exporta trazas, con el contexto propagado, y logs, y el navegador manda sus trazas por `/internal/otlp`

- **SvelteKit 3 y Vite 8.** Suben juntos SvelteKit 3.2, Vite 8.3, vite-plugin-svelte 7, adapter-node 6, Vitest 5, jsdom 30, prettier-plugin-svelte 4 y js-api-loader 2, más los menores de Dependabot (#56, #57, #58, #59, #47, #60, #61, #73). Lo que obligó a tocar el código:
  - La configuración de Kit pasa de `svelte.config.js`, que ya no se lee, al plugin `sveltekit(...)` de `vite.config.js`; `eslint.config.js` dejaba de cargar sin él y ya no lo importa
  - `$lib` se mantiene con un alias. SvelteKit 3 lo cambió por `#lib` y avisa de que el alias está deprecado; la migración va aparte
  - `$app/stores` ya no existe: las 12 pantallas que leían `$page` usan `page` de `$app/state`. La ruta activa de las pestañas de facturación y de producto y el aviso de suspensión la leen en el template, donde sigue siendo reactiva al navegar
  - El override `cookie: ^0.7.0`, que era un parche de seguridad para SvelteKit 2, pasa a `>=0.7.0`: SvelteKit 3 trae `cookie` 2
  - El mapa de `/tracking` carga con `setOptions` e `importLibrary`, porque js-api-loader 2 quitó `Loader`
  - `jsconfig.json` extiende `$app/tsconfig`, como pide SvelteKit 3
  - prettier-plugin-svelte 4 junta el cierre de dos `<textarea>` con su última línea

## [1.16.0] — 2026-11-10

### Added

- **Aviso de organización suspendida.** Si la organización del usuario está suspendida o borrada (siscom-admin-api v1.68.0, `access_blocked` de `/auth/me`), todo el panel muestra un aviso fijo bajo la barra superior en vez de errores genéricos. Owner y billing ven «Ir a facturación» (fuera de facturación), porque el backend les deja pagar; el resto ve «Contacta al administrador de tu cuenta». Facturación funciona igual. Pagar reactiva la organización (admin-api #196), y cada recarga del resumen de facturación, también las que siguen al checkout, quita el aviso en cuanto se registra el pago

### Security

- **Dependencias con avisos nuevos.** `npm audit` y OSV empezaron a fallar el 10/11 por avisos publicados después del último verde de `develop`. `devalue` 5.9.2 → 5.9.4 (el override lo fijaba en la vulnerable), `happy-dom` 20 → 21.0.4, `vitest` 4.1.12 y `postcss-selector-parser` 6.1.6 bajo `@tailwindcss/typography`. `osv-scanner.toml` nuevo con las tres excepciones sin arreglo que ya tiene nexus-web-page (dos de SvelteKit < 3 que no aplican aquí y `deepmerge`, solo de build), con fecha de revisión

### Fixed

- **Recargar una página del panel mandaba a la portada.** En una carga completa de `/control-panel/*` (recargar, abrir un enlace, el regreso del checkout de Stripe) el `onMount` de la página corre antes que el del layout que lee la sesión, veía `isAuthenticated: false` y redirigía a `/auth`, que a su vez manda a `/`. El store de sesión ya arranca con la sesión guardada. Sin sesión se sigue yendo a `/auth`

## [1.15.0] — 2026-09-24

Trece días sin liberar. Lo más urgente de aquí no es lo nuevo: es que la imagen
de producción corría **Node 20, sin soporte desde abril**.

### Security

- `/internal/otlp/*` deja de ser un relé abierto: techo de 512 KB por cuerpo (comprobado antes y después de leerlo, porque `content-length` puede mentir), límite de 240 peticiones por minuto y cliente, y rechazo de origen ajeno comparando contra el `Host` de la petición — no contra `url.origin`, que detrás de un proxy no es el que el cliente pidió
- El fallback a `http://localhost:4318` pasa a ser fail-closed: solo con `DEPLOY_ENV=local` o `NODE_ENV=development`. Antes bastaba con que `NODE_ENV` no fuera `production`, así que un contenedor mal configurado hacía POSTs con timeout de 3 s en cada beacon
- `devalue` 5.9.2 vía override (`GHSA-9rgm-9g3h-6x36` / CVE-2026-81176)

### Added

- **Observabilidad con OpenTelemetry** en `src/lib/observability/` (`init`, `scrubber`, `journey`, `capture`): traces, métricas y logs OTLP/HTTP. **Sin `OTLP_ENDPOINT` no se registran providers**, así que llega en silencio. Journeys de login, contacto y billing; `FetchInstrumentation` en el browser y `HttpInstrumentation` en Node; `GET /health`; proxy same-origin `/internal/otlp`; dashboards Grafana en `observability/`
- `OTLP_ENDPOINT` y `DEPLOY_ENV` viajan del workflow de deploy al build (`ARG`, para el bundle del browser) y al contenedor (`-e`, para el servidor). **Vacíos por defecto**: encender la telemetría es definir la variable del repositorio, no tocar código

### Changed

- **Node 24 LTS** en los cuatro sitios que fijaban versión: `Dockerfile` (las dos etapas), `.nvmrc`, `engines` y los dos jobs de CI. La imagen de producción corría `node:20-alpine` y la CI probaba en 22 — producción usaba una versión que ninguna prueba tocaba
- Cadena de linting a **ESLint 10** (`eslint`, `@eslint/js` 10, `@eslint/compat` 2), más `globals` 17, `lint-staged` 17 y `commitlint` 21. Las majors van juntas porque `@eslint/js` 10 exige `eslint` ^10: sueltas no se sostienen
- `@stripe/stripe-js` a 9.16.0, las acciones de GitHub a `@v7` y 14 herramientas de desarrollo en minor/patch
- `apiClient`, autenticación, billing y el formulario de contacto emiten señales de observabilidad. El comportamiento de dominio no cambia: si el SDK falla, la petición sigue

### Fixed

- `ProfileStarfield`: el `requestAnimationFrame` del parallax no guardaba su handle, así que el `cancelAnimationFrame` del cleanup **nunca cancelaba nada** y el bucle seguía vivo tras desmontar el componente. Lo destapó una regla nueva de ESLint 10
- `billingService`: el error de red original se perdía al sustituirlo por el mensaje amable; ahora viaja en `cause`
- `scrubStack` sustituye a `scrubMessage` para los stacks: quita cada query por separado en vez de cortar el texto entero en el primer `?`, y les da un techo propio de 8 KB en vez de 300 caracteres
- El journey activo deja de guardarse en estado de módulo durante SSR, donde todas las peticiones concurrentes lo compartían

### Removed

- `Dockerfile.simple` y `Dockerfile.fallback`: no los construía nadie — `docker-compose.yml` y el workflow de deploy usan `Dockerfile` — y seguían pidiendo actualizaciones de base que había que triar
- Paquete local `@geminislabs/observability`, sustituido por el SDK oficial

## [1.14.0] — 2026-09-11

### Changed

- El cambio de capacidad se hace en dos tiempos: primero se desvanece lo que hay y solo cuando está invisible se sustituye por lo nuevo, que entra apareciendo. Además de suavizar, esconde el salto de maquetación: como las capacidades varían cientos de píxeles de alto, el desplazamiento de lo que va debajo ocurre ahora con el contenido en opacidad cero y deja de leerse como un tirón
- Se retiran las tres notas de las capacidades. Una negaba un servicio que sí se presta —pentesting y red team— y las otras dos repetían lo que la página ya dice en otro sitio: que Nexus es la prueba de la cadena completa está en el cierre, y que build vs buy se contrata solo está en su propio CTA
- El detalle de cada capacidad se absorbe en el panal en vez de vivir en otra página. Los seis paneles van en el DOM con cinco `hidden`, no uno renderizado a la vez: si el HTML servido llevara solo la capacidad activa, un Ctrl+F por «LoRaWAN» no lo encontraría salvo que IoT estuviera encendida, y la sección estaría diciendo que absorbió 171 ítems mientras sirve 28. Verificado: los 171 están en el HTML
- Los grupos van en una banda a ancho completo debajo del panal y no en la columna del lado. Ahí las capacidades varían 500 px de alto, y el panal —centrado verticalmente— se desplazaba bajo el cursor en el mismo clic que lo activaba. A ancho completo el rango deja de ser un problema de altura y pasa a ser uno de número de columnas, que la rejilla resuelve sola: el peor caso baja de ~1150 px a 491
- El CTA de cada capacidad deja de navegar. «Ver <capacidad>» perdió su referente al tener el detalle delante —sería un botón que hace scroll a algo que ya se ve—, así que asciende `entrada` («Empieza con un diagnóstico»), que ya estaba escrita como texto de botón y se pintaba como párrafo gris, apuntando al formulario de la misma página
- «Soluciones Integrales» se pinta como cadena y no como grupos: sus ítems son pasos ordenados del dispositivo al dashboard y el orden es lo único que significan. Se ramifica por un campo del dato y no por el slug
- La ronda automática del panal pasa de 3.4 a 4.4 segundos y cambia con el mismo relevo desvanecido que el clic. Se detiene al entrar el puntero o el foco en la sección ENTERA y no solo en la fila del panal: la banda de detalle es hermana de esa fila, y quien esté leyendo sus 171 ítems ya está interactuando aunque no haya tocado una celda
- Las seis capacidades de `/servicios` dejan de ser una lista y pasan a ser un panal: cinco hexágonos alrededor de uno, con el detalle al lado. Las filas anteriores medían lo mismo hasta el decimal —148.1 px las seis, mismo eje, mismo acento—, así que para distinguir una de otra había que leerla y el bloque se leía como un solo ladrillo gris. «Soluciones Integrales» va en el centro porque no es una capacidad hermana, son las otras cinco juntas, y los hexágonos teselan —encajan sin dejar huecos— que es literalmente lo que esa capacidad promete. El hueco que sobra del anillo se deja a la derecha, mirando al panel de detalle
- Cada celda lleva una figura dibujada en SVG que no representa la cosa sino el CAMBIO DE ESTADO que la capacidad produce: una placa extraída de una pila, una retícula vieja redibujada un nivel arriba, puntos dispersos resueltos en un trazo, anillos que decrecen vistos desde el dispositivo, máquinas distintas sobre una sola barra de medición, y cinco placas atravesadas por un hilo sin cortes. Cada celda es una ilustración hexagonal que la ocupa entera: en reposo baja al 42% y manda el rótulo, encendida sube a plena luz, crece y se adelanta sobre sus vecinas. Las figuras dibujadas quedan como reserva para una capacidad sin ilustración. Van rellenas y con trazo grueso porque a 130 px la línea no existe, y el color de cada celda sale de una rampa por POSICIÓN —del azul de las luces del hero en el anillo al hielo del centro— y no de un color por significado: con un solo cian no caben seis escalones legibles. Unos 6 KB de vector, ninguna imagen nueva
- El panal se recorre solo hasta que alguien lo toca y entonces se detiene para siempre. No es un carrusel: un carrusel sigue girando mientras lees y te mueve el texto a media frase. El gesto del visitante —puntero o foco, en el módulo entero— es la pausa, y con `prefers-reduced-motion` no hay ronda

### Removed

- Las seis páginas `/servicios/<slug>`. Su contenido —171 ítems en 2–5 grupos por capacidad, más la introducción y la nota— vive ahora en la propia sección del panal, así que dejaron de tener nada que la página principal no tuviera. Nadie tenía esos enlaces, así que no llevan redirección

### Fixed

- Bajo `prefers-reduced-motion`, la sección de capacidades se ocultaba entera en vez de quedarse quieta: las propias filas estaban en la misma lista de `display: none` que el pulso del diagrama

## [1.13.0] — 2026-09-10

### Added

- La fotografía del hero de `/servicios` se desplaza con el cursor, en contra y a la mitad de velocidad que el árbol: lo que la vista lee como profundidad es el desplazamiento relativo entre los dos planos, no el de cada uno. Siete píxeles como máximo, con una transición casi el doble de lenta —esa pereza es la que le da peso de plano lejano— y un 3% de escala que paga la sobremedida, porque sin ella el desplazamiento destaparía fondo en el borde contrario. No hay recorte del sujeto ni mapa de profundidad: se mueve la imagen entera
- `$lib/contacto.js`: el saneado, la validación, el reCAPTCHA y la llamada al API del formulario, que vivían incrustados en la landing y sin una sola prueba. Los usan los dos formularios del sitio, porque dos copias de esas reglas es cómo se acaba con uno que valida el teléfono y otro que no, o con uno que perdió el token de reCAPTCHA en un refactor. 29 pruebas nuevas y la cobertura global sube de 88.4% a 91.7%
- Despiece de Nexus en el cierre de `/servicios`: la carcasa, su plano, la electrónica y el equipo terminado, con la conectividad, los mapas y los tableros saliendo de él. El párrafo afirma que «Nexus es la prueba: dispositivo, conectividad, streaming, geoproceso, alertas, panel»; la imagen es esa prueba, y la mitad derecha de la sección estaba vacía. El archivo trae alfa de verdad —63.5% transparente— así que no necesita máscara ni velo, y se recortó a la caja del dibujo porque el 36.9% de su ancho era aire vacío a la izquierda: ahí estaba la separación que se veía entre el texto y la pieza. Gira con el puntero, 4° en horizontal y nada en vertical, acompañados de un desplazamiento lateral en el mismo sentido: rotar una lámina sobre su centro mueve sus dos mitades en sentidos opuestos, y eso es lo que delata que detrás no hay un objeto. La perspectiva va lejos, en el contenedor. 182 KB en webp desde 1.2 MB en PNG, en diferido
- Suelo en perspectiva bajo las puertas de «por dónde empezar»: la página entera transcurre sobre una superficie —la mesa del hero, las plataformas del Lab— y las dos tarjetas eran lo único flotando en el vacío. Va como SVG generado por fórmula (~2 KB, sin imagen que descargar) y las tarjetas pasan de translúcidas al 3% a vidrio al 74% con desenfoque de fondo: la rejilla se lee a través de ellas como una superficie tras un cristal, que es el lenguaje del resto de la página
- Atmósfera y señal en «por dónde empezar»: cada puerta lleva un resplandor teal detrás de su prueba —en un punto distinto cada una, para que las dos filas no se lean como la misma tarjeta repetida— y el índice del documento se enciende apartado por apartado, como se escribe. Era la sección más plana de la página, entre un hero con fotografía y un Lab con resplandor propio. El color sale de rango dentro del cian y no de otro tono: el verde es de Nexus, la plata de Orion y el rojo de Signum, y cualquiera de los tres aquí haría que el sitio se leyera como tres empresas. Al puntero la tarjeta sube la luz sin levantarse ni cambiar el cursor, porque lo pulsable es el botón de dentro
- «Por dónde empezar» pasa de dos columnas a dos filas de ancho completo, cada oferta con su texto a un lado y su prueba al otro. Las dos traen volúmenes muy distintos —una acaba en un botón y la otra lleva un diagrama—, así que en columnas la corta dejaba medio metro de hueco debajo; estirarlas a la misma altura abría el mismo vacío pero dentro de la tarjeta. Los seis apartados del diagnóstico dejan de ser una cadena de flechas partida en dos líneas y pasan a ser el índice del documento que se entrega, que dice lo mismo, se lee de un vistazo y le da a esa puerta el peso visual que la otra ya tenía
- Ilustración del recorrido completo en el Innovation Lab de `/servicios`: del boceto de una idea a la electrónica, el dispositivo, la nube y los tableros. Ocupa el ancho del contenedor, el final del texto se monta sobre su banda superior —vacía de lado a lado— y las cinco fases van encima de su borde inferior, cada nombre sobre el tramo que le toca y cubriendo de paso la franja donde el archivo se funde con la sección. El archivo no tiene fondo plano sino un resplandor ancho —de `#01131e` en los costados a `#012c40` en el centro, y sostenido hacia abajo—, así que la sección recibe ese mismo resplandor y la imagen se desvanece con máscara: la diferencia de atmósfera, y no el corte, es lo que dibujaba el rectángulo. 110 KB en webp desde 1.6 MB en PNG, en diferido porque vive al final de la página y no debe competir con el LCP
- Señal animada en el riel de proceso de `/servicios`: una sola partícula lo recorre de «entendemos» a «operamos», tramo por tramo, y a su paso se encienden el nodo, el rótulo y su descripción. Lo que recorre el riel no es un adorno: es la lectura del proceso paso por paso. Una por tramo corriendo a la vez leería los cinco pasos como simultáneos, que es justo lo que un proceso no es. El ciclo se reparte en cinco franjas para cuatro tramos: la quinta es la pausa del final, sin la cual el recorrido se leería como un bucle sin principio. Se apaga con `prefers-reduced-motion`
- Parallax y foco en el árbol de `/servicios`: el puntero mueve cada nodo según tres factores —su capa, su altura en el árbol y su cercanía al puntero— y el nodo más cercano se enciende junto con la rama que lo alimenta. El foco no usa `:hover` porque las piezas son PNG con resplandor transparente alrededor y sus cajas se solapan: el puntero picaría el rectángulo de un vecino invisible antes que el dibujo visible, así que se ilumina el nodo cuyo centro está más cerca. Las coordenadas se escriben como custom properties sobre el contenedor y no como estado, un `requestAnimationFrame` por fotograma como máximo. La altura ancla el árbol a la mesa —la raíz se desplaza 0.9 px y las hojas de la copa 14— y la cercanía lo vuelve local: la pieza bajo el cursor recorre unos 6 px y las del extremo opuesto menos de 1, en vez de desplazarse las quince en bloque. En táctil no se activa —el dedo no tiene hover— y con `prefers-reduced-motion` se va el desplazamiento y se queda el foco
- Árbol tecnológico en el hero de `/servicios`: quince piezas y nueve ramas montadas sobre la fotografía, en un sistema de coordenadas 0–100 que vive en `arbolNodos` y `arbolRamas`, no en el marcado. La silueta crece por niveles —la copa alcanza x≈20/78 y la base x≈−11/101— porque es esa progresión, y no el tamaño de las piezas, la que hace que se lea como un árbol; las ramas bajan al alejarse del tronco, que horizontales dejaban el conjunto como candelabro. Las ocho imágenes vienen recoloreadas al cian de marca en el archivo (RGB→HLS con el tono fijo en 189°, conservando saturación y luminosidad) y no con `hue-rotate`, que es una aproximación matricial y sobre verdes saturados devuelve morados. 400 KB en webp. El pulso que recorre las ramas se apaga con `prefers-reduced-motion`
- Fotografía en el hero de `/servicios`: alguien colocando una pieza sobre una mesa, con la ciudad de noche detrás. La metáfora es la que se vende — tú decides, nosotros construimos — y la mitad derecha queda reservada, ya como celda de la rejilla, para el árbol tecnológico que viene después. 73 KB en webp desde 1.6 MB en PNG, servida como `<img>` con `fetchpriority="high"` por ser el elemento mayor de la primera pantalla
- Diagrama del CTO as a Service en `/servicios`: tu empresa entra por arriba, la decisión pasa por una sola cabeza técnica y sale hacia los tres frentes donde se pierde el dinero — equipo, proveedores y tecnología. Va como SVG en línea y no como imagen: escala sin pixelarse, hereda la paleta de la sección y se anima con el mismo pulso de señal que la landing. Es decorativo —lo que dice ya está en la lista de arriba— así que queda fuera del árbol de accesibilidad, y el pulso se apaga con `prefers-reduced-motion`
- Checkout Stripe with server-quoted prices, tax profile, and on-demand CFDI in the billing panel
- Data Processing Agreement (`docs/legal/05-Convenio-de-Tratamiento-de-Datos-Personales`), signed with each client as Annex E of the Master Agreement. It is what contractually sustains the processor role the privacy notice describes; without it, the obligations placed on the client are a unilateral statement
- Retention specification for the team implementing data purging (`docs/legal/retencion-plazos-declarados.md`): the periods already published, four technical constraints found in the code, and acceptance criteria
- Third scenario in the privacy notice for individuals contracting for personal or household use, where Geminis Labs is the controller of everything including geolocation. Mexican data protection law does not reach individuals processing data for exclusively personal use, so no obligation can be passed to them
- Fourth scenario for partners reselling or white-labelling the platform, who act as controllers towards their own end customers
- Consumer carve-out in the jurisdiction clauses of the terms and the legal notice, mirroring clause 22.2 of the Master Agreement: a consumer may choose between their own domicile and Geminis Labs', and may turn to PROFECO
- `/legal/cookies` page, with a per-identifier inventory of everything NEXUS and Signum store in the browser. There was no cookie policy at all; the privacy notice covered the topic in two lines
- Single-source generation for the legal documents: one generator emits both the `.docx` under `docs/legal/` that counsel reviews and the content modules under `src/routes/legal/content/` that the site renders, so the published page and the reviewed document cannot drift apart
- `LegalDocument.svelte`, a shared renderer for the four legal pages (hero, sticky TOC, numbered sections, tables, callouts). Inline markup is tokenised rather than passed through `{@html}`
- Table and ordered-list styles in `legal.css`. Tables scroll inside their own box instead of forcing the page to scroll horizontally on a phone
- Product annexes in the privacy notice: NEXUS (geolocation processed on the client's behalf), Signum (health data published openly), Orion (system-to-system infrastructure)
- Signum as a third product on the landing page, with its own theme, background, and ECG animation behind the chips
- Product rail on the landing: the three brands are always visible, each with logo, name, and a functional descriptor. Replaces the tab selector that kept two of the three products hidden
- `src/lib/data/products.js` as the single source for the product catalogue, plus its unit tests
- E2E regression tests for product discoverability, including keyboard reachability of all three products
- "Zona de peligro" card in the profile view, with account-deletion confirmation modal
- Phase 3 quality gates: coverage thresholds (90% lines/statements/functions on `src/lib/**`), blocking e2e and audit CI jobs
- Dependabot version updates for npm, GitHub Actions, and Docker (`.github/dependabot.yml`)
- OSV-Scanner dependency scan (`scripts/osv-scan.sh`, `npm run scan:osv`)
- `.github/CODEOWNERS` and `docs/GOVERNANCE.md` (branch protection checklist)
- Coverage artifact upload in CI
- Expanded unit tests for services, stores, and utils (~150 tests)
- Engineering foundation docs: `AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `.editorconfig`, `.nvmrc`

### Changed

- El diagnóstico tecnológico deja de ser una página aparte y se integra al final de `/servicios`, con su formulario propio. El embudo eran tres navegaciones —servicios, diagnóstico, contacto— antes de que nadie pudiera escribir una letra. De la página vieja se conserva lo que el hub no podía decir —las seis situaciones en las que el visitante se reconoce y los ocho frentes que se revisan— y se descarta lo que ya repetía: los apartados del entregable viven en la puerta de «por dónde empezar» y los ocho frentes se solapaban con las seis capacidades. `/servicios/diagnostico` queda como redirección 301 al ancla nueva, porque la URL está en enlaces que no controlamos y en lo que Google ya indexó
- Declared two processors that were missing, both verified in code: **Amazon Cognito** for identity management (`siscom-admin-api`, user pool in us-east-1) and **KORE Wireless (SuperSIM)** for cellular connectivity and SMS commands to units (`app/services/kore.py`). Mobile network operators are described as carriers of the communication, which is what they are
- Corrected a false statement in the privacy notice: passwords are not "protected by key derivation functions", they are **not stored at all**. Authentication has been fully delegated to Cognito since migration `004` of siscom-admin-api. The real posture is better than the one being declared
- Legal pages rewritten under the LFPDPPP published in the DOF on 20 March 2025, with the Secretaría Anticorrupción y Buen Gobierno as the supervisory authority. The previous text predated the reform and named neither
- Geolocation is no longer described as "possibly sensitive depending on use". Article 3 of the LFPDPPP lists sensitive data exhaustively and location is not on it. The privacy notice and the terms said different things about the same category
- Privacy notice now distinguishes when Geminis Labs acts as **responsable** (account holders' data) from when it acts as **encargado** (fleet geolocation, where the client is the responsable). The obligations that fall on the client — issuing its own notice, obtaining written consent from drivers, limiting monitoring to working hours — follow from that distinction
- Named the actual processors and where they run: AWS EC2/S3 and SES (us-east-1), Google Maps, Firebase Cloud Messaging, Apple APNs and Stripe, all in the United States. The previous text said "may be processed outside your country of residence"
- Stated retention periods: 3 months for raw telemetry, 12 for per-device aggregates and audit logs, 5 years for tax records and consent records. The previous text said periods "may vary by product"
- Privacy enquiries now point at `privacidad@geminislabs.com` instead of `contacto@`
- Jurisdiction set to Querétaro, Querétaro; ARCO deadlines (20 working days plus 15) and the supervisory authority spelled out
- Terms keep their existing commercial scope — third-party telemetry, APIs/TCP/MQTT, partner and white-label, alerts, indemnity — and add lawful-monitoring obligations and a cross-reference to Signum's own terms
- Product card is 13% shorter and matches the width of the "El futuro que estamos construyendo" card (1280px); it previously stretched to 2400px on large monitors
- Arrow-key navigation on the product selector now cycles the catalogue; the previous binary ternary made a third product unreachable by keyboard
- Nexus CTA now uses dark ink: white on `#5fd158` measured 1.95:1, an AA failure on the section's conversion element
- Product logo is no longer a focusable link inside an `aria-hidden` subtree
- Signum listed in the footer alongside Nexus and Orion
- Hero particle canvas is not mounted on mobile (≤600px), where only the static logo is shown
- `npm run validate` now runs `test:coverage` with enforced thresholds
- CI `e2e` and `audit` jobs are blocking (removed `continue-on-error`)
- `apiClient.delete()` for organization user removal
- CI guardrails workflow: lint, type-check, coverage, audit, Gitleaks, Semgrep
- Separate `deploy.yml` for tag-based EC2 deployments
- Phase 2 (soft): DevContainer, `npm run validate`, unit test scaffolding, Playwright smoke e2e (informational CI)
- ADRs (`docs/adr/`), threat model (`docs/security/threat-model.md`), GitHub issue templates
- `sessionExpiredHandler` to isolate 401 handling from `apiClient`
- Split monolithic GitHub Actions workflow into `ci.yml` (quality gates) and `deploy.yml` (releases)
- Enriched pull request template with changelog and base-branch checks
- Updated deploy GitHub Actions to current major versions (`actions/checkout@v5`, `docker/setup-buildx-action@v4`, `docker/build-push-action@v7`) to align with Node 24 runtime
- Renamed deploy Docker image/container from `tracker-web(-test)` to `geminislabs-web` in EC2 deployment flow
- Refactored Docker build to inject `VITE_RECAPTCHA_SITE_KEY` via BuildKit secrets instead of `ARG`/`ENV` in `Dockerfile`

### Removed

- Dead scoped CSS from `src/routes/+page.svelte` (zero `css_unused_selector` build warnings)
- Unused `.alert--demo` styles from billing payment-methods page

### Fixed

- Las etiquetas de tecnologías y los ocho frentes del diagnóstico dejan de mostrar cursor de texto. Una píldora con borde se lee como control, y el cursor de texto encima la hace parecer a la vez seleccionable y pulsable, que no es ninguna de las dos
- Las tarjetas de «por dónde empezar» se estiraban a la misma altura, así que la de diagnóstico —más corta— quedaba con un vacío enorme entre su texto y el botón, que va anclado abajo. Ahora cada una toma su alto natural
- Deploy no longer runs `docker container prune` and `docker volume prune` on the EC2 host. Both sweep the entire machine, which is shared with `siscom-api`, `siscom-admin-api` and a Valkey container holding data-token scope state, and neither reclaimed anything belonging to this project: the web container is already removed by name a few lines above, and the image is static and creates no volumes. `docker image prune` stays, since dangling images are where the disk actually goes
- Nexus product page CTAs now point to `/#contacto` (the contact form lives on the home page; `#contacto` on `/products/nexus` was a dead hash). Fleet CTA label is "Solicitar una demo". Fleet ROI card no longer mentions Excel
- Account-deletion confirmation dialog is keyboard-accessible: `tabindex`, Escape to dismiss, and an `aria-labelledby` title

### Security

- Cleared eight advisories that CI started reporting after `v1.11.0` shipped, without a single source change: `qs` 6.15.2 → 6.16.0, `fast-uri` 4.1.2 → 4.1.4, `postcss-selector-parser` 7.1.1 → 7.1.6 and `@humanfs/node` 0.16.7 → 0.16.8. `npm audit fix` resolved all of them without `--force` and without a major bump, so only `package-lock.json` changed. `qs` is the one that sits in the production dependency tree (`pixi.js` → `@pixi/utils` → `url`); the other three are build tooling
- Raised the `nanoid` override to `^3.3.18` (GHSA-2v37-7h3g-55p8). The lockfile resolved to 3.3.16, which made `npm run audit --audit-level=high` fail
- Raised the `fast-uri` override from `>=3.1.4` to `>=4.1.2`. The former resolved to 4.1.1, affected by GHSA-7p8r-x3mc-p8w7, which made `npm run audit` fail on every pull request — all four open Dependabot PRs were red for a reason unrelated to what they were bumping
- Added `.claude/` to `.prettierignore`. It is in `.gitignore` but Prettier still checked it, so `prettier --check .` failed locally on an unversioned file and, because the lint script chains with `&&`, eslint never ran at all
- Cleared all 13 known dependency vulnerabilities reported by `npm audit` and OSV-Scanner (1 critical, 10 high, 2 medium), all in dev dependencies
- Bumped `@sveltejs/kit` to `^2.69.1` and the `vitest` family (`vitest`, `@vitest/coverage-v8`, `@vitest/browser`) to `^3.2.7`
- Added `overrides` for `brace-expansion`, `minimatch`, `fast-uri`, `js-yaml`, and raised the `postcss` floor to `>=8.5.18`. `minimatch` has to move to `>=10.2.6` alongside `brace-expansion@>=5`, since v5 switched from a default to a named export and older `minimatch` calls it as a default

## [1.12.1] — 2026-09-10

### Added

- 48 tests nuevos sobre las rutas de error de `billingService`, `authStore` y `userStore`: qué ocurre cuando el backend responde mal, cuando el servicio lanza y cuando el cuerpo no es JSON. En un módulo de pagos ese es el comportamiento que no puede romperse en silencio. También quedan cubiertos los stores derivados, que son los que consumen los componentes

### Changed

- Vitest 4 mide la cobertura con remapeo AST y no admite volver al método anterior, así que las métricas bajaron con el mismo código. En vez de recalibrar los umbrales de [GOVERNANCE.md](docs/GOVERNANCE.md) se escribieron los tests que faltaban: statements 83.6% → 91.03%, funciones 83.92% → 92.94%, líneas 88.8% → 94.64%
- El `include` de cobertura pasa de `src/lib/**` a `src/lib/**/*.{js,ts}`: vitest 4 intentaba parsear los `.css` y `.md` de `src/lib/styles` y emitía un `PARSE_ERROR` por cada uno

### Security

- `maplibre-gl` eliminada. Resolvía [GHSA-jrc7-96c5-q579](https://osv.dev/GHSA-jrc7-96c5-q579) (CVSS 10.0, bypass del sanitizador XSS) sin subir a la major 6.x: la dependencia no se importaba en ningún archivo del repositorio, los mapas usan `@googlemaps/js-api-loader`
- `vitest` y `@vitest/coverage-v8` a 4.x, que resuelve [GHSA-82fw-gwwq-j7x9](https://osv.dev/GHSA-82fw-gwwq-j7x9) (path traversal, solo desarrollo). `npm audit` y OSV quedan ambos limpios

### Removed

- `@vitest/browser`, `vitest-browser-svelte`, `vitest-setup-client.js` y `src/routes/page.svelte.spec.js`. Fijaban los peers de vitest en la 3.x e impedían la actualización, y eran andamiaje: browser mode nunca estuvo configurado (`vite.config.js` usa `happy-dom`) y ese spec —el demo que trae SvelteKit— estaba excluido por config, así que nunca llegó a ejecutarse

## [1.12.0] — 2026-09-10

### Added

- Module docs for the new routes (`docs/architecture/modules/servicios.md`, `products-nexus-partners.md`), plus the index diagram and `home.md` brought up to date with the new section order, the shared data sources, and the two unscoped global stylesheets a future author needs to know about before adding an `nx-*` class
- `/servicios/[slug]`: one template serving all six capability pages, with the full detail the grouping hides — the source document's thirteen areas survive here, 100+ services across the six. An unknown slug is a real 404, not an empty shell that Google would index. Each page links to its neighbours with wraparound, so the six can be toured without returning to the hub
- `/servicios`: the consulting hub. The thirteen areas of the source document grouped into six capabilities, presented as full-bleed rows that expand rather than a third grid — the landing already has the 2×2 technology layers and the five area badges, and one more grid would read as more of the same. The ENTENDEMOS → OPERAMOS flow is a 1px process rail, not five more cards
- `/servicios/diagnostico`: the commercial entry point. What gets reviewed, who it is for, and the deliverable the source document specifies — state, risks, opportunities, recommended architecture, roadmap, investment estimate
- `src/lib/data/services.js`: the six capabilities with promises written in customer language, plus the process steps. Its test asserts jargon stays out of the promise — the reader is an operations director, not an architect
- Services teaser on the landing between the technology and product sections, and a Servicios column in the footer. The narrative now runs: what we are → what we can do → what we do for you → what we have built
- `src/lib/styles/tokens.css`, now that there is something to consume it: the services palette belongs to neither the landing nor `nexus.css`. The deep blue-teal is deliberately none of the three product blacks — green, silver and red belong to Nexus, Orion and Signum, and a services page wearing one would read as a different company
- `/products/nexus/partners`: the technical page for integrators. Protocols (TCP, MQTT, REST, webhooks) with what each one is for, accepted payload formats, what white-label actually includes, and the onboarding timeline. The partner story existed only inside the Nexus product page — two clicks and 1200 lines of scroll down, with no URL of its own — so it could not be sent to a prospect
- `src/lib/data/nexusModels.js`: the three ways to have Nexus (subscription, Nexus Connect, Nexus Platform) as a single source read by the landing card, the Nexus page and the partners route. The copy now lives in two pages by design, so shared data is what keeps them from drifting apart
- Contract-model band in the landing product panel. It is a fixed slot in all three products and only the number of pills varies, so SaaS and white-label sit at the same hierarchical level as Signum's "one-time purchase" instead of being the eleventh chip
- Audience line ("para quién") on each product rail cell. The rail is the only place a visitor reads all three products at once

### Changed

- Services section moved below Products and rebuilt around an annotated isometric illustration (`static/img/servicios-cadena.webp`, 149 KB). The illustration ships with a real alpha channel: its background was removed from the file itself, deriving transparency from luminance against a per-block model of the artwork's own background gradient. Matching the section colour could never work — the artwork carries its own gradient, from #000911 in one corner to #001b29 in another, so no flat backdrop matches the whole rectangle at once. With alpha there is no rectangle to hide, and the section can be recoloured later without the seam coming back. Costs 352 KB against 145 KB opaque, lazy-loaded below the fold. The text column overlaps the illustration, which slides underneath it. A signal pulse travels down each leader line from label to drawing, the rings beat in phase with it, and a faint second glow drifts behind the scene — the section was the only one on the landing with no motion at all, and a pulse of telemetry moving from device to dashboard is what the platform actually does. All three stop under `prefers-reduced-motion`. Five callouts anchored in percentages over the image so they scale with it — each opens with a ring, hangs its label to the right of the guide line, and the line fades out as it reaches the illustration rather than ending in a marker; below 1200px they turn off and the same content reads as a list. The 3×2 capability grid is gone — it repeated the reading gesture of "Tecnologías que convergen" directly above it, and three of the six capabilities mirrored those layers, so the section carried no new information at that point in the scroll. The position matters for the copy too: "También construimos la tecnología de otros" needs the visitor to have seen the products for "también" to have an antecedent
- Process rail (Entendemos → Diseñamos → Construimos → Integramos → Operamos) added to the landing as a full-width row. It is the one piece of the services story that is not duplicated elsewhere on the page, and it is what demonstrates the "un solo equipo, de la estrategia a producción" the lead promises
- Services teaser CTAs: "Ver las seis capacidades" and "Empezar por un diagnóstico". The previous secondary read "¿Prefieres empezar con un diagnóstico?" — a CTA offers, it does not ask permission
- Landing product panel rebuilt around what a visitor actually asks, in order: what it is (`oneLiner`, twelve words or fewer), whether it is for them (`problem`), what they would have to do (`howItWorks`, three steps), how it is bought (`models`) and whether it is real (`proof`). The previous schema — a 45-word subtitle over twelve chips of identical weight — answered none of them well, and left the three panels with the same silhouette
- Commercial names for the partner modalities: Nexus Connect (own hardware) and Nexus Platform (own brand). "Telemetry as a Service" is not what a buyer searches for, and it forced explaining two brands to sell one. The acronym stays as the technical term in the detail line, never as the hook — all three modalities are SaaS, so labelling only Connect as such reads imprecise
- FAQ answers for Geminis TaaS and white-label now carry the commercial names and link to `/products/nexus/partners`, and the footer points Signum at its own route instead of straight off-domain
- Nexus product page partner card: commercial names and a "Ver detalles técnicos" link, reusing the sub-note pattern the family card already uses. The three-card section is otherwise untouched
- Navbar labels now match the sections they point to, and the stray `#servicios` anchor inside "¿Qué es Geminis Labs?" is renamed `#nosotros`, freeing `/servicios` for the consulting page

### Fixed

- Landing product panel painted a white block on hover over "Explorar Nexus". `nexus.css` is a plain global stylesheet, and SvelteKit preloads a route's CSS when the pointer enters a link to it, so hovering the CTA loaded the Nexus page's styles site-wide. Its `.nx-proof` (the product page's social-proof band, `background: #f2f4f7`) then painted over the landing's own `.nx-proof`. Svelte's scoping stops a component's styles leaking out, not global styles leaking in. The landing's two colliding classes are renamed `.nx-evidence` and `.nx-slide`; `nexus.css` is left untouched. The second collision, `.nx-panel`, was latent since before this change and was also forcing `overflow: hidden` and `cursor: pointer` onto the active product panel
- Hero CTA promised "Descubre Nuestros Servicios" and anchored to the "¿Qué es Geminis Labs?" section. It now points at `/servicios`, which exists
- `.nx-kicker` contrast: `rgba(10,37,64,.55)` on `#eceff2` at 0.72rem is ≈4.3:1, below AA
- Services teaser stretched to a full viewport height with its content floating in the middle, from the unscoped `section { min-height: 100vh; display: flex; align-items: center }` in `login-page.css` leaking site-wide. The new pages already neutralised it; the landing section did not
- Contract-model pills showed a text cursor and lifted on hover, reading as clickable when they are not
- Capability detail rows kept their link in the tab order while collapsed. `grid-template-rows: 0fr` clips the content but does not remove it from focus, so a keyboard user landed on an invisible link; the panel is now `inert` when closed
- Footer linked to `/docs`, which does not exist. Replaced with the new partners route until documentation is real
