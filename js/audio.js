    // =========================================================================
    // 1. WEB AUDIO RETRO ARCADE SYNTH SFX & CHILL PS1 BGM ENGINE
    // =========================================================================
    const AudioEngine = (() => {
      let ctx = null;
      let enabled = true;
      let bgmEnabled = true;
      let bgmInterval = null;
      let bgmStep = 0;

      function ensureCtx() {
        if (!ctx) {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) ctx = new AudioCtx();
        }
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
        return ctx;
      }

      function tone(freq, type, dur, vol = 0.14, slideTo = null) {
        if (!enabled) return;
        const c = ensureCtx();
        if (!c) return;
        const now = c.currentTime;
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        if (slideTo !== null) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), now + dur);
        }
        gain.gain.setValueAtTime(vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(now);
        osc.stop(now + dur);
      }

      function noise(dur, vol = 0.16, highpass = 600) {
        if (!enabled) return;
        const c = ensureCtx();
        if (!c) return;
        const sampleCount = Math.floor(c.sampleRate * dur);
        const buf = c.createBuffer(1, sampleCount, c.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < sampleCount; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (sampleCount * 0.35));
        }
        const src = c.createBufferSource();
        src.buffer = buf;
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = highpass;
        const gain = c.createGain();
        gain.gain.value = vol;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);
        src.start();
      }

      // Area-specific retro PS1 chord progressions & tempos
      const AREA_BGM_PROFILES = {
        home_lake: {
          label: 'LAKE', wave: 'triangle', tempoMs: 680,
          accent: { freq: 1318.5, type: 'sine', vol: 0.012, slide: 1174.66 },
          chords: [
            [261.63, 329.63, 392.00, 493.88], // Cmaj7
            [220.00, 261.63, 329.63, 392.00], // Am7
            [174.61, 220.00, 261.63, 329.63], // Fmaj7
            [196.00, 246.94, 293.66, 392.00]  // G6
          ]
        },
        frost_fjord: {
          label: 'FJORD', wave: 'sine', tempoMs: 740,
          accent: { freq: 1567.98, type: 'sine', vol: 0.013, slide: 1396.91 },
          chords: [
            [146.83, 220.00, 261.63, 329.63], // Dm9
            [116.54, 174.61, 220.00, 293.66], // BbMaj7
            [196.00, 233.08, 293.66, 349.23], // Gm7
            [220.00, 293.66, 329.63, 392.00]  // A7sus4
          ]
        },
        misty_bayou: {
          label: 'BAYOU', wave: 'triangle', tempoMs: 700,
          accent: { freq: 880.0, type: 'triangle', vol: 0.010, slide: 783.99 },
          chords: [
            [164.81, 196.00, 246.94, 293.66], // Em7
            [196.00, 246.94, 293.66, 329.63], // G6
            [220.00, 277.18, 329.63, 392.00], // A7
            [246.94, 311.13, 369.99, 440.00]  // B7
          ]
        },
        dead_sea: {
          label: 'DEAD SEA', wave: 'sine', tempoMs: 760,
          accent: { freq: 1174.66, type: 'sine', vol: 0.010, slide: 1108.73 },
          chords: [
            [146.83, 220.00, 293.66, 369.99], // D
            [155.56, 233.08, 311.13, 392.00], // Eb
            [185.00, 220.00, 277.18, 369.99], // F#m/maj
            [196.00, 246.94, 293.66, 392.00]  // G
          ]
        },
        brine_pool: {
          label: 'BRINE', wave: 'sine', tempoMs: 640,
          accent: { freq: 1046.5, type: 'sine', vol: 0.012, slide: 1318.5 },
          chords: [
            [174.61, 220.00, 246.94, 329.63], // F Lydian
            [196.00, 246.94, 311.13, 392.00], // G aug
            [220.00, 277.18, 349.23, 440.00], // Whole-tone glow
            [164.81, 207.65, 261.63, 329.63]
          ]
        },
        monolith_basin: {
          label: 'MONOLITH', wave: 'triangle', tempoMs: 820,
          accent: { freq: 523.25, type: 'triangle', vol: 0.014, slide: 392.00 },
          chords: [
            [110.00, 164.81, 220.00, 329.63], // Open fifths
            [98.00,  146.83, 196.00, 293.66],
            [87.31,  130.81, 174.61, 261.63],
            [103.83, 155.56, 207.65, 311.13]
          ]
        },
        deepsea_trench: {
          label: 'TRENCH', wave: 'sine', tempoMs: 880,
          accent: { freq: 1046.5, type: 'sine', vol: 0.015, slide: 987.77 },
          chords: [
            [82.41, 123.47, 164.81, 196.00],
            [73.42, 110.00, 146.83, 174.61],
            [65.41, 98.00,  130.81, 155.56],
            [77.78, 116.54, 155.56, 185.00]
          ]
        }
      };
      let currentAreaTheme = 'home_lake';

      function getCurrentBgmProfile() {
        return AREA_BGM_PROFILES[currentAreaTheme] || AREA_BGM_PROFILES.home_lake;
      }

      function playChillNote() {
        if (!bgmEnabled || !ctx || ctx.state !== 'running') return;
        const prof = getCurrentBgmProfile();
        const chord = prof.chords[Math.floor(bgmStep / 4) % prof.chords.length];
        const note = chord[bgmStep % 4];
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = prof.wave;
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
        // Subtle ambient environmental accent ping every ~8 beats
        if (prof.accent && bgmStep % 8 === 6) {
          const ao = ctx.createOscillator();
          const ag = ctx.createGain();
          ao.type = prof.accent.type;
          ao.frequency.setValueAtTime(prof.accent.freq, now);
          ao.frequency.exponentialRampToValueAtTime(Math.max(40, prof.accent.slide), now + 0.45);
          ag.gain.setValueAtTime(0.0008, now);
          ag.gain.linearRampToValueAtTime(prof.accent.vol, now + 0.04);
          ag.gain.exponentialRampToValueAtTime(0.0005, now + 0.5);
          ao.connect(ag);
          ag.connect(ctx.destination);
          ao.start(now);
          ao.stop(now + 0.52);
        }
        bgmStep++;
      }

      function restartBgmTimer() {
        if (bgmInterval) {
          clearInterval(bgmInterval);
          bgmInterval = null;
        }
        if (bgmEnabled) {
          bgmInterval = setInterval(playChillNote, getCurrentBgmProfile().tempoMs);
        }
      }

      function startBgmIfNeeded() {
        ensureCtx();
        if (!bgmInterval) {
          bgmInterval = setInterval(playChillNote, getCurrentBgmProfile().tempoMs);
        }
      }

      return {
        unlock() { startBgmIfNeeded(); },
        setEnabled(val) { enabled = val; },
        isEnabled() { return enabled; },
        setBgmEnabled(val) {
          bgmEnabled = val;
          if (val) startBgmIfNeeded();
        },
        isBgmEnabled() { return bgmEnabled; },
        setAreaTheme(areaId) {
          const next = AREA_BGM_PROFILES[areaId] ? areaId : 'home_lake';
          if (next === currentAreaTheme) return;
          currentAreaTheme = next;
          bgmStep = 0;
          if (bgmInterval) restartBgmTimer();
        },
        getThemeLabel() { return getCurrentBgmProfile().label; },
        castWhoosh() { startBgmIfNeeded(); tone(420, 'triangle', 0.22, 0.12, 130); },
        splash() { noise(0.32, 0.2, 900); tone(150, 'sine', 0.16, 0.12, 65); },
        nibble() { tone(520, 'sine', 0.06, 0.08, 360); },
        biteAlert() {
          tone(740, 'square', 0.09, 0.14);
          setTimeout(() => tone(988, 'square', 0.14, 0.14), 85);
        },
        hookHit() {
          tone(330, 'sawtooth', 0.1, 0.16, 660);
          setTimeout(() => tone(880, 'square', 0.16, 0.14), 70);
        },
        reelClick() { startBgmIfNeeded(); tone(920, 'square', 0.025, 0.05, 580); },
        dragScreech(tensionNorm = 0.5) {
          const t = Math.max(0, Math.min(1, Number(tensionNorm) || 0));
          const freq = 480 + t * 950;
          tone(freq, t > 0.65 ? 'square' : 'sawtooth', 0.055, 0.045 + t * 0.04, freq * 1.08);
        },
        boilHit() {
          const notes = [440, 587.33, 783.99, 1046.5];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'sine', 0.12, 0.11, n * 1.12), i * 55));
        },
        masteryUp() {
          const notes = [659.25, 987.77, 1318.5];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'triangle', 0.24, 0.12), i * 85));
        },
        lureJerk() { startBgmIfNeeded(); tone(340, 'triangle', 0.08, 0.08, 660); },
        spook() { tone(260, 'sine', 0.15, 0.09, 85); },
        snap() { tone(240, 'sawtooth', 0.3, 0.18, 55); },
        thunder() {
          if (!enabled) return;
          const c = ensureCtx();
          if (!c) return;
          const dur = 1.25;
          const sampleCount = Math.floor(c.sampleRate * dur);
          const buf = c.createBuffer(1, sampleCount, c.sampleRate);
          const data = buf.getChannelData(0);
          for (let i = 0; i < sampleCount; i++) {
            const env = Math.pow(1 - i / sampleCount, 1.8);
            data[i] = (Math.random() * 2 - 1) * env;
          }
          const src = c.createBufferSource();
          src.buffer = buf;
          const filter = c.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(220, c.currentTime);
          filter.frequency.exponentialRampToValueAtTime(70, c.currentTime + dur);
          const gain = c.createGain();
          gain.gain.value = 0.18;
          src.connect(filter);
          filter.connect(gain);
          gain.connect(c.destination);
          src.start();
        },
        catchFanfare() {
          const notes = [523.25, 659.25, 783.99, 1046.5];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'square', 0.18, 0.13), i * 110));
        },
        ichtyumChime() {
          const notes = [587.33, 880.0, 1174.66];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'triangle', 0.24, 0.12), i * 90));
        },
        abyssalFanfare() {
          const notes = [146.83, 174.61, 220.0, 293.66, 349.23, 440.0];
          notes.forEach((n, i) => setTimeout(() => {
            tone(n, 'sawtooth', 0.36, 0.10);
            tone(n * 2, 'triangle', 0.30, 0.06);
          }, i * 105));
        },
        challengeClaim() {
          const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'square', 0.14, 0.11), i * 75));
        },
        eventStart() {
          const notes = [440.0, 554.37, 659.25, 880.0];
          notes.forEach((n, i) => setTimeout(() => tone(n, 'square', 0.14, 0.12), i * 95));
        },
        eventFinish(won = true) {
          const notes = won
            ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
            : [392.0, 349.23, 311.13, 261.63];
          notes.forEach((n, i) => setTimeout(() => tone(n, won ? 'square' : 'triangle', 0.22, 0.12), i * 115));
        },
        timerTick() {
          tone(1040, 'square', 0.045, 0.06, 880);
        },
        bonusTime() {
          tone(660, 'triangle', 0.09, 0.11, 990);
          setTimeout(() => tone(990, 'square', 0.12, 0.09), 70);
        }
      };
    })();
