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

      // Chill late-90s PS1 lounge/dock ambient chord progression
      const bgmChords = [
        [261.63, 329.63, 392.00, 493.88], // Cmaj7
        [220.00, 261.63, 329.63, 392.00], // Am7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [196.00, 246.94, 293.66, 392.00]  // G6
      ];

      function playChillNote() {
        if (!bgmEnabled || !ctx || ctx.state !== 'running') return;
        const chord = bgmChords[Math.floor(bgmStep / 4) % bgmChords.length];
        const note = chord[bgmStep % 4];
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(note, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.2);
        bgmStep++;
      }

      function startBgmIfNeeded() {
        ensureCtx();
        if (!bgmInterval) {
          bgmInterval = setInterval(playChillNote, 680);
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
