# AGENTS.md — Calendario de Cumpleaños (24 casillas)

Regalo web privado para Anahí ("Joss" / "Licenciada"). Este archivo resume la especificación vinculante del proyecto.

## Estado actual (leer antes de tocar código)

- Fases 1–12 implementadas: `src/pages/{InicioPage,CalendarioPage,CuponesPage,RegaloPage,GiftOnePage,GiftTwoPage,GiftThreePage,GiftFourPage,GiftFivePage,GiftSixPage,GiftSevenPage,GiftEightPage,GiftNinePage,GiftTenPage,GiftElevenPage,GiftTwelvePage,MusicLibraryPage}.tsx`, `src/components/{CraftCard,PostcardFrame,PolaroidFrame,AppHeader,SideDrawer,MenuUnlockSpotlight,AutumnLeavesOverlay,MembershipCard,PlushieTruthModal,VoucherTicket,DictionaryEntryCard,CelebrationTrigger,FortuneCookieSVG}.tsx`, `src/data/{josselynDictionary,crossword,decisionWheel,fortuneCookie,whatsappAnalysis,voicemails}.ts`, `src/hooks/useVoicemailPlayer.ts`, `src/store/useBirthdayStore.ts`, `src/utils/{confetti,music,coupons,voicemailAudio}.ts` y tests. `App.tsx` ya usa react-router-dom; el demo de Vite fue reemplazado.
- Las dependencias del brief están instaladas con pnpm. Tailwind v4 está configurado con `@tailwindcss/vite`; el tema vive en `src/index.css` y las fuentes se importan en `src/main.tsx`.
- PWA configurada: `public/manifest.webmanifest`, `public/sw.js` (registrado solo en producción desde `src/utils/registerServiceWorker.ts`), iconos en `public/icons/` (generados con `node scripts/generate-pwa-icons.mjs`), metadatos en `index.html` y Regla 3 de `/inicio` con `InstallAppPrompt` (`src/components/InstallAppPrompt.tsx`, `src/hooks/usePwaInstall.ts`, `src/utils/pwaInstall.ts`). El botón usa `beforeinstallprompt`; si el navegador no lo ofrece, muestra instrucciones para instalar a mano (iOS/Safari o menú del navegador).
- `/calendario` ya enlaza las casillas jugables (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 y 12) con animación escalonada y pulso en la siguiente casilla; la casilla 3 solo se marca como abierta al completar el test. La casilla 4 es el cupón de helado, la 5 el Diccionario Oficial de Josselyn, la 6 la canción dedicada que estrena la Biblioteca Musical, la 7 el Crucigrama de Nuestros Chats, la 8 la Ruleta de la Sabiduría (3 dudas con veredicto SÍ/NO), la 9 la Galleta de la Fortuna (7 toques rápidos), la 10 el Retrato Ilustrado de Cómo Te Veo, la 11 el Analizador de Personalidad por WhatsApp (análisis simulado de 7 segundos y 5 estadísticas José vs. Joss) y la 12 el Buzón de voz con 5 llamadas perdidas y sus reproductores. Las casillas 13–24 y sus minijuegos aún no existen. El bloqueo horario de las 8:00, la contraseña y las cookies todavía no están implementados; `/` redirige directo a `/inicio`.
- `README.md` es el readme genérico del template de Vite; no describe este producto.
- Usa **pnpm** (`pnpm-lock.yaml` es el lockfile). No generes `package-lock.json` ni uses npm/yarn.

## Comandos

```bash
pnpm install
pnpm add <deps>
pnpm add -D <dev-deps>
pnpm dev                                # Vite dev server
pnpm build                              # tsc -b && vite build; también es el typecheck
pnpm lint                               # ESLint 10 flat config
pnpm test                               # vitest run
pnpm exec vitest run <archivo>          # un solo archivo de test
node scripts/generate-pwa-icons.mjs     # regenera los iconos PWA en public/icons/
```

Vitest ya está configurado con jsdom en `vite.config.ts`; el setup (`src/test/setup.ts`) importa `@testing-library/jest-dom/vitest` y limpia RTL/localStorage tras cada test. Los tests importan `describe`/`it`/`expect` desde `vitest` (no hay globals). No existe un script separado de typecheck: `pnpm build` falla ante errores de TypeScript.

## Dependencias exigidas por el brief

Ya instaladas; usa estos comandos si hay que reinstalar o ampliar.

```bash
pnpm add react-router-dom zustand js-cookie motion lucide-react canvas-confetti react-snowfall react-jigsaw-puzzle @jaredreisinger/react-crossword recharts html-to-image @fontsource/playfair-display @fontsource/quicksand @fontsource/caveat
pnpm add -D tailwindcss postcss autoprefixer vitest jsdom @testing-library/react @testing-library/user-event @testing-library/jest-dom @types/js-cookie @types/canvas-confetti
```

Usa `react-snowfall` para pétalos/hojas (no tsparticles) y `html-to-image` para descargas (no jspdf). Fuentes fijas: Playfair Display (títulos), Quicksand (UI/cuerpo) y Caveat (manuscrito), importadas desde Fontsource en `src/main.tsx`.

## Quirks del toolchain

- Vite 8 + React 19 + TypeScript 6 + ESLint 10 flat config; no asumas APIs de versiones anteriores.
- `tsconfig.app.json` activa `verbatimModuleSyntax` y `erasableSyntaxOnly`: usa `import type`, y evita `enum`, namespaces y parameter properties.
- `noUnusedLocals` y `noUnusedParameters` están activos: elimina imports y variables sin usar o el build fallará.
- `@jaredreisinger/react-crossword` declara peer React 18; convive con React 19 y pnpm solo advierte. No bajes React por ese warning.
- Tailwind v4 está configurado con `@tailwindcss/vite` (sin `postcss.config`); los tokens de color y fuentes están en `@theme` dentro de `src/index.css`.
- `index.html` ya usa `lang="es"` y el título del regalo; el tema es claro, sin dark mode. No reintroduzcas los estilos demo.

## Identidad visual y copy

- Mobile-first (360–430 px); en escritorio centra la app en una tarjeta tipo teléfono: `max-w-md mx-auto min-h-screen shadow-xl`.
- Paleta exacta: fondo `#FAF5F6`, primario `#D49A9E`, tarjetas `#EED6D8`, acento `#C86D7C`, texto `#4A252C`. Nunca negro puro ni dark mode.
- Estética *Cozy Craft*: `rounded-3xl`, borde interior discontinuo, washi tape, polaroids, gatitos/rosas/destellos SVG.
- Componentes base: `CraftCard`, `PostcardFrame`, `PolaroidFrame`, `AutumnLeavesOverlay`, `MenuUnlockSpotlight`, `VoucherTicket`, `CelebrationTrigger`; `MiniAudioPlayer` sigue previsto.
- Copy en español, mezcla de ternura y humor juguetón/sarcástico. Nombres: Anahí, Joss, Licenciada.
- Confeti solo con `['#D49A9E', '#EED6D8', '#C86D7C', '#FAF5F6']`.

## Acceso y navegación

- Antes de las 8:00 (hora local): solo contador regresivo, sin formulario. Desde las 8:00: formulario con la contraseña impresa al reverso del QR. La fecha exacta y la contraseña real no están definidas en el repo; no las inventes.
- Contraseña correcta: cookie `auth_token` con expiración de 7 días. Primera visita (`first_visit_done`): redirige a `/inicio`; sesiones posteriores válidas: directo a `/calendario`.
- Rutas: `/`, `/inicio`, `/calendario`, `/cupones`, `/biblioteca-musical`, `/regalo/:id`. En Fase 1, `/` redirige temporalmente a `/inicio`.
- Navegación: `AppHeader` con botón de hamburguesa + `SideDrawer` deslizable en todas las rutas autenticadas. El drawer lista Inicio y Calendario (con badge de progreso) y, en "Tus Coleccionables", Credencial VIP cuando `openedBoxes.includes(1)`, Mis Cupones solo con `couponsUnlocked === true` y Biblioteca Musical cuando `isMusicLibraryUnlocked === true` (con insignia "Nuevo" hasta visitarla).

## Estado persistente (Zustand)

- Clave exacta de `persist`: `anahi-birthday-progress-v1`.
- Inicial: `unlockedUpTo: 1`, `openedBoxes: []`, `couponsUnlocked: false`, `redeemedCoupons: []`, `isMusicLibraryUnlocked: false`, `hasSeenMusicLibrarySpotlight: false`, `hasVisitedMusicLibrary: false`, `savedMusicItems: []`.
- Solo la casilla 1 inicia abierta. Abrir la casilla N desbloquea N+1; las bloqueadas muestran un mensaje humorístico.
- Abrir la casilla 4 activa permanentemente Cupones (casillas 4, 14 y 21), descargables y marcables como canjeados.
- Entrar a una vista `/regalo/:id` usa `markGiftVisited(id)` para registrar la casilla visitada y desbloquear la siguiente aunque se llegue por enlace directo; en `/regalo/5` esto deja `openedBoxes` con la casilla 5 y `unlockedUpTo: 6`; en `/regalo/6` deja la casilla 6 y `unlockedUpTo: 7`; en `/regalo/10` deja la casilla 10 y `unlockedUpTo: 11`.
- **Excepción del Regalo 7:** `/regalo/7` usa `markGiftOpened(7)`, que solo registra la casilla 7 en `openedBoxes` y deja `unlockedUpTo` en 7 (no llama a `markGiftVisited` ni a `openBox`). La casilla 8 solo se desbloquea cuando las 10 palabras del crucigrama están 100% correctas: `completeCrossword(userGrid)` pone `unlockedUpTo: Math.max(..., 8)` y marca `gamesProgress.crossword.isSolved`. El tablero de letras se guarda en `localStorage` bajo `anahi-birthday-crossword-v1` y también se sincroniza con `gamesProgress.crossword.userGrid`.
- **Excepción del Regalo 8:** `/regalo/8` usa `markGiftOpened(8)`, que deja la casilla 8 abierta pero `unlockedUpTo` en 8. La Ruleta de la Sabiduría pide 3 dudas; al resolver las 3/3, `completeDecisionWheel()` marca la casilla 8 y sube `unlockedUpTo` a `Math.max(..., 9)`. Las preguntas y veredictos se persisten en `localStorage` bajo `anahi-birthday-decision-wheel-v1`.
- **Excepción del Regalo 11:** `/regalo/11` usa `markGiftOpened(11)`, que deja la casilla 11 abierta pero `unlockedUpTo` en 11. El Analizador de Personalidad por WhatsApp simula 7 segundos de carga; al mostrar las 5 estadísticas, `completeWhatsappAnalysis()` marca `gamesProgress.whatsappAnalysis.isCompleted` y sube `unlockedUpTo` a `Math.max(..., 12)`. La casilla 11 es autocontrolada desde el calendario y el resultado no se vuelve a celebrar al revisitarlo.
- **Regalo 12:** `/regalo/12` usa `markGiftVisited(12)` al montar, deja `openedBoxes` con la casilla 12 y `unlockedUpTo: 13`. El Buzón de voz muestra 5 contactos fijos (Mabecita, Geovis, Matheito, Melita y Josesito), reproduce un solo audio a la vez, permite pausar/reanudar y conserva los mensajes escuchados en `localStorage` bajo `anahi-birthday-voicemails-v1`. Los avatares y audios reales se configuran en `src/data/voicemails.ts`; mientras faltan los `.mp3`, el reproductor sintetiza una melodía WAV suave como respaldo automático.
- `unlockAndAddMusicItem(item)` guarda la canción o playlist sin duplicar por `id`, activa `isMusicLibraryUnlocked` y deja el spotlight activo mientras `hasSeenMusicLibrarySpotlight` sea `false`; `dismissMusicLibrarySpotlight()` lo cierra y `markMusicLibraryVisited()` retira la insignia "Nuevo" del drawer.
- Las favoritas del diccionario se guardan aparte en `localStorage` con la clave `anahi-josselyn-favorites-v1`; los mensajes de voz escuchados usan `anahi-birthday-voicemails-v1`.

`gamesProgress` contiene:

```ts
type GameProgress = {
  puzzle: { isSolved: boolean; elapsedTime?: number }
  crossword: { isSolved: boolean; userGrid: Record<string, string> }
  personalityTest: { isCompleted: boolean; resultId: string | null; answers: number[] }
  fortuneCookie: { isCracked: boolean; message: string }
  outfitTrivia: { isCompleted: boolean; score: number }
  whatsappAnalysis: { isCompleted: boolean }
}
```

El rompecabezas resuelto muestra la imagen armada y un botón "Volver a armar"; el crucigrama conserva `userGrid` y permite reiniciar.

## Las 24 casillas

- 1 Membresía descargable · 2 Historia del día que se conocieron · 3 Test de personalidad · 4 Cupón helado (activa Cupones)
- 5 Diccionario de sus expresiones · 6 Canción con pétalos cayendo · 7 Crucigrama · 8 Ruleta de la Sabiduría (SÍ / NO)
- 9 Galleta de la fortuna con confeti · 10 Foto "cómo la veo" · 11 Analizador de personalidad por WhatsApp (5 estadísticas José vs. Joss) · 12 Buzón de voz y llamadas perdidas (5 mensajes)
- 13 Outfits con trivia · 14 Cupón cine · 15 Personaje de fantasía · 16 Rompecabezas persistente
- 17 Playlist de Spotify · 18 Expediente secreto · 19 Poema con pétalos cayendo · 20 Ranking de personajes
- 21 Cupón para elegir el plan · 22 Carta del futuro · 23 Lista de 24 deseos · 24 Cápsula del tiempo descargable

## Estado de implementación

- Hecho: store persistente, `CraftCard`, `PostcardFrame`, `PolaroidFrame`, `AppHeader` + `SideDrawer`, `MenuUnlockSpotlight`, `AutumnLeavesOverlay` con react-snowfall, confetti, `CelebrationTrigger`, `/inicio` completa, calendario con casillas 1–12 jugables y animación de desbloqueo, `/cupones` con la cuponera virtual, Casilla 1 → `/regalo/1` con `MembershipCard` descargable (html-to-image), Casilla 2 → `/regalo/2` con la historia y postal cuadrada, Casilla 3 → `/regalo/3` con el test de personalidad interactivo, resultados dinámicos y `PlushieTruthModal` (la foto se configura en `PLUSHIE_IMAGE_URL`, por defecto `/assets/peluche-anahi.jpg`, con placeholder si no existe), Casilla 4 → `/regalo/4` con el cupón de helado descargable y guardable en la cuponera, Casilla 5 → `/regalo/5` con las 15 expresiones del Diccionario Oficial de Josselyn, buscador, filtros, favoritas, revelado de traducción y generador de frases, Casilla 6 → `/regalo/6` con la canción dedicada (`DEDICATED_SONG_CONFIG` editable), iframe de Spotify, dedicatoria manuscrita, confeti y guardado en la Biblioteca Musical, Casilla 7 → `/regalo/7` con el Crucigrama de Nuestros Chats (10 palabras cruzadas, navegación táctil y por teclado, pistas separadas, comprobación temporal, progreso persistente y desbloqueo del Regalo 8 solo al completar el 10/10), Casilla 8 → `/regalo/8` con la Ruleta de la Sabiduría (3 dudas editables, ruleta animada SÍ/NO, historial persistente en `localStorage`, resumen de decisiones, `CelebrationTrigger` y desbloqueo del Regalo 9 al resolver 3/3), Casilla 9 → `/regalo/9` con la Galleta de la Fortuna (7 toques rápidos, fortuna persistente en `localStorage`, confeti y desbloqueo del Regalo 10), Casilla 10 → `/regalo/10` con el Retrato Ilustrado de Cómo Te Veo (`PolaroidFrame` vertical con washi tape, placeholder si falta `/assets/regalo-10.png`, lightbox, dedicatoria manuscrita y `markGiftVisited(10)` que desbloquea el 11), Casilla 11 → `/regalo/11` con el Analizador de Personalidad por WhatsApp (pantalla inicial, carga simulada de 7 s con mensajes cambiantes y barra de progreso, 5 estadísticas comparativas José vs. Joss con barras animadas y veredictos, nota manuscrita, confeti, `completeWhatsappAnalysis()` y `unlockedUpTo: 12`), Casilla 12 → `/regalo/12` con el Buzón de Voz y Llamadas Perdidas (resumen de 5 llamadas y 5 mensajes, 5 contactos en orden, avatares con fallback de iniciales, reproducción exclusiva con play/pausa, waveform animada, barra de progreso, escuchados persistentes, melodía WAV de respaldo y `markGiftVisited(12)` que desbloquea el 13), `/biblioteca-musical` con tarjetas para tracks y playlists, reproductores de 152/352 px y estado vacío, redirección `/` → `/inicio`, tema Tailwind y fuentes, PWA instalable con manifiesto, service worker, iconos y Regla 3 de instalación en `/inicio`.
- Tests actuales: `src/pages/__tests__/InicioPage.test.tsx` (saludo, reglas, CTA, Cupones vía drawer, Regla 3 de instalación, instrucciones cuando no hay aviso del navegador y flujo de `beforeinstallprompt`), `src/components/__tests__/NavigationDrawer.test.tsx` (menú en rutas, enlaces, progreso, coleccionables condicionados), `src/pages/__tests__/GiftOneMembership.test.tsx` (credencial, 7 privilegios, sin emojis, store, descarga), `src/pages/__tests__/GiftTwoStory.test.tsx` (historia, postal, sin emojis, store, navegación), `src/pages/__tests__/GiftThreePersonality.test.tsx` (5 preguntas secuenciales, resultado fijo al 100%, porcentajes/rasgos dinámicos, confeti, desbloqueo de la casilla 4 y modal del peluche), `src/pages/__tests__/GiftFiveDictionary.test.tsx` (15 expresiones con traducción/ejemplo, búsqueda y filtros, sin coincidencias, desbloqueo 5→6, favoritas, revelado y frase aleatoria), `src/pages/__tests__/GiftSixSong.test.tsx` (embed de Spotify, desbloqueo 6→7, guardado sin duplicados, spotlight con el mensaje exacto y enlace al menú), `src/pages/__tests__/GiftSevenCrossword.test.tsx` (casilla 7 abierta sin desbloquear el 8 al entrar, apertura desde el calendario sin saltarse la regla, persistencia de letras, comprobación de letras correctas/incorrectas y victoria 10/10 con desbloqueo del 8 y botón de continuar), `src/pages/__tests__/GiftEightDecisionWheel.test.tsx` (título y 3 campos, giro con veredicto y contador, 3/3 con desbloqueo del 9 y botón de continuar), `src/pages/__tests__/GiftNineFortuneCookie.test.tsx` (galleta con 7 toques, reinicio del cronómetro, desbloqueo del 10 y persistencia), `src/pages/__tests__/GiftTenPortrait.test.tsx` (encabezado, espacio vertical con placeholder, desbloqueo 10→11, confeti solo en la primera visita, fallback de imagen y lightbox), `src/pages/__tests__/GiftElevenWhatsappAnalysis.test.tsx` (pantalla inicial con el botón disparador, casilla 11 abierta sin desbloquear la 12 al entrar, carga simulada de 7 s con mensajes y progreso, 5 estadísticas José vs. Joss, `unlockedUpTo: 12`, confeti y persistencia), `src/pages/__tests__/GiftTwelveVoicemail.test.tsx` (5 contactos en orden, resumen del buzón, desbloqueo 12→13, confeti solo en la primera visita, play/pausa, exclusividad, progreso del audio, escuchados persistentes, fallback de avatar y melodía de respaldo), `src/pages/__tests__/MusicLibrary.test.tsx` (estado cerrado, tracks y playlists con alturas 152/352, origen y marcado de visita), `src/pages/__tests__/CalendarioPage.test.tsx` (bloqueo y desbloqueo de las casillas 2, 3, 10, 11 y 12, relectura, apertura del retrato, del análisis y del buzón, desbloqueo del 11, del 12 y del 13), `src/components/__tests__/PostcardFrame.test.tsx` (placeholder y foto), `src/utils/__tests__/music.test.ts` (transformación de URLs de Spotify y alturas), `src/utils/__tests__/voicemailAudio.test.ts` (WAV de respaldo válido y melodías distintas por contacto) y `src/store/__tests__/useBirthdayStore.test.ts` (desbloqueo 1→24, Cupones con la casilla 4, persistencia/reinicio del rompecabezas, biblioteca musical, spotlight, apertura de la casilla 7 sin desbloquear el 8 y `completeCrossword`, desbloqueo del 9 con `completeDecisionWheel`, casilla 11 sin desbloquear la 12 y `completeWhatsappAnalysis`, casilla 12 con `unlockedUpTo: 13`, y reset).
- Pendiente para las siguientes fases: bloqueo horario 8:00 + contraseña/cookies/redirecciones, las 12 casillas restantes (13–24) con contenido, la playlist de la casilla 17 dentro de la Biblioteca Musical, pulir el flujo de Cupones descargables/canjeables y el resto de minijuegos.
- Todo es client-side: sin backend. El contenido, audios, imágenes y descargas viven en el repo y en `localStorage`/cookies.
