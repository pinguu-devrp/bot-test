# Traspaso: web de Ibiza RP

Estado de la mejora de la web pública, al día para que cualquiera (Claude o Antigravity) siga donde se quedó. Reglas en `.agent/rules/ibiza-rp.md`; en Antigravity, ejecuta el flujo `/seguir-web`.

Última actualización: 2026-12-16 mañana (Claude, revisando lo de Gemini).

## Prompt de trabajo

Eres quien sigue mejorando la web pública de Ibiza RP (`ibiza-www/`, copia en `ibiza-bot/www/`). La investigación está en `reports/Webs de servidores de rol.md`: en ER:LC casi nadie tiene web, en FiveM las buenas (GTAHUB, SpainRol, UN Player, baires.gg) tienen botón de jugar, guía de pasos, novedades y panel con Discord, y su fallo típico son contadores a «0». La mayoría de las visitas son de jugadores que ya conocen el servidor (tráfico directo 48–73 % según Similarweb, nov-2026), así que lo que más rinde es lo que hace volver: novedades, estado real, trámites propios.

Trabaja tarea a tarea de la lista «Siguiente», de arriba abajo. Cada tarea: cambio → copia a `ibiza-bot/www` → prueba local en 1440 px y 375 px → commit local en los dos repos → márcala aquí con el hash. Nada de push. Nada de datos inventados: si falta, `<!-- PENDIENTE -->` y a la lista de «Esperando a Aleix». Que no parezca hecho con IA (ver reglas).

## Hecho
- Panel «Tu personaje» de vuelta (subido: IBIZA-BOT main 7cd1e4f).
- FAQ en Tu primer día, `img/compartir.jpg` 1200x630, JSON-LD, encabezados de Contacto y Privacidad (IBIZA-BOT 6bf15c5, sin subir).
- Investigación y su informe (`reports/Webs de servidores de rol.md`).
- Fuera las etiquetas `.etiqueta` de encima de los títulos (Conócenos, Nuestro roleplay).
- Idea 5 (en parte): anclas en Normas (`#basico`, `#como-se-rolea`, `#lo-que-no-se-hace`, `#delitos`, `#morir-y-volver`, `#en-el-servidor`) y enlaces desde la FAQ y desde «Y cuando cae la noche».
- Idea 8: en Contacto, «Cómo saber que somos nosotros» (canales únicos, el otro «Ibiza RP» de FiveM, nunca se pide contraseña).
- Idea 10: «Y ahora, ¿quién vas a ser?» en Tu primer día, con tres fotos a Nuestro roleplay (web 5215b44, bot c38ce1b).
- Idea 7: descripción y JSON-LD con «ER:LC (Roblox)» y «español» (5215b44).
- Idea 3 (estática): `/novedades/` con los cambios desde el 20-nov, enlace en el pie y en el sitemap (web 01a073a, bot 548dd56). Arreglado de paso un fallo que rompía el cierre del pie.
- Idea 1: ya se cumplía; la portada no enseña nada si el bot no tiene dato, y la semana solo sale con pico > 0.
- Tarea 1 (noche 16-dic): enlaces directos copiables «#» por norma en `/normas/` (`#microfono`, `#multicuentas`, `#metagaming`, `#dm-vdm`, `#robos-policia`, `#zonas-seguras-norma`…) (web 7280086, bot 34427aa).
- Tarea 2 (noche 16-dic): buscador por texto con etiqueta visible en `/normas/` y lógica en `assets/sitio.js` (web 1757202, bot 1c8e221).
- Tarea 3 (16-dic): más contraste y foco visible en los tres caminos de Tu primer día; Novedades ya cumplía (contraste mínimo 6,3:1, sin scroll lateral a 375 px) (web 3dfca26, bot 0b152d5). Gemini lo dejó a medias sin commit; revisado y cerrado por Claude.
- Tarea 4 (16-dic): repaso de enlaces de todas las páginas: ningún href ni src roto y el pie igual en todas (Tu personaje no lleva pie a propósito). Sin cambios.
- Revisión de los commits de Gemini (7280086 y 1757202): correctos; buscador probado (tildes, mayúsculas, sin resultados y campo vacío) y sin scroll lateral.
- Cola 5-11 (16-dic, Claude):
  - 5 Textos: repaso de tildes y frases de anuncio en todas las páginas; nada que corregir (las frases genéricas solo quedan en `vista-previa.html`, que no se sirve).
  - 6 Imágenes: tamaño fijo en las 4 fotos de la tira de cuerpos y carga diferida de la foto del DNI de la portada (web fd9a12e, bot 96ed782). Pesan más de 300 KB: `img/1.webp` (336 KB) y `img/16.webp` (316 KB); los vídeos (`trailer.mp4` 18 MB, `trailer-movil.mp4` 9 MB, `policia-local.mp4` 5,7 MB, `hospital.mp4` 2,8 MB) ya no se cargan con ahorro de datos o movimiento reducido. Sin recomprimir: falta ffmpeg.
  - 7 Página 404 con atajos a Tu primer día, Normas, Novedades y Desbaneos (web bcb10c5, bot 3a20283).
  - 8 Teclado: menú del móvil (Escape cierra y devuelve el foco), FAQ con botones `aria-expanded`, tira de cuerpos enfocable y caminos con foco visible. Nada que arreglar.
  - 9 Impresión: `@media print` en `estilos.css`; Normas sale en blanco y negro, sin cabecera, pie, buscador ni «#» (web bcb10c5, bot 3a20283).
  - 10 Novedades: todo es de cara al jugador; añadido el 16-dic (buscador y enlaces por norma) (web 1eedb44, bot 05d18c4).
  - Tráiler (16-dic, pedido por Aleix): solo cinemáticas, desde que sale el logo; fuera las pantallas del MDT y el juego con HUD. Sin el plano final del «15 de noviembre». De 87 a 47 s; `trailer.mp4` 18→9,6 MB y `trailer-movil.mp4` 9→5,4 MB, con `?v=3` (web f2eb859, bot 995b680). Hecho con el ffmpeg de CapCut (sin libx264, codificado con NVENC).
  - 11 CSS sin uso: 74 clases de `estilos.css` no salen en ninguna página servida, pero varias son de las páginas retiradas en `.pendientes/` (concesionario, viviendas, negocios). No se quita nada hasta que Aleix decida si esas páginas vuelven.

## Siguiente
1. Novedades: al cambiar algo para jugadores, añadir su línea arriba en `novedades/index.html` (fecha real del commit, solo lo que nota el jugador). Más adelante, tabla en Prisma servida por el bot.
2. Idea 4 (bot): estado de mis desbaneos en Tu personaje (guardar cada solicitud con estado y devolverla en `/api/personaje`). Requiere esquema nuevo: db-push con copia previa al desplegar.
3. Idea 9 (bot, con cuidado): ranking de horas voluntario desde los JoinLogs (`/api/actividad`), solo quien lo active.

## Esperando a Aleix (no inventar)
- Páginas retiradas (concesionario, viviendas, negocios): VOLVERÁN cuando Aleix pase capturas. No tocar su CSS.
- Idea 2: ¿se puede publicar en la web el código del servidor privado de ER:LC con botón de copiar? (el bot ya lo sabe por `JoinKey`). Es decisión suya.
- 7 capturas de Tu primer día; foto de la Brigada Municipal.
- Nombres del equipo y frases de jugadores para Conócenos.
- Despliegue en la VM a medias: `git pull` + recrear `bot` y `cloudflared`, logs, y variables del panel (`DISCORD_CLIENT_SECRET`, `PANEL_SESSION_SECRET`, `PUBLIC_WEB_ORIGINS`).
