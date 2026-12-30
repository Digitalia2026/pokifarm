// =========================================================
// SUN VILLE - Pueblo Social, Interiores, NPCs y Pase
// =========================================================

const SUNVILLE_BUILDINGS = [
  { id: 'store',   name: 'Almacén General',   icon: '🏪', x: 8,  y: 6,  w: 5, h: 4, doorX: 10, doorY: 10, color: '#b45309', npc: 'Clara',       role: 'Tendera' },
  { id: 'bank',    name: 'Banco Sun Ville',   icon: '🏦', x: 27, y: 6,  w: 5, h: 4, doorX: 29, doorY: 10, color: '#ca8a04', npc: 'Don Aurelio', role: 'Banquero' },
  { id: 'pets',    name: 'Tienda Mascotas',   icon: '🐾', x: 46, y: 6,  w: 5, h: 4, doorX: 48, doorY: 10, color: '#be185d', npc: 'Luna',        role: 'Cuidadora' },
  { id: 'nft',     name: 'Galería NFT',       icon: '🖼️', x: 8,  y: 31, w: 5, h: 4, doorX: 10, doorY: 35, color: '#6b21a8', npc: 'Orion',       role: 'Coleccionista' },
  { id: 'guild',   name: 'Gremio y Pase',     icon: '👑', x: 27, y: 31, w: 5, h: 4, doorX: 29, doorY: 35, color: '#1d4ed8', npc: 'Alcalde Mateo',role: 'Líder' },
  { id: 'tavern',  name: 'Taberna del Sol',   icon: '🍺', x: 46, y: 31, w: 5, h: 4, doorX: 48, doorY: 35, color: '#9a3412', npc: 'Beto',        role: 'Tabernero' }
];
const PETS_CATALOG = [
  { id: 'dog',  name: 'Perrito Granjero', icon: '🐕', bonus: '+10% SOL en cosechas', costSol: 150, costPoki: 0 },
  { id: 'fox',  name: 'Zorrito Solar',    icon: '🦊', bonus: '+15% velocidad edificios', costSol: 0, costPoki: 2 },
  { id: 'owl',  name: 'Búho Sabio',       icon: '🦉', bonus: '+20% XP en todas las acciones', costSol: 0, costPoki: 3 }
];

const SEASON_PASS_TIERS = [
  { lvl: 1, free: '30 SOL + 3 Semillas',       vip: '100 SOL + 1 POKI',          rewardFree: { sol: 30, seeds: 3 }, rewardVip: { sol: 100, poki: 1 } },
  { lvl: 2, free: '50 SOL + 5 Madera',         vip: '150 SOL + 2 POKI',          rewardFree: { sol: 50, wood: 5 },  rewardVip: { sol: 150, poki: 2 } },
  { lvl: 3, free: '80 SOL + 5 Hierro',         vip: '250 SOL + 3 POKI',          rewardFree: { sol: 80, iron: 5 },  rewardVip: { sol: 250, poki: 3 } },
  { lvl: 4, free: '120 SOL + 3 Miel',          vip: '400 SOL + 5 POKI',          rewardFree: { sol: 120, honey: 3 },rewardVip: { sol: 400, poki: 5 } }
];

// Jugadores simulados caminando por la plaza (en Fase Cloudflare serán jugadores reales)
const OTHER_PLAYERS = [
  { name: 'Valeria_ETH', hairStyle: 'curlyhair', x: 23 * 48 + 24, y: 20 * 48 + 24, color: '#ec4899', hat: '#fef08a', tx: 35 * 48 + 24, ty: 22 * 48 + 24, msg: '¡Vendo trigo fresco!', timer: 0, walkCycle: 0 },
  { name: 'CryptoJuan', hairStyle: 'spikeyhair', x: 35 * 48 + 24, y: 22 * 48 + 24, color: '#10b981', hat: '#38bdf8', tx: 22 * 48 + 24, ty: 24 * 48 + 24, msg: 'Ya tengo 3 Girasoles', timer: 2, walkCycle: 0 },
  { name: 'SofiFarmer', hairStyle: 'longhair', x: 25 * 48 + 24, y: 24 * 48 + 24, color: '#f59e0b', hat: '#f43f5e', tx: 29 * 48 + 24, ty: 16 * 48 + 24, msg: '¿Vamos al Gremio?', timer: 4, walkCycle: 0 },
  { name: 'LunaHash', hairStyle: 'mophair', x: 17 * 48 + 24, y: 14 * 48 + 24, color: '#a855f7', hat: '#fde047', tx: 29 * 48 + 24, ty: 19 * 48 + 24, msg: 'Paseando por la avenida', timer: 1, walkCycle: 0 },
  { name: 'MateoSOL', hairStyle: 'bowlhair', x: 41 * 48 + 24, y: 14 * 48 + 24, color: '#0ea5e9', hat: '#f97316', tx: 37 * 48 + 24, ty: 23 * 48 + 24, msg: '¡Qué gran plaza!', timer: 3, walkCycle: 0 },
  { name: 'AlbaPixel', hairStyle: 'shorthair', x: 14 * 48 + 24, y: 28 * 48 + 24, color: '#eab308', hat: '#c4b5fd', tx: 22 * 48 + 24, ty: 25 * 48 + 24, msg: 'Visitando el mercado', timer: 0, walkCycle: 0 },
  { name: 'PatoNFT', hairStyle: 'longhair', x: 43 * 48 + 24, y: 28 * 48 + 24, color: '#22c55e', hat: '#f472b6', tx: 36 * 48 + 24, ty: 25 * 48 + 24, msg: 'Nos vemos en la galería', timer: 2, walkCycle: 0 },
  { name: 'NubeAzul', hairStyle: 'curlyhair', x: 21 * 48 + 24, y: 18 * 48 + 24, color: '#38bdf8', hat: '#facc15', tx: 39 * 48 + 24, ty: 20 * 48 + 24, msg: 'Explorando Sun Ville', timer: 4, walkCycle: 0 },
  { name: 'DonPixel', hairStyle: 'spikeyhair', x: 37 * 48 + 24, y: 25 * 48 + 24, color: '#f97316', hat: '#86efac', tx: 29 * 48 + 24, ty: 29 * 48 + 24, msg: 'Camino al muelle', timer: 1, walkCycle: 0 }
];
const SUNVILLE_PLAYER_WAYPOINTS = [
  [22, 20], [25, 24], [35, 24], [37, 20], [10, 14], [29, 14], [48, 14],
  [10, 28], [29, 28], [48, 28], [18, 20], [41, 22], [29, 17], [29, 29]
].map(([x, y]) => ({ x: x * 48 + 24, y: y * 48 + 24 }));

let sunvilleSubMap = 'plaza'; // 'plaza' o el id de un edificio ('store', 'bank', 'pets', 'nft', 'tavern', 'guild')
let svPlayer = { x: 29 * 48 + 24, y: 40 * 48 + 24, dir: 'up', walkCycle: 0 };
function enterSunVille() {
  if (typeof designMode !== 'undefined' && designMode) toggleDesignMode();
  currentScene = 'sunville';
  sunvilleSubMap = 'plaza';
  PokiAudio.playSfx('door');
  PokiAudio.setSceneMusic('sunville');
  svPlayer.x = 29 * TILE + 24;
  svPlayer.y = 40 * TILE + 24;
  svPlayer.dir = 'up';
  updateHUD();
  showToast("⛵ ¡Bienvenido a Sun Ville! Entra a los edificios y haz clic en los mostradores");
  advanceTutorial(14);
}

function returnToLand() {
  currentScene = 'land';
  PokiAudio.setSceneMusic('land');
  sunvilleSubMap = 'plaza';
  updateHUD();
  saveGame();
  showToast("🏝️ De vuelta en tu Land");
}

function isSunVilleWalkable(px, py) {
  const tx = Math.floor(px / TILE);
  const ty = Math.floor(py / TILE);

  if (sunvilleSubMap === 'plaza') {
    if (tx < 2 || tx > 57 || ty < 2 || ty > 43) return false;
    // Colisión con edificios exteriores (excepto su puerta)
    for (const b of SUNVILLE_BUILDINGS) {
      if (tx === b.doorX && ty === b.doorY - 1) return true;
      if (tx >= b.x && tx < b.x + b.w && ty >= b.y && ty < b.y + b.h) return false;
    }
    // Fuente monumental central (28..30, 20..22)
    if (tx >= 28 && tx <= 30 && ty >= 20 && ty <= 22) return false;
    return true;
  } else {
    // Interior del edificio (salón de 10x8 cuadros: x de 8 a 17, y de 5 a 12)
    if (tx < 8 || tx > 17 || ty < 5 || ty > 12) return false;
    // Mostrador de madera en y=7 (de x=10 a x=15)
    if (ty === 7 && tx >= 10 && tx <= 15) return false;
    return true;
  }
}

function updateSunVille(dt) {
  const speedBonus = state.activeBuff?.type === 'speed' && state.activeBuff.expiresAt > Date.now() ? 1.35 : 1;
  const speed = 185 * speedBonus * dt;
  let dx = 0, dy = 0;

  if (keys['w'] || keys['arrowup'])    { dy -= 1; svPlayer.dir = 'up'; }
  if (keys['s'] || keys['arrowdown'])  { dy += 1; svPlayer.dir = 'down'; }
  if (keys['a'] || keys['arrowleft'])  { dx -= 1; svPlayer.dir = 'left'; }
  if (keys['d'] || keys['arrowright']) { dx += 1; svPlayer.dir = 'right'; }

  if (dx !== 0 || dy !== 0) {
    const len = Math.hypot(dx, dy);
    dx = (dx / len) * speed;
    dy = (dy / len) * speed;
    if (isSunVilleWalkable(svPlayer.x + dx, svPlayer.y)) svPlayer.x += dx;
    if (isSunVilleWalkable(svPlayer.x, svPlayer.y + dy)) svPlayer.y += dy;
    svPlayer.walkCycle += dt * 12;
  } else {
    svPlayer.walkCycle = 0;
  }

  const ptx = Math.floor(svPlayer.x / TILE);
  const pty = Math.floor(svPlayer.y / TILE);

  if (sunvilleSubMap === 'plaza') {
    // Entrar por la puerta de un edificio al acercarse
    for (const b of SUNVILLE_BUILDINGS) {
      if (ptx === b.doorX && (pty === b.doorY || pty === b.doorY - 1)) {
        sunvilleSubMap = b.id;
        svPlayer.x = 12 * TILE + 24;
        svPlayer.y = 11 * TILE + 24;
        svPlayer.dir = 'up';
        showToast(`🚪 Entraste a: ${b.name} (Haz clic en el mostrador o en ${b.npc})`);
        return;
      }
    }
    // Muelle sur para volver a la Land
    if (ptx >= 27 && ptx <= 31 && pty >= 42) {
      returnToLand();
      return;
    }

    // Movimiento de otros jugadores en la plaza
    for (const op of OTHER_PLAYERS) {
      const dist = Math.hypot(op.tx - op.x, op.ty - op.y);
      if (dist < 6) {
        const waypoint = SUNVILLE_PLAYER_WAYPOINTS[Math.floor(Math.random() * SUNVILLE_PLAYER_WAYPOINTS.length)];
        op.tx = waypoint.x;
        op.ty = waypoint.y;
      } else {
        const dx = op.tx - op.x;
        op.dir = dx < 0 ? 'left' : 'right';
        op.walkCycle += dt * 12;
        op.x += (dx / dist) * 55 * dt;
        op.y += ((op.ty - op.y) / dist) * 55 * dt;
      }
    }
  } else {
    // Alfombra roja de salida en el interior (x=12..13, y=12)
    if (ptx >= 12 && ptx <= 13 && pty >= 12) {
      const b = SUNVILLE_BUILDINGS.find(item => item.id === sunvilleSubMap);
      sunvilleSubMap = 'plaza';
      svPlayer.x = (b ? b.doorX : 12) * TILE + 24;
      svPlayer.y = (b ? b.doorY + 1 : 10) * TILE + 24;
      svPlayer.dir = 'down';
      showToast("🚶 Saliste a la Plaza de Sun Ville");
    }
  }
}

function handleSunVilleClick(tx, ty) {
  if (sunvilleSubMap === 'plaza') {
    // Clic directo en puerta de edificio si está cerca
    for (const b of SUNVILLE_BUILDINGS) {
      if (tx >= b.x && tx < b.x + b.w && ty >= b.y && ty <= b.y + b.h) {
        const dist = Math.hypot(svPlayer.x - (b.doorX * TILE + 24), svPlayer.y - (b.doorY * TILE + 24));
        if (dist <= TILE * 2.5) {
          PokiAudio.playSfx('door');
          sunvilleSubMap = b.id;
          svPlayer.x = 12 * TILE + 24;
          svPlayer.y = 11 * TILE + 24;
          showToast(`🚪 Entraste a ${b.name}`);
        } else {
          showToast(`👣 Acércate a la puerta de ${b.name}`);
        }
        return;
      }
    }
    if (tx >= 27 && tx <= 31 && ty >= 41) {
      returnToLand();
    }
  } else {
    // En interior: clic en el mostrador (y=7) o en el NPC (y=6)
    if ((ty === 6 || ty === 7) && tx >= 10 && tx <= 15) {
      const dist = Math.hypot(svPlayer.x - (12.5 * TILE), svPlayer.y - (7 * TILE));
      if (dist > TILE * 2.6) return showToast("👣 Acércate al mostrador para hablar con el NPC");
      openNpcModal(sunvilleSubMap);
    }
  }
}

function findAvailableAnimalHousing(type) {
  const buildingType = type === 'chicken' ? 'coop' : 'barn';
  const capacity = type === 'chicken' ? 3 : 2;
  const animals = Array.isArray(state.animals) ? state.animals : [];
  if (animals.filter(animal => animal.type === type).length >= capacity) return null;
  return state.objects.find(building =>
    building.type === buildingType &&
    state.unlockedSectors[building.sector] &&
    animals.filter(animal => animal.homeId === building.id).length < capacity
  ) || null;
}

function getAnimalHousingCount(building) {
  const animals = Array.isArray(state.animals) ? state.animals : [];
  return animals.filter(animal => animal.homeId === building.id).length;
}

function openNpcModal(buildingId) {
  const b = SUNVILLE_BUILDINGS.find(item => item.id === buildingId);
  const modal = document.getElementById('npc-modal');
  const title = document.getElementById('npc-modal-title');
  const body = document.getElementById('npc-modal-body');

  title.textContent = `${b.icon} ${b.name} — ${b.npc} (${b.role})`;
  body.innerHTML = '';

  if (buildingId === 'store') {
    const cropShopCard = crop => {
      const seedPackCost = crop.seedPrice * 3;
      const cropCount = state.crops[crop.id] || 0;
      const requiredLevel = crop.reqFarmingLvl || 0;
      const farmingLevel = state.skills?.farming?.lvl || 1;
      const skillLocked = farmingLevel < requiredLevel;
      return `
        <div class="card-item">
          <b>${crop.seedIcon} Pack de 3 semillas: ${crop.name}</b>
          <span style="font-size:12px; color:#86efac;">Costo: ${seedPackCost} SOL</span>
          <button class="btn btn-build" ${state.sol < seedPackCost || skillLocked ? 'disabled' : ''} onclick="svBuyCropSeeds('${crop.id}')">Comprar semillas</button>
          <span style="font-size:11px; color:${skillLocked ? '#fca5a5' : '#cbd5e1'};">${requiredLevel ? `Req: Cultivo Nv. ${requiredLevel}` : `Req: Parcela T${crop.reqPlotTier}`}</span>
          <span style="font-size:12px; color:#fde047;">${crop.icon} Cosecha: ${cropCount} · Venta: ${crop.sellSol} SOL c/u</span>
          <button class="btn btn-design" ${cropCount <= 0 ? 'disabled' : ''} onclick="svSellCrop('${crop.id}')">Vender cosecha</button>
        </div>
      `;
    };
    const gardenCrops = CROPS_CATALOG.filter(crop => !crop.isRare).map(cropShopCard).join('');
    const rareCrops = CROPS_CATALOG.filter(crop => crop.isRare).map(cropShopCard).join('');
    body.innerHTML = `
      <p style="margin-bottom:10px; color:#fde047;">"¡Hola granjero! Compra semillas o vende todas tus cosechas por SOL."</p>
      <h3 style="color:#86efac; margin:10px 0;">🌱 Semillas de Huerta</h3>
      <div class="grid-list">
        ${gardenCrops}
      </div>
      <h3 style="color:#c4b5fd; margin:14px 0 10px;">🍇 Semillas Raras del Bar</h3>
      <div class="grid-list">
        ${rareCrops}
      </div>
      <h3 style="color:#fde047; margin:14px 0 10px;">🛠️ Herramientas y otros productos</h3>
      <div class="grid-list">
        <div class="card-item">
          <b>🪓 Hacha I</b>
          <span style="font-size:12px; color:#86efac;">Costo: 30 SOL</span>
          <button class="btn btn-build" ${state.sol < 30 ? 'disabled' : ''} onclick="svBuyTool('axe_t1', 30)">Comprar Hacha I</button>
        </div>
        <div class="card-item">
          <b>⛏️ Pico I</b>
          <span style="font-size:12px; color:#86efac;">Costo: 35 SOL</span>
          <button class="btn btn-build" ${state.sol < 35 ? 'disabled' : ''} onclick="svBuyTool('pick_t1', 35)">Comprar Pico I</button>
        </div>
        <div class="card-item">
          <b>💧 Regadera I</b>
          <span style="font-size:12px; color:#86efac;">Costo: 30 SOL</span>
          <button class="btn btn-build" ${state.sol < 30 ? 'disabled' : ''} onclick="svBuyTool('water_t1', 30)">Comprar Regadera I</button>
        </div>
        <div class="card-item">
          <b>🍯 Vender Toda tu Miel (${state.honey})</b>
          <span style="font-size:12px; color:#fde047;">Recibes: ${state.honey * 45} SOL</span>
          <button class="btn btn-design" onclick="svSellHoney()">Vender Miel</button>
        </div>
        ${[
          { key: 'coal', label: 'Carbón', icon: '⚫', price: 10 },
          { key: 'iron_ingot', label: 'Lingote de Hierro', icon: '🧱', price: 45 },
          { key: 'gold_ingot', label: 'Lingote de Oro', icon: '🪙', price: 120 }
        ].map(m => `
        <div class="card-item">
          <b>${m.icon} Vender ${m.label} (${getItemCount(m.key)})</b>
          <span style="font-size:12px; color:#fde047;">Precio: ${m.price} SOL c/u · Recibes: ${getItemCount(m.key) * m.price} SOL</span>
          <button class="btn btn-design" ${getItemCount(m.key) <= 0 ? 'disabled' : ''} onclick="svSellMaterial('${m.key}', ${m.price}, '${m.label}')">Vender ${m.label}</button>
        </div>`).join('')}
      </div>
    `;
  }
  else if (buildingId === 'bank') {
    body.innerHTML = `
      <p style="margin-bottom:10px; color:#fde047;">"Bienvenido al Banco Central. Convierte tus SOL producidos en tokens POKI."</p>
      <div class="card-item" style="max-width:360px;">
        <b>💱 Cambio Oficial: 500 SOL ➔ 1 🪙 POKI</b>
        <span style="font-size:12px; color:#e2e8f0;">Tu saldo actual: ${Math.floor(state.sol)} SOL | ${state.poki} POKI</span>
        <button class="btn btn-build" style="margin-top:8px;" onclick="svExchangePoki()">Canjear 500 SOL por 1 POKI</button>
      </div>
    `;
  }
  else if (buildingId === 'pets') {
    let html = `<p style="margin-bottom:10px; color:#f9a8d4;">"¡Adopta una mascota! Te seguirá a todas partes y potenciará tu granja."</p><div class="grid-list">`;
    PETS_CATALOG.forEach(pet => {
      const owned = state.activePet && state.activePet.id === pet.id;
      const price = pet.costPoki > 0 ? `${pet.costPoki} 🪙 POKI` : `${pet.costSol} ☀️ SOL`;
      html += `
        <div class="card-item ${pet.costPoki > 0 ? 'nft' : ''}">
          <div style="font-size:20px;">${pet.icon} <b>${pet.name}</b></div>
          <div style="font-size:12px; color:#86efac;">${pet.bonus}</div>
          <div style="font-size:11px; color:#fde047;">Precio: ${price}</div>
          <button class="btn btn-build" onclick="svAdoptPet('${pet.id}')">${owned ? '✅ Equipada' : 'Adoptar'}</button>
        </div>
      `;
    });
    html += `</div>`;
    const coop = findAvailableAnimalHousing('chicken');
    const barn = findAvailableAnimalHousing('cow');
    const chickenCount = state.animals.filter(animal => animal.type === 'chicken').length;
    const cowCount = state.animals.filter(animal => animal.type === 'cow').length;
    const coopStatus = coop
      ? `Espacio disponible: ${getAnimalHousingCount(coop)}/3`
      : chickenCount >= 3 ? 'Límite de 3 gallinas alcanzado' : 'Necesitas un Gallinero con espacio libre';
    const barnStatus = barn
      ? `Espacio disponible: ${getAnimalHousingCount(barn)}/2`
      : cowCount >= 2 ? 'Límite de 2 vacas alcanzado' : 'Necesitas un Establo Lechero con espacio libre';
    html += `
      <h3 style="grid-column:1/-1; color:#fde68a; margin:10px 0 4px;">🐄 Animales de Granja</h3>
      <div class="grid-list" style="grid-column:1/-1;">
        <div class="card-item">
          <div style="font-size:18px;">🐔 <b>Gallina Ponedora</b></div>
          <div style="font-size:12px; color:#86efac;">45 SOL · Pone hasta 5 huevos antes de completar su ciclo.</div>
          <div style="font-size:11px; color:#e2e8f0;">${coopStatus}</div>
          <button class="btn btn-build" ${!coop || state.sol < 45 ? 'disabled' : ''} onclick="svBuyFarmAnimal('chicken')">Comprar Gallina</button>
        </div>
        <div class="card-item">
          <div style="font-size:18px;">🐄 <b>Vaca Lechera</b></div>
          <div style="font-size:12px; color:#86efac;">95 SOL · Produce leche y estiércol después de comer.</div>
          <div style="font-size:11px; color:#e2e8f0;">${barnStatus}</div>
          <button class="btn btn-build" ${!barn || state.sol < 95 ? 'disabled' : ''} onclick="svBuyFarmAnimal('cow')">Comprar Vaca</button>
        </div>
      </div>
    `;
    body.innerHTML = html;
  }
  else if (buildingId === 'nft') {
    let html = `<p style="margin-bottom:10px; color:#d8b4fe;">"Reliquias NFT para defender tu Land y girasoles de inversión que producen POKI con ROI limitado."</p><div class="grid-list">`;
    DEFENSES_CATALOG.filter(d => d.isNft).forEach(d => {
      html += `
        <div class="card-item nft">
          <div style="font-size:18px;">${d.icon} <b>${d.name}</b></div>
          <div style="font-size:11px;">${d.desc}</div>
          <div style="font-size:12px; color:#fde047;">Precio: ${d.costPoki} 🪙 POKI</div>
          <button class="btn btn-evolve" style="display:block;" onclick="svBuyNftToInventory('${d.id}')">Comprar NFT</button>
        </div>
      `;
    });
    html += `</div><h3 style="grid-column:1/-1; color:#f0abfc; margin:14px 0 8px;">🌻 Girasoles NFT de Inversión</h3><div class="grid-list">`;
    SUNFLOWERS_CATALOG.filter(sunflower => sunflower.isNft).forEach(sunflower => {
      const roiPercent = Math.round(sunflower.maxRoiPoki / sunflower.costPoki * 100);
      html += `
        <div class="card-item nft">
          <div style="font-size:18px;">${sunflower.icon} <b>${sunflower.name}</b></div>
          <div style="font-size:12px; color:#86efac;">Producción: ${sunflower.pokiPerHour} POKI/hora</div>
          <div style="font-size:11px; color:#e9d5ff;">ROI máximo: ${sunflower.maxRoiPoki} POKI (${roiPercent}%) · requiere Fertilizante cada 24h</div>
          <div style="font-size:12px; color:#fde047;">Precio: ${sunflower.costPoki} 🪙 POKI</div>
          <button class="btn btn-evolve" onclick="svBuySunflowerNft('${sunflower.id}')">Adquirir y colocar</button>
        </div>
      `;
    });
    html += `</div>`;
    body.innerHTML = html;
  }
  else if (buildingId === 'tavern') {
    body.innerHTML = `
      <p style="margin-bottom:10px; color:#fdba74;">"¿Cansado de talar y picar? ¡Toma un estofado solar y recupera toda tu energía!"</p>
      <div class="grid-list">
        <div class="card-item">
          <b>🍲 Estofado del Sol (+100% Energía ⚡)</b>
          <span style="font-size:12px; color:#fde047;">Costo: 20 SOL</span>
          <button class="btn btn-build" onclick="svBuyFood()">Comer y Recargar</button>
        </div>
        <div class="card-item">
          <b>🍹 Barra de Coctelería y Vinos</b>
          <span style="font-size:12px; color:#fde047;">Prepara bebidas con semillas raras y cultivos de la Land.</span>
          <button class="btn btn-build" onclick="openBarCrafting()">🍹 Abrir Barra de Coctelería y Vinos</button>
        </div>
      </div>
    `;
  }
  else if (buildingId === 'guild') {
    state.claimedFreePass = state.claimedFreePass || [];
    state.claimedVipPass = state.claimedVipPass || [];
    let html = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span>Tu Nivel Actual: <b>⭐ Nivel ${state.level}</b></span>
        ${state.vipPass
          ? `<span class="badge" style="background:#7e22ce;">👑 PASE VIP ACTIVO</span>`
          : `<button class="btn btn-evolve" style="display:block;" onclick="svBuyVipPass()">Activar Pase VIP (3 🪙 POKI)</button>`}
      </div>
      <div class="grid-list">
    `;
    SEASON_PASS_TIERS.forEach(t => {
      const unlocked = state.level >= t.lvl;
      const freeDone = state.claimedFreePass.includes(t.lvl);
      const vipDone = state.claimedVipPass.includes(t.lvl);
      html += `
        <div class="card-item ${unlocked ? '' : 'locked'}">
          <b>Nivel ${t.lvl}</b>
          <div style="font-size:11px; color:#86efac;">Gratis: ${t.free}</div>
          <button class="btn btn-design" ${(!unlocked || freeDone) ? 'disabled' : ''} onclick="svClaimPass(${t.lvl}, false)">
            ${freeDone ? '✅ Reclamado' : (unlocked ? 'Reclamar Gratis' : 'Bloqueado')}
          </button>
          <div style="font-size:11px; color:#e9d5ff; margin-top:4px;">VIP: ${t.vip}</div>
          <button class="btn btn-evolve" style="display:block;" ${(!unlocked || !state.vipPass || vipDone) ? 'disabled' : ''} onclick="svClaimPass(${t.lvl}, true)">
            ${vipDone ? '✅ VIP Reclamado' : (state.vipPass ? 'Reclamar VIP' : 'Requiere VIP')}
          </button>
        </div>
      `;
    });
    html += `</div>`;
    body.innerHTML = html;
  }

  modal.style.display = 'flex';
}

function closeNpcModal() { document.getElementById('npc-modal').style.display = 'none'; }

function svBuyCropSeeds(cropId) {
  const crop = CROPS_CATALOG.find(item => item.id === cropId);
  if (!crop) return;
  const requiredLevel = crop.reqFarmingLvl || 0;
  if ((state.skills?.farming?.lvl || 1) < requiredLevel) {
    return showToast(`🔒 Necesitas Cultivo Nivel ${requiredLevel} para comprar semillas de ${crop.name}`);
  }
  const packCost = crop.seedPrice * 3;
  if (state.sol < packCost) return showToast(`❌ Necesitas ${packCost} SOL`);
  state.sol -= packCost;
  state.cropSeeds[crop.id] = (state.cropSeeds[crop.id] || 0) + 3;
  updateHUD(); saveGame(); openNpcModal('store');
  showToast(`${crop.seedIcon} ¡Compraste 3 semillas de ${crop.name}!`);
}
function svBuySeeds() {
  return svBuyCropSeeds('wheat');
}
function svBuyTool(toolId, price) {
  if (state.sol < price) return showToast(`❌ Necesitas ${price} SOL`);
  const tool = addToolToInventory(toolId);
  if (!tool) return;
  state.sol -= price;
  updateHUD();
  saveGame();
  showToast(`✅ Compraste ${TOOL_DEFINITIONS[toolId].name}`);
  openNpcModal('store');
}
function svBuyFarmAnimal(type) {
  const specs = {
    chicken: { price: 45, buildingType: 'coop' },
    cow: { price: 95, buildingType: 'barn' }
  };
  const spec = specs[type];
  if (!spec) return;
  const housing = findAvailableAnimalHousing(type);
  if (!housing) return showToast(`❌ Construye un ${spec.buildingType === 'coop' ? 'Gallinero' : 'Establo Lechero'} con espacio libre`);
  if (state.sol < spec.price) return showToast(`❌ Necesitas ${spec.price} SOL`);
  state.animals = Array.isArray(state.animals) ? state.animals : [];
  const animal = {
    uid: `an_${Date.now()}_${state.animals.length}`,
    type,
    x: housing.tx * TILE + 24,
    y: (housing.ty + 1) * TILE + 24,
    homeId: housing.id,
    fed: false,
    readyAt: 0
  };
  if (type === 'chicken') {
    animal.eggsLaid = 0;
    animal.maxEggs = 5;
  }
  state.animals.push(animal);
  state.sol -= spec.price;
  updateHUD();
  saveGame();
  openNpcModal('pets');
  showToast(`✅ ¡Compraste ${type === 'chicken' ? 'una Gallina Ponedora' : 'una Vaca Lechera'}!`);
}
function svSellCrop(cropId) {
  const crop = CROPS_CATALOG.find(item => item.id === cropId);
  if (!crop) return;
  const count = state.crops[crop.id] || 0;
  if (count <= 0) return showToast(`❌ No tienes ${crop.name} para vender`);
  const gain = count * crop.sellSol;
  addSol(gain);
  state.crops[crop.id] = 0;
  if (crop.id === 'wheat') addXp(10);
  updateHUD(); saveGame(); openNpcModal('store');
  showToast(`☀️ ¡Vendiste ${count} ${crop.name} por +${gain} SOL!`);
}
function svSellWheat() {
  return svSellCrop('wheat');
}
function svSellHoney() {
  if (state.honey <= 0) return showToast("❌ No tienes miel para vender");
  const gain = state.honey * 45;
  addSol(gain); state.honey = 0; addXp(15);
  updateHUD(); saveGame(); openNpcModal('store');
  showToast(`☀️ ¡Vendiste tu miel por +${gain} SOL!`);
}
// Vende todo el stock de un material a precio fijo (Carbón, lingotes).
function svSellMaterial(key, price, label) {
  const count = getItemCount(key);
  if (count <= 0) return showToast(`❌ No tienes ${label} para vender`);
  const gain = count * price;
  consumeItem(key, count);
  addSol(gain);
  updateHUD(); saveGame(); openNpcModal('store');
  showToast(`☀️ ¡Vendiste ${count} ${label} por +${gain} SOL!`);
}

function svExchangePoki() {
  if (state.sol < 500) return showToast("❌ Necesitas al menos 500 SOL");
  state.sol -= 500; state.poki += 1;
  updateHUD(); saveGame(); openNpcModal('bank');
  showToast("🪙 ¡Canjeaste 500 SOL por 1 token POKI!");
}
function svAdoptPet(petId) {
  const pet = PETS_CATALOG.find(p => p.id === petId);
  if (!pet) return;
  if (pet.costPoki > 0) {
    if (state.poki < pet.costPoki) return showToast("❌ No tienes suficientes POKI");
    state.poki -= pet.costPoki;
  } else {
    if (state.sol < pet.costSol) return showToast("❌ No tienes suficientes SOL");
    state.sol -= pet.costSol;
  }
  state.activePet = pet;
  updateHUD(); saveGame(); openNpcModal('pets');
  showToast(`🐾 ¡${pet.name} ahora te sigue a todas partes!`);
}
function svBuyNftToInventory(nftId) {
  const d = DEFENSES_CATALOG.find(item => item.id === nftId);
  if (!d?.isNft) return;
  if (state.poki < d.costPoki) return showToast("❌ No tienes suficientes POKI");
  state.poki -= d.costPoki;
  closeNpcModal();
  returnToLand();
  state.placingItem = { kind: 'defense', data: d };
  updateHUD();
  saveGame();
  showToast(`👑 ¡NFT adquirido! Haz clic en tu isla para colocar: ${d.name}`);
}
function svBuySunflowerNft(sunflowerId) {
  const sunflower = SUNFLOWERS_CATALOG.find(item => item.id === sunflowerId && item.isNft);
  if (!sunflower) return;
  if (hasPendingSunflowerPlacement()) return showToast('🌻 Primero coloca el Girasol que ya compraste');
  if (!hasSunflowerCapacity(true)) return showSunflowerLimitMessage();
  if (state.poki < sunflower.costPoki) {
    return showToast(`❌ Necesitas ${sunflower.costPoki} POKI para adquirirlo`);
  }
  state.poki -= sunflower.costPoki;
  closeNpcModal();
  returnToLand();
  startSunflowerPlacement(sunflower);
  saveGame();
}
function svBuyFood() {
  if (state.sol < 20) return showToast("❌ Necesitas 20 SOL");
  state.sol -= 20; state.energy = state.maxEnergy;
  updateHUD(); saveGame(); openNpcModal('tavern');
  showToast("⚡ ¡Energía recargada al 100%!");
}
function svBuyVipPass() {
  if (state.poki < 3) return showToast("❌ Necesitas 3 POKI para activar el Pase VIP");
  state.poki -= 3; state.vipPass = true;
  updateHUD(); saveGame(); openNpcModal('guild');
  showToast("👑 ¡Pase de Temporada VIP Activado!");
}
function svClaimPass(lvl, isVip) {
  const tier = SEASON_PASS_TIERS.find(t => t.lvl === lvl);
  if (!tier) return;
  const r = isVip ? tier.rewardVip : tier.rewardFree;
  if (r.sol) addSol(r.sol);
  if (r.poki) state.poki += r.poki;
  if (r.seeds) state.cropSeeds.wheat += r.seeds;
  if (r.wood) state.wood += r.wood;
  if (r.iron) state.iron += r.iron;
  if (r.honey) state.honey += r.honey;

  if (isVip) state.claimedVipPass.push(lvl);
  else state.claimedFreePass.push(lvl);

  updateHUD(); saveGame(); openNpcModal('guild');
  showToast("🎁 ¡Recompensa del Pase de Temporada reclamada!");
}
function drawSunVille() {
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const camX = Math.floor(canvas.width / 2 - svPlayer.x);
  const camY = Math.floor(canvas.height / 2 - svPlayer.y);

  ctx.save();
  ctx.translate(camX, camY);

  if (sunvilleSubMap === 'plaza') {
    const hasTerrainRenderer = typeof window.drawSunVilleTerrain === 'function' &&
      window.drawSunVilleTerrain(ctx, TILE, camX, camY, canvas.width, canvas.height);
    if (!hasTerrainRenderer) {
      // Fallback while the Sunnyside atlas is unavailable.
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.roundRect(2 * TILE - 8, 2 * TILE - 8, 56 * TILE + 16, 42 * TILE + 16, 18); ctx.fill();
      ctx.fillStyle = '#86efac';
      ctx.beginPath(); ctx.roundRect(2 * TILE, 2 * TILE, 56 * TILE, 42 * TILE, 12); ctx.fill();
      ctx.fillStyle = '#d6a86c';
      ctx.fillRect(20 * TILE, 17 * TILE, 20 * TILE, 10 * TILE);
      ctx.fillRect(8 * TILE, 14 * TILE, 44 * TILE, 3 * TILE);
      ctx.fillRect(8 * TILE, 28 * TILE, 44 * TILE, 3 * TILE);
      for (const tx of [10, 29, 48]) {
        ctx.fillRect(tx * TILE, 10 * TILE, TILE, 7 * TILE);
        ctx.fillRect(tx * TILE, 30 * TILE, TILE, 7 * TILE);
      }
      ctx.fillRect(18 * TILE, 16 * TILE, 2 * TILE, 13 * TILE);
      ctx.fillRect(40 * TILE, 16 * TILE, 2 * TILE, 13 * TILE);
      ctx.fillRect(28 * TILE, 35 * TILE, 3 * TILE, 7 * TILE);
      const fountainX = Math.round(29.5 * TILE);
      const fountainY = Math.round(21.5 * TILE);
      ctx.fillStyle = 'rgba(19, 30, 36, 0.36)';
      ctx.beginPath();
      ctx.ellipse(fountainX, fountainY + 63, 76, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#454a4b';
      ctx.beginPath();
      ctx.moveTo(fountainX - 59, fountainY - 26);
      ctx.lineTo(fountainX + 59, fountainY - 26);
      ctx.lineTo(fountainX + 72, fountainY - 13);
      ctx.lineTo(fountainX + 72, fountainY + 65);
      ctx.lineTo(fountainX + 59, fountainY + 78);
      ctx.lineTo(fountainX - 59, fountainY + 78);
      ctx.lineTo(fountainX - 72, fountainY + 65);
      ctx.lineTo(fountainX - 72, fountainY - 13);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#b7aa90';
      ctx.fillRect(fountainX - 66, fountainY - 24, 132, 9);
      ctx.fillStyle = '#347b96';
      ctx.fillRect(fountainX - 52, fountainY - 13, 104, 60);
      ctx.fillStyle = '#47b8d0';
      const waveOffset = Math.round(Math.sin(Date.now() / 400) * 3);
      ctx.fillRect(fountainX - 49, fountainY - 7 + waveOffset, 98, 50);
      ctx.fillStyle = '#d9ffff';
      ctx.fillRect(fountainX - 38, fountainY + 3 + waveOffset, 20, 3);
      ctx.fillRect(fountainX + 13, fountainY + 17 + waveOffset, 22, 3);
      ctx.fillStyle = '#c8b99a';
      ctx.fillRect(fountainX - 27, fountainY - 53, 54, 7);
      ctx.fillStyle = '#716757';
      ctx.fillRect(fountainX - 19, fountainY - 46, 38, 34);
      ctx.fillStyle = '#d0c2a2';
      ctx.fillRect(fountainX - 15, fountainY - 44, 5, 28);
      ctx.fillRect(fountainX + 10, fountainY - 44, 5, 28);
      ctx.fillStyle = '#3a8ba6';
      ctx.fillRect(fountainX - 3, fountainY - 61, 6, 46);
      ctx.fillStyle = '#e0d1b0';
      ctx.fillRect(fountainX - 15, fountainY - 66, 30, 5);
      ctx.fillRect(fountainX - 9, fountainY - 61, 18, 5);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(27 * TILE, 42 * TILE, 5 * TILE, 3 * TILE);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('⛵ Volver a La Land', 29.5 * TILE, 43 * TILE);
    }

    // Los 6 Edificios con puertas
    for (const b of SUNVILLE_BUILDINGS) {
      if (typeof window.drawSunVilleBuilding === 'function' &&
          window.drawSunVilleBuilding(ctx, b, TILE)) continue;
      const bx = b.x * TILE, by = b.y * TILE, bw = b.w * TILE, bh = b.h * TILE;
      ctx.fillStyle = b.color;
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 10); ctx.fill();
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.stroke();

      // Techo y letrero
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(bx + 8, by + 8, bw - 16, 26);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${b.icon} ${b.name}`, bx + bw / 2, by + 25);

      // Puerta abierta
      ctx.fillStyle = '#1f2937';
      ctx.fillRect(b.doorX * TILE + 8, (b.doorY - 1) * TILE + 12, 32, 36);
      ctx.fillStyle = '#facc15'; ctx.font = '10px sans-serif';
      ctx.fillText('ENTRAR', b.doorX * TILE + 24, b.doorY * TILE + 12);
    }

    // Otros jugadores caminando por la plaza
    for (const op of OTHER_PLAYERS) {
      ctx.save();
      const spritePlayer = {
        x: Math.round(op.x),
        y: Math.round(op.y - 5),
        dir: op.dir || 'right',
        walkCycle: op.walkCycle || 0,
        actionAnim: 0
      };
      const hasPlayerSprite = typeof window.drawSunnysidePlayer === 'function' &&
        window.drawSunnysidePlayer(ctx, spritePlayer, { hairStyle: op.hairStyle, moving: true });
      if (!hasPlayerSprite) {
        ctx.fillStyle = op.color;
        ctx.beginPath(); ctx.roundRect(op.x - 8, op.y - 4, 16, 14, 4); ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.beginPath(); ctx.arc(op.x, op.y - 12, 9, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(op.name, op.x, op.y - 30);
      ctx.fillStyle = 'rgba(0,0,0,0.65)';
      ctx.fillRect(op.x - 48, op.y - 50, 96, 15);
      ctx.fillStyle = '#fef08a'; ctx.font = '9px sans-serif';
      ctx.fillText(op.msg, op.x, op.y - 39);
      ctx.restore();
    }
  } else {
    // INTERIOR DEL EDIFICIO SELECCIONADO
    const b = SUNVILLE_BUILDINGS.find(item => item.id === sunvilleSubMap);
    const hasInteriorRenderer = typeof window.drawSunVilleInterior === 'function' &&
      window.drawSunVilleInterior(ctx, b, TILE);
    if (!hasInteriorRenderer) {
      ctx.fillStyle = '#451a03';
      ctx.fillRect(8 * TILE - 12, 5 * TILE - 12, 10 * TILE + 24, 8 * TILE + 24);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(8 * TILE, 5 * TILE, 10 * TILE, 8 * TILE);

      ctx.fillStyle = '#fef08a'; ctx.font = 'bold 16px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(`${b.icon} Interior: ${b.name}`, 13 * TILE, 5 * TILE - 20);
      ctx.fillStyle = '#ec4899';
      ctx.beginPath(); ctx.roundRect(12 * TILE + 14, 6 * TILE + 10, 20, 22, 5); ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath(); ctx.arc(12 * TILE + 24, 6 * TILE + 2, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText(`${b.npc} (${b.role})`, 12.5 * TILE, 6 * TILE - 14);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(10 * TILE, 7 * TILE + 6, 6 * TILE, 34);
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2;
      ctx.strokeRect(10 * TILE, 7 * TILE + 6, 6 * TILE, 34);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('💬 Haz CLIC en el Mostrador para comerciar', 13 * TILE, 7 * TILE + 27);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(12 * TILE, 12 * TILE, 2 * TILE, TILE);
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('SALIR', 13 * TILE, 12 * TILE + 28);
    }
  }

  // Dibujar mascota siguiéndote si tienes una adoptada
  if (state.activePet) {
    ctx.font = '20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(state.activePet.icon, svPlayer.x - 24, svPlayer.y + 10);
  }

  // Dibujar jugador en Sun Ville
  const hasPlayerSprite = typeof window.drawSunnysidePlayer === 'function' &&
    window.drawSunnysidePlayer(ctx, {
      ...svPlayer,
      x: Math.round(svPlayer.x),
      y: Math.round(svPlayer.y)
    }, {
      hairStyle: state.avatar?.hairStyle,
      title: state.activeTitle
    });
  if (!hasPlayerSprite) drawPlayer(svPlayer);
  ctx.restore();
}



