// audio.js - 纯 Web Audio API 声音合成引擎（无需外部音频文件，零依赖离线可用）
const SoundEffects = (() => {
  let ctx = null;
  let muted = false;

  function initCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
  }

  // 监听首次交互激活音频上下文
  window.addEventListener('pointerdown', () => initCtx(), { once: true });
  window.addEventListener('keydown', () => initCtx(), { once: true });

  return {
    toggleMute() {
      muted = !muted;
      return muted;
    },
    isMuted() {
      return muted;
    },

    // 1. 逼真清脆的落子木质敲击声
    playStone() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      // 敲击高频咔哒声
      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(1400, t);
      clickOsc.frequency.exponentialRampToValueAtTime(300, t + 0.04);
      clickGain.gain.setValueAtTime(0.8, t);
      clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(t);
      clickOsc.stop(t + 0.04);

      // 棋盘厚重共鸣木声
      const thudOsc = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thudOsc.type = 'sine';
      thudOsc.frequency.setValueAtTime(280, t);
      thudOsc.frequency.exponentialRampToValueAtTime(80, t + 0.12);
      thudGain.gain.setValueAtTime(0.7, t);
      thudGain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      thudOsc.connect(thudGain);
      thudGain.connect(ctx.destination);
      thudOsc.start(t);
      thudOsc.stop(t + 0.12);
    },

    // 2. 欢快提子/吃子声（泡泡啵声 + 上滑音）
    playCapture() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(350, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.15);
      gain.gain.setValueAtTime(0.6, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.2);

      // 连带的小星光音
      setTimeout(() => {
        if (!ctx || muted) return;
        const t2 = ctx.currentTime;
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(1046.5, t2); // C6
        gain2.gain.setValueAtTime(0.4, t2);
        gain2.gain.exponentialRampToValueAtTime(0.001, t2 + 0.15);
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(t2);
        osc2.stop(t2 + 0.15);
      }, 70);
    },

    // 3. 打吃预警声（可爱的"噔噔"双音提示）
    playAtari() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const playNote = (freq, delay) => {
        setTimeout(() => {
          if (!ctx || muted) return;
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.4, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.12);
        }, delay);
      };

      playNote(659.25, 0);   // E5
      playNote(783.99, 110); // G5
    },

    // 4. 闯关成功/答对奖励（叮咚欢呼琶音）
    playSuccess() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx || muted) return;
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.5, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.28);
        }, idx * 90);
      });
    },

    // 5. 鼓励性答错提示（温柔的低音，无挫败感）
    playGentleError() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(329.63, t); // E4
      osc.frequency.linearRampToValueAtTime(261.63, t + 0.25); // C4
      gain.gain.setValueAtTime(0.35, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.28);
    },

    // 6. 段位晋升大捷胜利号角
    playLevelUp() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5, E5, G5, C6, E6
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx || muted) return;
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.6, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.35);
        }, idx * 100);
      });
    },

    // 7. 通用点击/UI触控声
    playClick() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, t);
      gain.gain.setValueAtTime(0.15, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.05);
    },

    // 8. 勋章 3D 旋转交响级音效：鎏金抛币旋鸣 + 稀有度竖琴星光琶音 + 连击礼花星爆风铃
    playBadgeSpin(tier = 'emerald', combo = 1) {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      const pitchBoost = 1 + Math.min(Math.max(combo - 1, 0), 3) * 0.065;

      // 第一层：清脆鎏金抛币旋鸣 + 二倍泛音共振
      const spinOsc1 = ctx.createOscillator();
      const spinOsc2 = ctx.createOscillator();
      const spinGain = ctx.createGain();
      spinOsc1.type = 'triangle';
      spinOsc2.type = 'sine';
      spinOsc1.frequency.setValueAtTime(1040 * pitchBoost, t);
      spinOsc1.frequency.exponentialRampToValueAtTime(1860 * pitchBoost, t + 0.19);
      spinOsc2.frequency.setValueAtTime(2080 * pitchBoost, t);
      spinOsc2.frequency.exponentialRampToValueAtTime(3120 * pitchBoost, t + 0.19);
      spinGain.gain.setValueAtTime(0.22, t);
      spinGain.gain.exponentialRampToValueAtTime(0.001, t + 0.21);
      spinOsc1.connect(spinGain);
      spinOsc2.connect(spinGain);
      spinGain.connect(ctx.destination);
      spinOsc1.start(t);
      spinOsc2.start(t);
      spinOsc1.stop(t + 0.21);
      spinOsc2.stop(t + 0.21);

      // 第二层：稀有度晶莹竖琴星光琶音（combo >= 2 扩展为 5 音阶快速上行）
      const tierKey = String(tier || 'emerald').replace('tier-', '');
      const chordMap = {
        emerald: [523.25, 659.25, 783.99, 1046.50, 1318.51],
        sapphire: [587.33, 739.99, 880.00, 1174.66, 1479.98],
        amethyst: [659.25, 830.61, 987.77, 1318.51, 1661.22],
        legendary: [783.99, 987.77, 1174.66, 1567.98, 1975.53]
      };
      const baseNotes = chordMap[tierKey] || chordMap.emerald;
      const notes = combo >= 2 ? baseNotes : baseNotes.slice(0, 3);
      const stepMs = combo >= 2 ? 42 : 52;
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx || muted) return;
          const nt = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq * pitchBoost, nt);
          gain.gain.setValueAtTime(0.24, nt);
          gain.gain.exponentialRampToValueAtTime(0.001, nt + 0.26);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(nt);
          osc.stop(nt + 0.27);
        }, idx * stepMs);
      });

      // 第三层：高阶或连击礼花爆音 + 高音星芒钟琴泛音
      if (combo >= 2 || tierKey === 'legendary' || tierKey === 'amethyst') {
        try {
          if (typeof ctx.createBuffer === 'function' && typeof ctx.createBufferSource === 'function') {
            const bufLen = Math.floor(ctx.sampleRate * 0.12);
            const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
            const data = noiseBuf.getChannelData(0);
            for (let i = 0; i < bufLen; i++) {
              data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
            }
            const noiseSrc = ctx.createBufferSource();
            noiseSrc.buffer = noiseBuf;
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.setValueAtTime(2200 * pitchBoost, t);
            filter.Q.setValueAtTime(1.8, t);
            const noiseGain = ctx.createGain();
            noiseGain.gain.setValueAtTime(0.14, t);
            noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
            noiseSrc.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(ctx.destination);
            noiseSrc.start(t);
          }
        } catch (_) {}

        const chimes = [2093.0, 2637.02, 3135.96];
        chimes.forEach((cFreq, cIdx) => {
          setTimeout(() => {
            if (!ctx || muted) return;
            const ct = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(cFreq * pitchBoost, ct);
            gain.gain.setValueAtTime(0.11, ct);
            gain.gain.exponentialRampToValueAtTime(0.001, ct + 0.22);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(ct);
            osc.stop(ct + 0.23);
          }, 90 + cIdx * 48);
        });
      }
    },

    // 9. 未解锁勋章轻晃提示音（柔和短促双木音）
    playBadgeLocked() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.linearRampToValueAtTime(250, t + 0.14);
      gain.gain.setValueAtTime(0.2, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.15);
    },

    // 10. 时光机魔法星光和弦（纯离线 Web Audio 合成，点中魔法招/寻宝成功时播放）
    playMagicSparkle() {
      if (muted) return;
      initCtx();
      if (!ctx) return;

      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5 E5 G5 C6 E6 竖琴上行
      notes.forEach((freq, idx) => {
        setTimeout(() => {
          if (!ctx || muted) return;
          const t = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx >= 3 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.24, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.29);
        }, idx * 55);
      });
    }
  };
})();
