import { useEffect, useRef, useState } from "react";

/* ============================================================
   AUDIO ENGINE
   ============================================================ */
function useAudioEngine(audioRef) {
  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const dataRef = useRef(new Uint8Array(64));

  function ensureContext() {
    if (!audioCtxRef.current) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtxRef.current = new AudioContext();
      analyserRef.current = audioCtxRef.current.createAnalyser();
      analyserRef.current.fftSize = 128;
      dataRef.current = new Uint8Array(analyserRef.current.frequencyBinCount);
      sourceRef.current = audioCtxRef.current.createMediaElementSource(audioRef.current);
      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.connect(audioCtxRef.current.destination);
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
  }

  function getFrequencyData() {
    if (analyserRef.current) {
      analyserRef.current.getByteFrequencyData(dataRef.current);
      return dataRef.current;
    }
    return null;
  }

  return { ensureContext, getFrequencyData };
}

/* ============================================================
   RING VISUALIZER + ANIMATED PIXEL FACE
   ============================================================ */
function AudioRing({ isPlaying, engine }) {
  const canvasRef = useRef(null);
  const size = 380;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = false;
    let animId;
    const cx = size / 2;
    const cy = size / 2;
    const barCount = 64;
    const smoothed = new Array(barCount).fill(0);
    const particles = new Array(18).fill(0).map(() => ({
      angle: Math.random() * Math.PI * 2,
      radius: size * 0.36 + Math.random() * size * 0.08,
      speed: (Math.random() * 0.4 + 0.15) * (Math.random() > 0.5 ? 1 : -1),
      size: Math.random() * 1.8 + 0.6,
    }));

    /* ---- reads current theme colors from CSS variables, converts hex to "r,g,b" ---- */
    function hexToRgb(hex) {
      hex = hex.trim().replace("#", "");
      if (hex.length === 3) hex = hex.split("").map((c) => c + c).join("");
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return `${r},${g},${b}`;
    }
    function getThemeColors() {
      const styles = getComputedStyle(document.documentElement);
      const purpleHex = styles.getPropertyValue("--purple").trim();
      const cyanHex = styles.getPropertyValue("--cyan").trim();
      return {
        purple: hexToRgb(purpleHex),
        cyan: hexToRgb(cyanHex),
      };
    }

    const FACES = [
      { rows: [".........", "..##.##..", "..##.##..", ".........", ".........", ".#######.", "........."] },
      { rows: [".........", "..##.##..", "..##.##..", ".........", "#.......#", ".#.....#.", "..#####.."] },
      { rows: [".........", "..##.##..", "..##.##..", ".........", "..#####..", ".#.....#.", "..#####.."] },
      { rows: [".........", "..##.##..", "..##.##..", ".........", ".........", "....####.", "..###...."] },
      { rows: [".........", ".........", ".########", ".........", ".........", "..#####..", "........."] },
    ];

    let faceIndex = 0;
    let nextFaceSwitch = performance.now() + 4500;
    let flashAlpha = 0;

    let eyeOffset = 0;
    let nextLookChange = performance.now() + 1500 + Math.random() * 2000;
    let blinkProgress = 1;
    let nextBlink = performance.now() + 800 + Math.random() * 800;
    let winkSide = null;
    let winkEnd = 0;
    let nextWinkChance = performance.now() + 3000 + Math.random() * 3000;

    function buildEyeRows(offset, blinking, winkSideArg) {
      const leftCol = Math.max(0, Math.min(6, 2 + offset));
      const rightCol = Math.max(1, Math.min(7, 6 + offset));
      const row1 = [];
      const row2 = [];
      for (let c = 0; c < 9; c++) {
        const leftLit = c === leftCol || c === leftCol + 1;
        const rightLit = c === rightCol || c === rightCol + 1;
        const leftClosed = blinking || winkSideArg === "left";
        const rightClosed = blinking || winkSideArg === "right";
        row1.push((leftLit && !leftClosed) || (rightLit && !rightClosed) ? "#" : ".");
        row2.push((leftLit && !leftClosed) || (rightLit && !rightClosed) ? "#" : ".");
      }
      return [row1.join(""), row2.join("")];
    }

    const MOUTHS = [
      [".........", ".#######.", "........."],
      ["#.......#", ".#.....#.", "..#####.."],
      ["..#####..", ".#.....#.", "..#####.."],
      [".........", "....####.", "..###...."],
      [".........", "..#####..", "........."],
      ["..#.....#", ".#.......", "#........"],
    ];
    let mouthIndex = 0;
    let nextMouthChange = performance.now() + 3500 + Math.random() * 3000;

    function drawPixelGrid(rows, pixelSize, colorRgb) {
      const gridW = rows[0].length;
      const gridH = rows.length;
      const startX = cx - (gridW * pixelSize) / 2;
      const startY = cy - (gridH * pixelSize) / 2 - 6;

      for (let r = 0; r < gridH; r++) {
        for (let c = 0; c < gridW; c++) {
          if (rows[r][c] === "#") {
            const px = startX + c * pixelSize;
            const py = startY + r * pixelSize;
            ctx.fillStyle = `rgba(${colorRgb},0.95)`;
            ctx.shadowBlur = 6;
            ctx.shadowColor = `rgba(${colorRgb},0.8)`;
            ctx.fillRect(px, py, pixelSize - 1, pixelSize - 1);
          }
        }
      }
      ctx.shadowBlur = 0;
    }

    function drawBars(t, freqData, colors) {
      const innerR = size * 0.22;
      const maxBarLen = size * 0.2;

      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, innerR * 1.1);
      coreGrad.addColorStop(0, `rgba(${colors.cyan},0.25)`);
      coreGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < barCount; i++) {
        let target;
        if (freqData) {
          const idx = Math.floor((i / barCount) * freqData.length);
          target = freqData[idx] / 255;
        } else {
          target = (Math.sin(t * 1.4 + i * 0.35) + 1) / 2 * 0.35 + 0.08;
        }
        smoothed[i] += (target - smoothed[i]) * 0.25;

        const angle = (i / barCount) * Math.PI * 2 - Math.PI / 2;
        const len = maxBarLen * smoothed[i] + 6;
        const x1 = cx + Math.cos(angle) * innerR;
        const y1 = cy + Math.sin(angle) * innerR;
        const x2 = cx + Math.cos(angle) * (innerR + len);
        const y2 = cy + Math.sin(angle) * (innerR + len);

        const hue = i % 2 === 0 ? colors.purple : colors.cyan;
        ctx.strokeStyle = `rgba(${hue},0.9)`;
        ctx.lineWidth = 2.4;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `rgba(${hue},0.8)`;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;

      const pulse = (Math.sin(t * 4) + 1) / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 5 + pulse * 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${colors.cyan},0.9)`;
      ctx.shadowBlur = 14;
      ctx.shadowColor = `rgba(${colors.cyan},0.9)`;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    function drawFace(t, colors) {
      const innerR = size * 0.22;

      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, innerR * 1.1);
      coreGrad.addColorStop(0, `rgba(${colors.purple},0.14)`);
      coreGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, innerR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      const barCountIdle = 64;
      const maxBarLen = size * 0.06;
      for (let i = 0; i < barCountIdle; i++) {
        const wave = (Math.sin(t * 0.6 + i * 0.3) + 1) / 2;
        const angle = (i / barCountIdle) * Math.PI * 2 - Math.PI / 2;
        const len = maxBarLen * wave * 0.5 + 3;
        const x1 = cx + Math.cos(angle) * innerR;
        const y1 = cy + Math.sin(angle) * innerR;
        const x2 = cx + Math.cos(angle) * (innerR + len);
        const y2 = cy + Math.sin(angle) * (innerR + len);
        ctx.strokeStyle = `rgba(${colors.purple},0.35)`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      const now = performance.now();

      if (now > nextLookChange) {
        const choices = [-1, 0, 0, 1];
        eyeOffset = choices[Math.floor(Math.random() * choices.length)];
        nextLookChange = now + 1200 + Math.random() * 2500;
      }

      if (now > nextBlink && winkSide === null) {
        blinkProgress -= 0.12;
        if (blinkProgress <= 0) {
          blinkProgress = 0;
          nextBlink = now + 350;
        }
      } else if (blinkProgress < 1) {
        blinkProgress += 0.12;
        if (blinkProgress >= 1) {
          blinkProgress = 1;
          nextBlink = now + 1800 + Math.random() * 2000;
        }
      }

      if (now > nextWinkChance) {
        if (Math.random() < 0.4) {
          winkSide = Math.random() < 0.5 ? "left" : "right";
          winkEnd = now + 350;
        }
        nextWinkChance = now + 3000 + Math.random() * 4000;
      }
      if (winkSide && now > winkEnd) {
        winkSide = null;
      }

      if (now > nextMouthChange) {
        const weighted = [0, 0, 0, 1, 2, 3, 4, 5];
        mouthIndex = weighted[Math.floor(Math.random() * weighted.length)];
        nextMouthChange = now + 3500 + Math.random() * 4000;
        flashAlpha = 1;
      }
      flashAlpha = Math.max(0, flashAlpha - 0.04);

      const isBlinking = blinkProgress < 0.5;
      const [eyeRow1, eyeRow2] = buildEyeRows(eyeOffset, isBlinking, winkSide);
      const mouthRows = MOUTHS[mouthIndex];

      const rows = [".........", eyeRow1, eyeRow2, ".........", mouthRows[0], mouthRows[1], mouthRows[2]];

      const pixelSize = 11;
      const scalePulse = 1 + flashAlpha * 0.06;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scalePulse, scalePulse);
      ctx.translate(-cx, -cy);

      const colorRgb = mouthIndex % 2 === 0 ? colors.cyan : colors.purple;
      drawPixelGrid(rows, pixelSize, colorRgb);
      ctx.restore();

      if (flashAlpha > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, innerR * 1.3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${flashAlpha * 0.05})`;
        ctx.fill();
      }
    }

    function draw() {
      ctx.clearRect(0, 0, size, size);
      const t = Date.now() / 1000;
      const colors = getThemeColors(); // re-read theme every frame, cheap operation

      if (isPlaying) {
        const freqData = engine.getFrequencyData();
        drawBars(t, freqData, colors);
      } else {
        drawFace(t, colors);
      }

      ctx.strokeStyle = `rgba(${colors.cyan},0.3)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.22 - 8, t * 0.35, t * 0.35 + Math.PI * 1.4);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${colors.purple},0.22)`;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.22 - 18, -t * 0.22, -t * 0.22 + Math.PI * 1.1);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${colors.cyan},0.15)`;
      ctx.setLineDash([2, 6]);
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.46, t * 0.12, t * 0.12 + Math.PI * 1.8);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = "rgba(120,150,220,0.18)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, size * 0.49, 0, Math.PI * 2);
      ctx.stroke();

      particles.forEach((p) => {
        p.angle += p.speed * 0.01;
        const px = cx + Math.cos(p.angle) * p.radius;
        const py = cy + Math.sin(p.angle) * p.radius;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colors.cyan},0.6)`;
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(${colors.cyan},0.6)`;
        ctx.fill();
      });
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(draw);
    }
    draw();
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, engine]);

  return <canvas ref={canvasRef} width={size} height={size} className="audio-ring-canvas" />;
}

/* ============================================================
   TRACKS
   ============================================================ */
const TRACKS = [
  { title: "Jungle Waves", sub: "Drum & Bass", src: "/audio/dimmysad-jungle-waves-drumampbass-electronic-inspiring-promo-345013.mp3" },
  { title: "Water", sub: "Afro Pop", src: "/audio/kontraa-water-afro-pop-music-445661.mp3" },
  { title: "Chill Vibes", sub: "Flute", src: "/audio/krasnoshchok-hindu-krishna-flute-music-464551.mp3" },
  { title: "Space Ambient", sub: "Ambient", src: "/audio/leberch-space-ambient-509783.mp3" },
  { title: "The Mountain", sub: "Piano", src: "/audio/the_mountain-piano-556110.mp3" },
  { title: "Classical Strings", sub: "Violin", src: "/audio/viacheslavstarostin-classical-strings-violin-music-391775.mp3" },
];

/* ============================================================
   MUSIC PLAYER
   ============================================================ */
function MusicPlayerBound({ audioRef, isPlaying, setIsPlaying, engine, trackIndex, nextTrack, prevTrack, visible }) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);

  useEffect(() => {
    const audio = audioRef.current;
    function onTimeUpdate() {
      setProgress(audio.currentTime);
      setDuration(audio.duration || 0);
    }
    function onEnded() {
      nextTrack();
    }
    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("ended", onEnded);
    };
  }, [trackIndex]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  function togglePlay() {
    engine.ensureContext();
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play();
      setIsPlaying(true);
    }
  }

  function formatTime(s) {
    if (!s || isNaN(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60).toString().padStart(2, "0");
    return `${m}:${sec}`;
  }

  const track = TRACKS[trackIndex];
  const pct = duration ? (progress / duration) * 100 : 0;

  return (
    <>
      <audio ref={audioRef} src={track.src} crossOrigin="anonymous" />

      <div className={`music-player ${visible ? "" : "player-hidden"}`}>
        <div className="now-playing-tag">
          <span className={`live-dot ${isPlaying ? "on" : ""}`}></span>
          {isPlaying ? "NOW PLAYING" : "STANDBY"}
        </div>
        <div className="now-playing-track">{track.title}</div>
        <div className="now-playing-sub">{track.sub}</div>

        <div className="player-progress-track">
          <div className="player-progress-fill" style={{ width: `${pct}%` }}></div>
        </div>
        <div className="player-time-row">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>

        <div className="player-controls">
          <button className="player-btn" onClick={prevTrack} title="Previous">⏮</button>
          <button className="player-btn play" onClick={togglePlay} title="Play/Pause">
            {isPlaying ? "⏸" : "▶"}
          </button>
          <button className="player-btn" onClick={nextTrack} title="Next">⏭</button>
        </div>

        <div className="player-volume-row">
          <span className="vol-icon">🔊</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="vol-slider"
          />
        </div>
      </div>

      <div className="ring-hint">
        {isPlaying ? "Double-click to show/hide controls" : "Double-click to play"}
      </div>
    </>
  );
}

function AudioCenterWrapper() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(false);
  const engine = useAudioEngine(audioRef);

  useEffect(() => {
    if (!isPlaying) setControlsVisible(false);
  }, [isPlaying]);

  function nextTrack() {
    setTrackIndex((i) => (i + 1) % TRACKS.length);
    setIsPlaying(false);
  }
  function prevTrack() {
    setTrackIndex((i) => (i - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(false);
  }

  function handleDoubleClick() {
    if (!isPlaying) {
      engine.ensureContext();
      const audio = audioRef.current;
      audio.play();
      setIsPlaying(true);
      setControlsVisible(true);
    } else {
      setControlsVisible((v) => !v);
    }
  }

  return (
    <div className="ring-stage" onDoubleClick={handleDoubleClick}>
      <AudioRing isPlaying={isPlaying} engine={engine} />
      <div className="ring-center-hole">
        <MusicPlayerBound
          audioRef={audioRef}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          engine={engine}
          trackIndex={trackIndex}
          nextTrack={nextTrack}
          prevTrack={prevTrack}
          visible={controlsVisible}
        />
      </div>
    </div>
  );
}

/* ============================================================
   COCKPIT
   ============================================================ */
function Cockpit({ onOpen, exiting }) {
  return (
    <div className="cockpit">
      <div className="glass-vignette"></div>
      <div className="cockpit-center">
        <div className={`ring-float-wrapper ${exiting ? "ring-exit" : ""}`}>
          <AudioCenterWrapper />
        </div>
      </div>
    </div>
  );
}

export default Cockpit;