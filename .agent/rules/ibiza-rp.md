# Reglas del proyecto Ibiza RP (para cualquier agente)

Proyecto de Aleix (owner de Ibiza RP, servidor de rol serio de ER:LC en Roblox, España). Responde siempre en castellano cercano y directo.

## PROHIBIDO: nunca `git push` y nunca tocar la VM
- **No ejecutes `git push` (ni `git push --force`, ni `gh pr create`, ni nada que suba al remoto) en ningún repo.** Solo commits locales. Subir lo hace Aleix o lo pide él con esas palabras.
- **No te conectes a la VM ni la toques:** nada de `ssh`, `scp`, `rsync` ni nada contra `192.168.0.235` / `IbizaRP@docker-publico`, ni `docker compose` del servidor, ni Proxmox, ni Cloudflare. El despliegue es siempre de Aleix.
- Si una tarea parece necesitar subir o desplegar, para y apúntalo en `TRASPASO-WEB.md` en «Esperando a Aleix».

## Lo que NUNCA se hace sin que Aleix lo diga en el chat
- Merges a `main` o a `web-www`.
- Arrancar o reiniciar el bot de producción. El servidor de pruebas local sí (ver abajo).
- Borrar archivos sin copia: si hay que quitar algo, muévelo a una carpeta con fecha.

## Seguridad
- Nunca se leen ni se pegan `.env`, `bot.env`, tokens, webhooks ni contraseñas. Si aparece uno, avisa de que hay que regenerarlo.
- No pegar filas de la base con IDs de Discord o Roblox.
- Los endpoints públicos (`/api/*`) exigen límite por IP, validación estricta, saneado y no filtrar datos personales.

## La web pública (`ibiza-www/`)
- HTML/CSS/JS sin compilar. CSP estricta: nada de estilos ni scripts en línea (posiciones con clases CSS).
- Al cambiar CSS, sube el `?v=` de las hojas en TODAS las páginas.
- Tras cada cambio, copia `ibiza-www` a `ibiza-bot/www/` sin `LEEME.md`, `vista-previa.html` ni `.pendientes`, y haz commit en los dos repos.
- Servidor de pruebas (PowerShell, desde `D:\CODING\bot-test\ibiza-bot`):
  `node --import tsx --import ./test/setup.ts "C:/Users/aleix/AppData/Local/Temp/claude/s/367115982282/scratchpad/servir-catalogos.ts"` → http://localhost:8773 (si ese script ya no existe, sirve `ibiza-www` con cualquier servidor estático). Reinícialo tras cada cambio: carga la web en memoria.
- Comprueba escritorio (1440 px) y móvil (375 px, sin scroll lateral) antes de dar algo por hecho.
- Bot: `npm.cmd run typecheck` y `npm.cmd test` deben pasar (1050 tests a 15-dic-2026).

## Que NO parezca hecho con IA (exigencia del owner)
- Nada de etiquetitas en mayúsculas sobre cada título, números 01/02 de adorno, filas de tarjetas iguales con sombra, flechas «→» en botones, degradados de relleno ni frases de anuncio genéricas.
- Textos concretos: comandos reales (`/verificar`, `/crear-dni`, `/collect`, `/catalogo`…), sitios de la isla (Can Misses, Vara de Rey, Ses Salines, Sant Antoni), cuerpos reales (Guardia Civil, Policía Local, SAMU 061, Bombers, Brigada Municipal).
- Fotos del juego (`img/`, `img/fotos/`) antes que iconos.
- No inventes datos (precios, cifras, nombres del staff, horarios): si falta, deja un comentario HTML `<!-- PENDIENTE: … -->` y apúntalo en `TRASPASO-WEB.md`.
