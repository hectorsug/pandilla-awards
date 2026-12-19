# Pandilla Unwrapped 2026 · Awards

- **Celulares (invitados):** `https://TU-SITIO.netlify.app/` → se registran con su nombre y juegan.
- **Pantalla (laptop → TV):** `https://TU-SITIO.netlify.app/tv` → presentación en pantalla completa y controles.

## 1. Publicar (una sola vez)
1. Crea un repositorio **privado** en GitHub y sube todo el contenido de esta carpeta.
2. En Netlify: **Add new site → Import an existing project → GitHub** → elige el repo.
   No cambies nada de la configuración de build (ya viene en `netlify.toml`). Dale **Deploy**.
3. (Recomendado) En **Site configuration → Environment variables** crea `HOST_PIN` con tu clave
   y vuelve a desplegar. Si no la creas, el PIN es `pandilla2026`.

Los datos (jugadores, respuestas y puntos) se guardan en **Netlify Blobs**, que viene activado en cualquier sitio de Netlify.

## 2. Editar categorías, opciones y archivos
- Todo está en `public/config.js`: títulos, opciones, ganadores, premios, tiempo y forma de votar (`mode`).
- Categorías por votación: cambia las opciones de ejemplo (por ejemplo **Premio Polinización**).
- Videos, audios y fotos: súbelos a `public/media/` (ver `LEEME.txt`).
- Caras de los participantes: `public/people/` (se usan en opciones, ganadores, tabla y podio).
- Música de fondo (El Sonidito): `public/media/sonidito.mp3`. Suena en las diapositivas de inicio y durante cada cuenta regresiva.

## 3. La noche del evento
1. Abre `/tv` en la laptop, ingresa el PIN y presiona **F** (pantalla completa).
2. **Antes de empezar:** ⚙ Panel → *Borrar TODO* para limpiar las pruebas.
3. Avanza con **→ / espacio / clicker** y retrocede con **←**. **M** silencia, **P** abre el panel.
4. En cada categoría el orden es: Intro → Votación (temporizador) → Revelación → Tabla.
   Durante la votación tienes **+15s**, **Cerrar** y **Reabrir** en la barra de abajo (mueve el mouse).
5. Si alguien cambió de celular y su nombre "ya está registrado": ⚙ Panel → ✕ junto a su nombre.

## Bonus final
- Antes del podio hay una carrera de taps de 10 segundos ("La Persecución"). Los 3 que más tocan ganan 13, 12 y 11 pts (se cambia en `bonus.points` de `config.js`).

## Puntos
- Categorías de **estadística / algoritmo** (adivinar): 10 pts si aciertas, +3 / +2 / +1 a los 3 más rápidos que aciertan.
- Categorías **por votación**: no suman, gana el más votado.
- Al final, el podio muestra el top 3 de la noche.
