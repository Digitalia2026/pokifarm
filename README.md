# PokiFarm — Arquitectura Técnica y Guía de Desarrollo

Videojuego web 2D de simulación agrícola, recolección por Tiers, crafteo, defensa de territorio y economía de doble moneda (**SOL** y **POKI**), desarrollado en **HTML5 Canvas**, **CSS3** y **JavaScript ES6+ puro** sin frameworks, con persistencia en `localStorage` (`pokifarm_v5`) y arte Pixel Art basado en **Sunnyside World**.

---

## 1. Reglas de Trabajo para Agentes IA (Claude / Copilot)
* **Ahorro de tokens y ejecución directa:** Este `README.md` contiene el esquema real del proyecto. No re-escanear todo el repositorio innecesariamente; leer solo las líneas puntuales a editar.
* **No trabajar en Backend (Cloudflare) todavía:** El enfoque actual está 100% en el diseño visual, mecánicas del cliente y experiencia de usuario.
* **Nitidez Pixel Art estricta:** Mantener siempre `ctx.imageSmoothingEnabled = false` y escalas enteras limpias (`1×`, `2×`, `3×`) sin distorsionar píxeles.
* **Retrocompatibilidad de partidas:** Toda propiedad nueva en `DEFAULT_STATE` debe incluir validación/fallback seguro (`||` o `Array.isArray`) al cargar `pokifarm_v5`.
* **Validación y entrega:** Antes de cada `push` a `main`, ejecutar `node --check` sobre los `.js` y sobre los bloques `<script>` inline extraídos de `index.html`.

---

## 2. Estructura del Repositorio y Carga de Scripts

```text
pokifarm/
├── index.html      # Motor principal (requestAnimationFrame, TILE = 48), state / DEFAULT_STATE,
│                   # Land (8 expansiones + 4 biomas), Modo Diseño (M), droppedItems, spawnFloatingText,
│                   # Hotbar, Mochila, Skills (Nv. 1-100), Muro de Logros y Tutorial de 15 pasos.
├── assets.js       # Precargador y renderizadores Pixel Art (imageSmoothingEnabled = false) para
│                   # personaje con 6 peinados, terreno verde limpio, árboles/rocas opacos al agotarse,
│                   # 10 cultivos por etapas, girasoles, animales e iconos de inventario.
├── crafting.js     # 5 estaciones de crafteo/cocina con boost x2 con miel, fusión/quema de herramientas
│                   # (Tiers 1-4), fertilizante orgánico, buffs por comida/bebida, cofres y Tablero de Entregas.
├── sunville.js     # Ciudad social Sun Ville (56×42 cuadros) con plaza, fuente, 6 edificios con interiores
│                   # y NPCs animados, mascotas, animales, Taberna/Bar, Banco SOL->POKI y Pase de Temporada.
├── assets/         # Sprites PNG de Sunnyside World (WALKING/, IDLE/, AXE/, MINING/, WATERING/,
│                   # Crops/, Plants/, Animals/, Mining/, spr_tileset_sunnysideworld_16px.png).
└── README.md       # Documentación técnica actualizada del proyecto.
```

### Orden de Carga y Ámbito Global (`window`)
* `index.html` inicializa `canvas`, `ctx`, `TILE = 48`, `state` y los helpers globales: `updateHUD()`, `saveGame()`, `showToast()`, `addXp()`, `addSkillXp()`, `getItemCount()`, `consumeItem()`, `spawnFloatingText()`.
* `assets.js`, `crafting.js` y `sunville.js` se cargan en ese orden al final de `index.html`, comparten el ámbito global `window` y llaman a `updateHUD()` + `saveGame()` tras cada transacción.

---

## 3. Esquema Real del Estado (`DEFAULT_STATE` en `index.html`)

```javascript
const DEFAULT_STATE = {
  islandLevel: 0,           // 0: Islote Brisa, 1: Prado Ámbar, 2: Costa Cuarzo, 3: Santuario Solar
  level: 1,                 // Nivel global del jugador
  xp: 0,                    // XP global (siguiente nivel: level * 50)
  sol: 100,                 // Moneda interna (Girasoles comunes, ventas y entregas)
  poki: 5,                  // Token principal (Girasoles NFT con tope ROI, entregas élite, logros y Banco)
  energy: 100,              // Energía para acciones
  maxEnergy: 100,
  DEV_FAST_MODE: false,     // Flag de desarrollo: acelera temporizadores x30-x60

  // Recursos crudos, raros y procesados (Tiers 1-4)
  wood: 6, oak: 0, mahogany: 0, sacredWood: 0,
  stone: 6, iron: 0, goldOre: 0, sunGem: 0,
  sap: 0, voidtonium: 0,    // Drops raros desbloqueados por nivel de Recolección (Nv. 10+ y Nv. 15+)
  egg: 0, chickenMeat: 0, milk: 0, poop: 0, fertilizer: 0, honey: 0,
  plotKitsT2: 0, plotKitsT3: 0, plotKitsT4: 0,

  // 10 Cultivos y sus semillas (Tiers 1-4)
  crops: { wheat: 0, corn: 0, carrot: 0, potato: 0, cauliflower: 0, tomato: 0, pumpkin: 0, strawberry: 0, blueberry: 0, grape: 0 },
  cropSeeds: { wheat: 5, corn: 0, carrot: 0, potato: 0, cauliflower: 0, tomato: 0, pumpkin: 0, strawberry: 0, blueberry: 0, grape: 0 },

  // Instancias individuales de herramientas con durabilidad
  toolInventory: [
    { uid: 'string', id: 'axe_t1', name: 'Hacha I', icon: '🪓', tier: 1, uses: 15, maxUses: 15 }
  ],

  crafted: {},              // Materiales procesados, comidas, bebidas y cofres
  deliveries: [],           // 4 pedidos activos del Tablero de Entregas
  activeBuff: null,         // { type: 'speed' | 'xp', expiresAt: timestamp }
  activePet: null,          // Mascota equipada (ej. 'dog')
  avatar: { hairStyle: 'bowlhair' }, // 6 peinados de Sunnyside World
  vipPass: false,
  claimedFreePass: [],
  claimedVipPass: [],

  // Habilidades independientes (Nivel 1 al 100, curva exponencial: Math.floor(100 * Math.pow(lvl, 1.85)))
  skills: {
    farming:  { lvl: 1, xp: 0 },
    ranching: { lvl: 1, xp: 0 },
    foraging: { lvl: 1, xp: 0 },
    cooking:  { lvl: 1, xp: 0 }
  },
  statsCounter: { harvested: 0, animalProducts: 0, threatsDefeated: 0, cookedItems: 0, toolsUpgraded: 0, totalSolEarned: 100 },
  claimedAchievements: [],
  activeTitle: 'Novato Solar',

  // Mapa, ítems caídos y entidades
  unlockedSectors: { main: true, exp1: false, /* ...exp8 */ },
  player: { x: 600, y: 504, dir: 'down', walkCycle: 0, actionAnim: 0 },
  objects: [],              // cabin, tree, rock, plot, sunflower, station, defense, beehive, coop, barn, chest
  animals: [],              // { uid, type: 'chicken'|'cow', x, y, fed, readyAt, eggsLaid }
  threats: [],              // 11 enemigos progresivos por expansión y bioma
  droppedItems: []          // Ítems caídos al suelo tras talar/picar (recogibles por clic o caminando encima)
};
```

---

## 4. Sistemas Implementados y Convenciones Clave

### A. Renderizado Pixel Art (`assets.js`)
* **Personaje (`drawSunnysidePlayer`):** Frame nativo `96×64`, dibujado a escala exacta `288×192 px` con desplazamiento `(-144, -118)` y volteo horizontal en espejo (`ctx.scale(-1, 1)`) al mirar a la izquierda. Superpone cuerpo + peinado + herramienta activa.
* **Terreno (`drawIslandTerrain` y `drawSunVilleTerrain`):** Superficie 100% verde texturizada con borde exterior fino de arena redondeada (`~10px`) sobre mar azul uniforme (`#0284c7`).
* **Árboles y Rocas:** Árboles a `80×92 px` y peñascos de minería en `assets/Mining/` (`stone`, `iron`, `goldOre` a escala entera `2×`). Cuando `obj.hp <= 0`, ambos se dibujan completos pero opacos y desaturados (`globalAlpha = 0.42`, `filter = 'grayscale(85%) brightness(0.75)'`).
* **Cultivos:** 10 cultivos mapeados por etapas de crecimiento en `assets/Crops/` (`wheat`, `carrot`, `potato`, `cauliflower`, `tomato`, `pumpkin`, `strawberry`, `blueberry`, más sprites pixel art de `corn` y `grape`).

### B. Recolección Física (`state.droppedItems` y `spawnFloatingText`)
* Al talar un árbol o picar una roca (`T1–T3`), los troncos, la Savia Dorada y los minerales saltan a tiles libres adyacentes con parábola de ~420 ms y permanecen en `state.droppedItems` sin expirar.
* Se recogen haciendo clic dentro de rango o caminando encima, volando hacia el jugador (300 ms) y disparando `spawnFloatingText('+1 ...', tx, ty)`. `canPlaceAt()` impide construir encima de ítems caídos.

### C. Economía, Herramientas y Progresión
* **Girasoles:** Únicos generadores pasivos. Comunes (`SOL/h`, límite `2 + unlockedSectors + islandLevel * 4`) y NFT (`POKI/h` con tope `maxRoiPoki`, mantenimiento cada 24h con `fertilizer` y límite `` por bioma).
* **Herramientas (Tiers 1–4):** Usos limitados (`15 / 30 / 50 / 80`). Subir a Tier `N` quema las 2 instancias con menos usos restantes del Tier `N-1`.
* **Ganadería:** Gallinas (ponen hasta 5 huevos y entregan `chickenMeat`), Vacas (`milk` + `poop` para fabricar `fertilizer`) y Abejas (`honey`).
* **Amenazas y Defensas:** Zona segura en inicio y Exp 1; a partir de Exp 2 hasta Santuario Solar aparecen 11 enemigos (`crow`, `mole`, `fox`, `boar`, `locust`, `armored_mole`, `goblin`, `bear`, `seagull`, `crystal_worm`, `shadow_wraith`) contrarrestados por defensas crafteables o Guardianes NFT.
* **Sun Ville (`sunville.js`):** Mapa amplio de `56×42` cuadros (`x: 2..57, y: 2..43`) con 6 edificios con interiores (`store`, `bank`, `pets`, `nft`, `tavern`, `guild`) y conversión `500 SOL ➔ 1 POKI`.

### D. Cabaña
* La cabaña tiene dos escenas interiores conectadas por escaleras: `cabin_interior` y `cabin_second_floor`. Sus imágenes JPEG se dibujan a `18×11` tiles, con sprites del jugador y cofres encima.
* Los cofres de cada piso se guardan por separado en `state.cabinObjects` y `state.cabinFloor2Objects`; ambos usan el mismo inventario y transferencia de recursos.
* La cabaña exterior carga `assets/cabin.png?v=2`, recorta márgenes transparentes usando el alpha del PNG y se dibuja con `178px` de alto, ligeramente más estrecha que la proporción recortada, con humo sutil de la chimenea.

### E. Mapa de La Land
* `SECTORS` cubre una cuadrícula continua de `33×18` tiles (`x: 3..35`, `y: 3..20`) y `drawIslandTerrain` escala el mapa con su proporción nativa, centrando la explanada verde sobre la cuadrícula.
* El terreno usa `assets/land_full.jpeg` en Islote Brisa y los mapas reales `assets/assetsland_biome1.jpeg`, `assets/assetsland_biome2.jpeg` y `assets/assetsland_biome3.jpeg` en los biomas siguientes. Cada mapa limpia la espuma exterior y usa el color del mar muestreado en `(2, 2)`, sin filtros artificiales.
* Solo la próxima expansión bloqueada muestra perímetro punteado y cartel de compra. El muelle sur ocupa `x: 19..20`, `y: 21..23`.
