// =========================================================
// SUNNYSIDE WORLD SPRITES - Precarga y renderizado pixel art
// =========================================================

(() => {
  const HAIR_STYLES = ['bowlhair', 'curlyhair', 'longhair', 'mophair', 'shorthair', 'spikeyhair'];
  const ACTIONS = [
    { id: 'walk', folder: 'WALKING', frames: 8 },
    { id: 'idle', folder: 'IDLE', frames: 9 },
    { id: 'axe', folder: 'AXE', frames: 10 },
    { id: 'mining', folder: 'MINING', frames: 10 },
    { id: 'watering', folder: 'WATERING', frames: 5 }
  ];
  const CROP_TYPES = [
    'beetroot', 'cabbage', 'carrot', 'cauliflower', 'kale',
    'parsnip', 'potato', 'pumpkin', 'radish', 'sunflower', 'wheat'
  ];
  const CROP_SEED_SPRITE_STAGE = 0;
  const CROP_HARVEST_SPRITE_STAGE = 5;
  const CROP_SPRITE_TYPES = {
    tomato: 'radish',
    strawberry: 'beetroot',
    blueberry: 'cabbage'
  };
  const CUSTOM_CROP_TYPES = new Set(['corn', 'grape']);
  // Minerales de Sunnyside World: 3 etapas de peñasco por tipo (grande, mediano, pequeño) + ítem suelto.
  const MINING_NODE_KINDS = ['stone', 'iron', 'gold', 'crystal', 'coal'];
  const MINING_SPRITE_PATHS = [
    ...MINING_NODE_KINDS.flatMap(kind =>
      ['large', 'medium', 'small'].map(stage => `assets/Mining/${kind}_${stage}.png`)),
    ...MINING_NODE_KINDS.map(kind => `assets/Mining/item_${kind}.png`)
  ];
  const PIXEL_ICON_SOURCES = {
    axe: { path: 'assets/AXE/tools_axe_strip10.png', frameCount: 10 },
    pick: { path: 'assets/MINING/tools_mining_strip10.png', frameCount: 10 },
    water: { path: 'assets/WATERING/tools_watering_strip5.png', frameCount: 5 },
    wood: { path: 'assets/Crops/wood.png' },
    oak: { path: 'assets/Crops/wood.png' },
    mahogany: { path: 'assets/Crops/wood.png' },
    sacredWood: { path: 'assets/Crops/wood.png' },
    plank: { path: 'assets/Crops/wood.png' },
    oak_beam: { path: 'assets/Crops/wood.png' },
    mahogany_board: { path: 'assets/Crops/wood.png' },
    stone: { path: 'assets/Mining/item_stone.png' },
    iron: { path: 'assets/Mining/item_iron.png' },
    iron_ingot: { path: 'assets/Crops/rock.png' },
    goldOre: { path: 'assets/Mining/item_gold.png' },
    sunGem: { path: 'assets/Mining/item_crystal.png' },
    coal: { path: 'assets/Mining/item_coal.png' },
    egg: { path: 'assets/Crops/egg.png' },
    milk: { path: 'assets/Crops/milk.png' }
  };
  const ANIMAL_TYPES = [
    'bird_01', 'chicken_01', 'cow', 'duck_01', 'pig_01', 'sheep_01'
  ];
  const PLANT_TYPES = [
    'mushroom_blue_01', 'mushroom_blue_02', 'mushroom_blue_03',
    'mushroom_red_01', 'tree_01', 'tree_02'
  ];
  const SUNVILLE_BUILDING_IDS = ['store', 'bank', 'pets', 'nft', 'tavern', 'guild'];
  const OPTIONAL_ASSETS = new Set([
    ...SUNVILLE_BUILDING_IDS.map(id => `assets/buildings/${id}.png`)
  ]);
  const CABIN_IMAGE_PATH = 'assets/cabin.png?v=2';
  const LAND_FULL_IMAGE_PATH = 'assets/land_full.jpeg';
  const LAND_BIOME_IMAGE_PATHS = [
    LAND_FULL_IMAGE_PATH,
    'assets/assetsland_biome1.jpeg',
    'assets/assetsland_biome2.jpeg',
    'assets/assetsland_biome3.jpeg'
  ];
  const LAND_BIOME_SEA_FALLBACKS = ['#0088d1', '#00a3ad', '#0088d1', '#0088d1'];
  const PIXEL_ICON_PATHS = new Set([
    ...Object.values(PIXEL_ICON_SOURCES).map(source => source.path),
    ...CROP_TYPES.flatMap(crop => [
      `assets/Crops/${crop}_${String(CROP_SEED_SPRITE_STAGE).padStart(2, '0')}.png`,
      `assets/Crops/${crop}_${String(CROP_HARVEST_SPRITE_STAGE).padStart(2, '0')}.png`
    ])
  ]);
  const paths = [
    CABIN_IMAGE_PATH,
    'assets/kitchen.png',
    'assets/bakery.png',
    'assets/workbench.png',
    'assets/smithy.png',
    ...LAND_BIOME_IMAGE_PATHS,
    'cabin_interior_closed.jpeg',
    'cabin_interior_open.jpeg',
    'cabin_second_floor.jpeg',
    'spr_tileset_sunnysideworld_16px.png',
    'spr_tileset_sunnysideworld_forest_32px.png',
    ...SUNVILLE_BUILDING_IDS.map(id => `assets/buildings/${id}.png`),
    ...ACTIONS.flatMap(action => [
      `assets/${action.folder}/base_${action.id}_strip${action.frames}.png`,
      `assets/${action.folder}/tools_${action.id}_strip${action.frames}.png`,
      ...HAIR_STYLES.map(style =>
        `assets/${action.folder}/${style}_${action.id}_strip${action.frames}.png`)
    ]),
    ...CROP_TYPES.flatMap(crop => Array.from({ length: 6 }, (_, stage) =>
      `assets/Crops/${crop}_${String(stage).padStart(2, '0')}.png`)),
    ...[
      'assets/Crops/crate_base.png', 'assets/Crops/crate_top.png',
      'assets/Crops/egg.png', 'assets/Crops/fish.png', 'assets/Crops/milk.png',
      'assets/Crops/rock.png', 'assets/Crops/seeds_generic.png', 'assets/Crops/wood.png',
      ...MINING_SPRITE_PATHS,
      'assets/Crops/soil_00.png', 'assets/Crops/soil_01.png',
      'assets/Crops/soil_03.png', 'assets/Crops/soil_04.png',
      ...ANIMAL_TYPES.map(name => `assets/Animals/spr_deco_${name}_strip4.png`),
      'assets/Animals/spr_deco_blinking_strip12.png',
      ...PLANT_TYPES.map(name => `assets/Plants/spr_deco_${name}_strip4.png`)
    ]
  ].map(path => path.startsWith('assets/') ? path : `assets/${path}`);

  const images = new Map();
  // Recorte opaco de assets/cabin.png (1376x768). Se fija como constante para no leer píxeles
  // con getImageData: en file:// o con origen cruzado el canvas queda "tainted" y la cabaña desaparecía.
  const CABIN_CROP_BOUNDS = { x: 348, y: 42, width: 679, height: 650 };
  let cabinCropBounds = CABIN_CROP_BOUNDS;
  const landBiomeSources = new Map();
  let landGrassBounds = null;
  const pixelIconCache = new Map();
  const pendingPixelIconPaths = new Set(PIXEL_ICON_PATHS);
  let pixelIconRefreshScheduled = false;
  const refreshPixelIconUi = () => {
    if (pendingPixelIconPaths.size > 0) return;
    if (pixelIconRefreshScheduled) return;
    pixelIconRefreshScheduled = true;
    setTimeout(() => {
      pixelIconRefreshScheduled = false;
      if (typeof window.updateHUD === 'function') window.updateHUD();
    }, 0);
  };
  const settlePixelIconPath = path => {
    pendingPixelIconPaths.delete(path);
    refreshPixelIconUi();
  };
  const cleanLandImageUnsafe = (image, path) => {
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const cleanCtx = canvas.getContext('2d', { willReadFrequently: true });
    if (!cleanCtx) {
      console.error(`No se pudo crear el canvas para limpiar ${path}`);
      return;
    }

    cleanCtx.drawImage(image, 0, 0);
    const seaPixel = cleanCtx.getImageData(2, 2, 1, 1).data;
    const seaColor = `rgb(${seaPixel[0]}, ${seaPixel[1]}, ${seaPixel[2]})`;
    const imageData = cleanCtx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    const pixelCount = width * height;
    const exterior = new Uint8Array(pixelCount);
    const queue = new Int32Array(pixelCount);
    let queueStart = 0;
    let queueEnd = 0;
    const isFoam = index =>
      pixels[index * 4] > 205 &&
      pixels[index * 4 + 1] > 220 &&
      pixels[index * 4 + 2] > 230;
    const isOceanOrFoam = index => {
      const offset = index * 4;
      const redDelta = pixels[offset] - seaPixel[0];
      const greenDelta = pixels[offset + 1] - seaPixel[1];
      const blueDelta = pixels[offset + 2] - seaPixel[2];
      return redDelta ** 2 + greenDelta ** 2 + blueDelta ** 2 <= 55 ** 2 || isFoam(index);
    };
    const enqueueExterior = index => {
      if (exterior[index] || !isOceanOrFoam(index)) return;
      exterior[index] = 1;
      queue[queueEnd++] = index;
    };

    for (let x = 0; x < width; x++) {
      enqueueExterior(x);
      enqueueExterior((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      enqueueExterior(y * width);
      enqueueExterior(y * width + width - 1);
    }
    while (queueStart < queueEnd) {
      const index = queue[queueStart++];
      const x = index % width;
      const y = Math.floor(index / width);
      if (x > 0) enqueueExterior(index - 1);
      if (x + 1 < width) enqueueExterior(index + 1);
      if (y > 0) enqueueExterior(index - width);
      if (y + 1 < height) enqueueExterior(index + width);
      if (x > 0 && y > 0) enqueueExterior(index - width - 1);
      if (x + 1 < width && y > 0) enqueueExterior(index - width + 1);
      if (x > 0 && y + 1 < height) enqueueExterior(index + width - 1);
      if (x + 1 < width && y + 1 < height) enqueueExterior(index + width + 1);
    }

    let minGrassX = width;
    let minGrassY = height;
    let maxGrassX = -1;
    let maxGrassY = -1;
    for (let index = 0; index < pixelCount; index++) {
      const offset = index * 4;
      if (exterior[index] && isFoam(index)) {
        pixels[offset] = seaPixel[0];
        pixels[offset + 1] = seaPixel[1];
        pixels[offset + 2] = seaPixel[2];
      }
      const red = pixels[offset];
      const green = pixels[offset + 1];
      const blue = pixels[offset + 2];
      if (green > 80 && green > red * 1.18 && green > blue * 1.12) {
        const x = index % width;
        const y = Math.floor(index / width);
        minGrassX = Math.min(minGrassX, x);
        minGrassY = Math.min(minGrassY, y);
        maxGrassX = Math.max(maxGrassX, x);
        maxGrassY = Math.max(maxGrassY, y);
      }
    }
    if (path === LAND_FULL_IMAGE_PATH && maxGrassX >= minGrassX && maxGrassY >= minGrassY) {
      landGrassBounds = {
        x: minGrassX,
        y: minGrassY,
        width: maxGrassX - minGrassX + 1,
        height: maxGrassY - minGrassY + 1
      };
    }
    cleanCtx.putImageData(imageData, 0, 0);
    landBiomeSources.set(path, {
      source: canvas,
      width,
      height,
      seaColor
    });
  };
  // Si el navegador no permite leer píxeles (file:// u origen cruzado), se usa la imagen
  // original: drawImage sigue funcionando aunque getImageData no.
  const cleanLandImage = (image, path) => {
    try {
      cleanLandImageUnsafe(image, path);
    } catch (err) {
      const index = LAND_BIOME_IMAGE_PATHS.indexOf(path);
      landBiomeSources.set(path, {
        source: image,
        width: image.naturalWidth,
        height: image.naturalHeight,
        seaColor: LAND_BIOME_SEA_FALLBACKS[index] || '#0088d1'
      });
    }
  };
  // Progreso real de precarga: cada ruta cuenta una sola vez, sea que cargue o falle.
  const assetLoad = { total: new Set(paths).size, settled: new Set() };
  window.getAssetsLoadProgress = () => {
    const loaded = assetLoad.settled.size;
    const total = assetLoad.total;
    return {
      loaded,
      total,
      percent: total ? Math.round((loaded / total) * 100) : 100,
      ready: loaded >= total
    };
  };
  for (const path of paths) {
    const image = new Image();
    images.set(path, image);
    // addEventListener no reemplaza los onload/onerror de abajo, así que conviven.
    image.addEventListener('load', () => assetLoad.settled.add(path));
    image.addEventListener('error', () => assetLoad.settled.add(path));
    if (PIXEL_ICON_PATHS.has(path)) image.onload = () => settlePixelIconPath(path);
    if (LAND_BIOME_IMAGE_PATHS.includes(path)) {
      image.onload = () => cleanLandImage(image, path);
    }
    image.onerror = () => {
      if (!OPTIONAL_ASSETS.has(path)) console.warn(`No se pudo cargar el sprite: ${path}`);
      if (PIXEL_ICON_PATHS.has(path)) settlePixelIconPath(path);
    };
    image.src = path;
  }

  function getImage(path) {
    const image = images.get(path);
    return image && image.complete && image.naturalWidth > 0 ? image : null;
  }

  function drawCustomCropSprite(ctx, cropId, stage, x, y, size) {
    const unit = Math.max(1, Math.floor(size / 16));
    const originX = Math.round(x + (size - unit * 16) / 2);
    const originY = Math.round(y + (size - unit * 16) / 2);
    const growth = Math.max(0, Math.min(5, Math.floor(stage)));
    const pixel = (px, py, color, width = 1, height = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(
        originX + px * unit,
        originY + py * unit,
        width * unit,
        height * unit
      );
    };

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (cropId === 'corn') {
      if (growth === 0) {
        pixel(7, 13, '#87512a');
        pixel(8, 13, '#d6a64c');
      } else {
        const top = growth >= 5 ? 3 : growth >= 4 ? 5 : growth >= 3 ? 7 : growth >= 2 ? 10 : 12;
        pixel(7, top, '#347b3d', 1, 15 - top);
        pixel(8, top, '#62a94a', 1, 15 - top);
        const leaf = (px, py, width) => {
          pixel(px, py, '#28663b', width, 1);
          pixel(px + 1, py - 1, '#5ab04a', Math.max(1, width - 2), 1);
        };
        if (growth >= 1) {
          leaf(5, 13, 3);
          leaf(8, 12, 3);
        }
        if (growth >= 2) {
          leaf(4, 12, 4);
          leaf(8, 10, 4);
        }
        if (growth >= 3) {
          leaf(3, 10, 5);
          leaf(8, 8, 5);
          leaf(5, 7, 4);
          const cobY = growth >= 5 ? 8 : growth === 4 ? 10 : 12;
          const cobHeight = growth >= 5 ? 5 : growth === 4 ? 4 : 2;
          pixel(9, cobY, '#9b5a1d', 3, cobHeight);
          pixel(10, cobY, '#f2b82e', 2, cobHeight);
          for (let row = cobY + 1; row < cobY + cobHeight; row += 2) {
            pixel(9, row, '#ffe16a');
            pixel(11, row, '#ffd34c');
          }
          pixel(8, cobY + 1, '#438742', 1, Math.max(1, cobHeight - 1));
          pixel(11, cobY + 1, '#6eb54a');
        }
        if (growth >= 4) {
          leaf(2, 9, 5);
          leaf(8, 6, 5);
        }
        if (growth >= 5) {
          leaf(4, 4, 4);
          pixel(9, 7, '#4d8c3d', 1, 3);
        }
      }
    } else if (cropId === 'grape') {
      if (growth === 0) {
        pixel(7, 13, '#492867');
        pixel(8, 13, '#aa78cf');
      } else {
        const top = growth >= 4 ? 4 : growth >= 3 ? 6 : growth >= 2 ? 9 : 12;
        pixel(7, top, '#705037', 1, 15 - top);
        pixel(8, top, '#4e873e', 1, Math.max(1, 14 - top));
        const leaf = (px, py, width) => {
          pixel(px, py, '#34723a', width, 1);
          pixel(px + 1, py - 1, '#70b74d', Math.max(1, width - 2), 1);
        };
        if (growth >= 1) leaf(8, 11, 3);
        if (growth >= 2) {
          leaf(4, 10, 4);
          leaf(8, 8, 4);
        }
        if (growth >= 3) {
          leaf(3, 7, 5);
          leaf(8, 6, 4);
          pixel(8, 8, '#5c823e');
        }
        const grapes = growth >= 5
          ? [[8, 9], [10, 9], [7, 11], [9, 11], [11, 11], [8, 13], [10, 13]]
          : growth === 4
            ? [[8, 10], [10, 10], [7, 12], [9, 12], [11, 12]]
            : growth === 3
              ? [[9, 11], [8, 13], [10, 13]]
              : [];
        for (const [px, py] of grapes) {
          pixel(px, py, '#3c1b65', 2, 2);
          pixel(px, py, '#bc91e4');
        }
      }
    }
    ctx.restore();
    return true;
  }

  function resolvePixelIconSource(itemKey) {
    const key = String(itemKey || '');
    if (/^axe(?:_|$)/.test(key)) return PIXEL_ICON_SOURCES.axe;
    if (/^pick(?:_|$)/.test(key)) return PIXEL_ICON_SOURCES.pick;
    if (/^water(?:_|$)/.test(key)) return PIXEL_ICON_SOURCES.water;
    if (key.startsWith('seed_')) {
      const cropId = key.slice(5);
      const cropType = CROP_SPRITE_TYPES[cropId] || cropId;
      if (CROP_TYPES.includes(cropType)) {
        return { path: `assets/Crops/${cropType}_${String(CROP_SEED_SPRITE_STAGE).padStart(2, '0')}.png` };
      }
    }
    if (PIXEL_ICON_SOURCES[key]) return PIXEL_ICON_SOURCES[key];

    const cropType = CROP_SPRITE_TYPES[key] || key;
    if (CROP_TYPES.includes(cropType)) {
      return { path: `assets/Crops/${cropType}_${String(CROP_HARVEST_SPRITE_STAGE).padStart(2, '0')}.png` };
    }
    return null;
  }

  function getPixelIconHtml(itemKey, fallbackEmoji) {
    const key = String(itemKey || '');
    const isSeed = key.startsWith('seed_');
    const cropKey = isSeed ? key.slice(5) : key;
    if (CUSTOM_CROP_TYPES.has(cropKey)) {
      const stage = isSeed ? CROP_SEED_SPRITE_STAGE : CROP_HARVEST_SPRITE_STAGE;
      const cacheKey = `custom:${cropKey}:${stage}`;
      if (pixelIconCache.has(cacheKey)) return pixelIconCache.get(cacheKey);
      const iconCanvas = document.createElement('canvas');
      iconCanvas.width = 32;
      iconCanvas.height = 32;
      const iconCtx = iconCanvas.getContext('2d');
      if (!iconCtx) return '';
      drawCustomCropSprite(iconCtx, cropKey, stage, 0, 0, 32);
      const html = `<img class="pixel-art-icon" src="${iconCanvas.toDataURL('image/png')}" alt="" aria-hidden="true">`;
      pixelIconCache.set(cacheKey, html);
      return html;
    }
    const source = resolvePixelIconSource(itemKey);
    if (!source) return fallbackEmoji || '';
    const frameCount = source.frameCount || 1;
    const cacheKey = `${source.path}:${frameCount}`;
    if (pixelIconCache.has(cacheKey)) return pixelIconCache.get(cacheKey);

    const image = getImage(source.path);
    if (!image || image.naturalWidth % frameCount !== 0) return '';

    const frameWidth = image.naturalWidth / frameCount;
    const sourceCanvas = document.createElement('canvas');
    sourceCanvas.width = frameWidth;
    sourceCanvas.height = image.naturalHeight;
    const sourceCtx = sourceCanvas.getContext('2d', { willReadFrequently: true });
    if (!sourceCtx) return '';
    sourceCtx.imageSmoothingEnabled = false;
    sourceCtx.drawImage(image, 0, 0, frameWidth, image.naturalHeight, 0, 0, frameWidth, image.naturalHeight);

    const pixels = sourceCtx.getImageData(0, 0, frameWidth, image.naturalHeight).data;
    let minX = frameWidth, minY = image.naturalHeight, maxX = -1, maxY = -1;
    for (let y = 0; y < image.naturalHeight; y++) {
      for (let x = 0; x < frameWidth; x++) {
        if (pixels[(y * frameWidth + x) * 4 + 3] === 0) continue;
        minX = Math.min(minX, x);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, x);
        maxY = Math.max(maxY, y);
      }
    }
    if (maxX < minX || maxY < minY) return '';

    const boundsWidth = maxX - minX + 1;
    const boundsHeight = maxY - minY + 1;
    const scale = Math.min(28 / boundsWidth, 28 / boundsHeight);
    const drawWidth = Math.max(1, Math.round(boundsWidth * scale));
    const drawHeight = Math.max(1, Math.round(boundsHeight * scale));
    const iconCanvas = document.createElement('canvas');
    iconCanvas.width = 32;
    iconCanvas.height = 32;
    const iconCtx = iconCanvas.getContext('2d');
    if (!iconCtx) return '';
    iconCtx.imageSmoothingEnabled = false;
    iconCtx.drawImage(
      sourceCanvas,
      minX, minY, boundsWidth, boundsHeight,
      Math.round((32 - drawWidth) / 2),
      Math.round((32 - drawHeight) / 2),
      drawWidth, drawHeight
    );
    const html = `<img class="pixel-art-icon" src="${iconCanvas.toDataURL('image/png')}" alt="" aria-hidden="true">`;
    pixelIconCache.set(cacheKey, html);
    return html;
  }

  function drawStrip(ctx, path, frameCount, frame, x, y, width, height) {
    const image = getImage(path);
    if (!image || image.naturalWidth % frameCount !== 0) return false;
    const frameWidth = image.naturalWidth / frameCount;
    const frameIndex = ((Math.floor(frame) % frameCount) + frameCount) % frameCount;
    ctx.drawImage(image, frameIndex * frameWidth, 0, frameWidth, image.naturalHeight, x, y, width, height);
    return true;
  }

  function drawSunnysidePlayer(ctx, player, options = {}) {
    const moving = options.moving ?? (player.walkCycle > 0.1);
    const action = player.actionAnim > 0 ? player.actionType : null;
    const actionAnimation = ACTIONS.find(item =>
      item.id === action && ['axe', 'mining', 'watering'].includes(action)
    );
    const animation = actionAnimation || ACTIONS.find(item => item.id === (moving ? 'walk' : 'idle'));
    const basePath = `assets/${animation.folder}/base_${animation.id}_strip${animation.frames}.png`;
    const base = getImage(basePath);
    if (!base) return false;

    const frameIdx = actionAnimation
      ? Math.min(
        actionAnimation.frames - 1,
        Math.floor(
          Math.min(1, Math.max(0, 1 - player.actionAnim / (player.actionDuration || 620))) *
          actionAnimation.frames
        )
      )
      : moving
        ? Math.floor(player.walkCycle)
        : Math.floor(Date.now() / 360) % animation.frames;
    const hairStyle = options.hairStyle ?? window.state?.avatar?.hairStyle ?? 'bowlhair';
    const title = options.title ?? '';

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha *= options.alpha ?? 1;
    ctx.translate(player.x, player.y + 15);
    if (player.dir === 'left') ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const drawW = 288;
    const drawH = 192;
    const offsetX = -144;
    const offsetY = -118;
    drawStrip(ctx, basePath, animation.frames, frameIdx, offsetX, offsetY, drawW, drawH);
    if (hairStyle !== 'none') {
      const hairPath = `assets/${animation.folder}/${hairStyle}_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, hairPath, animation.frames, frameIdx, offsetX, offsetY, drawW, drawH);
    }
    if (actionAnimation) {
      const toolPath = `assets/${animation.folder}/tools_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, toolPath, animation.frames, frameIdx, offsetX, offsetY, drawW, drawH);
    }
    ctx.restore();

    if (title) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      ctx.font = 'bold 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const text = `« ${title} »`;
      const width = Math.max(72, ctx.measureText(text).width + 12);
      ctx.fillStyle = 'rgba(69, 39, 10, 0.92)';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(Math.round(player.x - width / 2), Math.round(player.y - 42), width, 16, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.fillText(text, Math.round(player.x), Math.round(player.y - 34));
      ctx.restore();
    }
    return true;
  }

  function drawSunnysideTerrain(ctx, sectors, unlockedSectors, tileSize, grassColor, sandColor) {
    const atlasPath = 'assets/spr_tileset_sunnysideworld_16px.png';
    const atlas = getImage(atlasPath);
    if (!atlas) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const drawClippedTiles = (x, y, width, height, color, sx, sy) => {
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, 14);
      ctx.fill();
      ctx.clip();
      for (let ty = Math.floor(y / tileSize) * tileSize; ty < y + height; ty += tileSize) {
        for (let tx = Math.floor(x / tileSize) * tileSize; tx < x + width; tx += tileSize) {
          ctx.drawImage(atlas, sx, sy, 16, 16, tx, ty, tileSize, tileSize);
        }
      }
      ctx.restore();
    };

    for (const [key, sector] of Object.entries(sectors)) {
      if (!unlockedSectors[key]) continue;
      drawClippedTiles(
        sector.x * tileSize - 7, sector.y * tileSize - 7,
        sector.w * tileSize + 14, sector.h * tileSize + 14,
        sandColor, 112, 16
      );
    }
    for (const [key, sector] of Object.entries(sectors)) {
      if (!unlockedSectors[key]) continue;
      ctx.save();
      ctx.beginPath();
      ctx.rect(sector.x * tileSize, sector.y * tileSize, sector.w * tileSize, sector.h * tileSize);
      ctx.clip();
      for (let ty = sector.y * tileSize; ty < (sector.y + sector.h) * tileSize; ty += tileSize) {
        for (let tx = sector.x * tileSize; tx < (sector.x + sector.w) * tileSize; tx += tileSize) {
          ctx.drawImage(atlas, 16, 16, 16, 16, tx, ty, tileSize, tileSize);
        }
      }
      ctx.restore();
    }
    ctx.restore();
    return true;
  }

  function drawTiledIslandTerrain(ctx, isTileLandFn, camX, camY, viewW, viewH, biomeColors = {}) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    if (!atlas) return false;

    const tileSize = 48;
    const beachWidth = 10;
    const startX = Math.floor(-camX / tileSize) - 1;
    const endX = Math.ceil((viewW - camX) / tileSize) + 1;
    const startY = Math.floor(-camY / tileSize) - 1;
    const endY = Math.ceil((viewH - camY) / tileSize) + 1;
    const landTiles = [];
    for (let ty = startY; ty <= endY; ty++) {
      for (let tx = startX; tx <= endX; tx++) {
        if (isTileLandFn(tx, ty)) landTiles.push({ tx, ty });
      }
    }

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(-camX, -camY, viewW, viewH);

    ctx.fillStyle = 'rgba(186, 230, 253, 0.12)';
    const shimmerSpacing = tileSize * 3;
    const firstShimmerY = Math.floor(-camY / shimmerSpacing) * shimmerSpacing;
    for (let y = firstShimmerY; y <= viewH - camY; y += shimmerSpacing) {
      ctx.fillRect(-camX, y, viewW, 1);
    }

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    for (const { tx, ty } of landTiles) {
      const x = tx * tileSize;
      const y = ty * tileSize;
      ctx.roundRect(
        x - beachWidth,
        y - beachWidth,
        tileSize + beachWidth * 2,
        tileSize + beachWidth * 2,
        beachWidth
      );
    }
    ctx.fill();

    const grassTint = biomeColors.grass || '#67b85a';
    for (const { tx, ty } of landTiles) {
      const x = tx * tileSize;
      const y = ty * tileSize;
      ctx.drawImage(atlas, 16, 16, 16, 16, x, y, tileSize, tileSize);
      ctx.globalAlpha = 0.12;
      ctx.fillStyle = grassTint;
      ctx.fillRect(x, y, tileSize, tileSize);
      ctx.globalAlpha = 1;

      const variation = ((tx * 73856093) ^ (ty * 19349663)) >>> 0;
      if (variation % 13 === 0) {
        ctx.fillStyle = 'rgba(224, 245, 163, 0.55)';
        ctx.fillRect(x + 11 + (variation % 24), y + 9 + ((variation >>> 4) % 28), 2, 2);
      } else if (variation % 29 === 0) {
        ctx.fillStyle = 'rgba(255, 241, 168, 0.65)';
        ctx.fillRect(x + 13 + (variation % 20), y + 12 + ((variation >>> 5) % 23), 2, 2);
      }
    }
    ctx.restore();
    return true;
  }

  function drawIslandTerrain(ctx, isTileLandFn, camX, camY, viewW, viewH, biomeColors = {}) {
    const tileSize = 48;
    const mapBounds = biomeColors.mapBounds || { left: 3, top: 3, width: 33, height: 18 };
    const islandLevel = Math.max(0, Math.min(3, Math.floor(Number(biomeColors.islandLevel) || 0)));
    const biomePath = LAND_BIOME_IMAGE_PATHS[islandLevel];
    const fallbackPath = LAND_FULL_IMAGE_PATH;
    const getLandSource = path => {
      const cleaned = landBiomeSources.get(path);
      if (cleaned) return cleaned;
      const image = getImage(path);
      return image ? {
        source: image,
        width: image.naturalWidth,
        height: image.naturalHeight,
        seaColor: LAND_BIOME_SEA_FALLBACKS[LAND_BIOME_IMAGE_PATHS.indexOf(path)]
      } : null;
    };
    const selectedMap = getLandSource(biomePath) || getLandSource(fallbackPath);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = selectedMap?.seaColor || LAND_BIOME_SEA_FALLBACKS[islandLevel];
    ctx.fillRect(-camX, -camY, viewW, viewH);
    if (selectedMap) {
      const boundsWidth = mapBounds.width * tileSize;
      const boundsHeight = mapBounds.height * tileSize;
      const centerX = (mapBounds.left + mapBounds.width / 2) * tileSize;
      const centerY = (mapBounds.top + mapBounds.height / 2) * tileSize;
      let imageWidth;
      let imageHeight;
      let imageX;
      let imageY;
      if (landGrassBounds) {
        const scale = Math.max(
          boundsWidth / landGrassBounds.width,
          boundsHeight / landGrassBounds.height
        );
        imageWidth = selectedMap.width * scale;
        imageHeight = selectedMap.height * scale;
        imageX = centerX - (landGrassBounds.x + landGrassBounds.width / 2) * scale;
        imageY = centerY - (landGrassBounds.y + landGrassBounds.height / 2) * scale;
      } else {
        imageHeight = boundsHeight * 1.35;
        imageWidth = imageHeight * selectedMap.width / selectedMap.height;
        imageX = centerX - imageWidth / 2;
        imageY = centerY - imageHeight / 2;
      }
      ctx.drawImage(
        selectedMap.source,
        imageX,
        imageY,
        imageWidth,
        imageHeight
      );
    }
    ctx.restore();
    return true;
  }

  function drawSunnysidePlot(ctx, plot, x, y, tileSize, growthProgress = 0) {
    const soilPath = plot.watered ? 'assets/Crops/soil_01.png' : 'assets/Crops/soil_00.png';
    const soil = getImage(soilPath);
    if (!soil) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(soil, Math.round(x), Math.round(y + 6), Math.round(tileSize), Math.round(tileSize - 12));
    if (plot.state === 'planted' || plot.state === 'ready') {
      const cropId = plot.cropId || 'wheat';
      const progress = Math.min(1, Math.max(0, Number(growthProgress) || 0));
      const mature = plot.state === 'ready' || progress >= 1;
      const growthStage = mature ? 5 : progress <= 0.33 ? 0 : progress <= 0.66 ? 1 : 3;
      if (mature) {
        ctx.shadowColor = '#facc15';
        ctx.shadowBlur = 2 + Math.sin(Date.now() / 260) * 1.5;
      }
      if (CUSTOM_CROP_TYPES.has(cropId)) {
        drawCustomCropSprite(ctx, cropId, growthStage, x, y, tileSize);
      } else {
        const cropType = CROP_SPRITE_TYPES[cropId] || cropId;
        const validCropType = CROP_TYPES.includes(cropType) ? cropType : 'wheat';
        const spriteStage = mature ? 4 : growthStage;
        const path = `assets/Crops/${validCropType}_${String(spriteStage).padStart(2, '0')}.png`;
        const image = getImage(path);
        if (image) {
          const scale = Math.min(3, Math.floor((tileSize - 8) / Math.max(image.naturalWidth, image.naturalHeight)));
          const width = Math.max(1, Math.round(image.naturalWidth * scale));
          const height = Math.max(1, Math.round(image.naturalHeight * scale));
          ctx.drawImage(
            image,
            Math.round(x + (tileSize - width) / 2),
            Math.round(y + (tileSize - height) / 2),
            width,
            height
          );
        }
      }
      ctx.shadowBlur = 0;
    }
    ctx.restore();
    return true;
  }

  function drawSunnysideSunflower(ctx, obj, x, y, tileSize) {
    const path = 'assets/Crops/sunflower_05.png';
    const image = getImage(path);
    if (!image) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const isNft = Boolean(obj.isNft);
    ctx.shadowColor = isNft ? '#c084fc' : '#facc15';
    ctx.shadowBlur = isNft ? 16 : 9;
    const scale = Math.min(44 / image.naturalWidth, 44 / image.naturalHeight);
    const width = Math.round(image.naturalWidth * scale);
    const height = Math.round(image.naturalHeight * scale);
    ctx.drawImage(
      image,
      Math.round(x + (tileSize - width) / 2),
      Math.round(y + (tileSize - height) / 2),
      width,
      height
    );
    ctx.shadowBlur = 0;
    if (isNft) {
      ctx.strokeStyle = 'rgba(192,132,252,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + tileSize / 2, y + tileSize / 2, 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return true;
  }

  function drawSunnysideTree(ctx, obj, x, y, tileSize) {
    const depleted = obj.hp <= 0;
    const width = Math.round(tileSize * 1.67 * 1.15);
    const height = Math.round(tileSize * 1.92 * 1.15);
    const drawX = Math.round(x + (tileSize - width) / 2);
    const drawY = Math.round(y + tileSize - 4 - height);
    // Balanceo suave: solo con el árbol en pie; se desfasa por columna con obj.tx.
    const sway = depleted ? 0 : Math.round(Math.sin(Date.now() / 700 + obj.tx) * 1.5);
    if (obj.tier === 4) {
      const forest = getImage('assets/spr_tileset_sunnysideworld_forest_32px.png');
      if (forest) {
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        if (depleted) {
          ctx.globalAlpha = 0.42;
          ctx.filter = 'grayscale(85%) brightness(0.75)';
        } else {
          ctx.shadowColor = '#c4b5fd';
          ctx.shadowBlur = 12;
        }
        ctx.drawImage(forest, 0, 0, 32, 32, drawX + sway, drawY, width, height);
        ctx.restore();
        return true;
      }
    }
    const tree = obj.tier >= 3 ? 'tree_02' : 'tree_01';
    const path = `assets/Plants/spr_deco_${tree}_strip4.png`;
    const image = getImage(path);
    if (!image) return false;
    const frames = 4;
    const frameWidth = image.naturalWidth / frames;
    const frame = Math.floor(Date.now() / 420) % frames;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (depleted) {
      ctx.globalAlpha = 0.42;
      ctx.filter = 'grayscale(85%) brightness(0.75)';
    } else if (obj.tier >= 3) {
      ctx.shadowColor = obj.tier === 4 ? '#c4b5fd' : '#facc15';
      ctx.shadowBlur = obj.tier === 4 ? 12 : 4;
    }
    ctx.drawImage(image, frame * frameWidth, 0, frameWidth, image.naturalHeight, drawX + sway, drawY, width, height);
    ctx.restore();
    return true;
  }

  // Nodo de mineral por Tier: T1 piedra, T2 hierro, T3 oro, T4 cristal solar.
  const ROCK_NODE_KIND_BY_TIER = { 1: 'stone', 2: 'iron', 3: 'gold', 4: 'crystal' };
  const ROCK_STAGE_NAMES = ['large', 'medium', 'small'];

  // Etapa visual según el daño acumulado: 0 = grande, 1 = mediano, 2 = pequeño.
  // Se reparte el daño en tercios (dmg * 3 / maxHp) para que cada golpe cambie la etapa
  // y los nodos de 3 HP también muestren las tres etapas.
  function getRockStageIndex(obj) {
    if (obj.hp <= 0) return 0;
    const maxHp = Math.max(1, obj.maxHp || obj.hp);
    const dmg = Math.max(0, maxHp - obj.hp);
    return Math.min(2, Math.floor((dmg * 3) / maxHp));
  }

  function drawSunnysideRock(ctx, obj, x, y, tileSize) {
    if (obj.hp < 0) return false;
    const kind = ROCK_NODE_KIND_BY_TIER[obj.tier];
    const stageName = ROCK_STAGE_NAMES[getRockStageIndex(obj)];
    const nodeImage = kind ? getImage(`assets/Mining/${kind}_${stageName}.png`) : null;
    const image = nodeImage || getImage('assets/Crops/rock.png');
    if (!image) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const depleted = obj.hp === 0;
    if (depleted) {
      ctx.globalAlpha = 0.42;
      ctx.filter = 'grayscale(85%) brightness(0.75)';
    } else if (obj.tier >= 3) {
      ctx.shadowColor = obj.tier === 4 ? '#22d3ee' : '#facc15';
      ctx.shadowBlur = obj.tier === 4 ? 12 : 6;
    }
    if (nodeImage) {
      // Escala entera 2x, anclado a la base del tile para que el nodo no "salte" entre etapas.
      // Agotado: se dibuja la etapa grande, opaca y desaturada.
      const w = nodeImage.naturalWidth * 2;
      const h = nodeImage.naturalHeight * 2;
      ctx.drawImage(nodeImage, Math.round(x + (tileSize - w) / 2), Math.round(y + tileSize - h + 2), w, h);
    } else {
      const size = Math.min(34, tileSize);
      ctx.drawImage(image, Math.round(x + (tileSize - size) / 2), Math.round(y + (tileSize - size) / 2), size, size);
    }
    ctx.restore();
    return true;
  }

  function drawSunnysideCabin(ctx, ox, oy, w, h) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(
      Math.round(ox + w / 2),
      Math.round(oy + h - 1),
      Math.round(w * 0.58),
      6,
      0, 0, Math.PI * 2
    );
    ctx.fill();

    const cabin = getImage(CABIN_IMAGE_PATH);
    if (cabin && cabinCropBounds) {
      const drawHeight = 178;
      const drawWidth = Math.round(drawHeight * (cabinCropBounds.width / cabinCropBounds.height) * 0.92);
      const drawX = Math.round(ox + w / 2 - drawWidth / 2);
      const drawY = Math.round(oy + h - drawHeight);
      ctx.drawImage(
        cabin,
        cabinCropBounds.x, cabinCropBounds.y, cabinCropBounds.width, cabinCropBounds.height,
        drawX, drawY, drawWidth, drawHeight
      );

      const chimneyX = Math.round(drawX + drawWidth * 0.82);
      const now = Date.now();
      const baseAlpha = ctx.globalAlpha;
      for (let i = 0; i < 3; i++) {
        const rise = Math.round((now / 320 + i * 8) % 25);
        const drift = Math.round(Math.sin(now / 450 + i * 1.7) * 2);
        const size = i === 1 ? 4 : 3;
        const smokeX = Math.round(chimneyX + drift + i);
        const smokeY = Math.round(drawY - rise - 3 - i * 2);
        ctx.globalAlpha = baseAlpha * Math.max(0.18, 0.62 - rise / 48);
        ctx.fillStyle = i === 0 ? '#e5e7eb' : '#cbd5e1';
        ctx.fillRect(smokeX, smokeY, size, 2);
        ctx.fillRect(smokeX + 1, smokeY - 2, Math.max(2, size - 1), 2);
      }
    }
    ctx.restore();
    return true;
  }

  // Cocina Campestre: sprite real recortado de assets/kitchen.png (el lienzo trae margenes blancos).
  const KITCHEN_IMAGE_PATH = 'assets/kitchen.png';
  const KITCHEN_CROP_BOUNDS = { x: 481, y: 180, width: 414, height: 368 };
  const KITCHEN_DRAW_WIDTH = 96; // 2 cuadros de 48 px
  const KITCHEN_POT_CROP = { x: 109, y: 60 }; // boca de la olla dentro del recorte

  // Dibuja la cocina anclada a la base de su area (footW x footH cuadros). Devuelve false si aun no carga.
  function drawKitchenSprite(ctx, x, y, footW, footH, tileSize) {
    const image = getImage(KITCHEN_IMAGE_PATH);
    if (!image) return false;
    const b = KITCHEN_CROP_BOUNDS;
    const drawW = KITCHEN_DRAW_WIDTH;
    const drawH = Math.round(drawW * b.height / b.width);
    const footCenterX = x + (footW * tileSize) / 2;
    const footBottom = y + footH * tileSize;
    const dx = Math.round(footCenterX - drawW / 2);
    const dy = Math.round(footBottom - drawH);
    const potX = dx + KITCHEN_POT_CROP.x * (drawW / b.width);
    const potY = dy + KITCHEN_POT_CROP.y * (drawH / b.height);
    const now = Date.now();

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(25, 16, 12, 0.35)';
    ctx.beginPath();
    ctx.ellipse(footCenterX, footBottom - 3, drawW * 0.42, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(image, b.x, b.y, b.width, b.height, dx, dy, drawW, drawH);
    // Humo animado: pixeles claros que suben desde la olla y se desvanecen.
    for (let i = 0; i < 3; i++) {
      const phase = ((now / 1100) + i / 3) % 1;
      const px = potX + Math.sin(now / 450 + i * 2) * 2;
      const py = potY - 2 - phase * 14;
      ctx.fillStyle = `rgba(235, 235, 235, ${(1 - phase) * 0.55})`;
      ctx.fillRect(Math.round(px), Math.round(py), 3, 3);
    }
    ctx.restore();
    return true;
  }

  // Estacion dentro de la cabaña: sprite real si existe, o un bloque con icono de respaldo.
  function drawCabinStation(ctx, obj, tileSize) {
    const x = Math.round(obj.tx * tileSize);
    const y = Math.round(obj.ty * tileSize);
    const w = obj.w || 1, h = obj.h || 1;
    if (obj.stationId === 'kitchen' && drawKitchenSprite(ctx, x, y, w, h, tileSize)) return;
    if (obj.stationId === 'bakery' && drawBakerySprite(ctx, x, y, w, h, tileSize, obj.litUntil > Date.now())) return;
    const working = typeof isStationActive === 'function' && isStationActive(obj);
    if (obj.stationId === 'workbench' && drawWorkbenchSprite(ctx, x, y, w, h, tileSize, working)) return;
    if (obj.stationId === 'smithy' && drawSmithySprite(ctx, x, y, w, h, tileSize, working)) return;
    ctx.fillStyle = '#451a03';
    ctx.fillRect(x + 3, y + 6, w * tileSize - 6, h * tileSize - 10);
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 3, y + 6, w * tileSize - 6, h * tileSize - 10);
    ctx.font = '22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fff';
    const icons = { kitchen: '🍳', bakery: '🥐' };
    ctx.fillText(icons[obj.stationId] || '🔧', x + (w * tileSize) / 2, y + h * tileSize - 12);
  }

  // Horno de Panadería: assets/bakery.png trae dos hornos lado a lado (izquierda apagado, derecha encendido).
  const BAKERY_IMAGE_PATH = 'assets/bakery.png';
  const BAKERY_CROP_Y = 123;
  const BAKERY_CROP_HEIGHT = 425;
  const BAKERY_CROP_OFF = { x: 189, width: 471 };  // mitad izquierda: horno apagado
  const BAKERY_CROP_ON = { x: 744, width: 472 };   // mitad derecha: horno encendido
  const BAKERY_DRAW_WIDTH = 96;                    // 2 cuadros de 48 px

  // Dibuja el horno anclado a la base de su area (footW x footH cuadros). Devuelve false si aun no carga.
  function drawBakerySprite(ctx, x, y, footW, footH, tileSize, lit) {
    const image = getImage(BAKERY_IMAGE_PATH);
    if (!image) return false;
    const src = lit ? BAKERY_CROP_ON : BAKERY_CROP_OFF;
    const scale = BAKERY_DRAW_WIDTH / BAKERY_CROP_OFF.width;
    const drawW = Math.round(src.width * scale);
    const drawH = Math.round(BAKERY_CROP_HEIGHT * scale);
    const footCenterX = x + (footW * tileSize) / 2;
    const footBottom = y + footH * tileSize;
    const dx = Math.round(footCenterX - drawW / 2);
    const dy = Math.round(footBottom - drawH);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(25, 16, 12, 0.35)';
    ctx.beginPath();
    ctx.ellipse(footCenterX, footBottom - 3, BAKERY_DRAW_WIDTH * 0.42, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(image, src.x, BAKERY_CROP_Y, src.width, BAKERY_CROP_HEIGHT, dx, dy, drawW, drawH);
    ctx.restore();
    return true;
  }

  // Talleres animados: hojas horizontales de cuadros (mesa de carpinteria 2 cuadros, yunque 4 cuadros).
  const WORKBENCH_IMAGE_PATH = 'assets/workbench.png';
  const WORKBENCH_CROP = { x0: 90, stride: 728, y: 80, width: 571, height: 531 };
  const SMITHY_IMAGE_PATH = 'assets/smithy.png';
  const SMITHY_CROP = { x0: 0, stride: 344, y: 219, width: 344, height: 330 };
  const STATION_DRAW_WIDTH = 96; // 2 cuadros de 48 px

  // Dibuja un cuadro de estacion anclado a la base de su area (footW x footH cuadros).
  function drawStationFrame(ctx, image, sx, sy, sw, sh, scale, x, y, footW, footH, tileSize) {
    const drawW = Math.round(sw * scale);
    const drawH = Math.round(sh * scale);
    const footCenterX = x + (footW * tileSize) / 2;
    const footBottom = y + footH * tileSize;
    const dx = Math.round(footCenterX - drawW / 2);
    const dy = Math.round(footBottom - drawH);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(25, 16, 12, 0.35)';
    ctx.beginPath();
    ctx.ellipse(footCenterX, footBottom - 3, STATION_DRAW_WIDTH * 0.42, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.drawImage(image, sx, sy, sw, sh, dx, dy, drawW, drawH);
    ctx.restore();
  }

  // Mesa de carpinteria: cuadro 0 en reposo; alterna 0 y 1 mientras trabaja.
  function drawWorkbenchSprite(ctx, x, y, footW, footH, tileSize, active) {
    const image = getImage(WORKBENCH_IMAGE_PATH);
    if (!image) return false;
    const c = WORKBENCH_CROP;
    const frame = active ? Math.floor(Date.now() / 220) % 2 : 0;
    const scale = STATION_DRAW_WIDTH / c.width;
    drawStationFrame(ctx, image, c.x0 + frame * c.stride, c.y, c.width, c.height, scale, x, y, footW, footH, tileSize);
    return true;
  }

  // Yunque: cuadro 0 en reposo; cicla 1, 2, 3 mientras trabaja.
  function drawSmithySprite(ctx, x, y, footW, footH, tileSize, active) {
    const image = getImage(SMITHY_IMAGE_PATH);
    if (!image) return false;
    const c = SMITHY_CROP;
    const frame = active ? 1 + (Math.floor(Date.now() / 180) % 3) : 0;
    const scale = STATION_DRAW_WIDTH / c.width;
    drawStationFrame(ctx, image, c.x0 + frame * c.stride, c.y, c.width, c.height, scale, x, y, footW, footH, tileSize);
    return true;
  }

  function drawCabinObjects(ctx, cabinObjects, tileSize) {
    for (const chest of cabinObjects || []) {
      if (chest.type === 'station') {
        drawCabinStation(ctx, chest, tileSize);
        continue;
      }
      const x = Math.round(chest.tx * tileSize);
      const y = Math.round(chest.ty * tileSize);
      ctx.fillStyle = 'rgba(25, 16, 12, 0.35)';
      ctx.fillRect(x + 5, y + 34, tileSize - 10, 7);
      ctx.fillStyle = '#44291d';
      ctx.fillRect(x + 5, y + 17, tileSize - 10, 21);
      ctx.fillStyle = '#8c5828';
      ctx.fillRect(x + 7, y + 18, tileSize - 14, 17);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x + 9, y + 20, tileSize - 18, 3);
      ctx.fillRect(x + 8, y + 32, tileSize - 16, 3);
      ctx.fillStyle = '#eab308';
      ctx.fillRect(x + 21, y + 25, 6, 6);
      ctx.fillStyle = '#7c4a24';
      ctx.fillRect(x + 23, y + 26, 2, 4);
    }
    // Resaltado del mueble seleccionado en modo diseño de la cabaña.
    const selected = window.cabinSelectedObj;
    if (selected && (cabinObjects || []).includes(selected)) {
      const sx = Math.round(selected.tx * tileSize), sy = Math.round(selected.ty * tileSize);
      ctx.save();
      ctx.strokeStyle = '#10b981';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(sx + 1, sy + 1, (selected.w || 1) * tileSize - 2, (selected.h || 1) * tileSize - 2);
      ctx.restore();
    }
  }

  function drawCabinPlayer(ctx, player) {
    const cabinPlayer = {
      ...player,
      x: Math.round(player.x),
      y: Math.round(player.y)
    };
    if (!drawSunnysidePlayer(ctx, cabinPlayer, {
      hairStyle: player.hairStyle || 'bowlhair',
      title: player.title || ''
    })) {
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(cabinPlayer.x - 8, cabinPlayer.y - 20, 16, 20);
      ctx.fillStyle = '#f1c27d';
      ctx.fillRect(cabinPlayer.x - 6, cabinPlayer.y - 30, 12, 12);
    }
  }

  function getCabinCanvasSize(ctx, tileSize) {
    return {
      width: tileSize * 18,
      height: tileSize * 11,
      canvasWidth: ctx.canvas?.width || window.innerWidth || 1280,
      canvasHeight: ctx.canvas?.height || window.innerHeight || 720
    };
  }

  function drawCabinInterior(ctx, player, cabinObjects, tileSize = 48) {
    const { width: roomWidth, height: roomHeight, canvasWidth, canvasHeight } =
      getCabinCanvasSize(ctx, tileSize);
    const roomX = Math.round((canvasWidth - roomWidth) / 2);
    const roomY = Math.round((canvasHeight - roomHeight) / 2);
    const distanceToDoor = Math.hypot(player.x / tileSize - 9, player.y / tileSize - 10);
    const imagePath = distanceToDoor < 2
      ? 'assets/cabin_interior_open.jpeg'
      : 'assets/cabin_interior_closed.jpeg';
    const image = getImage(imagePath);

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#2c1715';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.translate(roomX, roomY);
    if (image) {
      ctx.drawImage(image, 0, 0, roomWidth, roomHeight);
    } else {
      ctx.fillStyle = '#75452e';
      ctx.fillRect(0, 0, roomWidth, roomHeight);
      ctx.fillStyle = '#bd7640';
      ctx.fillRect(tileSize, tileSize * 3, tileSize * 16, tileSize * 7);
      ctx.fillStyle = '#583021';
      ctx.fillRect(tileSize, tileSize, tileSize * 16, tileSize * 2);
      for (let y = tileSize * 4; y < tileSize * 10; y += 12) {
        ctx.fillStyle = y % 24 ? '#ad6940' : '#c27b47';
        ctx.fillRect(tileSize * 1.5, y, tileSize * 15, 10);
      }
    }

    drawCabinObjects(ctx, cabinObjects, tileSize);
    drawCabinPlayer(ctx, player);
    ctx.restore();
    return true;
  }

  function drawCabinSecondFloor(ctx, player, floor2Objects, tileSize = 48) {
    const { width: roomWidth, height: roomHeight, canvasWidth, canvasHeight } =
      getCabinCanvasSize(ctx, tileSize);
    const roomX = Math.round((canvasWidth - roomWidth) / 2);
    const roomY = Math.round((canvasHeight - roomHeight) / 2);
    const image = getImage('assets/cabin_second_floor.jpeg');

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = '#2c1715';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    ctx.translate(roomX, roomY);
    if (image) {
      ctx.drawImage(image, 0, 0, roomWidth, roomHeight);
    } else {
      ctx.fillStyle = '#75452e';
      ctx.fillRect(0, 0, roomWidth, roomHeight);
      ctx.fillStyle = '#bd7640';
      ctx.fillRect(tileSize, tileSize * 3, tileSize * 16, tileSize * 7);
    }
    drawCabinObjects(ctx, floor2Objects, tileSize);
    drawCabinPlayer(ctx, player);
    ctx.restore();
    return true;
  }

  function drawSunnysideAnimal(ctx, animal, frame = Math.floor(Date.now() / 220) % 4) {
    const kind = animal.type === 'chicken' ? 'chicken_01' : animal.type;
    if (!['chicken_01', 'cow'].includes(kind)) return false;
    const path = `assets/Animals/spr_deco_${kind}_strip4.png`;
    const image = getImage(path);
    if (!image || image.naturalWidth % 4 !== 0) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (animal.dir === 'left') {
      ctx.translate(animal.x, animal.y);
      ctx.scale(-1, 1);
      drawStrip(ctx, path, 4, frame, -24, -24, 48, 48);
    } else {
      drawStrip(ctx, path, 4, frame, animal.x - 24, animal.y - 24, 48, 48);
    }
    ctx.restore();
    return true;
  }

  function drawSunVilleTerrain(
    ctx, tileSize = 48, camX = 0, camY = 0,
    viewW = window.innerWidth || 1280, viewH = window.innerHeight || 720
  ) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    if (!atlas) return false;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (!drawTiledIslandTerrain(
      ctx,
      (tx, ty) => tx >= 2 && tx <= 57 && ty >= 2 && ty <= 43,
      camX,
      camY,
      viewW,
      viewH,
      { grass: '#67b85a' }
    )) {
      ctx.restore();
      return false;
    }

    const paths = new Set();
    const addPath = (tx, ty) => paths.add(`${tx},${ty}`);
    const addPathRect = (left, top, right, bottom) => {
      for (let ty = top; ty <= bottom; ty++) {
        for (let tx = left; tx <= right; tx++) addPath(tx, ty);
      }
    };
    addPathRect(20, 17, 39, 26);
    addPathRect(8, 14, 51, 16);
    addPathRect(8, 28, 51, 30);
    for (const tx of [10, 29, 48]) {
      addPathRect(tx, 10, tx, 14);
      addPathRect(tx, 30, tx, 36);
    }
    addPathRect(18, 16, 19, 28);
    addPathRect(40, 16, 41, 28);
    addPathRect(28, 35, 30, 41);

    for (const key of paths) {
      const [tx, ty] = key.split(',').map(Number);
      const x = tx * tileSize;
      const y = ty * tileSize;
      ctx.drawImage(atlas, 48, 16, 16, 16, x, y, tileSize, tileSize);
      ctx.fillStyle = 'rgba(94, 68, 46, 0.22)';
      ctx.fillRect(x + 7, y + 15, 17, 2);
      ctx.fillRect(x + 29, y + 31, 12, 2);
      ctx.fillStyle = 'rgba(255, 222, 165, 0.4)';
      ctx.fillRect(x + 9, y + 12, 13, 1);
      ctx.fillRect(x + 31, y + 28, 8, 1);
    }

    for (const [tx, ty] of [[4, 21], [7, 24], [52, 24], [55, 21]]) {
      const tree = { hp: 1, tier: 1 };
      if (!drawSunnysideTree(ctx, tree, tx * tileSize, ty * tileSize, tileSize)) {
        const x = tx * tileSize;
        const y = ty * tileSize;
        ctx.fillStyle = '#70462f';
        ctx.fillRect(x + 19, y + 22, 10, 25);
        ctx.fillStyle = '#3b8753';
        ctx.fillRect(x + 5, y + 5, 38, 22);
        ctx.fillRect(x + 10, y, 28, 29);
        ctx.fillStyle = '#58a760';
        ctx.fillRect(x + 14, y + 5, 10, 6);
      }
    }
    for (const [tx, ty] of [[5, 19], [6, 26], [53, 19], [54, 26]]) {
      const x = tx * tileSize + 12;
      const y = ty * tileSize + 14;
      ctx.fillStyle = '#f2d578';
      ctx.fillRect(x, y, 5, 5);
      ctx.fillStyle = '#e5858a';
      ctx.fillRect(x + 6, y + 8, 5, 5);
      ctx.fillStyle = '#4f9a52';
      ctx.fillRect(x + 2, y + 5, 2, 5);
      ctx.fillRect(x + 8, y + 12, 2, 5);
    }

    for (const [tx, ty] of [[21, 18], [38, 18], [21, 25], [38, 25], [16, 14], [43, 14], [16, 30], [43, 30]]) {
      const centerX = Math.round(tx * tileSize + tileSize / 2);
      const baseY = Math.round(ty * tileSize + tileSize - 2);
      const x = centerX - 13;
      const y = baseY - 74;

      ctx.save();
      ctx.fillStyle = 'rgba(25, 32, 35, 0.28)';
      ctx.fillRect(centerX - 12, baseY - 1, 24, 4);
      ctx.fillStyle = '#202b30';
      ctx.fillRect(centerX - 9, baseY - 7, 18, 5);
      ctx.fillRect(centerX - 5, baseY - 67, 10, 61);
      ctx.fillStyle = '#39474a';
      ctx.fillRect(centerX - 2, baseY - 64, 2, 54);
      ctx.fillRect(centerX - 12, baseY - 72, 24, 4);
      ctx.fillRect(centerX - 13, baseY - 69, 26, 3);

      ctx.fillStyle = '#4a3b2c';
      ctx.fillRect(centerX - 12, y + 5, 24, 26);
      ctx.fillStyle = '#c28a36';
      ctx.fillRect(centerX - 9, y + 2, 18, 4);
      ctx.fillRect(centerX - 13, y + 5, 26, 3);
      ctx.fillRect(centerX - 13, y + 29, 26, 4);
      ctx.fillStyle = '#f1c15e';
      ctx.fillRect(centerX - 7, y + 8, 14, 18);
      ctx.fillStyle = '#ffe8a0';
      ctx.fillRect(centerX - 5, y + 10, 5, 12);
      ctx.fillStyle = '#9b6a2e';
      ctx.fillRect(centerX - 1, y + 9, 2, 16);
      ctx.fillRect(centerX - 10, y + 14, 20, 2);
      ctx.fillStyle = '#2c3538';
      ctx.fillRect(centerX - 13, y + 2, 26, 3);
      ctx.fillRect(centerX - 5, y - 1, 10, 3);
      ctx.fillRect(centerX - 2, y - 4, 4, 3);
      ctx.fillStyle = '#efc86c';
      ctx.fillRect(centerX - 3, y + 33, 6, 4);
      ctx.restore();
    }

    for (const [tx, ty] of [[23, 18], [36, 25]]) {
      const x = Math.round(tx * tileSize + tileSize / 2 - 48);
      const y = Math.round(ty * tileSize + 4);
      ctx.save();
      ctx.fillStyle = 'rgba(25, 32, 35, 0.3)';
      ctx.beginPath();
      ctx.ellipse(x + 48, y + 42, 48, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#322d28';
      ctx.fillRect(x + 8, y + 5, 80, 18);
      ctx.fillRect(x, y + 10, 8, 16);
      ctx.fillRect(x + 88, y + 10, 8, 16);
      ctx.fillStyle = '#8c5828';
      ctx.fillRect(x + 8, y + 8, 80, 12);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x + 14, y + 9, 68, 3);
      ctx.fillStyle = '#633c25';
      ctx.fillRect(x + 2, y + 25, 92, 5);
      ctx.fillStyle = '#8c5828';
      ctx.fillRect(x + 2, y + 26, 92, 7);
      ctx.fillStyle = '#b45309';
      ctx.fillRect(x + 11, y + 27, 74, 2);
      ctx.fillStyle = '#372f29';
      ctx.fillRect(x + 14, y + 33, 7, 10);
      ctx.fillRect(x + 75, y + 33, 7, 10);
      ctx.fillStyle = '#62503d';
      ctx.fillRect(x + 15, y + 34, 3, 7);
      ctx.fillRect(x + 76, y + 34, 3, 7);
      ctx.fillStyle = '#d08a45';
      ctx.fillRect(x + 22, y + 28, 1, 3);
      ctx.fillRect(x + 48, y + 28, 1, 3);
      ctx.fillRect(x + 74, y + 28, 1, 3);
      ctx.restore();
    }

    const centerX = Math.round(29.5 * tileSize);
    const centerY = Math.round(21.5 * tileSize);
    const drawOctagon = (x, y, width, height, cut, fill, stroke) => {
      const left = Math.round(x);
      const top = Math.round(y);
      const right = left + Math.round(width);
      const bottom = top + Math.round(height);
      const corner = Math.round(cut);
      ctx.beginPath();
      ctx.moveTo(left + corner, top);
      ctx.lineTo(right - corner, top);
      ctx.lineTo(right, top + corner);
      ctx.lineTo(right, bottom - corner);
      ctx.lineTo(right - corner, bottom);
      ctx.lineTo(left + corner, bottom);
      ctx.lineTo(left, bottom - corner);
      ctx.lineTo(left, top + corner);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      if (stroke) {
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    };

    ctx.save();
    ctx.fillStyle = 'rgba(19, 30, 36, 0.36)';
    ctx.beginPath();
    ctx.ellipse(centerX, centerY + 63, 76, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    drawOctagon(centerX - 72, centerY - 26, 144, 104, 13, '#454a4b', '#252b2d');
    drawOctagon(centerX - 67, centerY - 28, 134, 92, 12, '#a69a82', '#ded1b2');
    drawOctagon(centerX - 59, centerY - 20, 118, 76, 11, '#6d6659', '#514a40');
    drawOctagon(centerX - 51, centerY - 14, 102, 62, 10, '#347b96', '#244f64');
    drawOctagon(centerX - 45, centerY - 9, 90, 51, 9, '#46abc0', null);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(centerX - 45, centerY);
    ctx.lineTo(centerX - 36, centerY - 9);
    ctx.lineTo(centerX + 36, centerY - 9);
    ctx.lineTo(centerX + 45, centerY);
    ctx.lineTo(centerX + 45, centerY + 33);
    ctx.lineTo(centerX + 36, centerY + 42);
    ctx.lineTo(centerX - 36, centerY + 42);
    ctx.lineTo(centerX - 45, centerY + 33);
    ctx.closePath();
    ctx.clip();
    const wave = Math.round(Math.sin(Date.now() / 400) * 3);
    ctx.fillStyle = '#47b8d0';
    ctx.fillRect(centerX - 46, centerY - 3 + wave, 92, 52);
    ctx.fillStyle = '#8be5e8';
    ctx.fillRect(centerX - 36, centerY + 3 + wave, 19, 3);
    ctx.fillRect(centerX + 14, centerY + 18 + wave, 21, 3);
    ctx.fillStyle = '#d9ffff';
    ctx.fillRect(centerX - 7, centerY + 11 + wave, 14, 2);
    ctx.fillRect(centerX - 27, centerY + 31 - wave, 12, 2);
    ctx.restore();

    ctx.fillStyle = '#766b5a';
    ctx.fillRect(centerX - 21, centerY - 47, 42, 5);
    ctx.fillStyle = '#c8b99a';
    ctx.fillRect(centerX - 27, centerY - 53, 54, 7);
    ctx.fillStyle = '#716757';
    ctx.fillRect(centerX - 19, centerY - 48, 38, 36);
    ctx.fillStyle = '#d0c2a2';
    ctx.fillRect(centerX - 16, centerY - 46, 5, 31);
    ctx.fillRect(centerX + 11, centerY - 46, 5, 31);
    ctx.fillStyle = '#877c68';
    ctx.fillRect(centerX - 24, centerY - 17, 48, 6);
    ctx.fillStyle = '#e0d1b0';
    ctx.fillRect(centerX - 29, centerY - 12, 58, 8);
    ctx.fillStyle = '#3a8ba6';
    ctx.fillRect(centerX - 3, centerY - 61, 6, 46);
    ctx.fillStyle = '#a4f3f4';
    ctx.fillRect(centerX - 1, centerY - 57, 2, 38);
    ctx.fillStyle = '#e6d8b8';
    ctx.fillRect(centerX - 9, centerY - 62, 18, 5);
    ctx.fillRect(centerX - 15, centerY - 66, 30, 5);
    ctx.fillStyle = '#4d8ea5';
    ctx.fillRect(centerX - 20, centerY - 2, 40, 3);
    ctx.fillStyle = '#d4c5a5';
    ctx.fillRect(centerX - 25, centerY + 1, 50, 5);
    ctx.fillStyle = '#49443d';
    ctx.fillRect(centerX - 52, centerY + 51, 104, 4);
    ctx.restore();

    const dockX = 27 * tileSize;
    const dockY = 42 * tileSize;
    ctx.fillStyle = '#533b2a';
    ctx.fillRect(dockX, dockY, 5 * tileSize, 3 * tileSize);
    ctx.fillStyle = '#a36e43';
    ctx.fillRect(dockX + 4, dockY + 4, 5 * tileSize - 8, 3 * tileSize - 8);
    for (let plankY = dockY + 10; plankY < dockY + 3 * tileSize - 4; plankY += 12) {
      ctx.fillStyle = '#70492f';
      ctx.fillRect(dockX + 5, plankY, 5 * tileSize - 10, 2);
    }
    ctx.fillStyle = '#513b2b';
    for (const tx of [27, 31]) {
      ctx.fillRect(tx * tileSize + 4, dockY + 8, 6, 3 * tileSize - 12);
    }
    ctx.fillStyle = '#fff7df';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('⛵ Volver a La Land', 29.5 * tileSize, dockY + tileSize);
    ctx.restore();
    return true;
  }

  function drawSunVilleBuilding(ctx, building, tileSize = 48) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    const image = getImage(`assets/buildings/${building.id}.png`);
    const x = building.x * tileSize;
    const y = building.y * tileSize;
    const width = building.w * tileSize;
    const height = building.h * tileSize;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(28, 30, 30, 0.3)';
    ctx.fillRect(x + 10, y + height - 4, width - 20, 8);
    if (image) {
      const fitScale = Math.min(width / image.naturalWidth, (height + 24) / image.naturalHeight);
      const scale = fitScale >= 1 ? Math.floor(fitScale) : fitScale;
      const drawWidth = image.naturalWidth * scale;
      const drawHeight = image.naturalHeight * scale;
      ctx.drawImage(image, Math.round(x + (width - drawWidth) / 2), Math.round(y + height - drawHeight), drawWidth, drawHeight);
    } else {
      const wallX = x + 12;
      const wallY = y + 35;
      const wallWidth = width - 24;
      const wallHeight = height - 35;
      ctx.fillStyle = '#573722';
      ctx.fillRect(wallX - 3, wallY - 3, wallWidth + 6, wallHeight + 3);
      ctx.fillStyle = building.id === 'bank' || building.id === 'guild' ? '#b9aa89' : '#b97943';
      ctx.fillRect(wallX, wallY, wallWidth, wallHeight);

      if (atlas) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(wallX, wallY, wallWidth, wallHeight);
        ctx.clip();
        for (let ty = wallY; ty < wallY + wallHeight; ty += 48) {
          for (let tx = wallX; tx < wallX + wallWidth; tx += 48) {
            ctx.drawImage(atlas, 0, 176, 16, 16, tx, ty, 48, 48);
          }
        }
        ctx.restore();
      }
      for (let plankY = wallY + 8; plankY < y + height - 4; plankY += 12) {
        ctx.fillStyle = 'rgba(73, 45, 30, 0.45)';
        ctx.fillRect(wallX + 2, plankY, wallWidth - 4, 2);
        ctx.fillStyle = 'rgba(245, 204, 139, 0.45)';
        ctx.fillRect(wallX + 4, plankY + 3, wallWidth - 8, 1);
      }

      const roofBase = y + 38;
      const roofCenter = x + width / 2;
      const roofHalfWidth = width / 2 - 7;
      const roofRows = 10;
      for (let row = 0; row < roofRows; row++) {
        const halfWidth = Math.max(12, Math.round(roofHalfWidth * row / (roofRows - 1)));
        const rowY = y - 2 + row * 4;
        ctx.fillStyle = row % 2 === 0 ? building.color : '#75402f';
        ctx.fillRect(roofCenter - halfWidth, rowY, halfWidth * 2, 4);
        ctx.fillStyle = 'rgba(255, 223, 154, 0.55)';
        ctx.fillRect(roofCenter - halfWidth + 4, rowY + 1, Math.max(1, halfWidth * 2 - 8), 1);
      }
      ctx.fillStyle = '#513024';
      ctx.fillRect(x + 5, roofBase - 3, width - 10, 6);
      ctx.fillStyle = '#e5c783';
      ctx.fillRect(roofCenter - 3, roofBase - 7, 6, 7);

      const windowY = wallY + 34;
      for (const windowX of [wallX + 14, wallX + wallWidth - 38]) {
        ctx.fillStyle = '#513724';
        ctx.fillRect(windowX - 3, windowY - 3, 28, 29);
        ctx.fillStyle = '#7cc5d1';
        ctx.fillRect(windowX, windowY, 22, 23);
        ctx.fillStyle = '#f4d89b';
        ctx.fillRect(windowX + 10, windowY, 3, 23);
        ctx.fillRect(windowX, windowY + 10, 22, 3);
        ctx.fillStyle = 'rgba(255, 247, 185, 0.75)';
        ctx.fillRect(windowX + 3, windowY + 3, 4, 4);
      }
    }

    const doorX = building.doorX * tileSize + 8;
    const doorY = (building.doorY - 1) * tileSize + 12;
    ctx.fillStyle = '#33251e';
    ctx.fillRect(doorX - 4, doorY - 4, 40, 42);
    ctx.fillStyle = '#86522f';
    ctx.fillRect(doorX, doorY, 32, 38);
    ctx.fillStyle = '#342720';
    ctx.fillRect(doorX + 5, doorY + 5, 22, 33);
    ctx.fillStyle = '#d5a35f';
    ctx.fillRect(doorX + 22, doorY + 21, 3, 3);

    const signX = x + 14;
    const signY = y + 42;
    ctx.fillStyle = '#4b3021';
    ctx.fillRect(signX, signY, width - 28, 24);
    ctx.fillStyle = '#a87340';
    ctx.fillRect(signX + 3, signY + 3, width - 34, 18);
    ctx.fillStyle = '#fff4d6';
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${building.icon} ${building.name}`, x + width / 2, signY + 16);
    ctx.restore();
    return true;
  }

  function drawSunVilleInterior(ctx, building, tileSize = 48) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    if (!atlas) return false;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const roomX = 8 * tileSize;
    const roomY = 5 * tileSize;
    const roomWidth = 10 * tileSize;
    const roomHeight = 8 * tileSize;
    ctx.fillStyle = '#3e281e';
    ctx.fillRect(roomX - 12, roomY - 12, roomWidth + 24, roomHeight + 24);
    ctx.fillStyle = '#c28a54';
    ctx.fillRect(roomX, roomY, roomWidth, roomHeight);
    ctx.fillStyle = '#85583b';
    ctx.fillRect(roomX, roomY, roomWidth, tileSize + 12);

    for (let plankY = roomY + tileSize + 12; plankY < roomY + roomHeight; plankY += 12) {
      ctx.fillStyle = plankY % 24 === 0 ? '#986541' : '#ad7749';
      ctx.fillRect(roomX + 2, plankY, roomWidth - 4, 10);
      ctx.fillStyle = 'rgba(63, 41, 28, 0.55)';
      ctx.fillRect(roomX + 2, plankY + 10, roomWidth - 4, 2);
      for (let seamX = roomX + (Math.floor(plankY / 12) % 2) * 24 + 24; seamX < roomX + roomWidth; seamX += 96) {
        ctx.fillStyle = 'rgba(76, 48, 31, 0.35)';
        ctx.fillRect(seamX, plankY, 2, 10);
      }
    }

    for (let wallX = roomX + 12; wallX < roomX + roomWidth - 12; wallX += 48) {
      ctx.fillStyle = '#d3a56e';
      ctx.fillRect(wallX, roomY + 5, 2, tileSize + 2);
      ctx.fillStyle = '#774a32';
      ctx.fillRect(wallX + 4, roomY + 16, 8, 3);
    }

    ctx.fillStyle = '#f2d89d';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${building.icon} Interior: ${building.name}`, 13 * tileSize, roomY + 25);

    const npcHair = {
      store: 'longhair',
      bank: 'mophair',
      pets: 'curlyhair',
      nft: 'spikeyhair',
      tavern: 'shorthair',
      guild: 'bowlhair'
    }[building.id] || 'bowlhair';
    const npc = {
      x: 13 * tileSize,
      y: 7 * tileSize + 9,
      dir: 'down',
      walkCycle: 0,
      actionAnim: 0
    };
    const hasNpcSprite = drawSunnysidePlayer(ctx, npc, { hairStyle: npcHair, moving: false });
    if (!hasNpcSprite) {
      ctx.fillStyle = '#9b5b39';
      ctx.fillRect(npc.x - 10, npc.y - 7, 20, 20);
      ctx.fillStyle = '#f2d39b';
      ctx.fillRect(npc.x - 8, npc.y - 25, 16, 16);
    }
    ctx.fillStyle = '#fff5da';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText(`${building.npc} (${building.role})`, 13 * tileSize, 6 * tileSize + 8);

    const counterX = 10 * tileSize;
    const counterY = 7 * tileSize + 6;
    const counterWidth = 6 * tileSize;
    ctx.fillStyle = '#4d3222';
    ctx.fillRect(counterX - 3, counterY + 5, counterWidth + 6, 34);
    ctx.fillStyle = '#88532f';
    ctx.fillRect(counterX, counterY + 7, counterWidth, 29);
    for (let seamX = counterX + 48; seamX < counterX + counterWidth; seamX += 48) {
      ctx.fillStyle = '#5c3927';
      ctx.fillRect(seamX, counterY + 8, 2, 27);
    }
    ctx.fillStyle = '#c08a4d';
    ctx.fillRect(counterX - 4, counterY, counterWidth + 8, 9);
    ctx.fillStyle = '#f0d19a';
    ctx.fillRect(counterX - 4, counterY, counterWidth + 8, 3);
    ctx.fillStyle = '#fff2d6';
    ctx.font = 'bold 12px sans-serif';
    ctx.fillText('💬 Haz CLIC en el Mostrador para comerciar', 13 * tileSize, counterY + 26);

    const rugX = 12 * tileSize;
    const rugY = 12 * tileSize;
    ctx.fillStyle = '#642323';
    ctx.fillRect(rugX - 2, rugY - 2, 2 * tileSize + 4, tileSize + 4);
    ctx.fillStyle = '#b93631';
    ctx.fillRect(rugX, rugY, 2 * tileSize, tileSize);
    ctx.fillStyle = '#e5b15e';
    ctx.fillRect(rugX + 6, rugY + 6, 2 * tileSize - 12, tileSize - 12);
    ctx.fillStyle = '#a52f2d';
    ctx.fillRect(rugX + 10, rugY + 10, 2 * tileSize - 20, tileSize - 20);
    ctx.fillStyle = '#fff3dc';
    ctx.font = 'bold 11px sans-serif';
    ctx.fillText('SALIR', 13 * tileSize, rugY + 28);
    ctx.restore();
    return true;
  }

  function drawAvatarPreview(canvas, hairStyle) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    const player = {
      x: canvas.width / 2,
      y: canvas.height - 22,
      dir: 'right',
      walkCycle: Date.now() / 100,
      actionAnim: 0
    };
    if (!drawSunnysidePlayer(ctx, player, { hairStyle, moving: true })) {
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(player.x - 10, player.y - 24, 20, 18);
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.arc(player.x, player.y - 31, 10, 0, Math.PI * 2);
      ctx.fill();
      if (hairStyle !== 'none') {
        ctx.fillStyle = '#7c2d12';
        ctx.beginPath();
        ctx.arc(player.x, player.y - 39, 9, Math.PI, 0);
        ctx.fill();
      }
    }
  }

  window.SUNNYSIDE_HAIR_STYLES = HAIR_STYLES;
  window.SUNNYSIDE_ASSET_COUNT = paths.length;
  // Un error dentro de un renderizador no debe interrumpir el resto de la escena:
  // se registra una vez, se restauran los estados del canvas y se usa el dibujo de respaldo.
  const loggedRenderErrors = new Set();
  const safeRenderer = (name, fn, fallbackValue) => (ctx, ...args) => {
    ctx.save();
    try {
      return fn(ctx, ...args);
    } catch (err) {
      if (!loggedRenderErrors.has(name)) {
        loggedRenderErrors.add(name);
        console.error(`[render] ${name} falló; se usa el respaldo.`, err);
      }
      return fallbackValue;
    } finally {
      ctx.restore();
    }
  };
  window.drawSunnysidePlayer = safeRenderer('drawSunnysidePlayer', drawSunnysidePlayer, false);
  window.drawSunnysideTerrain = drawSunnysideTerrain;
  window.drawIslandTerrain = drawIslandTerrain;
  window.drawSunnysidePlot = safeRenderer('drawSunnysidePlot', drawSunnysidePlot, false);
  window.drawSunnysideSunflower = drawSunnysideSunflower;
  window.drawSunnysideTree = safeRenderer('drawSunnysideTree', drawSunnysideTree, false);
  window.drawSunnysideRock = safeRenderer('drawSunnysideRock', drawSunnysideRock, false);
  window.drawSunnysideCabin = safeRenderer('drawSunnysideCabin', drawSunnysideCabin, false);
  window.drawCabinInterior = drawCabinInterior;
  window.drawCabinSecondFloor = drawCabinSecondFloor;
  window.drawKitchenSprite = drawKitchenSprite;
  window.drawBakerySprite = drawBakerySprite;
  window.drawWorkbenchSprite = drawWorkbenchSprite;
  window.drawSmithySprite = drawSmithySprite;
  window.drawSunnysideAnimal = drawSunnysideAnimal;
  window.drawSunVilleTerrain = drawSunVilleTerrain;
  window.drawSunVilleBuilding = drawSunVilleBuilding;
  window.drawSunVilleInterior = drawSunVilleInterior;
  window.drawAvatarPreview = drawAvatarPreview;
  // Con canvas "tainted" (file://) no se pueden leer píxeles del icono: se usa el emoji de respaldo.
  window.getPixelIconHtml = (itemKey, fallbackEmoji) => {
    try {
      return getPixelIconHtml(itemKey, fallbackEmoji);
    } catch (err) {
      return fallbackEmoji || '';
    }
  };
  if (typeof window.addEventListener === 'function') {
    window.addEventListener('load', () => {
      if (typeof window.updateHUD === 'function') window.updateHUD();
    }, { once: true });
  }
})();
