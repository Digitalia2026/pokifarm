// audio.js: motor de audio sintetizado con Web Audio API (sin archivos externos).
// Expone window.PokiAudio con playSfx(type), setSceneMusic(scene) y toggleMute().
(() => {
  const MUTE_KEY = 'pokifarm_audio_muted';
  const SFX_VOLUME = 0.4;
  const MUSIC_VOLUME = 0.1;
  const LOOKAHEAD_SEC = 0.25;
  const SCHEDULE_EVERY_MS = 60;

  // Escenas: base MIDI, tempo, progresión [desfase de raíz en semitonos, menor?] y escala pentatónica.
  const SCENES = {
    land: { base: 60, bpm: 84, scale: [0, 2, 4, 7, 9], prog: [[0, 0], [9, 1], [5, 0], [7, 0]] },
    cabin: { base: 53, bpm: 70, scale: [0, 2, 4, 7, 9], prog: [[0, 0], [2, 1], [10, 0], [7, 0]] },
    sunville: { base: 55, bpm: 110, scale: [0, 2, 4, 7, 9], prog: [[0, 0], [4, 1], [9, 0], [2, 0]] }
  };

  let ctx = null;
  let master = null;
  let sfxBus = null;
  let musicBus = null;
  let noiseBuf = null;
  let muted = false;
  try { muted = localStorage.getItem(MUTE_KEY) === '1'; } catch (err) { muted = false; }
  let scene = 'land';
  let musicStarted = false;
  let nextBarTime = 0;
  let barCount = 0;

  const midi = m => 440 * Math.pow(2, (m - 69) / 12);

  function createNoise() {
    const length = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    master = ctx.createGain();
    master.gain.value = muted ? 0 : 1;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = SFX_VOLUME;
    sfxBus.connect(master);
    musicBus = ctx.createGain();
    musicBus.gain.value = MUSIC_VOLUME;
    musicBus.connect(master);
    noiseBuf = createNoise();
    return ctx;
  }

  // Un tono con envolvente y filtro opcional.
  function voice(o) {
    const start = o.start;
    const dur = o.dur;
    const gain = o.gain ?? 0.3;
    const attack = o.attack ?? 0.005;
    const release = o.release ?? 0.06;
    const osc = ctx.createOscillator();
    osc.type = o.type || 'triangle';
    osc.frequency.setValueAtTime(o.f0, start);
    if (o.f1) osc.frequency.exponentialRampToValueAtTime(o.f1, start + dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(gain, start + attack);
    env.gain.setValueAtTime(gain, start + Math.max(attack, dur - release));
    env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    let node = osc;
    if (o.filter) {
      const filter = ctx.createBiquadFilter();
      filter.type = o.filter.type;
      filter.frequency.value = o.filter.freq;
      filter.Q.value = o.filter.Q ?? 0.7;
      osc.connect(filter);
      node = filter;
    }
    node.connect(env);
    env.connect(o.bus || sfxBus);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  // Ráfaga de ruido filtrado (agua, crujidos, golpes secos).
  function noise(o) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const filter = ctx.createBiquadFilter();
    filter.type = o.filter.type;
    filter.frequency.value = o.filter.freq;
    filter.Q.value = o.filter.Q ?? 0.7;
    if (o.sweep) filter.frequency.exponentialRampToValueAtTime(o.sweep, o.start + o.dur);
    const env = ctx.createGain();
    env.gain.setValueAtTime(o.gain ?? 0.2, o.start);
    env.gain.exponentialRampToValueAtTime(0.0001, o.start + o.dur);
    src.connect(filter);
    filter.connect(env);
    env.connect(sfxBus);
    src.start(o.start, Math.random() * 0.5, o.dur + 0.05);
  }

  // Efectos suaves: golpes graves y filtrados (madera, piedra), tonos senoidales sin brillo.
  const SOFT = { type: 'lowpass', freq: 1200, Q: 0.5 };
  const SFX = {
    chop(t) {
      voice({ type: 'sine', f0: 130, f1: 70, start: t, dur: 0.14, gain: 0.5, release: 0.1, filter: { type: 'lowpass', freq: 500, Q: 0.7 } });
      noise({ start: t, dur: 0.04, gain: 0.12, filter: { type: 'bandpass', freq: 400, Q: 0.6 } });
    },
    tree_fall(t) {
      noise({ start: t, dur: 0.6, gain: 0.14, filter: { type: 'bandpass', freq: 300, Q: 0.8 }, sweep: 120 });
      voice({ type: 'sine', f0: 90, f1: 45, start: t + 0.55, dur: 0.25, gain: 0.45, release: 0.15, filter: { type: 'lowpass', freq: 400, Q: 0.6 } });
    },
    mine(t) {
      voice({ type: 'sine', f0: 220, f1: 150, start: t, dur: 0.09, gain: 0.35, release: 0.05, filter: { type: 'lowpass', freq: 800, Q: 0.6 } });
      noise({ start: t, dur: 0.03, gain: 0.1, filter: { type: 'lowpass', freq: 900, Q: 0.6 } });
    },
    water(t) {
      noise({ start: t, dur: 0.35, gain: 0.1, filter: { type: 'bandpass', freq: 800, Q: 0.7 }, sweep: 1500 });
    },
    plant(t) {
      voice({ type: 'sine', f0: 220, f1: 294, start: t, dur: 0.2, gain: 0.16, attack: 0.02, release: 0.12, filter: SOFT });
    },
    harvest(t) {
      voice({ type: 'sine', f0: 392, start: t, dur: 0.25, gain: 0.12, attack: 0.02, release: 0.15, filter: SOFT });
      voice({ type: 'sine', f0: 523.25, start: t + 0.12, dur: 0.3, gain: 0.1, attack: 0.02, release: 0.2, filter: SOFT });
    },
    pickup(t) {
      voice({ type: 'sine', f0: 523.25, start: t, dur: 0.12, gain: 0.1, attack: 0.01, release: 0.08, filter: SOFT });
      voice({ type: 'sine', f0: 659.25, start: t + 0.08, dur: 0.18, gain: 0.09, attack: 0.01, release: 0.12, filter: SOFT });
    },
    craft(t) {
      noise({ start: t, dur: 0.08, gain: 0.1, filter: { type: 'lowpass', freq: 700, Q: 0.6 } });
      voice({ type: 'sine', f0: 330, start: t + 0.02, dur: 0.12, gain: 0.1, release: 0.08, filter: SOFT });
    },
    levelup(t) {
      [392, 494, 587.33].forEach((f, i) => {
        voice({ type: 'sine', f0: f, start: t + i * 0.16, dur: 0.35, gain: 0.1, attack: 0.03, release: 0.25, filter: SOFT });
      });
    },
    door(t) {
      noise({ start: t, dur: 0.25, gain: 0.1, filter: { type: 'bandpass', freq: 400, Q: 0.8 }, sweep: 250 });
      voice({ type: 'sine', f0: 120, f1: 90, start: t + 0.22, dur: 0.1, gain: 0.2, release: 0.06, filter: { type: 'lowpass', freq: 400, Q: 0.6 } });
    }
  };

  function playSfx(type) {
    const c = ensureContext();
    if (!c || muted || !SFX[type]) return;
    if (c.state === 'suspended') c.resume();
    if (c.state !== 'running') return;
    SFX[type](c.currentTime + 0.01);
  }

  // Un compás relajante: pad de acordes muy suave y bajo grave, sin melodía.
  function scheduleBar(t0) {
    const sc = SCENES[scene];
    const [rootOffset, minor] = sc.prog[barCount % sc.prog.length];
    barCount++;
    const barSec = (60 / sc.bpm) * 4;
    const chordRoot = sc.base + rootOffset;
    const third = minor ? 3 : 4;
    const padFilter = { type: 'lowpass', freq: 700, Q: 0.4 };

    [0, third, 7].forEach(iv => {
      voice({ type: 'sine', f0: midi(chordRoot + iv - 12), start: t0, dur: barSec, gain: 0.06, attack: 0.8, release: 0.9, bus: musicBus, filter: padFilter });
    });
    voice({ type: 'sine', f0: midi(chordRoot - 12), start: t0, dur: barSec, gain: 0.1, attack: 0.5, release: 0.8, bus: musicBus, filter: padFilter });
  }

  // Cantos de pájaros: chirridos cortos, bajos de volumen y espaciados al azar.
  let birdTimer = null;
  function chirp(t, base) {
    const notes = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < notes; i++) {
      const f = base * (0.9 + Math.random() * 0.25);
      voice({
        type: 'sine',
        f0: f,
        f1: f * (Math.random() < 0.5 ? 1.2 : 0.85),
        start: t + i * 0.09,
        dur: 0.07,
        gain: 0.018,
        attack: 0.01,
        release: 0.05,
        filter: { type: 'lowpass', freq: 3000, Q: 0.5 }
      });
    }
  }
  function birdLoop() {
    birdTimer = null;
    if (!ctx || ctx.state !== 'running' || muted || scene !== 'land') {
      birdTimer = setTimeout(birdLoop, 2000);
      return;
    }
    const t = ctx.currentTime + 0.05;
    chirp(t, 2400);
    if (Math.random() < 0.5) chirp(t + 0.6 + Math.random() * 0.8, 2900);
    birdTimer = setTimeout(birdLoop, 4000 + Math.random() * 7000);
  }

  function scheduler() {
    if (!ctx || ctx.state !== 'running') return;
    const sc = SCENES[scene];
    const barSec = (60 / sc.bpm) * 4;
    while (nextBarTime < ctx.currentTime + LOOKAHEAD_SEC) {
      scheduleBar(nextBarTime);
      nextBarTime += barSec;
    }
  }

  function startMusic() {
    if (musicStarted) return;
    musicStarted = true;
    nextBarTime = ctx.currentTime + 0.1;
    setInterval(scheduler, SCHEDULE_EVERY_MS);
    birdLoop();
  }

  function setSceneMusic(name) {
    if (!SCENES[name]) return;
    scene = name;
    if (ctx && ctx.state === 'running') startMusic();
  }

  function updateButton() {
    const btn = document.getElementById('btn-audio');
    if (!btn) return;
    btn.textContent = muted ? '🔇' : '🔊';
    btn.title = muted ? 'Activar sonido' : 'Silenciar sonido';
  }

  function toggleMute() {
    muted = !muted;
    try { localStorage.setItem(MUTE_KEY, muted ? '1' : '0'); } catch (err) { /* sin almacenamiento */ }
    if (ctx) master.gain.setTargetAtTime(muted ? 0 : 1, ctx.currentTime, 0.05);
    updateButton();
  }

  // Los navegadores exigen un gesto del usuario para reproducir audio.
  const unlock = () => {
    const c = ensureContext();
    if (!c) return;
    if (c.state === 'suspended') c.resume();
    if (c.state === 'running') startMusic();
  };
  window.addEventListener('pointerdown', unlock, { passive: true });
  window.addEventListener('keydown', unlock);
  document.addEventListener('DOMContentLoaded', updateButton);

  window.PokiAudio = {
    playSfx,
    setSceneMusic,
    toggleMute,
    isMuted: () => muted
  };
})();
