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
  const ANIMAL_TYPES = [
    'bird_01', 'chicken_01', 'cow', 'duck_01', 'pig_01', 'sheep_01'
  ];
  const PLANT_TYPES = [
    'mushroom_blue_01', 'mushroom_blue_02', 'mushroom_blue_03',
    'mushroom_red_01', 'tree_01', 'tree_02'
  ];
  const SUNVILLE_BUILDING_IDS = ['store', 'bank', 'pets', 'nft', 'tavern', 'guild'];
  const OPTIONAL_ASSETS = new Set([
    'assets/cabin.png',
    ...SUNVILLE_BUILDING_IDS.map(id => `assets/buildings/${id}.png`)
  ]);
  const paths = [
    'cabin.png',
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
      'assets/Crops/soil_00.png', 'assets/Crops/soil_01.png',
      'assets/Crops/soil_03.png', 'assets/Crops/soil_04.png',
      ...ANIMAL_TYPES.map(name => `assets/Animals/spr_deco_${name}_strip4.png`),
      'assets/Animals/spr_deco_blinking_strip12.png',
      ...PLANT_TYPES.map(name => `assets/Plants/spr_deco_${name}_strip4.png`)
    ]
  ].map(path => path.startsWith('assets/') ? path : `assets/${path}`);

  const images = new Map();
  for (const path of paths) {
    const image = new Image();
    images.set(path, image);
    image.onerror = () => {
      if (!OPTIONAL_ASSETS.has(path)) console.warn(`No se pudo cargar el sprite: ${path}`);
    };
    image.src = path;
  }

  function getImage(path) {
    const image = images.get(path);
    return image && image.complete && image.naturalWidth > 0 ? image : null;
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
    const animation = action === 'axe' || action === 'mining' || action === 'watering'
      ? ACTIONS.find(item => item.id === action)
      : ACTIONS.find(item => item.id === (moving ? 'walk' : 'idle'));
    const basePath = `assets/${animation.folder}/base_${animation.id}_strip${animation.frames}.png`;
    const base = getImage(basePath);
    if (!base) return false;

    const frame = action
      ? Math.min(animation.frames - 1, Math.floor((10 - player.actionAnim) * animation.frames / 10))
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
    drawStrip(ctx, basePath, animation.frames, frame, offsetX, offsetY, drawW, drawH);
    if (hairStyle !== 'none') {
      const hairPath = `assets/${animation.folder}/${hairStyle}_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, hairPath, animation.frames, frame, offsetX, offsetY, drawW, drawH);
    }
    if (action) {
      const toolPath = `assets/${animation.folder}/tools_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, toolPath, animation.frames, frame, offsetX, offsetY, drawW, drawH);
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

  function drawIslandTerrain(ctx, isTileLandFn, camX, camY, viewW, viewH, biomeColors = {}) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    if (!atlas) return false;

    const tileSize = 48;
    const startX = Math.floor(-camX / tileSize) - 1;
    const endX = Math.ceil((viewW - camX) / tileSize) + 1;
    const startY = Math.floor(-camY / tileSize) - 1;
    const endY = Math.ceil((viewH - camY) / tileSize) + 1;
    const cache = new Map();
    const isLand = (tx, ty) => {
      const key = `${tx},${ty}`;
      if (!cache.has(key)) cache.set(key, Boolean(isTileLandFn(tx, ty)));
      return cache.get(key);
    };

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = biomeColors.water || '#1689b5';
    ctx.fillRect(-camX, -camY, viewW, viewH);

    for (let ty = startY; ty <= endY; ty++) {
      for (let tx = startX; tx <= endX; tx++) {
        if (!isLand(tx, ty)) {
          ctx.drawImage(atlas, 64, 16, 16, 16, tx * tileSize, ty * tileSize, tileSize, tileSize);
        }
      }
    }

    const drawBeachCorner = (x, y, corner) => {
      const unit = tileSize / 3;
      ctx.save();
      ctx.beginPath();
      if (corner === 'nw') {
        ctx.moveTo(x, y); ctx.lineTo(x + unit * 2, y); ctx.lineTo(x, y + unit * 2);
      } else if (corner === 'ne') {
        ctx.moveTo(x + tileSize, y); ctx.lineTo(x + tileSize - unit * 2, y); ctx.lineTo(x + tileSize, y + unit * 2);
      } else if (corner === 'sw') {
        ctx.moveTo(x, y + tileSize); ctx.lineTo(x + unit * 2, y + tileSize); ctx.lineTo(x, y + tileSize - unit * 2);
      } else {
        ctx.moveTo(x + tileSize, y + tileSize); ctx.lineTo(x + tileSize - unit * 2, y + tileSize); ctx.lineTo(x + tileSize, y + tileSize - unit * 2);
      }
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(atlas, 112, 16, 16, 16, x, y, tileSize, tileSize);
      ctx.globalAlpha = 0.14;
      ctx.fillStyle = biomeColors.sand || '#e4d572';
      ctx.fillRect(x, y, tileSize, tileSize);
      ctx.restore();
    };
    const drawOceanCorner = (x, y, corner) => {
      const unit = tileSize / 3;
      ctx.save();
      ctx.beginPath();
      if (corner === 'nw') {
        ctx.moveTo(x, y); ctx.lineTo(x + unit * 2, y); ctx.lineTo(x, y + unit * 2);
      } else if (corner === 'ne') {
        ctx.moveTo(x + tileSize, y); ctx.lineTo(x + tileSize - unit * 2, y); ctx.lineTo(x + tileSize, y + unit * 2);
      } else if (corner === 'sw') {
        ctx.moveTo(x, y + tileSize); ctx.lineTo(x + unit * 2, y + tileSize); ctx.lineTo(x, y + tileSize - unit * 2);
      } else {
        ctx.moveTo(x + tileSize, y + tileSize); ctx.lineTo(x + tileSize - unit * 2, y + tileSize); ctx.lineTo(x + tileSize, y + tileSize - unit * 2);
      }
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(atlas, 64, 16, 16, 16, x, y, tileSize, tileSize);
      ctx.restore();
    };

    for (let ty = startY; ty <= endY; ty++) {
      for (let tx = startX; tx <= endX; tx++) {
        if (!isLand(tx, ty)) continue;
        const x = tx * tileSize;
        const y = ty * tileSize;
        const north = isLand(tx, ty - 1);
        const south = isLand(tx, ty + 1);
        const east = isLand(tx + 1, ty);
        const west = isLand(tx - 1, ty);
        const northwest = isLand(tx - 1, ty - 1);
        const northeast = isLand(tx + 1, ty - 1);
        const southwest = isLand(tx - 1, ty + 1);
        const southeast = isLand(tx + 1, ty + 1);
        const coastal = !north || !south || !east || !west;
        ctx.drawImage(atlas, coastal ? 112 : 16, 16, 16, 16, x, y, tileSize, tileSize);
        ctx.globalAlpha = 0.14;
        ctx.fillStyle = coastal ? (biomeColors.sand || '#e4d572') : (biomeColors.grass || '#67b85a');
        ctx.fillRect(x, y, tileSize, tileSize);
        ctx.globalAlpha = 1;
        if (!north && !west && !northwest) drawOceanCorner(x, y, 'nw');
        else if (!coastal && !northwest) drawBeachCorner(x, y, 'nw');
        if (!north && !east && !northeast) drawOceanCorner(x, y, 'ne');
        else if (!coastal && !northeast) drawBeachCorner(x, y, 'ne');
        if (!south && !west && !southwest) drawOceanCorner(x, y, 'sw');
        else if (!coastal && !southwest) drawBeachCorner(x, y, 'sw');
        if (!south && !east && !southeast) drawOceanCorner(x, y, 'se');
        else if (!coastal && !southeast) drawBeachCorner(x, y, 'se');
      }
    }

    for (let ty = startY; ty <= endY; ty++) {
      for (let tx = startX; tx <= endX; tx++) {
        if (isLand(tx, ty)) continue;
        let rotation = null;
        if (isLand(tx, ty - 1)) rotation = Math.PI;
        else if (isLand(tx + 1, ty)) rotation = -Math.PI / 2;
        else if (isLand(tx, ty + 1)) rotation = 0;
        else if (isLand(tx - 1, ty)) rotation = Math.PI / 2;
        if (rotation === null) continue;
        const waveFrame = Math.floor((Math.sin(Date.now() / 600 + (tx + ty) * 0.45) + 1) * 2) % 4;

        ctx.save();
        ctx.translate(tx * tileSize + tileSize / 2, ty * tileSize + tileSize / 2);
        ctx.rotate(rotation);
        ctx.drawImage(
          atlas, 480 + waveFrame * 16, 96, 16, 16,
          -tileSize / 2, -tileSize / 2, tileSize, tileSize
        );
        ctx.restore();
      }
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
    ctx.drawImage(soil, x, y + 6, tileSize, tileSize - 12);
    if (plot.state === 'planted' || plot.state === 'ready') {
      const crop = plot.cropId || 'wheat';
      const stage = plot.state === 'ready' ? 5 : Math.min(4, Math.floor(Math.max(0, growthProgress) * 5));
      const path = `assets/Crops/${crop}_${String(stage).padStart(2, '0')}.png`;
      const image = getImage(path);
      if (image) {
        const scale = Math.min(3, (tileSize - 8) / image.naturalWidth, (tileSize - 8) / image.naturalHeight);
        const width = Math.max(1, Math.floor(image.naturalWidth * scale));
        const height = Math.max(1, Math.floor(image.naturalHeight * scale));
        ctx.drawImage(image, x + Math.floor((tileSize - width) / 2), y + tileSize - height - 4, width, height);
      } else {
        ctx.restore();
        return false;
      }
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
    const scale = Math.min(3, (tileSize - 4) / image.naturalWidth, (tileSize - 4) / image.naturalHeight);
    const width = Math.floor(image.naturalWidth * scale);
    const height = Math.floor(image.naturalHeight * scale);
    ctx.drawImage(image, x + Math.floor((tileSize - width) / 2), y + tileSize - height - 2, width, height);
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

  function drawSunnysideStump(ctx, tier, x, y, tileSize) {
    const palettes = {
      1: {
        outline: '#452d1d', bark: '#765034', barkLight: '#a4774d', barkDark: '#553a27',
        face: '#c69a68', ring: '#8f6845', ringLight: '#e1c08e'
      },
      2: {
        outline: '#43291b', bark: '#704326', barkLight: '#ac7040', barkDark: '#50301e',
        face: '#d3a16b', ring: '#986139', ringLight: '#efd09a'
      },
      3: {
        outline: '#3e211f', bark: '#63312b', barkLight: '#a34c3b', barkDark: '#482321',
        face: '#bb7458', ring: '#824334', ringLight: '#e2a584'
      },
      4: {
        outline: '#302445', bark: '#51406f', barkLight: '#8268a5', barkDark: '#392b53',
        face: '#a792c9', ring: '#6f5a92', ringLight: '#ded0f4'
      }
    };
    const tierLevel = Math.max(1, Math.min(4, Math.floor(Number(tier) || 1)));
    const colors = palettes[tierLevel];
    const width = 34;
    const height = 26;
    const centerX = Math.round(x + tileSize / 2);
    const baseY = Math.round(y + tileSize - 4);
    const left = centerX - width / 2;
    const top = baseY - height;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = colors.outline;
    ctx.fillRect(left + 3, top + 8, 28, 16);
    ctx.fillRect(left, top + 12, 34, 8);
    ctx.fillRect(left + 2, top + 20, 30, 4);
    ctx.fillRect(left + 4, top + 24, 7, 2);
    ctx.fillRect(left + 23, top + 24, 7, 2);

    ctx.fillStyle = colors.bark;
    ctx.fillRect(left + 4, top + 9, 26, 14);
    ctx.fillRect(left + 1, top + 12, 32, 7);
    ctx.fillRect(left + 6, top + 22, 22, 2);
    ctx.fillRect(left + 1, top + 20, 6, 4);
    ctx.fillRect(left + 27, top + 20, 6, 4);
    ctx.fillStyle = colors.barkLight;
    ctx.fillRect(left + 5, top + 11, 4, 9);
    ctx.fillRect(left + 12, top + 12, 2, 8);
    ctx.fillRect(left + 25, top + 11, 3, 10);
    ctx.fillStyle = colors.barkDark;
    ctx.fillRect(left + 10, top + 11, 2, 10);
    ctx.fillRect(left + 20, top + 12, 2, 8);
    ctx.fillRect(left + 4, top + 21, 5, 3);
    ctx.fillRect(left + 26, top + 21, 5, 3);

    ctx.fillStyle = colors.outline;
    ctx.fillRect(left + 7, top, 20, 2);
    ctx.fillRect(left + 4, top + 2, 26, 2);
    ctx.fillRect(left + 2, top + 4, 30, 3);
    ctx.fillStyle = colors.face;
    ctx.fillRect(left + 7, top + 1, 20, 2);
    ctx.fillRect(left + 4, top + 3, 26, 2);
    ctx.fillRect(left + 3, top + 5, 28, 2);
    ctx.fillStyle = colors.ring;
    ctx.fillRect(left + 7, top + 2, 20, 1);
    ctx.fillRect(left + 5, top + 4, 24, 1);
    ctx.fillRect(left + 7, top + 6, 20, 1);
    ctx.fillRect(left + 10, top + 3, 14, 3);
    ctx.fillRect(left + 12, top + 4, 10, 2);
    ctx.fillStyle = colors.ringLight;
    ctx.fillRect(left + 9, top + 3, 16, 1);
    ctx.fillRect(left + 11, top + 4, 12, 1);
    ctx.fillRect(left + 13, top + 5, 8, 1);
    ctx.fillRect(left + 6, top + 3, 2, 1);
    ctx.restore();
    return true;
  }

  function drawSunnysideTree(ctx, obj, x, y, tileSize) {
    if (obj.hp <= 0) return drawSunnysideStump(ctx, obj.tier, x, y, tileSize);
    const width = Math.round(tileSize * 1.67);
    const height = Math.round(tileSize * 1.92);
    const drawX = Math.round(x + (tileSize - width) / 2);
    const drawY = Math.round(y + tileSize - 4 - height);
    if (obj.tier === 4) {
      const forest = getImage('assets/spr_tileset_sunnysideworld_forest_32px.png');
      if (forest) {
        ctx.save();
        ctx.imageSmoothingEnabled = false;
        ctx.shadowColor = '#c4b5fd';
        ctx.shadowBlur = 12;
        ctx.drawImage(forest, 0, 0, 32, 32, drawX, drawY, width, height);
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
    if (obj.tier >= 3) {
      ctx.shadowColor = obj.tier === 4 ? '#c4b5fd' : '#facc15';
      ctx.shadowBlur = obj.tier === 4 ? 12 : 4;
    }
    ctx.drawImage(image, frame * frameWidth, 0, frameWidth, image.naturalHeight, drawX, drawY, width, height);
    ctx.restore();
    return true;
  }

  function drawSunnysideRock(ctx, obj, x, y, tileSize) {
    if (obj.hp < 0) return false;
    const image = getImage('assets/Crops/rock.png');
    if (!image) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const depleted = obj.hp === 0;
    if (depleted) {
      ctx.globalAlpha = 0.42;
      ctx.filter = 'grayscale(85%) brightness(0.75)';
    } else if (obj.tier >= 3) {
      ctx.shadowColor = obj.tier === 4 ? '#c084fc' : '#38bdf8';
      ctx.shadowBlur = obj.tier === 4 ? 12 : 5;
    }
    const size = Math.min(38, tileSize);
    ctx.drawImage(image, x + Math.floor((tileSize - size) / 2), y + Math.floor((tileSize - size) / 2), size, size);
    ctx.restore();
    return true;
  }

  function drawSunnysideCabin(ctx, ox, oy, w, h) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(Math.round(ox + w / 2), Math.round(oy + h - 2), Math.round(w * 0.44), 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const cabin = getImage('assets/cabin.png');
    if (cabin) {
      const scale = Math.min(w / cabin.naturalWidth, (h + 12) / cabin.naturalHeight);
      const drawWidth = Math.round(cabin.naturalWidth * scale);
      const drawHeight = Math.round(cabin.naturalHeight * scale);
      const drawX = Math.round(ox + (w - drawWidth) / 2);
      const drawY = Math.round(oy + h - drawHeight);
      ctx.drawImage(cabin, drawX, drawY, drawWidth, drawHeight);
      ctx.restore();
      return true;
    }

    const center = Math.round(ox + w / 2);
    const wallX = Math.round(ox + w * 0.19);
    const roofBase = Math.round(oy + 28);
    const wallY = roofBase;
    const wallWidth = Math.round(w * 0.62);
    const wallHeight = Math.round(oy + h - 6 - wallY);
    ctx.fillStyle = '#573722';
    ctx.fillRect(wallX - 2, wallY - 2, wallWidth + 4, wallHeight + 4);
    ctx.fillStyle = '#bf824a';
    ctx.fillRect(wallX, wallY, wallWidth, wallHeight);
    ctx.fillStyle = '#d6a165';
    ctx.fillRect(wallX + 3, wallY + 3, wallWidth - 6, 3);
    for (let plankY = wallY + 12; plankY < wallY + wallHeight - 3; plankY += 12) {
      ctx.fillStyle = '#9d6239';
      ctx.fillRect(wallX + 2, plankY, wallWidth - 4, 2);
      ctx.fillStyle = '#d6a165';
      ctx.fillRect(wallX + 3, plankY + 3, wallWidth - 6, 1);
    }

    const windowY = wallY + 11;
    for (const windowX of [wallX + 5, wallX + wallWidth - 17]) {
      ctx.fillStyle = '#573722';
      ctx.fillRect(windowX - 2, windowY - 2, 14, 14);
      ctx.fillStyle = '#72b7c5';
      ctx.fillRect(windowX, windowY, 10, 10);
      ctx.fillStyle = '#ecd19a';
      ctx.fillRect(windowX + 4, windowY, 2, 10);
      ctx.fillRect(windowX, windowY + 4, 10, 2);
    }

    const doorWidth = Math.round(w * 0.18);
    const doorX = center - Math.round(doorWidth / 2);
    const doorHeight = Math.round(h * 0.28);
    const doorY = wallY + wallHeight - doorHeight;
    ctx.fillStyle = '#573722';
    ctx.fillRect(doorX - 2, doorY - 2, doorWidth + 4, doorHeight + 4);
    ctx.fillStyle = '#74472e';
    ctx.fillRect(doorX, doorY, doorWidth, doorHeight + 2);
    ctx.fillStyle = '#ae7950';
    ctx.fillRect(doorX + 3, doorY + 3, 2, doorHeight - 5);
    ctx.fillStyle = '#f4d276';
    ctx.fillRect(doorX + doorWidth - 4, doorY + 12, 2, 2);

    ctx.fillStyle = '#513024';
    ctx.fillRect(ox + 5, roofBase - 3, w - 10, 7);
    const roofRows = 14;
    const roofHalfWidth = Math.round(w * 0.47);
    const roofCenter = Math.round(ox + w / 2);
    for (let row = 0; row < roofRows; row++) {
      const halfWidth = Math.max(2, Math.round((roofHalfWidth * row) / (roofRows - 1)));
      const rowY = Math.round(oy - 14 + row * 3);
      ctx.fillStyle = row % 2 === 0 ? '#a84e2a' : '#934225';
      const rowX = roofCenter - halfWidth;
      const rowWidth = halfWidth * 2;
      ctx.fillRect(rowX, rowY, rowWidth, 3);
      ctx.fillStyle = '#d1783b';
      ctx.fillRect(rowX + 2, rowY + 1, Math.max(1, rowWidth - 4), 1);
    }
    ctx.fillStyle = '#6e3827';
    ctx.fillRect(ox + 5, roofBase, w - 10, 5);
    ctx.fillStyle = '#d6a165';
    ctx.fillRect(roofCenter - 2, roofBase - 7, 4, 7);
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
    const drawTexture = (sx, sy, x, y, width, height, radius) => {
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, width, height, radius);
      ctx.clip();
      const startX = Math.floor(x / tileSize) * tileSize;
      const startY = Math.floor(y / tileSize) * tileSize;
      for (let ty = startY; ty < y + height; ty += tileSize) {
        for (let tx = startX; tx < x + width; tx += tileSize) {
          ctx.drawImage(atlas, sx, sy, 16, 16, tx, ty, tileSize, tileSize);
        }
      }
      ctx.restore();
    };

    const hasCoastRenderer = drawIslandTerrain(
      ctx,
      (tx, ty) => tx >= 2 && tx <= 57 && ty >= 2 && ty <= 43,
      camX,
      camY,
      viewW,
      viewH,
      { grass: '#67b85a', sand: '#e4d572', water: '#1689b5' }
    );
    if (!hasCoastRenderer) {
      const islandX = 2 * tileSize;
      const islandY = 2 * tileSize;
      const islandWidth = 56 * tileSize;
      const islandHeight = 42 * tileSize;
      drawTexture(112, 16, islandX - 8, islandY - 8, islandWidth + 16, islandHeight + 16, 18);
      drawTexture(16, 16, islandX, islandY, islandWidth, islandHeight, 12);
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
      const x = tx * tileSize + 22;
      const y = ty * tileSize + 8;
      ctx.fillStyle = '#4c3b2b';
      ctx.fillRect(x - 3, y + 27, 6, 4);
      ctx.fillRect(x - 1, y + 6, 3, 22);
      ctx.fillStyle = '#f6d982';
      ctx.fillRect(x - 5, y, 11, 9);
      ctx.fillStyle = '#fff2bd';
      ctx.fillRect(x - 2, y + 2, 5, 4);
    }

    for (const [tx, ty] of [[23, 18], [36, 25]]) {
      const x = tx * tileSize + 7;
      const y = ty * tileSize + 20;
      ctx.fillStyle = '#513a2b';
      ctx.fillRect(x, y + 12, 36, 4);
      ctx.fillRect(x + 3, y, 30, 7);
      ctx.fillRect(x + 3, y + 16, 4, 8);
      ctx.fillRect(x + 29, y + 16, 4, 8);
      ctx.fillStyle = '#bb8050';
      ctx.fillRect(x + 5, y + 2, 26, 4);
    }

    const centerX = 29 * tileSize;
    const centerY = 21 * tileSize;
    ctx.fillStyle = 'rgba(25, 37, 45, 0.3)';
    ctx.fillRect(centerX - 32, centerY + 22, 64, 7);
    ctx.fillStyle = '#6f6556';
    ctx.fillRect(centerX - 31, centerY - 17, 62, 38);
    ctx.fillStyle = '#b7aa90';
    ctx.fillRect(centerX - 27, centerY - 21, 54, 7);
    ctx.fillRect(centerX - 27, centerY + 15, 54, 7);
    ctx.fillStyle = '#8b806d';
    ctx.fillRect(centerX - 23, centerY - 14, 46, 28);
    ctx.fillStyle = '#4d8c99';
    ctx.fillRect(centerX - 19, centerY - 10, 38, 20);
    ctx.fillStyle = '#84d6d3';
    ctx.fillRect(centerX - 14, centerY - 6, 12, 2);
    ctx.fillRect(centerX + 4, centerY + 2, 10, 2);
    const rippleOffset = Math.floor(Date.now() / 220) % 12;
    ctx.fillStyle = '#d7faf0';
    ctx.fillRect(centerX - 2 + rippleOffset, centerY - 3, 5, 2);
    ctx.fillRect(centerX - 17 + ((rippleOffset + 6) % 12), centerY + 5, 4, 2);
    ctx.fillStyle = '#d6c6a4';
    ctx.fillRect(centerX - 4, centerY - 29, 8, 9);
    ctx.fillStyle = '#5c5143';
    ctx.fillRect(centerX - 8, centerY - 22, 16, 4);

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
  window.drawSunnysidePlayer = drawSunnysidePlayer;
  window.drawSunnysideTerrain = drawSunnysideTerrain;
  window.drawIslandTerrain = drawIslandTerrain;
  window.drawSunnysidePlot = drawSunnysidePlot;
  window.drawSunnysideSunflower = drawSunnysideSunflower;
  window.drawSunnysideTree = drawSunnysideTree;
  window.drawSunnysideRock = drawSunnysideRock;
  window.drawSunnysideCabin = drawSunnysideCabin;
  window.drawSunnysideAnimal = drawSunnysideAnimal;
  window.drawSunVilleTerrain = drawSunVilleTerrain;
  window.drawSunVilleBuilding = drawSunVilleBuilding;
  window.drawSunVilleInterior = drawSunVilleInterior;
  window.drawAvatarPreview = drawAvatarPreview;
})();
