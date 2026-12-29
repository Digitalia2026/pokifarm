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
    ctx.translate(player.x, player.y + 15);
    if (player.dir === 'left') ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    const scale = 2.6;
    const width = 96 * scale;
    const height = 64 * scale;
    const left = -width / 2;
    const top = -39 * scale - 1;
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
      ctx.roundRect(player.x - width / 2, player.y - 42, width, 16, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#fde68a';
      ctx.fillText(text, player.x, player.y - 34);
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
    const width = Math.round(tileSize * 1.58);
    const height = Math.round(tileSize * 1.83);
    const drawX = x + (tileSize - width) / 2;
    const drawY = y + tileSize - 4 - height;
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

  function drawSunnysideCabin(ctx, x, y, width, height) {
    const atlas = getImage('assets/spr_tileset_sunnysideworld_16px.png');
    if (!atlas) return false;

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(x + width / 2, y + height - 2, width * 0.44, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    const roofLeft = x + 3;
    const roofRight = x + width - 3;
    const roofPeak = y + 3;
    const roofBottom = y + height * 0.48;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(roofLeft, roofBottom);
    ctx.lineTo(x + width * 0.24, y + height * 0.19);
    ctx.lineTo(x + width * 0.43, roofPeak);
    ctx.lineTo(x + width * 0.57, roofPeak);
    ctx.lineTo(x + width * 0.76, y + height * 0.19);
    ctx.lineTo(roofRight, roofBottom);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#9a4f28';
    ctx.fillRect(roofLeft, roofPeak, roofRight - roofLeft, roofBottom - roofPeak);
    for (let ty = roofPeak; ty < roofBottom; ty += 16) {
      for (let tx = roofLeft; tx < roofRight; tx += 16) {
        ctx.drawImage(atlas, 160, 64, 16, 16, tx, ty, 16, 16);
      }
    }
    ctx.restore();
    ctx.fillStyle = '#62331f';
    ctx.fillRect(roofLeft, roofBottom - 4, roofRight - roofLeft, 5);
    ctx.fillStyle = '#d89a4c';
    ctx.fillRect(x + width * 0.48, roofPeak + 1, width * 0.04, roofBottom - roofPeak - 3);

    const wallX = x + width * 0.16;
    const wallY = roofBottom - 1;
    const wallWidth = width * 0.68;
    const wallHeight = height - (wallY - y) - 6;
    ctx.fillStyle = '#a86c3b';
    ctx.fillRect(wallX, wallY, wallWidth, wallHeight);
    for (let ty = wallY; ty < wallY + wallHeight; ty += 16) {
      for (let tx = wallX; tx < wallX + wallWidth; tx += 16) {
        ctx.drawImage(atlas, 0, 176, 16, 16, tx, ty, 16, 16);
      }
    }
    ctx.strokeStyle = '#5c3826';
    ctx.lineWidth = 2;
    ctx.strokeRect(wallX, wallY, wallWidth, wallHeight);

    const windowY = wallY + 9;
    for (const windowX of [wallX + 7, wallX + wallWidth - 19]) {
      ctx.fillStyle = '#5a3725';
      ctx.fillRect(windowX - 2, windowY - 2, 16, 15);
      ctx.fillStyle = '#70c5d8';
      ctx.fillRect(windowX, windowY, 12, 11);
      ctx.fillStyle = '#f2d394';
      ctx.fillRect(windowX + 5, windowY, 2, 11);
      ctx.fillRect(windowX, windowY + 4, 12, 2);
    }

    const doorWidth = Math.max(12, Math.round(width * 0.19));
    const doorX = x + (width - doorWidth) / 2;
    const doorY = wallY + wallHeight - 22;
    ctx.fillStyle = '#4d3023';
    ctx.fillRect(doorX - 2, doorY - 2, doorWidth + 4, 24);
    ctx.fillStyle = '#85502e';
    ctx.fillRect(doorX, doorY, doorWidth, 22);
    ctx.fillStyle = '#bd8650';
    ctx.fillRect(doorX + 3, doorY + 3, 2, 16);
    ctx.fillStyle = '#f4d276';
    ctx.fillRect(doorX + doorWidth - 4, doorY + 11, 2, 2);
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
