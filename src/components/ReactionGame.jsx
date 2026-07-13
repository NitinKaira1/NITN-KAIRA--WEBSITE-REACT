import { useEffect, useRef, useState } from "react";

const OBJECT_TYPES = [
  { emoji: "⭐", name: "star" },
  { emoji: "🌌", name: "galaxy" },
  { emoji: "☀️", name: "sun" },
  { emoji: "🪐", name: "planet" },
  { emoji: "🕳️", name: "black hole" },
  { emoji: "☄️", name: "comet" },
];

const MAX_MISSES = 3;

function GameStarfield() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId, w, h;
    let stars = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars = new Array(160).fill(0).map(() => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.6 + 0.3,
        alpha: Math.random() * 0.6 + 0.3,
        speed: Math.random() * 0.15 + 0.03,
        twinkle: Math.random() * Math.PI * 2,
      }));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      const t = Date.now() / 1000;
      stars.forEach((s) => {
        s.y += s.speed;
        if (s.y > h) s.y = 0;
        s.twinkle += 0.02;
        const a = s.alpha * (0.6 + 0.4 * Math.sin(s.twinkle + t));
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,225,255,${a})`;
        ctx.shadowBlur = 4;
        ctx.shadowColor = "rgba(200,225,255,0.8)";
        ctx.fill();
      });
      ctx.shadowBlur = 0;
      animId = requestAnimationFrame(draw);
    }
    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={canvasRef} className="game-starfield" />;
}

function ReactionGame({ onClose }) {
  const [target, setTarget] = useState(null);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(null);
  const [lastTime, setLastTime] = useState(null);
  const [misses, setMisses] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const spawnTimeRef = useRef(null);
  const spawnTimeoutRef = useRef(null);

  function spawnTarget() {
    const type = OBJECT_TYPES[Math.floor(Math.random() * OBJECT_TYPES.length)];
    const size = Math.random() * 30 + 40;
    const x = Math.random() * 80 + 5;
    const y = Math.random() * 70 + 10;
    setTarget({ ...type, size, x, y, id: Math.random() });
    spawnTimeRef.current = performance.now();
  }

  useEffect(() => {
    spawnTimeoutRef.current = setTimeout(spawnTarget, 800);
    return () => clearTimeout(spawnTimeoutRef.current);
  }, []);

  function handleHit() {
    if (gameOver) return;
    const reaction = Math.round(performance.now() - spawnTimeRef.current);
    setLastTime(reaction);
    setBest((b) => (b === null ? reaction : Math.min(b, reaction)));
    setScore((s) => s + 1);
    setTarget(null);
    spawnTimeoutRef.current = setTimeout(spawnTarget, 500 + Math.random() * 500);
  }

  function handleMiss() {
    if (gameOver) return;
    setMisses((m) => {
      const next = m + 1;
      if (next >= MAX_MISSES) {
        setGameOver(true);
        setTarget(null);
        clearTimeout(spawnTimeoutRef.current);
      }
      return next;
    });
  }

  function handleRetry() {
    setScore(0);
    setMisses(0);
    setLastTime(null);
    setGameOver(false);
    setTarget(null);
    spawnTimeoutRef.current = setTimeout(spawnTarget, 800);
  }

  return (
    <div className="reaction-game" onClick={handleMiss}>
      <GameStarfield />

      <button className="game-close-btn" onClick={(e) => { e.stopPropagation(); onClose(); }}>
        ✕ EXIT
      </button>

      <div className="game-hud">
        <div className="game-stat">
          <span className="game-stat-label">SCORE</span>
          <span className="game-stat-value">{score}</span>
        </div>
        <div className="game-stat">
          <span className="game-stat-label">BEST</span>
          <span className="game-stat-value">{best ? `${best}ms` : "--"}</span>
        </div>
        <div className="game-stat">
          <span className="game-stat-label">LAST</span>
          <span className="game-stat-value">{lastTime ? `${lastTime}ms` : "--"}</span>
        </div>
        <div className="game-stat">
          <span className="game-stat-label">MISSES</span>
          <span className={`game-stat-value ${misses > 0 ? "game-stat-danger" : ""}`}>
            {misses}/{MAX_MISSES}
          </span>
        </div>
      </div>

      {target && !gameOver && (
        <div
          key={target.id}
          className="game-target"
          style={{
            left: `${target.x}vw`,
            top: `${target.y}vh`,
            fontSize: `${target.size}px`,
          }}
          onClick={(e) => {
            e.stopPropagation();
            handleHit();
          }}
        >
          {target.emoji}
        </div>
      )}

      {gameOver && (
        <div className="game-over-panel" onClick={(e) => e.stopPropagation()}>
          <div className="game-over-title">SYSTEM FAILURE</div>
          <div className="game-over-sub">Too many objects slipped past detection.</div>
          <div className="game-over-stats">
            <div className="game-over-stat">
              <span className="gos-label">FINAL SCORE</span>
              <span className="gos-value">{score}</span>
            </div>
            <div className="game-over-stat">
              <span className="gos-label">BEST REACTION</span>
              <span className="gos-value">{best ? `${best}ms` : "--"}</span>
            </div>
          </div>
          <button className="game-retry-btn" onClick={handleRetry}>▸ RETRY</button>
          <button className="game-exit-btn" onClick={onClose}>▸ EXIT TO DESKTOP</button>
        </div>
      )}

      {!gameOver && (
        <div className="game-hint">
          Click the objects fast — {MAX_MISSES - misses} miss{MAX_MISSES - misses === 1 ? "" : "es"} remaining before system failure.
        </div>
      )}
    </div>
  );
}

export default ReactionGame;