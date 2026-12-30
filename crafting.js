// =========================================================
// CRAFTING.JS - Estaciones con NPC, Recetas SFL y Entregas
// =========================================================

// Estaciones que solo se colocan dentro de la cabaña (van al hotbar al comprarlas).
const CABIN_STATION_IDS = ['kitchen'];

const CRAFTING_STATIONS = [
  {
    id: 'workbench', name: 'Mesa Carpintería', icon: '🪚', npc: 'Carpintero Leo', npcColor: '#b45309',
    reqSector: 'exp1', cost: { sol: 50, wood: 5, stone: 2 },
    desc: 'Fabrica tablones y cajas necesarias para construcciones y entregas.'
  },
  {
    id: 'kitchen', name: 'Cocina Campestre', icon: '🍳', npc: 'Chef Clara', npcColor: '#db2777',
    reqSector: 'main', cost: { sol: 40, wood: 4, stone: 2 },
    desc: 'Prepara platos nutritivos con alto XP y mucha energía.'
  },
  {
    id: 'bakery', name: 'Horno Panadería', icon: '🥐', npc: 'Panadera Sofi', npcColor: '#d97706',
    reqSector: 'exp4', cost: { sol: 120, wood: 8, stone: 6 },
    desc: 'Hornea pasteles dorados que pagan tokens POKI en el Tablero.'
  },
  {
    id: 'smithy', name: 'Yunque Herrería', icon: '⚒️', npc: 'Herrero Vulcan', npcColor: '#475569',
    reqSector: 'exp2', cost: { sol: 160, wood: 8, stone: 10 },
    desc: 'Funde lingotes de hierro y herramientas de alto valor.'
  },
  {
    id: 'bar', name: 'Bar de Sun Ville', icon: '🍹', npc: 'Beto', npcColor: '#ea580c',
    virtual: true, reqSector: 'main', cost: { sol: 0, wood: 0, stone: 0 },
    desc: 'Prepara bebidas especiales con cultivos raros.'
  }
];

const RECIPES_CATALOG = [
  // Recetas básicas (antes en la Fogata Rústica, ahora en la Cocina Campestre)
  { id: 'bread_rustic', station: 'kitchen', name: 'Pan Rústico', icon: '🍞', isFood: true, energy: 25, xp: 12, timeSec: 5, req: { wheat: 2 } },
  { id: 'roasted_wheat', station: 'kitchen', name: 'Gachas Doradas', icon: '🥣', isFood: true, energy: 40, xp: 18, timeSec: 7, req: { wheat: 3, honey: 1 } },
  { id: 'omelette', station: 'kitchen', name: 'Tortilla Campesina', icon: '🍳', isFood: true, energy: 75, xp: 35, timeSec: 8, reqSkill: { key: 'cooking', lvl: 5 }, req: { egg: 2, milk: 1 } },
  { id: 'roast_chicken', station: 'kitchen', name: 'Pollo Asado Real', icon: '🍗', isFood: true, energy: 100, xp: 65, timeSec: 12, reqSkill: { key: 'cooking', lvl: 40 }, req: { chickenMeat: 1, wheat: 2 } },
  { id: 'corn_bread', station: 'kitchen', name: 'Pan de Maíz', icon: '🌽🍞', isFood: true, energy: 55, xp: 28, timeSec: 9, reqSkill: { key: 'cooking', lvl: 5 }, req: { corn: 2, egg: 1 } },
  { id: 'chicken_stew', station: 'kitchen', name: 'Estofado de Pollo y Papa', icon: '🍲🍗', isFood: true, energy: 100, xp: 60, timeSec: 14, reqSkill: { key: 'cooking', lvl: 25 }, req: { chickenMeat: 1, potato: 2, tomato: 1 } },
  { id: 'farm_pizza', station: 'kitchen', name: 'Pizza Campesina', icon: '🍕', isFood: true, energy: 90, xp: 50, timeSec: 13, reqSkill: { key: 'cooking', lvl: 15 }, req: { wheat: 2, tomato: 2, milk: 1 } },

  // Mesa de Carpintería (workbench)
  { id: 'plank', station: 'workbench', name: 'Tablón de Madera', icon: '🪵', isFood: false, energy: 0, xp: 10, timeSec: 15, req: { wood: 3 } },
  { id: 'oak_beam', station: 'workbench', name: 'Viga de Roble', icon: '🪵', isFood: false, energy: 0, xp: 22, timeSec: 45, req: { oak: 3, plank: 1 } },
  { id: 'mahogany_board', station: 'workbench', name: 'Tabla de Caoba', icon: '🪵', isFood: false, energy: 0, xp: 45, timeSec: 120, req: { mahogany: 3, sap: 1 } },
  { id: 'axe_t2', station: 'smithy', name: 'Hacha II', icon: '🪓', isFood: false, energy: 0, xp: 40, timeSec: 10, reqSkill: { key: 'foraging', lvl: 10 }, req: { axe_t1: 2, plank: 3, stone: 3 } },
  { id: 'axe_t3', station: 'smithy', name: 'Hacha III', icon: '🪓', isFood: false, energy: 0, xp: 65, timeSec: 14, reqSkill: { key: 'foraging', lvl: 25 }, req: { axe_t2: 2, oak_beam: 3, iron_ingot: 2, sap: 1 } },
  { id: 'axe_t4', station: 'smithy', name: 'Hacha IV', icon: '🪓', isFood: false, energy: 0, xp: 90, timeSec: 18, reqSkill: { key: 'foraging', lvl: 45 }, req: { axe_t3: 2, mahogany_board: 3, gold_ingot: 2, voidtonium: 1 } },
  { id: 'plot_kit_t2', station: 'workbench', name: 'Kit Parcela T2', icon: '📐', isFood: false, energy: 0, xp: 25, timeSec: 8, reqSkill: { key: 'farming', lvl: 10 }, req: { plank: 2, stone: 2 } },
  { id: 'plot_kit_t3', station: 'workbench', name: 'Kit Parcela T3', icon: '📐', isFood: false, energy: 0, xp: 45, timeSec: 12, reqSkill: { key: 'farming', lvl: 25 }, req: { oak_beam: 2, iron_ingot: 2 } },
  { id: 'plot_kit_t4', station: 'workbench', name: 'Kit Parcela T4', icon: '📐', isFood: false, energy: 0, xp: 65, timeSec: 16, reqSkill: { key: 'farming', lvl: 40 }, req: { mahogany_board: 2, gold_ingot: 2 } },
  { id: 'crate', station: 'workbench', name: 'Caja de Envío', icon: '📦', isFood: false, energy: 0, xp: 25, timeSec: 8, req: { wood: 4, stone: 2 } },
  { id: 'wood_chest', station: 'workbench', name: 'Cofre de Madera', icon: '🧰', isFood: false, isPlaceableChest: true, energy: 0, xp: 30, timeSec: 30, req: { plank: 6, stone: 2 } },
  { id: 'fertilizer', station: 'workbench', name: 'Fertilizante Orgánico', icon: '💩✨', isFood: false, isFertilizer: true, xp: 20, timeSec: 5, reqSkill: { key: 'farming', lvl: 10 }, req: { poop: 1, wood: 1 } },

  // Cocina Campestre (kitchen)
  { id: 'honey_stew', station: 'kitchen', name: 'Estofado Solar', icon: '🍲', isFood: true, energy: 65, xp: 30, timeSec: 9, req: { wheat: 4, honey: 1 } },
  { id: 'energy_pie', station: 'kitchen', name: 'Tarta Campesina', icon: '🥧', isFood: true, energy: 85, xp: 40, timeSec: 11, req: { wheat: 5, honey: 1 } },
  { id: 'cauliflower_cream', station: 'kitchen', name: 'Crema de Coliflor', icon: '🥦🥣', isFood: true, energy: 75, xp: 40, timeSec: 11, req: { cauliflower: 2, milk: 1 } },

  // Barra de Coctelería (bar)
  { id: 'strawberry_shake', station: 'bar', name: 'Batido Carmesí', icon: '🥤', isFood: true, energy: 60, xp: 35, buff: 'speed', timeSec: 10, reqSkill: { key: 'cooking', lvl: 15 }, req: { strawberry: 2, milk: 1 } },
  { id: 'sunville_wine', station: 'bar', name: 'Vino Real', icon: '🍷', isFood: true, energy: 80, xp: 65, reqSkill: { key: 'cooking', lvl: 40 }, timeSec: 14, req: { grape: 3, honey: 1 } },
  { id: 'blueberry_elixir', station: 'bar', name: 'Elixir Morazul', icon: '🧪', isFood: true, energy: 50, xp: 45, buff: 'xp', timeSec: 11, reqSkill: { key: 'cooking', lvl: 25 }, req: { blueberry: 2, honey: 1, sap: 1 } },

  // Horno Panadería (bakery)
  { id: 'baguette', station: 'bakery', name: 'Baguette Real', icon: '🥖', isFood: true, energy: 70, xp: 35, timeSec: 10, req: { wheat: 5, wood: 1 } },
  { id: 'honey_cake', station: 'bakery', name: 'Pastel de Miel', icon: '🎂', isFood: true, energy: 100, xp: 60, timeSec: 14, req: { wheat: 6, honey: 2 } },
  { id: 'carrot_cake', station: 'bakery', name: 'Pastel de Zanahoria', icon: '🥕🍰', isFood: true, energy: 100, xp: 55, timeSec: 13, req: { carrot: 3, wheat: 2 } },
  { id: 'pumpkin_pie', station: 'bakery', name: 'Tarta de Calabaza', icon: '🎃🥧', isFood: true, energy: 110, xp: 65, timeSec: 15, req: { pumpkin: 3, wheat: 2, egg: 1 } },

  // Yunque Herrería (smithy)
  { id: 'iron_ingot', station: 'smithy', name: 'Lingote de Hierro', icon: '🧱', isFood: false, energy: 0, xp: 20, timeSec: 45, req: { iron: 3, coal: 1 } },
  { id: 'gold_ingot', station: 'smithy', name: 'Lingote de Oro', icon: '🪙', isFood: false, energy: 0, xp: 45, timeSec: 120, req: { goldOre: 3, coal: 1 } },
  { id: 'pick_t2', station: 'smithy', name: 'Pico II', icon: '⛏️', isFood: false, energy: 0, xp: 45, timeSec: 11, reqSkill: { key: 'foraging', lvl: 10 }, req: { pick_t1: 2, plank: 3, stone: 4 } },
  { id: 'pick_t3', station: 'smithy', name: 'Pico III', icon: '⛏️', isFood: false, energy: 0, xp: 70, timeSec: 15, reqSkill: { key: 'foraging', lvl: 25 }, req: { pick_t2: 2, oak_beam: 3, iron_ingot: 3, sap: 1 } },
  { id: 'pick_t4', station: 'smithy', name: 'Pico IV', icon: '⛏️', isFood: false, energy: 0, xp: 95, timeSec: 19, reqSkill: { key: 'foraging', lvl: 45 }, req: { pick_t3: 2, mahogany_board: 3, gold_ingot: 3, voidtonium: 1 } },
  { id: 'water_t2', station: 'smithy', name: 'Regadera II', icon: '💧', isFood: false, energy: 0, xp: 40, timeSec: 10, reqSkill: { key: 'foraging', lvl: 10 }, req: { water_t1: 2, plank: 3, stone: 2 } },
  { id: 'water_t3', station: 'smithy', name: 'Regadera III', icon: '💧', isFood: false, energy: 0, xp: 65, timeSec: 14, reqSkill: { key: 'foraging', lvl: 25 }, req: { water_t2: 2, iron_ingot: 2, sap: 1 } },
  { id: 'water_t4', station: 'smithy', name: 'Regadera IV', icon: '💧', isFood: false, energy: 0, xp: 90, timeSec: 18, reqSkill: { key: 'foraging', lvl: 45 }, req: { water_t3: 2, gold_ingot: 2, voidtonium: 1 } },
  { id: 'golden_pick', station: 'smithy', name: 'Pico Reforzado', icon: '⛏️', isFood: false, energy: 0, xp: 55, timeSec: 12, req: { iron: 3, stone: 3 } }
];

const DELIVERY_TEMPLATES = [
  { npc: 'Clara', avatar: '👩🏻‍🌾', title: 'Desayuno del Pueblo', req: { wheat: 3, bread_rustic: 1 }, reward: { sol: 55, xp: 25, poki: 0 } },
  { npc: 'Carpintero Leo', avatar: '🧔🏻', title: 'Reparación del Muelle', req: { wood: 4, plank: 1 }, reward: { sol: 75, xp: 35, poki: 0 } },
  { npc: 'Don Aurelio', avatar: '🧐', title: 'Banquete del Banco', req: { honey_stew: 1, crate: 1 }, reward: { sol: 130, xp: 55, poki: 1 } },
  { npc: 'Alcalde Mateo', avatar: '🤴🏻', title: 'Tributo Real de Sun Ville', req: { honey_cake: 1, iron_ingot: 1 }, reward: { sol: 220, xp: 90, poki: 2 } },
  { npc: 'Luna', avatar: '👧🏼', title: 'Merienda de Mascotas', req: { roasted_wheat: 1, wheat: 4 }, reward: { sol: 85, xp: 40, poki: 0 } },
  { npc: 'Molinero Tomás', avatar: '🧑‍🌾', title: 'Maíz para el Molino', req: { corn: 6 }, reward: { sol: 105, xp: 45, poki: 0 } },
  { npc: 'Doña Rosa', avatar: '👵🏻', title: 'Cazuela de Papa', req: { potato: 5, wheat: 2 }, reward: { sol: 120, xp: 50, poki: 0 } },
  { npc: 'Beto', avatar: '🧔🏻', title: 'Cosecha de Tomate', req: { tomato: 5 }, reward: { sol: 135, xp: 55, poki: 0 } },
  { npc: 'Capitán Sol', avatar: '🧑🏻‍✈️', title: 'Estofado para la Tripulación', req: { chicken_stew: 1 }, reward: { sol: 180, xp: 70, poki: 2 } },
  { npc: 'Chef Marina', avatar: '👩🏻‍🍳', title: 'Pizza del Festival', req: { farm_pizza: 1, tomato: 2 }, reward: { sol: 165, xp: 65, poki: 0 } },
  { npc: 'Banquero Sol', avatar: '🏦', title: 'Reserva de Vino Real', req: { sunville_wine: 1, voidtonium: 1 }, reward: { sol: 250, xp: 100, poki: 3 } },
  { npc: 'Oráculo Solar', avatar: '🔮', title: 'Contrato de la Grieta', req: { voidtonium: 2, gold_ingot: 1 }, reward: { sol: 300, xp: 120, poki: 3 } },
  { npc: 'Clara', avatar: '👩🏻‍🌾', title: 'Cesta de Zanahorias', req: { carrot: 6, carrot_cake: 1 }, reward: { sol: 150, xp: 60, poki: 0 } },
  { npc: 'Chef Clara', avatar: '👩🏻‍🍳', title: 'Crema para el Festival', req: { cauliflower: 5, cauliflower_cream: 1 }, reward: { sol: 175, xp: 70, poki: 1 } },
  { npc: 'Beto', avatar: '🧔🏻', title: 'Festival de Calabaza', req: { pumpkin: 4, pumpkin_pie: 1 }, reward: { sol: 200, xp: 80, poki: 1 } },
  { npc: 'Carpintero Leo', avatar: '🧔🏻', title: 'Vigas para el Puente', req: { oak_beam: 2, plank: 4 }, reward: { sol: 160, xp: 70, poki: 0 } },
  { npc: 'Herrero Vulcan', avatar: '🧔🏻', title: 'Lingotes para la Aldea', req: { iron_ingot: 2, coal: 3 }, reward: { sol: 190, xp: 80, poki: 0 } },
  { npc: 'Herrero Vulcan', avatar: '🧔🏻', title: 'Oro para el Templo', req: { gold_ingot: 1, coal: 2 }, reward: { sol: 260, xp: 100, poki: 1 } }
];

const RESOURCE_LABELS = {
  wheat: '🌾 Trigo', corn: '🌽 Maíz', carrot: '🥕 Zanahoria', potato: '🥔 Papa',
  cauliflower: '🥦 Coliflor', tomato: '🍅 Tomate', pumpkin: '🎃 Calabaza',
  strawberry: '🍓 Baya Carmesí', grape: '🍇 Uva Real', blueberry: '🫐 Morazul',
  wood: '🪵 Madera', oak: '🌳 Roble', mahogany: '🪵 Caoba', sacredWood: '✨ Madera Sagrada',
  stone: '🪨 Piedra', iron: '⛓️ Hierro', goldOre: '🥇 Oro Bruto', sunGem: '💎 Gema Solar',
  sap: '🧪 Savia Dorada', voidtonium: '🔮 Voidtonium', honey: '🍯 Miel',
  egg: '🥚 Huevo', chickenMeat: '🍗 Carne de Pollo', milk: '🥛 Leche', poop: '💩 Popó',
  bread_rustic: '🍞 Pan Rústico', roasted_wheat: '🥣 Gachas', plank: '🪵 Tablón', crate: '📦 Caja Envío',
  oak_beam: '🪵 Viga de Roble', mahogany_board: '🪵 Tabla de Caoba',
  axe_t1: '🪓 Hacha I', axe_t2: '🪓 Hacha II', axe_t3: '🪓 Hacha III', axe_t4: '🪓 Hacha IV',
  pick_t1: '⛏️ Pico I', pick_t2: '⛏️ Pico II', pick_t3: '⛏️ Pico III', pick_t4: '⛏️ Pico IV',
  water_t1: '💧 Regadera I', water_t2: '💧 Regadera II', water_t3: '💧 Regadera III', water_t4: '💧 Regadera IV',
  plot_kit_t2: '📐 Kit Parcela T2', plot_kit_t3: '📐 Kit Parcela T3', plot_kit_t4: '📐 Kit Parcela T4',
  wood_chest: '🧰 Cofre de Madera', fertilizer: '💩✨ Fertilizante Orgánico',
  omelette: '🍳 Tortilla Campesina', roast_chicken: '🍗 Pollo Asado Real',
  corn_bread: '🌽🍞 Pan de Maíz', chicken_stew: '🍲🍗 Estofado de Pollo y Papa',
  farm_pizza: '🍕 Pizza Campesina', strawberry_shake: '🥤 Batido Carmesí',
  sunville_wine: '🍷 Vino Real', blueberry_elixir: '🧪 Elixir Morazul',
  honey_stew: '🍲 Estofado Solar', energy_pie: '🥧 Tarta Campesina',
  cauliflower_cream: '🥦🥣 Crema de Coliflor', carrot_cake: '🥕🍰 Pastel de Zanahoria',
  pumpkin_pie: '🎃🥧 Tarta de Calabaza', baguette: '🥖 Baguette Real',
  honey_cake: '🎂 Pastel de Miel', iron_ingot: '🧱 Lingote Hierro', gold_ingot: '🪙 Lingote de Oro',
  golden_pick: '⛏️ Pico Reforzado',
  coal: '⚫ Carbón'
};

const CRAFT_STATE_RESOURCE_KEYS = {
  plot_kit_t2: 'plotKitsT2',
  plot_kit_t3: 'plotKitsT3',
  plot_kit_t4: 'plotKitsT4',
  sap: 'sap',
  voidtonium: 'voidtonium'
};

let activeStationObj = null;
let selectedRecipeId = null;
let useHoneyBoost = false;
let virtualBarStation = { id: 'sunville-bar', type: 'station', stationId: 'bar', name: 'Bar de Sun Ville', cooking: null };
function ensureCraftState() {
  state.crafted = state.crafted || {};
  state.crops = state.crops || {};
  CROPS_CATALOG.forEach(crop => {
    if (!Number.isFinite(state.crops[crop.id])) state.crops[crop.id] = 0;
  });
  if (!state.deliveries || state.deliveries.length === 0) {
    state.deliveries = [
      JSON.parse(JSON.stringify(DELIVERY_TEMPLATES[0])),
      JSON.parse(JSON.stringify(DELIVERY_TEMPLATES[1])),
      JSON.parse(JSON.stringify(DELIVERY_TEMPLATES[2])),
      JSON.parse(JSON.stringify(DELIVERY_TEMPLATES[3]))
    ];
  }
  state.deliveries.forEach(delivery => {
    if (delivery?.reward?.poki >= 3) {
      delivery.req = delivery.req || {};
    }
    if (delivery?.reward?.poki >= 3 && !delivery.req.voidtonium) {
      delivery.req.voidtonium = 1;
    }
  });
}

// Etiqueta de un requisito; las herramientas indican que se queman las más gastadas.
function reqLabel(key, qty) {
  const base = RESOURCE_LABELS[key] || key;
  return TOOL_DEFINITIONS[key] ? `${qty}× ${base} (quema las ${qty} más gastadas)` : base;
}

function getItemCount(key) {
  ensureCraftState();
  if (TOOL_DEFINITIONS[key]) {
    return state.toolInventory.filter(tool => tool.id === key).length;
  }
  if (CROPS_CATALOG.some(crop => crop.id === key)) return state.crops[key] || 0;
  const resourceKey = CRAFT_STATE_RESOURCE_KEYS[key];
  if (resourceKey) return state[resourceKey] || 0;
  if (key in state && typeof state[key] === 'number') return state[key];
  return state.crafted[key] || 0;
}

function consumeItem(key, qty) {
  ensureCraftState();
  if (TOOL_DEFINITIONS[key]) {
    const tools = state.toolInventory
      .filter(tool => tool.id === key)
      .sort((a, b) => a.uses - b.uses);
    for (let i = 0; i < qty; i++) {
      const tool = tools.shift();
      if (!tool) break;
      const index = state.toolInventory.findIndex(item => item.uid === tool.uid);
      if (index !== -1) state.toolInventory.splice(index, 1);
      if (activeItemId === tool.uid) activeItemId = state.toolInventory[0]?.uid || 'hand';
    }
    return;
  }
  if (CROPS_CATALOG.some(crop => crop.id === key)) {
    state.crops[key] = Math.max(0, (state.crops[key] || 0) - qty);
    return;
  }
  const resourceKey = CRAFT_STATE_RESOURCE_KEYS[key];
  if (resourceKey) {
    state[resourceKey] -= qty;
    return;
  }
  if (key in state && typeof state[key] === 'number') state[key] -= qty;
  else state.crafted[key] = (state.crafted[key] || 0) - qty;
}

function addCraftedItem(key, qty) {
  ensureCraftState();
  if (TOOL_DEFINITIONS[key]) {
    for (let i = 0; i < qty; i++) addToolToInventory(key);
    return;
  }
  const resourceKey = CRAFT_STATE_RESOURCE_KEYS[key];
  if (resourceKey) {
    state[resourceKey] += qty;
    return;
  }
  state.crafted[key] = (state.crafted[key] || 0) + qty;
}

function openStationsShop() {
  const inCabin = currentScene === 'cabin_interior' || currentScene === 'cabin_second_floor';
  if (currentScene !== 'land' && !inCabin) return showToast("🏝️ Vuelve a tu Land o a tu cabaña para comprar estaciones");
  const list = document.getElementById('stations-list');
  list.innerHTML = '';

  CRAFTING_STATIONS.filter(st => !st.virtual).forEach(st => {
    const unlocked = state.unlockedSectors[st.reqSector];
    const secName = SECTORS[st.reqSector].name;
    const card = document.createElement('div');
    card.className = `card-item ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div>
        <div style="font-size:18px;">${st.icon} <b>${st.name}</b></div>
        <div style="font-size:11px; color:#93c5fd;">Atendido por: ${st.npc}</div>
        <div style="font-size:11px; color:#e2e8f0; margin-top:4px;">${st.desc}</div>
        <div style="font-size:11px; color:#fde047; margin-top:5px;">
          Costo: ${st.cost.sol} SOL, ${st.cost.wood} 🪵, ${st.cost.stone} 🪨
        </div>
      </div>
      ${unlocked
        ? `<button class="btn btn-build" onclick="buyCraftingStation('${st.id}')">Construir Estación</button>`
        : `<div style="font-size:11px; color:#fca5a5;">🔒 Requiere: ${secName}</div>`
      }
    `;
    list.appendChild(card);
  });

  document.getElementById('stations-modal').style.display = 'flex';
}

function buyCraftingStation(stationId) {
  const st = CRAFTING_STATIONS.find(s => s.id === stationId);
  if (!st || st.virtual) return;
  if (state.sol < st.cost.sol || state.wood < st.cost.wood || state.stone < st.cost.stone) {
    return showToast("❌ No tienes suficientes SOL, Madera o Piedra");
  }
  state.sol -= st.cost.sol;
  state.wood -= st.cost.wood;
  state.stone -= st.cost.stone;
  if (CABIN_STATION_IDS.includes(stationId)) {
    state.storedStations[stationId] = (state.storedStations[stationId] || 0) + 1;
    closeModals();
    updateHUD();
    saveGame();
    return showToast(`${st.icon} ${st.name} lista en tu hotbar. Entra a tu cabaña y colócala DENTRO de la casa`);
  }
  if (designMode) toggleDesignMode();
  state.placingItem = { kind: 'station', data: st };
  closeModals();
  updateHUD();
  showToast(currentScene === 'land'
    ? `🍳 Haz clic en tu pasto libre para colocar: ${st.name}`
    : `🍳 ${st.name} comprada. Sal a tu isla para colocarla`);
}

// Una estacion se ve trabajando mientras cocina o si empezo a cocinar hace poco.
function isStationActive(obj) {
  if (!obj) return false;
  const cooking = Boolean(obj.cooking && obj.cooking.readyAt > Date.now());
  const recent = Boolean(obj.lastActiveAt && Date.now() - obj.lastActiveAt < 2500);
  return cooking || recent;
}

const BAKERY_BURN_MS = 5 * 60 * 1000;

function isBakeryLit(obj) {
  return Boolean(obj && obj.litUntil && obj.litUntil > Date.now());
}

function formatBurnTime(ms) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
}

function bakeryHeatHtml(obj) {
  const lit = isBakeryLit(obj);
  const status = lit ? `<div style="font-size:11px; color:#fde68a;">⏳ Encendido: ${formatBurnTime(obj.litUntil - Date.now())}</div>` : '';
  const label = lit ? '➕ Añadir 5 min (1 Madera)' : '🔥 Encender Horno (1 Madera — 5 min)';
  return `<div style="margin-bottom:8px;">${status}<button class="btn btn-design" style="padding:8px; font-size:12px; width:100%;" onclick="lightBakery()">${label}</button></div>`;
}

function lightBakery() {
  const obj = activeStationObj;
  if (!obj || obj.stationId !== 'bakery') return;
  if ((state.wood || 0) < 1) return showToast('❌ Necesitas 1 Madera para encender el horno');
  state.wood -= 1;
  obj.litUntil = Math.max(Date.now(), obj.litUntil || 0) + BAKERY_BURN_MS;
  PokiAudio.playSfx('craft');
  updateHUD();
  saveGame();
  showToast('🔥 ¡Horno encendido por 5 minutos!');
  openStationPanel(obj);
}

function openStationPanel(stationObj) {
  ensureCraftState();
  activeStationObj = stationObj;
  const stMeta = CRAFTING_STATIONS.find(s => s.id === stationObj.stationId);
  const recipes = RECIPES_CATALOG.filter(r => r.station === stationObj.stationId);

  if (!selectedRecipeId || !recipes.some(r => r.id === selectedRecipeId)) {
    selectedRecipeId = recipes[0].id;
  }

  document.getElementById('sfl-station-title').textContent = `${stMeta.icon} ${stMeta.name} (${stMeta.npc})`;

  // Columna Izquierda: Cuadrícula de recetas estilo Sunflower Land
  const leftCol = document.getElementById('sfl-recipes-grid');
  leftCol.innerHTML = '';
  recipes.forEach(r => {
    const owned = getItemCount(r.id);
    const skillReq = r.reqSkill;
    const skillLocked = skillReq && (state.skills?.[skillReq.key]?.lvl || 1) < skillReq.lvl;
    const slot = document.createElement('div');
    slot.style.cssText = `
      background:${r.id === selectedRecipeId ? '#92400e' : '#5c3a21'};
      border:3px solid ${r.id === selectedRecipeId ? '#facc15' : '#3b2313'};
      border-radius:10px; padding:10px; text-align:center; cursor:pointer; position:relative;
      opacity:${skillLocked ? '0.55' : '1'};
    `;
    slot.innerHTML = `
      <div style="font-size:28px;">${r.icon}</div>
      <div style="font-size:11px; font-weight:bold; margin-top:4px;">${r.name}</div>
      <span style="position:absolute; top:3px; right:6px; font-size:11px; font-weight:bold; color:#fde047;">${owned}</span>
      ${skillLocked ? '<div style="font-size:10px; color:#fca5a5;">🔒 Habilidad requerida</div>' : ''}
    `;
    slot.onclick = () => { selectedRecipeId = r.id; openStationPanel(stationObj); };
    leftCol.appendChild(slot);
  });

  // Columna Derecha: Detalle de receta seleccionada, Boost y Botones Cocinar / Recoger
  const rec = recipes.find(r => r.id === selectedRecipeId);
  const rightCol = document.getElementById('sfl-recipe-detail');

  let reqHtml = '';
  let canCook = true;
  for (const [k, qty] of Object.entries(rec.req)) {
    const have = getItemCount(k);
    if (have < qty) canCook = false;
    const color = have >= qty ? '#86efac' : '#fca5a5';
    reqHtml += `<div style="color:${color}; font-size:12px;">${reqLabel(k, qty)}: <b>${have}/${qty}</b></div>`;
  }
  if (rec.reqSkill) {
    const skillLevel = state.skills?.[rec.reqSkill.key]?.lvl || 1;
    const skillName = SKILLS_CATALOG.find(skill => skill.id === rec.reqSkill.key)?.name || rec.reqSkill.key;
    const skillMet = skillLevel >= rec.reqSkill.lvl;
    if (!skillMet) canCook = false;
    reqHtml += `<div style="color:${skillMet ? '#86efac' : '#fca5a5'}; font-size:12px;">📊 ${skillName}: <b>Nv. ${skillLevel}/${rec.reqSkill.lvl}</b></div>`;
  }

  if (stationObj.stationId === 'bakery' && !isBakeryLit(stationObj)) canCook = false;
  const isCooking = stationObj.cooking && Date.now() < stationObj.cooking.readyAt;
  const isReady = stationObj.cooking && Date.now() >= stationObj.cooking.readyAt;
  const secsLeft = isCooking ? Math.ceil((stationObj.cooking.readyAt - Date.now()) / 1000) : 0;

  rightCol.innerHTML = `
    <div style="text-align:center;">
      <h3 style="color:#fef08a;">${rec.name}</h3>
      <div style="font-size:42px; margin:8px 0;">${rec.icon}</div>
    </div>
    <div style="background:rgba(0,0,0,0.25); padding:8px; border-radius:8px; margin-bottom:8px;">
      ${reqHtml}
      <div style="font-size:12px; color:#93c5fd; margin-top:4px;">⭐ +${rec.xp} XP ${rec.isFood ? `| ⚡ +${rec.energy} Energía` : ''}</div>
      ${rec.buff === 'speed' ? '<div style="font-size:12px; color:#86efac;">🚀 +35% velocidad durante 30 segundos</div>' : ''}
      ${rec.buff === 'xp' ? '<div style="font-size:12px; color:#c4b5fd;">✨ +25% XP durante 45 segundos</div>' : ''}
      <div style="font-size:12px; color:#fde047;">⏱️ Tiempo: ${rec.timeSec}s</div>
    </div>
    ${rec.isFood ? `
      <div style="background:#15803d; border:2px solid #4ade80; border-radius:8px; padding:7px; font-size:11px; margin-bottom:10px; cursor:pointer;"
           onclick="toggleHoneyBoost()">
        ${useHoneyBoost ? '✅' : '⬜'} <b>Boost de Miel (x2):</b> Gasta 1 🍯 Miel para obtener doble platillo (Tienes: ${state.honey} 🍯)
      </div>
    ` : ''}
    ${stationObj.stationId === 'bakery' ? bakeryHeatHtml(stationObj) : ''}
    <div style="display:flex; flex-direction:column; gap:6px;">
      <button class="btn btn-build" style="padding:10px; font-size:13px;"
        ${(!canCook || isCooking || isReady) ? 'disabled' : ''}
        onclick="startCooking('${rec.id}')">
        ${isCooking ? `⏳ Cocinando (${secsLeft}s)...` : (rec.isFood ? '🍳 Cocinar' : '🔨 Fabricar')}
      </button>
      <button class="btn btn-design" style="padding:10px; font-size:13px;"
        ${!isReady ? 'disabled' : ''}
        onclick="collectCooked()">
        ${isReady ? `🎁 Recoger (${stationObj.cooking.qty}x ${stationObj.cooking.icon})` : 'Recoger'}
      </button>
    </div>
  `;

  document.getElementById('sfl-craft-modal').style.display = 'flex';
}
function openBarCrafting() {
  if (typeof closeNpcModal === 'function') closeNpcModal();
  openStationPanel(virtualBarStation);
}
function toggleHoneyBoost() {
  useHoneyBoost = !useHoneyBoost;
  if (activeStationObj) openStationPanel(activeStationObj);
}

function startCooking(recipeId) {
  if (!activeStationObj || activeStationObj.cooking) return;
  const rec = RECIPES_CATALOG.find(r => r.id === recipeId);
  if (!rec) return;
  if (activeStationObj.stationId === 'bakery' && !isBakeryLit(activeStationObj)) return showToast('🔥 Enciende el horno con 1 Madera primero');
  activeStationObj.lastActiveAt = Date.now();
  PokiAudio.playSfx('craft');
  if (rec.reqSkill && (state.skills?.[rec.reqSkill.key]?.lvl || 1) < rec.reqSkill.lvl) {
    const skillName = SKILLS_CATALOG.find(skill => skill.id === rec.reqSkill.key)?.name || rec.reqSkill.key;
    return showToast(`🔒 Necesitas ${skillName} Nivel ${rec.reqSkill.lvl} para preparar ${rec.name}`);
  }

  for (const [k, qty] of Object.entries(rec.req)) {
    if (getItemCount(k) < qty) return showToast("❌ Te faltan ingredientes");
  }
  let qtyOut = 1;
  if (useHoneyBoost && rec.isFood) {
    if (state.honey < 1) return showToast("❌ Necesitas 1 🍯 Miel para activar el Boost x2");
    state.honey -= 1;
    qtyOut = 2;
  }

  for (const [k, qty] of Object.entries(rec.req)) {
    consumeItem(k, qty);
  }

  activeStationObj.cooking = {
    recipeId: rec.id,
    name: rec.name,
    icon: rec.icon,
    xp: rec.xp * qtyOut,
    qty: qtyOut,
    readyAt: Date.now() + rec.timeSec * 1000
  };

  updateHUD();
  saveGame();
  openStationPanel(activeStationObj);
  showToast(`🔥 Preparando ${rec.name}...`);
}

// Habilidad que recibe el XP de cada estación de fabricacion.
const STATION_SKILL_XP = { workbench: 'foraging', smithy: 'foraging', kitchen: 'cooking', bakery: 'cooking' };

function collectCooked() {
  if (!activeStationObj || !activeStationObj.cooking) return;
  if (Date.now() < activeStationObj.cooking.readyAt) return showToast("⏳ Aún no está listo");
  activeStationObj.lastActiveAt = Date.now();
  PokiAudio.playSfx('craft');

  const c = activeStationObj.cooking;
  const recipe = RECIPES_CATALOG.find(item => item.id === c.recipeId);
  if (recipe?.isFertilizer) state.fertilizer += 2 * c.qty;
  else addCraftedItem(c.recipeId, c.qty);
  const stationSkill = STATION_SKILL_XP[activeStationObj.stationId];
  if (stationSkill) addSkillXp(stationSkill, c.xp);
  else if (recipe?.isFood) addSkillXp('cooking', 20);
  if (recipe?.isFood) state.statsCounter.cookedItems++;
  if (/^(axe|pick|water)_t[2-4]$/.test(c.recipeId)) state.statsCounter.toolsUpgraded += c.qty;
  addXp(c.xp);
  activeStationObj.cooking = null;

  updateHUD();
  saveGame();
  const isTutorialFood = state.tutorialStep === 9 &&
    RECIPES_CATALOG.some(recipe => recipe.id === c.recipeId && recipe.isFood);
  if (isTutorialFood) {
    closeModals();
    if (!hotbarExpanded) toggleHotbarSize();
  } else {
    openStationPanel(activeStationObj);
  }
  showToast(`🎉 ¡Recogiste ${c.qty}x ${c.name} (+${c.xp} XP)!`);
  advanceTutorial(9);
}

// Comer platillo al hacer clic sobre tu personaje (estilo Pixels)
function getAvailableFoods() {
  ensureCraftState();
  return RECIPES_CATALOG.filter(r => r.isFood && (state.crafted[r.id] || 0) > 0);
}

function cycleSelectedFood() {
  const foods = getAvailableFoods();
  if (foods.length === 0) return null;
  const idx = foods.findIndex(f => f.id === state.selectedFoodId);
  const next = foods[(idx + 1) % foods.length];
  state.selectedFoodId = next.id;
  return next;
}

function eatSelectedFoodOnPlayer() {
  const foods = getAvailableFoods();
  if (foods.length === 0) {
    return showToast("🍽️ No tienes platillos cocinados. ¡Prepara algo en tu Cocina o Panadería!");
  }
  let food = foods.find(f => f.id === state.selectedFoodId) || foods[0];
  state.selectedFoodId = food.id;

  if (state.energy >= state.maxEnergy) {
    showToast("⚡ Ya tienes la energía al máximo. No se consumió el platillo; puedes continuar.");
    advanceTutorial(10);
    return;
  }

  consumeItem(food.id, 1);
  const energyGain = Math.round(food.energy * (state.skills.cooking.lvl >= 50 ? 1.25 : 1));
  state.energy = Math.min(state.maxEnergy, state.energy + energyGain);
  if (food.buff === 'speed') state.activeBuff = { type: 'speed', expiresAt: Date.now() + 30000 };
  if (food.buff === 'xp') state.activeBuff = { type: 'xp', expiresAt: Date.now() + 45000 };

  // Si se acabó ese platillo, seleccionar el siguiente disponible
  const rem = getAvailableFoods();
  state.selectedFoodId = rem.length > 0 ? rem[0].id : null;

  updateHUD();
  saveGame();
  const buffMessage = food.buff === 'speed' ? ' · 🚀 +35% velocidad por 30s'
    : food.buff === 'xp' ? ' · ✨ +25% XP por 45s' : '';
  showToast(`😋 ¡Comiste ${food.icon} ${food.name}! +${energyGain} Energía ⚡${buffMessage}`);
  advanceTutorial(10);
}

// =========================================================
// TABLERO DE ENTREGAS / PEDIDOS (NEW DELIVERY)
// =========================================================
function openDeliveryBoard() {
  ensureCraftState();
  const list = document.getElementById('delivery-list');
  list.innerHTML = '';

  state.deliveries.forEach((del, idx) => {
    let reqHtml = '';
    let canDeliver = true;
    for (const [k, qty] of Object.entries(del.req)) {
      const have = getItemCount(k);
      if (have < qty) canDeliver = false;
      reqHtml += `<div style="font-size:12px; color:${have >= qty ? '#86efac' : '#fca5a5'};">
        ${reqLabel(k, qty)}: <b>${have}/${qty}</b>
      </div>`;
    }

    const pokiTxt = del.reward.poki > 0 ? ` + <b>${del.reward.poki} 🪙 POKI</b>` : '';
    const card = document.createElement('div');
    card.className = `card-item ${del.reward.poki > 0 ? 'nft' : ''}`;
    card.innerHTML = `
      <div>
        <div style="font-size:15px;">${del.avatar} <b>${del.npc}</b></div>
        <div style="font-size:11px; color:#fde047; margin-bottom:4px;">"${del.title}"</div>
        ${reqHtml}
        <div style="font-size:11px; color:#93c5fd; margin-top:6px;">
          Recompensa: +${del.reward.sol} SOL, +${del.reward.xp} XP${pokiTxt}
        </div>
      </div>
      <div style="display:flex; gap:5px; margin-top:6px;">
        <button class="btn btn-design" style="flex:1;" ${!canDeliver ? 'disabled' : ''} onclick="completeDelivery(${idx})">
          📦 Entregar
        </button>
        <button class="btn btn-danger" onclick="rerollDelivery(${idx})" title="Cambiar pedido por 10 SOL">🔄</button>
      </div>
    `;
    list.appendChild(card);
  });

  document.getElementById('delivery-modal').style.display = 'flex';
}

function completeDelivery(idx) {
  const del = state.deliveries[idx];
  if (!del) return;
  PokiAudio.playSfx('pickup');
  for (const [k, qty] of Object.entries(del.req)) {
    if (getItemCount(k) < qty) return showToast("❌ Faltan productos para esta entrega");
  }
  for (const [k, qty] of Object.entries(del.req)) {
    consumeItem(k, qty);
  }

  addSol(del.reward.sol);
  state.poki += (del.reward.poki || 0);
  addXp(del.reward.xp);

  // Reemplazar por un nuevo pedido aleatorio
  const nextTpl = DELIVERY_TEMPLATES[Math.floor(Math.random() * DELIVERY_TEMPLATES.length)];
  state.deliveries[idx] = JSON.parse(JSON.stringify(nextTpl));

  updateHUD();
  saveGame();
  openDeliveryBoard();
  showToast(`📦 ¡Pedido entregado a ${del.npc}! +${del.reward.sol} SOL${del.reward.poki ? ` y +${del.reward.poki} POKI` : ''}`);
  advanceTutorial(11);
}

function rerollDelivery(idx) {
  if (state.sol < 10) return showToast("❌ Cambiar pedido cuesta 10 SOL");
  state.sol -= 10;
  const nextTpl = DELIVERY_TEMPLATES[Math.floor(Math.random() * DELIVERY_TEMPLATES.length)];
  state.deliveries[idx] = JSON.parse(JSON.stringify(nextTpl));
  updateHUD();
  saveGame();
  openDeliveryBoard();
  showToast("🔄 Nuevo pedido recibido");
}
function drawCraftingStation(obj) {
  const ox = obj.tx * TILE;
  const oy = obj.ty * TILE;
  const stMeta = CRAFTING_STATIONS.find(s => s.id === obj.stationId) || CRAFTING_STATIONS[0];

  // Cocina con sprite real: si carga, reemplaza la base, el icono y el NPC genericos.
  const useKitchenSprite = (obj.stationId === 'kitchen' && typeof window.drawKitchenSprite === 'function' && window.drawKitchenSprite(ctx, ox, oy, 1, 1, TILE))
    || (obj.stationId === 'bakery' && typeof window.drawBakerySprite === 'function' && window.drawBakerySprite(ctx, ox, oy, obj.w || 2, obj.h || 1, TILE, isBakeryLit(obj)))
    || (obj.stationId === 'workbench' && typeof window.drawWorkbenchSprite === 'function' && window.drawWorkbenchSprite(ctx, ox, oy, obj.w || 2, obj.h || 1, TILE, isStationActive(obj)))
    || (obj.stationId === 'smithy' && typeof window.drawSmithySprite === 'function' && window.drawSmithySprite(ctx, ox, oy, obj.w || 2, obj.h || 1, TILE, isStationActive(obj)));
  if (!useKitchenSprite) {
  // Base de la estación
  ctx.fillStyle = '#451a03';
  ctx.beginPath();
  ctx.roundRect(ox + 2, oy + 4, TILE - 4, TILE - 6, 8);
  ctx.fill();
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Icono de la estación
  ctx.font = '22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(stMeta.icon, ox + 20, oy + 31);

  // Mini NPC Artesano al lado de la estación (estilo Sunflower Land)
  const bob = Math.sin(Date.now() / 300) * 1.5;
  ctx.fillStyle = stMeta.npcColor;
  ctx.beginPath();
  ctx.roundRect(ox + 32, oy + 18 + bob, 11, 12, 3);
  ctx.fill();
  ctx.fillStyle = '#fde68a';
  ctx.beginPath();
  ctx.arc(ox + 37.5, oy + 12 + bob, 6, 0, Math.PI * 2);
  ctx.fill();

  }

  // Indicador de cocción en curso o listo para recoger
  if (obj.cooking) {
    const isReady = Date.now() >= obj.cooking.readyAt;
    const bounce = Math.sin(Date.now() / 220) * 3;
    ctx.fillStyle = isReady ? '#15803d' : 'rgba(0,0,0,0.75)';
    ctx.beginPath();
    ctx.roundRect(ox + 4, oy - 22 + bounce, TILE - 8, 18, 6);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 10px sans-serif';
    if (isReady) {
      ctx.fillText(`✅ ${obj.cooking.icon}`, ox + 24, oy - 9 + bounce);
    } else {
      const rem = Math.ceil((obj.cooking.readyAt - Date.now()) / 1000);
      ctx.fillText(`⏳ ${rem}s`, ox + 24, oy - 9 + bounce);
    }
  }
}

// Refrescar contador del panel de cocina cada segundo si está abierto
setInterval(() => {
  if (activeStationObj && document.getElementById('sfl-craft-modal').style.display === 'flex') {
    openStationPanel(activeStationObj);
  }
}, 1000);



