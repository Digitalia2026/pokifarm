// audio.js: motor de audio sintetizado con Web Audio API (sin archivos externos).
// Expone window.PokiAudio con playSfx(type), setSceneMusic(scene) y toggleMute().
(() => {
  const MUTE_KEY = 'pokifarm_audio_muted';
  const SFX_VOLUME = 0.55;
  const MUSIC_VOLUME = 0.12;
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

  // Efectos de sonido de 16 bits: todos se sintetizan al momento.
  const SFX = {
    chop(t) {
      voice({ type: 'triangle', f0: 190, f1: 95, start: t, dur: 0.16, gain: 0.55, filter: { type: 'lowpass', freq: 900, Q: 0.8 } });
      noise({ start: t, dur: 0.05, gain: 0.25, filter: { type: 'highpass', freq: 1500, Q: 0.5 } });
    },
    tree_fall(t) {
      voice({ type: 'sawtooth', f0: 420, f1: 70, start: t, dur: 0.7, gain: 0.22, filter: { type: 'lowpass', freq: 1400, Q: 1 } });
      noise({ start: t + 0.05, dur: 0.55, gain: 0.18, filter: { type: 'bandpass', freq: 700, Q: 0.9 }, sweep: 180 });
      voice({ type: 'triangle', f0: 150, f1: 60, start: t + 0.6, dur: 0.18, gain: 0.35 });
    },
    mine(t) {
      voice({ type: 'sine', f0: 1800, f1: 1500, start: t, dur: 0.18, gain: 0.35 });
      voice({ type: 'square', f0: 3200, f1: 2600, start: t, dur: 0.08, gain: 0.08, filter: { type: 'highpass', freq: 2000 } });
    },
    water(t) {
      noise({ start: t, dur: 0.4, gain: 0.22, filter: { type: 'bandpass', freq: 1200, Q: 0.8 }, sweep: 2400 });
      voice({ type: 'sine', f0: 900, f1: 1400, start: t + 0.05, dur: 0.15, gain: 0.06 });
    },
    plant(t) {
      voice({ type: 'sine', f0: 300, f1: 620, start: t, dur: 0.12, gain: 0.35 });
    },
    harvest(t) {
      voice({ type: 'triangle', f0: 1046.5, start: t, dur: 0.12, gain: 0.3 });
      voice({ type: 'triangle', f0: 1318.5, start: t + 0.1, dur: 0.18, gain: 0.3 });
    },
    pickup(t) {
      voice({ type: 'square', f0: 987.8, start: t, dur: 0.08, gain: 0.12 });
      voice({ type: 'square', f0: 1318.5, start: t + 0.08, dur: 0.16, gain: 0.12 });
    },
    craft(t) {
      [880, 2217, 3520].forEach((f, i) => {
        voice({ type: 'sine', f0: f, start: t, dur: 0.6, gain: [0.35, 0.12, 0.06][i] });
      });
      noise({ start: t, dur: 0.02, gain: 0.2, filter: { type: 'highpass', freq: 3000 } });
    },
    levelup(t) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        voice({ type: 'square', f0: f, start: t + i * 0.12, dur: 0.16, gain: 0.1, release: 0.04 });
      });
    },
    door(t) {
      voice({ type: 'triangle', f0: 220, f1: 160, start: t, dur: 0.12, gain: 0.4 });
      noise({ start: t + 0.1, dur: 0.06, gain: 0.15, filter: { type: 'lowpass', freq: 600 } });
      voice({ type: 'triangle', f0: 180, start: t + 0.2, dur: 0.08, gain: 0.3 });
    }
  };

  function playSfx(type) {
    const c = ensureContext();
    if (!c || muted || !SFX[type]) return;
    if (c.state === 'suspended') c.resume();
    if (c.state !== 'running') return;
    SFX[type](c.currentTime + 0.01);
  }

  // Un compás: acorde en pad, bajo y melodía con algo de azar para no repetirse.
  function scheduleBar(t0) {
    const sc = SCENES[scene];
    const [rootOffset, minor] = sc.prog[barCount % sc.prog.length];
    barCount++;
    const barSec = (60 / sc.bpm) * 4;
    const eighth = barSec / 8;
    const chordRoot = sc.base + rootOffset;
    const third = minor ? 3 : 4;
    const chordTones = [0, third, 7];

    chordTones.forEach(iv => {
      voice({ type: 'triangle', f0: midi(chordRoot + iv - 12), start: t0, dur: barSec, gain: 0.07, attack: 0.4, release: 0.5, bus: musicBus });
    });
    voice({ type: 'sine', f0: midi(chordRoot - 12), start: t0, dur: barSec / 2, gain: 0.14, attack: 0.02, release: 0.2, bus: musicBus });
    voice({ type: 'sine', f0: midi(chordRoot - 12), start: t0 + barSec / 2, dur: barSec / 2, gain: 0.12, attack: 0.02, release: 0.2, bus: musicBus });

    for (let step = 0; step < 8; step++) {
      const strong = step % 4 === 0;
      if (Math.random() > (strong ? 0.8 : 0.4)) continue;
      const pool = strong ? chordTones : sc.scale;
      const interval = pool[Math.floor(Math.random() * pool.length)];
      const octave = Math.random() < 0.3 ? 12 : 0;
      voice({
        type: 'triangle',
        f0: midi(chordRoot + 12 + interval + octave),
        start: t0 + step * eighth,
        dur: eighth * 1.6,
        gain: 0.1,
        attack: 0.02,
        release: 0.12,
        bus: musicBus
      });
    }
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
