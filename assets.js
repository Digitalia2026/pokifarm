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
  const paths = [
    'cabin.png',
    'spr_tileset_sunnysideworld_16px.png',
    'spr_tileset_sunnysideworld_forest_32px.png',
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
    image.onerror = () => console.warn(`No se pudo cargar el sprite: ${path}`);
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
    ctx.translate(Math.round(player.x), Math.round(player.y + 15));
    if (player.dir === 'left') ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const width = 192;
    const height = 128;
    const left = Math.round(-width / 2);
    const top = Math.round(-39 * 2 - 1);
    drawStrip(ctx, basePath, animation.frames, frame, left, top, width, height);
    if (hairStyle !== 'none') {
      const hairPath = `assets/${animation.folder}/${hairStyle}_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, hairPath, animation.frames, frame, left, top, width, height);
    }
    if (action) {
      const toolPath = `assets/${animation.folder}/tools_${animation.id}_strip${animation.frames}.png`;
      drawStrip(ctx, toolPath, animation.frames, frame, left, top, width, height);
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

  function drawSunnysideTree(ctx, obj, x, y, tileSize) {
    if (obj.hp <= 0) return false;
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
    if (obj.hp <= 0) return false;
    const image = getImage('assets/Crops/rock.png');
    if (!image) return false;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (obj.tier >= 3) {
      ctx.shadowColor = obj.tier === 4 ? '#c084fc' : '#38bdf8';
      ctx.shadowBlur = obj.tier === 4 ? 12 : 5;
    }
    const size = Math.min(42, tileSize);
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
    const wallY = Math.round(oy + h * 0.43);
    const wallWidth = Math.round(w * 0.62);
    const wallHeight = Math.round(h * 0.5);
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

    const roofBase = Math.round(oy + h * 0.46);
    ctx.fillStyle = '#513024';
    ctx.fillRect(ox + 5, roofBase - 3, w - 10, 7);
    const roofRows = Math.round(h * 0.58 / 4);
    const roofHalfWidth = Math.round(w * 0.47);
    const roofCenter = Math.round(ox + w / 2);
    for (let row = 0; row < roofRows; row++) {
      const inset = Math.round((roofHalfWidth * row) / roofRows);
      const rowY = Math.round(oy - 10 + row * 4);
      ctx.fillStyle = row % 2 === 0 ? '#a84e2a' : '#934225';
      ctx.fillRect(roofCenter - roofHalfWidth + inset, rowY, (roofHalfWidth - inset) * 2, 4);
      ctx.fillStyle = '#d1783b';
      ctx.fillRect(roofCenter - roofHalfWidth + inset + 2, rowY + 1, Math.max(1, (roofHalfWidth - inset) * 2 - 4), 1);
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
  window.drawSunnysidePlot = drawSunnysidePlot;
  window.drawSunnysideSunflower = drawSunnysideSunflower;
  window.drawSunnysideTree = drawSunnysideTree;
  window.drawSunnysideRock = drawSunnysideRock;
  window.drawSunnysideCabin = drawSunnysideCabin;
  window.drawSunnysideAnimal = drawSunnysideAnimal;
  window.drawAvatarPreview = drawAvatarPreview;
})();
