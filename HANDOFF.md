# HANDOFF: web pública de Ibiza RP

Documento único de traspaso (sustituye como punto de entrada a `TRASPASO-WEB.md`, que sigue valiendo como historial). Reglas obligatorias: `.agent/rules/ibiza-rp.md`.

Actualizado: 2026-12-16 por la mañana, por Claude. Las tareas 1 a 4 y la cola 5-11 están hechas (ver TRASPASO-WEB.md). Queda: decisiones de Aleix y el despliegue.

## ESTADO ACTUAL

**Repos y ramas**
- `D:\CODING\bot-test` (web, rama `feat/semana-ibiza`): último commit local `7630238`, 6 commits por delante de `origin/feat/semana-ibiza`, sin subir.
- `D:\CODING\bot-test\ibiza-bot` (bot, rama `feat/semana-ibiza`): último commit local `548dd56`, 4 commits por delante de `origin/main`, sin subir.
- `web-rediseno` no es una carpeta: son las ramas `web-rediseno` (raíz, `c6ec2ba`) y `feat/web-rediseno` (bot, `3a2d6ee`). Las dos ya están incluidas en `feat/semana-ibiza`; no hay nada pendiente en ellas.

**Tests:** `npm.cmd test` en `ibiza-bot`: 1050 de 1050 bien (última pasada el 16-dic, con los cambios de la web ya copiados a `www/`). `npm.cmd run typecheck` limpio.

**Cerrado (commit local, sin subir)**
- 8 preguntas frecuentes al final de Tu primer día (`#dudas`), sacadas de la normativa y del bot.
- Tarjeta para compartir `img/compartir.jpg` (1200x630, JPG) en el Open Graph de todas las páginas.
- Datos SEO de la portada: JSON-LD (Organization + WebSite), descripción con «español», «ER:LC» y «Roblox».
- Privacidad y Contacto: encabezados ordenados (h2 oculto); en Contacto, «Cómo saber que somos nosotros».
- Investigación: está en `reports/Webs de servidores de rol.md` y `research_notes/Webs de servidores de rol/`. **No existe `web-rediseno/investigacion/`.**
- También cerrado: página `/novedades/`, «Y ahora, ¿quién vas a ser?» en Tu primer día, anclas por bloque en Normas, fuera las etiquetas `.etiqueta`, fallo del pie (`</ul></nav>` perdido) arreglado en todas las páginas.

**Pendiente o sin confirmar**
- **Recorte del tráiler:** no he encontrado ninguna tarea ni archivo con ese nombre. Existen `video/trailer.mp4` (18 MB) y `video/trailer-movil.mp4` (9 MB), del commit `36293eb`, y no hay ffmpeg en el PC para recortarlos. Hay que preguntar a Aleix qué recorte quiere.
- Despliegue en la VM a medias (lo hace Aleix): `git pull` + recrear `bot` y `cloudflared`, logs y variables del panel.
- Decisión de Aleix: ¿publicar el código del servidor privado de ER:LC con botón de copiar?
- Material de Aleix: 7 capturas de Tu primer día, foto de la Brigada Municipal, foto del DNI de Roc, nombres del equipo y frases de jugadores.

## ESTILO DE EJECUCIÓN (MODO CLAUDE COWORK)
- **Planifica antes de editar:** antes de modificar ningún archivo, analiza la arquitectura afectada, enumera los cambios exactos y valida que no rompes contratos ni tests existentes.
- **Rigor y precisión:** tipado estricto, modularidad limpia y cero cambios cosméticos innecesarios. Si detectas una inconsistencia en `TRASPASO-WEB.md` o en el código, repórtala y corrígela con criterio.
- **Commits atómicos y verificados:** cada tarea cerrada, un commit local descriptivo; ejecuta los tests (mínimo los 1050 existentes) y comprueba `git status` antes de pasar al siguiente punto.
- **Autonomía controlada:** no pidas confirmación para pasos intermedios seguros dentro del alcance de `TRASPASO-WEB.md`; ejecuta de principio a fin y deja un informe claro al terminar.
- **Límites estrictos:** PROHIBIDO `git push`, `git merge` a `main`, comandos SSH/SCP/Docker contra la VM, cambios en Cloudflare y leer/escribir `.env` o `bot.env`.

## SIGUIENTE BLOQUE

Tres tareas para hacer ahora en `D:\CODING\bot-test`, **un commit local por tarea en cada repo**:

1. **Anclas por norma en Normas** (`ibiza-www/normas/index.html`): un `id` corto y estable a cada `<li>` de `.normas-lista` (p. ej. `#metagaming` en «Lo de fuera, fuera», `#dm-vdm` en «Atacar sin motivo», `#multicuentas`, `#microfono`, `#zonas-seguras-norma`) y un enlace discreto «#» al lado del título de cada norma para copiarla. Nada de JS en línea.
2. **Filtro de texto en Normas**: un `<input type="search">` encima de la lista con su `<label>`, y la lógica en `ibiza-www/assets/sitio.js` (oculta las normas que no contienen el texto, sin tildes ni mayúsculas, y los bloques vacíos; con el campo vacío se ve todo). Sin JavaScript, la página se ve completa.
3. **Revisión de accesibilidad y móvil de `/novedades/` y de «¿Quién vas a ser?»**: comprobar contraste del texto sobre las fotos, foco visible con teclado y 375 px sin scroll lateral; arreglar lo que falle solo en `ibiza-www/assets/estilos.css`.

Para cada una: subir el `?v=` de `estilos.css`/`sitio.js` en todas las páginas si cambian, copiar `ibiza-www` a `ibiza-bot/www/` (sin `LEEME.md`, `vista-previa.html` ni `.pendientes`), `npm.cmd test` en `ibiza-bot`, commit local en los dos repos y apuntar el hash en `TRASPASO-WEB.md`.

## PROMPT DE ENTRADA

```
Trabajas en D:\CODING\bot-test (web pública de Ibiza RP, servidor de rol serio de ER:LC en España). Antes de nada lee, en este orden:
1. .agent/rules/ibiza-rp.md (reglas obligatorias)
2. HANDOFF.md (estado y tareas)
3. TRASPASO-WEB.md (historial)

Sigue el «ESTILO DE EJECUCIÓN (MODO CLAUDE COWORK)» de HANDOFF.md: planifica antes de editar, cero cambios cosméticos innecesarios, un commit atómico por tarea con tests y git status comprobados, sin pedir confirmación para pasos seguros.

Haz SOLO las tareas de la sección «SIGUIENTE BLOQUE» de HANDOFF.md, en orden, con un commit local atómico por tarea en cada repo (raíz y ibiza-bot).

Prohibido, sin excepción:
- git push de cualquier tipo, y git merge a main o a web-www;
- ssh, scp, rsync o docker compose contra la VM (192.168.0.235), Proxmox o Cloudflare;
- leer o escribir .env o bot.env;
- inventar datos (precios, cifras, nombres del staff): si falta algo, comentario <!-- PENDIENTE: … --> y anótalo en TRASPASO-WEB.md.

La web no puede parecer hecha con IA: nada de etiquetas en mayúsculas sobre los títulos, números de adorno, tarjetas iguales con sombra ni flechas en botones; textos concretos con comandos y sitios reales de la isla. CSP estricta: nada de estilos ni scripts en línea.

Al terminar cada tarea: copia ibiza-www a ibiza-bot/www (sin LEEME.md, vista-previa.html ni .pendientes), ejecuta npm.cmd test en ibiza-bot (deben pasar los 1050), haz los commits y marca la tarea en TRASPASO-WEB.md con su hash. Cuando acabes las tres, para y resume lo hecho.
```
