# Webs de servidores FiveM de rol en español (consulta: 15-12-2026)

Nota de método: las webs se leyeron con una herramienta que convierte la página a texto. Lo que se carga con JavaScript (contadores en directo, paneles) puede salir vacío o como «0+», así que «no aparece» significa «no se vio en el HTML servido», no que la función no exista. Se hicieron unas 15 consultas, así que solo hay 5 webs analizadas a fondo más 2 servidores sin web. No se llega a los 8–12 pedidos (ver Gaps).

## ¿Qué servidores FiveM en español tienen las webs más visibles o populares?

### Takeaway
Los rankings en directo (rplist.gg y metrics.fivemad.com) ponen arriba a GTAHUB (Orion), SpainRol, Real RP, Brutal Arena, Checkpoint RP, SagaRP, Origen, Oryzon y baires.gg. Pero varios de los servidores con más gente (Checkpoint RP, SagaRP) no tienen web propia: tener mucha población no implica tener una web visible.

### Cited Findings
- Top de rplist.gg en español (393 servidores, «se actualiza cada 10 min», sin fecha visible). Jugadores conectados en el momento de la consulta: GTAHUB.GG ORION 953/2048 (España, base propia, abierto), REAL RP 593/2048 (vRP), BRUTAL ARENA 388/544 (Argentina, whitelist), SPAINROL OFICIAL 382/2025, CHECKPOINT RP 313/320 (whitelist), SagaRP 310/320 (whitelist), ORIGEN 273/500, VENEZUELA PREMIUM 255, ORYZON RP 248/400 (whitelist), baires.gg 231/512, LA NARANJA RP 219, CHECK ZONE 199, ORG RP 189, ROLEA V3 188 (R. Dominicana), ibizarp.net 188/2048 (Argentina), IMPERIO ROLEPLAY 175, ZONASUR-RP 166, ResetRP 162, NEW DAY V4 160, Eleven V2.5 159 (Qbox), DovuX Life V 157 — [rplist.gg/language/es](https://rplist.gg/language/es)
- Ojo: varios nombres de servidor en rplist anuncian «INAUGURACIÓN HOY 21-OCT», aunque la consulta es del 15-12-2026. Probablemente son nombres que no se han cambiado, no datos desfasados, pero no se ha comprobado — [rplist.gg/language/es](https://rplist.gg/language/es)
- metrics.fivemad.com (etiqueta «español»; cubre solo los servidores que usan esa etiqueta): SPAINROL 388/2025 con media de 24 h de 248, baires.gg 222 (media 24 h 140), DovuX Life VE 155 (117), UNPLAYER.COM ROLEPLAY 117/1000 (101), PiñaRPV2 68, Neon Community 65 — [metrics.fivemad.com](https://metrics.fivemad.com/servers?tag=espa%C3%B1ol)
- La ficha de CHECKPOINT RP dice que no tiene web propia (rplist ofrece crearle una). Puesto #5 de 393 en español y #102 de 6.585 en GTA RP. Se entra con whitelist pedida por Discord. La ficha muestra `discord.gg/example`, que parece un enlace de ejemplo, y dice que a una hora típica hay unos 130 jugadores — [rplist.gg/server/33bye8](https://rplist.gg/server/33bye8)
- SagaRP tampoco tiene web propia. Discord de 20.689 miembros (7.069 conectados). La sección «Cómo entrar en la whitelist» solo dice «Mantenimiento.» — [rplist.gg/server/kqqzqa6](https://rplist.gg/server/kqqzqa6)
- Otros listados que se encontraron, pero no se leyeron: [livecounts.nl/fivem-servers/spain](https://livecounts.nl/fivem-servers/spain/), [trackyserver (filtro ES)](https://www.trackyserver.com/fivem-server/1?filter_country=ES&order_by=server_id), [topg.org Spain](https://topg.org/fivem-servers/country/Spain/)

### Inferences
- Entre los servidores grandes de España con whitelist (Checkpoint, Saga) parece normal tenerlo todo en Discord, sin web. Las webs más trabajadas son las de los servidores abiertos y masivos (GTAHUB, SpainRol, UN Player, baires.gg, ibizarp.net), que necesitan captar jugadores desconocidos.
- Los números de rplist y fivemad no coinciden porque son fotos de momentos distintos y miden cosas distintas. Para comparar, mejor la media de 24 h de fivemad.

### Gaps
- No se leyeron las webs de Real RP, Brutal Arena, Origen, Oryzon RP, ResetRP, Eleven, NEW DAY, DovuX ni Neon Community: no se conocía su URL y no quedaban consultas.
- No hay un ranking histórico (medias anuales). Todas las cifras son fotos del momento.

## Secciones, funciones y tecnología de cada web

### Takeaway
El patrón que se repite: portada con botón de jugar (enlace `cfx.re/join` o `fivem://connect`), guía de 3–5 pasos, enlace a Discord, normativa y tienda. Lo que distingue a las mejores: panel de jugador con inicio de sesión con Discord (UN Player, baires.gg), clasificaciones y lista pública de baneos (ibizarp.net), páginas de facciones con su normativa y páginas legales completas (baires.gg), y versiones en varios idiomas (GTAHUB, UN Player). Las que se pudieron identificar usan Next.js hecho a medida. No se vio ninguna basada en GitBook ni en Notion.

### Cited Findings
**GTAHUB — https://gtahub.gg (España, nº 1 en rplist)**
- Menú: Inicio, Shop (`/shop`), Novedades (`/news`), Changelog (`/changelog`), Creadores (`/creator`) y foro externo (https://foro.gtahub.gg/categories) — [gtahub.gg](https://gtahub.gg)
- «Cómo jugar» en 3 pasos (comprar GTA V, instalar FiveM, buscar el servidor Orion o Andromeda y pulsar «Jugar»). Tiene dos servidores, Orion y Andromeda. Presenta sus sistemas de rol: propiedades, organizaciones, coches y mecánicos, mundo ilegal y prisión — [gtahub.gg](https://gtahub.gg)
- Prueba social: «más de 1.000 usuarios online» y «más de 4 años de desarrollo». Web en tres idiomas: https://en.gtahub.gg y https://br.gtahub.gg — [gtahub.gg](https://gtahub.gg)
- En la web leída no se vio normativa, wiki, contador en directo ni inicio de sesión. La página de changelog solo mostró la cabecera («Changelog: mejoras, ajustes y correcciones»), sin entradas en el HTML. Probablemente se cargan con JavaScript — [gtahub.gg/changelog](https://gtahub.gg/changelog)
- Redes: Discord https://discord.gg/gtahub, YouTube, Instagram y X — [gtahub.gg](https://gtahub.gg)

**SpainRol — https://www.spainrol.es (spainrol.com redirige con un 301)**
- Menú: Inicio, Tienda (https://tienda.spainrol.com, aunque en el pie pone tienda.spainrol.es, una incoherencia), Servidor, Galería, Normativa (`/normativa`), Comunidad y FAQ — [spainrol.es](https://www.spainrol.es/)
- El botón «JUGAR AHORA» (repetido) lleva a https://cfx.re/join/epzqqm. Discord: https://discord.gg/spainrol. TikTok: @spainroles — [spainrol.es](https://www.spainrol.es/)
- Secciones de funciones: economía (impuestos, inflación), organizaciones con territorios, policía con academias, EMS, crafteo, mercado negro, negocios, viviendas y vehículos. Eventos semanales, niveles y reputación — [spainrol.es](https://www.spainrol.es/)
- «Novedades» con 3 parches (junio y julio de 2026). El changelog completo está en Discord — [spainrol.es](https://www.spainrol.es/)
- Prueba social: «Más de 80.000 miembros», «24/7 soporte», «2 años de comunidad» y «0 wipes de personajes». Los contadores salen como «0+» (no se rellenan sin JavaScript, o están rotos). La FAQ solo tiene una respuesta visible («¿Necesito whitelist?»: no) y cinco preguntas sin respuesta — [spainrol.es](https://www.spainrol.es/)
- Tecnología: Next.js (`/_next/image`) e imágenes servidas desde cdn.fivemonitor.com — [spainrol.es](https://www.spainrol.es/)

**UN Player — https://unplayer.com (abierto, 117 jugadores y media de 101 en fivemad)**
- Portada con una tarjeta de «pasaporte» de Los Santos con los datos del personaje. Guía «De cero a la calle» en 5 pasos: comprar GTA V, instalar FiveM, crear cuenta con Discord y vincular Cfx.re (`/sign-in`), crear personaje (`/home`) y hacer el «Certificador» (`/game/certifier`), un test de acceso — [unplayer.com](https://unplayer.com)
- Selector «¿Quién vas a ser?» con Civil, Policía, Médico, Mafia, Empresario, Mecánico, Prensa y Gobierno. Organizaciones que se crean y consultan desde la web (`/game/orgs/new`, `/community/orgs`) — [unplayer.com](https://unplayer.com)
- «Reclamar legado» para jugadores antiguos (`/account/veteran`, con el email de la cuenta vieja). Se presenta como comunidad «desde 2009» (SA-MP → GTA V) — [unplayer.com](https://unplayer.com)
- Membresías VIP, Super VIP y Ultra VIP en `/store`, descritas como comodidad y «no ventaja en combate». FAQ de 5 preguntas con `<details>` — [unplayer.com](https://unplayer.com)
- Tecnología: inicio de sesión con Discord y vínculo con Cfx.re. JSON-LD (Organization, WebSite, VideoGame, FAQPage), Open Graph y versiones en español, inglés y portugués de Brasil — [unplayer.com](https://unplayer.com)

**baires.gg — https://baires.gg (Argentina, abierto, 512 plazas)**
- Secciones: inicio, Servidor, «Cómo empezar» (4 pasos: GTA V + FiveM, Discord, normativas, conectar) y Comunidad. Cada facción tiene su enlace a la normativa: Policía Federal (por postulación) https://pcu.baires.gg/normativas/policia-pfa, Médicos SAME, ACA (mecánicos), Organizaciones (con ranking) y Streamers — [baires.gg](https://baires.gg)
- Panel de jugadores en un subdominio: https://pcu.baires.gg (inicio de sesión en `/sign-in`) — [baires.gg](https://baires.gg)
- Conexión con botón de un clic `fivem://connect/play.baires.gg` y botón «Copiar» para `connect play.baires.gg` (F8). Enlace directo de descarga de FiveM — [baires.gg](https://baires.gg)
- Prueba social: «70.467 personajes registrados» y un estado del servidor en directo («Consultando… – / 512», se carga con JavaScript) — [baires.gg](https://baires.gg)
- Bloque legal muy completo (`/legal/terms`, `privacy`, `cookies`, `store`, `refunds`, `withdrawal`, `company`, etc.), QR fiscal de AFIP y GitHub público (github.com/bairesroleplay) — [baires.gg](https://baires.gg)
- En la portada aparece el aviso «Muy pronto» (SEC 0.101), aunque fivemad lo da con 222 jugadores en directo. Parece un relanzamiento o una portada desactualizada — [baires.gg](https://baires.gg); [metrics.fivemad.com](https://metrics.fivemad.com/servers?tag=espa%C3%B1ol)

**ibizarp.net — https://ibizarp.net (Argentina, «Ibiza RP», 188 jugadores en rplist; no es el mismo proyecto que el Ibiza RP del usuario)**
- Menú: Novedades (`/novedades`), Creadores (`/creadores`), Normativas (`/normativas`), Club Ibiza (`/club-ibiza`), Tienda (`/tienda` con organizaciones, membresías, ropa VIP, killcam VIP y Chameleon Paint), Baneos (`/baneos`) y formulario de staff (`/formulario`) — [ibizarp.net](https://ibizarp.net)
- Clasificaciones del «Underworld»: Top Mafias (puntos por zona, dominio, tráfico, robos, drops y guerras, con strikes que restan), Top kills, Top horas y Top donadores mensual (selector de mayo a diciembre de 2026). Hay un salón de la fama — [ibizarp.net](https://ibizarp.net)
- Lista pública de baneos con motivo, staff, fecha y duración, sin identificadores internos ni HWID — [ibizarp.net](https://ibizarp.net)
- Tienda con un banner de «80% OFF en organizaciones» y descuentos por pagar 2 o 3 meses por adelantado. El formulario de staff da los resultados en Discord y permite reintentar a las 72 h — [ibizarp.net](https://ibizarp.net)
- Tecnología: Next.js, Cloudflare y avatares del CDN de Discord. Los contadores salen como «0K+» sin rellenar — [ibizarp.net](https://ibizarp.net)

**Sin web propia:** Checkpoint RP y SagaRP (todo por Discord y su ficha en rplist) — [rplist 33bye8](https://rplist.gg/server/33bye8); [rplist kqqzqa6](https://rplist.gg/server/kqqzqa6)

### Inferences
- En las webs que se pudieron identificar, la tecnología es Next.js propio y la tienda va en un subdominio o ruta propia. No se confirmó Tebex en ninguna: el HTML no nombra la pasarela de pago.
- Fallo repetido: contadores que dependen de JavaScript y salen a 0 o vacíos (SpainRol, ibizarp.net, baires.gg). Restan confianza si fallan, y los buscadores y las vistas previas al compartir enlaces no los ven.

### Gaps
- No se comprobó si las tiendas usan Tebex (no se abrieron tienda.spainrol.com, gtahub.gg/shop ni unplayer.com/store).
- No se vio el contenido de los paneles con inicio de sesión (pcu.baires.gg, unplayer.com/home) porque requieren cuenta.

## ¿Qué hacen especialmente bien para conversión, retención y confianza?

### Takeaway
Conversión: un CTA único y repetido («Jugar» con enlace directo a FiveM), una guía corta de pasos y una FAQ que despeja las dudas que frenan («¿hay whitelist?», «¿es gratis?»). Retención: clasificaciones, organizaciones gestionadas desde la web, «reclamar legado» y changelogs. Confianza: lista pública de baneos, páginas legales y de reembolsos, tienda presentada como «sin ventaja en combate» y equipo con nombre.

### Cited Findings
- Conexión en un clic (`fivem://connect/...`) más un comando para copiar — [baires.gg](https://baires.gg). Enlace `cfx.re/join/epzqqm` repetido en varios CTA — [spainrol.es](https://www.spainrol.es/)
- Selector de identidad («¿Quién vas a ser?») y test de acceso integrado en la web — [unplayer.com](https://unplayer.com)
- Facciones enlazadas cada una a su propia normativa — [baires.gg](https://baires.gg)
- Retención por competición: Top Mafias, kills, horas y donadores — [ibizarp.net](https://ibizarp.net)
- Retención de veteranos: «Reclamar mi legado» — [unplayer.com](https://unplayer.com)
- Transparencia: lista pública de baneos — [ibizarp.net](https://ibizarp.net). Páginas legales, de reembolsos y de desistimiento, más el QR fiscal — [baires.gg](https://baires.gg)
- Monetización justificada: VIP como «comodidad, no ventaja en combate» — [unplayer.com](https://unplayer.com)
- Promesa de persistencia: «0 wipes de personajes» — [spainrol.es](https://www.spainrol.es/)
- Varios idiomas (ES, EN, PT-BR) — [gtahub.gg](https://gtahub.gg); [unplayer.com](https://unplayer.com)

### Inferences
- Un ranking de donadores con importes (ibizarp.net) puede empujar el gasto, pero también dar imagen de «pay to win». Es una decisión arriesgada para la confianza.
- Para un servidor con whitelist, lo que más falta en el mercado español es el proceso de solicitud dentro de la web (SagaRP lo tiene «en mantenimiento» y Checkpoint lo manda a un Discord de ejemplo).

### Gaps
- No hay datos de conversión reales (tasas o embudos). Todo se deduce del diseño.

## Estimaciones públicas de tráfico

### Takeaway
Solo se encontró una cifra: gtahub.gg tiene unas 60.000 visitas al mes según Similarweb (noviembre de 2026). Hypestat respondió con un 403.

### Cited Findings
- gtahub.gg: unas 60.000 visitas en noviembre de 2026 (+24 % sobre el mes anterior). Puesto global #429.971 y #19.030 en España. Países: España 56,63 %, EE. UU. 15,37 %, Chile 10,1 %, Argentina 5,1 % y México 4,58 %. Tráfico directo 51,7 %, seguido de búsqueda orgánica y redes sociales orgánicas. Es una estimación de terceros (Similarweb), consultada el 15-12-2026 — [similarweb.com/website/gtahub.gg](https://www.similarweb.com/website/gtahub.gg/)
- Hypestat devolvió un 403 para gtahub.gg — [hypestat.com/info/gtahub.gg](https://hypestat.com/info/gtahub.gg)
- Como dato de comunidad, no de tráfico web: Discord de SagaRP con 20.689 miembros — [rplist](https://rplist.gg/server/kqqzqa6). «Más de 80.000 miembros» en SpainRol es una cifra que da el propio servidor — [spainrol.es](https://www.spainrol.es/)

### Inferences
- Que más de la mitad del tráfico de GTAHUB sea directo indica que la web sirve sobre todo a jugadores que ya la conocen (changelog, tienda, foro), no tanto para captar jugadores nuevos.

### Gaps
- No se consultaron las cifras de Similarweb de spainrol.es, unplayer.com, baires.gg ni ibizarp.net por falta de consultas. No se ha inventado ninguna cifra.
