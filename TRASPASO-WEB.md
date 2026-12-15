# Traspaso: web de Ibiza RP

Estado de la mejora de la web pública, al día para que cualquiera (Claude o Antigravity) siga donde se quedó. Reglas en `.agent/rules/ibiza-rp.md`; en Antigravity, ejecuta el flujo `/seguir-web`.

Última actualización: 2026-12-16 (Claude).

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
- Idea 1: ya se cumplía; la portada no enseña nada si el bot no tiene dato, y la semana solo sale con pico > 0.

## Siguiente
1. Idea 10: selector «¿Qué quieres ser?» al principio de Tu primer día (emergencias / civil y negocios / ilegal) con enlaces a las secciones de Nuestro roleplay y a los pasos. Sin backend.
2. Idea 7: repasar `<title>`, descripción, Open Graph y JSON-LD para que digan «ER:LC», «Roblox» y «España».
3. Idea 3: `/novedades/` en HTML. Fuente: el changelog público de jugadores (skill `changelog-ibiza-rp`). Primera versión estática; después, tabla en Prisma servida por el bot.
4. Idea 6: anclas copiables por norma (`#metagaming`, etc.) y un filtro de texto en JS externo.
5. Idea 4 (bot): estado de mis desbaneos en Tu personaje (guardar cada solicitud con estado y devolverla en `/api/personaje`). Requiere esquema nuevo: db-push con copia previa al desplegar.
6. Idea 9 (bot, con cuidado): ranking de horas voluntario desde los JoinLogs (`/api/actividad`), solo quien lo active.

## Esperando a Aleix (no inventar)
- Idea 2: ¿se puede publicar en la web el código del servidor privado de ER:LC con botón de copiar? (el bot ya lo sabe por `JoinKey`). Es decisión suya.
- 7 capturas de Tu primer día; foto de la Brigada Municipal; foto del DNI de Roc.
- Nombres del equipo y frases de jugadores para Conócenos.
- Despliegue en la VM a medias: `git pull` + recrear `bot` y `cloudflared`, logs, y variables del panel (`DISCORD_CLIENT_SECRET`, `PANEL_SESSION_SECRET`, `PUBLIC_WEB_ORIGINS`).
