import { useState, useEffect, useRef } from "react";
import Window from "./Window";
import { getWindowConfig, renderWindowContent } from "./windowContent";
import Cockpit from "./Cockpit";
import BootScreen from "./BootScreen";
import Assistant from "./Assistant";
import ReactionGame from "./ReactionGame";
import GateTransition from "./GateTransition";
import RotateOverlay from "./RotateOverlay";
import "./screen.css";

const NAV_ITEMS = [
  { id: "home", label: "HOME" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "terminal", label: "TERMINAL" },
  { id: "arsenal", label: "ARSENAL" },
  { id: "missions", label: "MISSIONS" },
  { id: "lab", label: "LAB" },
  { id: "contact", label: "CONTACT" },
];

const NAME = "NITIN KAIRA";

function getInitials(name) {
  return name.split(" ").filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}
function pad(n) {
  return n.toString().padStart(2, "0");
}

/* ---- Galaxy background ---- */
function GalaxyBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationId, width, height, angle = 0;
    let starsFar = [], starsMid = [], starsNear = [], nebulae = [], streaks = [];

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
      return {
        purple: hexToRgb(styles.getPropertyValue("--purple").trim()),
        cyan: hexToRgb(styles.getPropertyValue("--cyan").trim()),
      };
    }

    function makeStars(count, speedMin, speedMax, sizeMin, sizeMax) {
      const arr = [];
      for (let i = 0; i < count; i++) {
        arr.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * (sizeMax - sizeMin) + sizeMin,
          baseAlpha: Math.random() * 0.5 + 0.35,
          twinkleSpeed: Math.random() * 0.02 + 0.006,
          twinklePhase: Math.random() * Math.PI * 2,
          isPurple: Math.random() > 0.45,
          driftX: (Math.random() - 0.5) * (speedMax - speedMin) + speedMin,
          driftY: (Math.random() - 0.5) * (speedMax - speedMin) + speedMin,
        });
      }
      return arr;
    }

    function initScene() {
      starsFar = makeStars(70, 0.01, 0.03, 0.3, 0.8);
      starsMid = makeStars(50, 0.03, 0.07, 0.6, 1.3);
      starsNear = makeStars(30, 0.06, 0.12, 1, 2);

      nebulae = [];
      for (let i = 0; i < 5; i++) {
        nebulae.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 260 + 160,
          isPurple: i % 2 === 0,
          alpha: Math.random() * 0.05 + 0.03,
          driftX: (Math.random() - 0.5) * 0.05,
          driftY: (Math.random() - 0.5) * 0.05,
        });
      }
      streaks = [];
    }

    function resize() {
      const parent = canvas.parentElement;
      width = canvas.width = parent.clientWidth;
      height = canvas.height = parent.clientHeight;
      initScene();
    }

    function maybeSpawnStreak() {
      if (Math.random() < 0.006) {
        const fromLeft = Math.random() > 0.5;
        streaks.push({
          x: fromLeft ? -20 : width + 20,
          y: Math.random() * height * 0.6,
          vx: (fromLeft ? 1 : -1) * (Math.random() * 4 + 3),
          len: Math.random() * 60 + 40,
          alpha: 1,
        });
      }
    }

    function drawStarLayer(stars, colors) {
      stars.forEach((s) => {
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -5) s.x = width + 5;
        if (s.x > width + 5) s.x = -5;
        if (s.y < -5) s.y = height + 5;
        if (s.y > height + 5) s.y = -5;

        s.twinklePhase += s.twinkleSpeed;
        const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(s.twinklePhase));
        const hue = s.isPurple ? colors.purple : colors.cyan;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${hue},${alpha})`;
        ctx.shadowBlur = s.r * 4;
        ctx.shadowColor = `rgba(${hue},${alpha})`;
        ctx.fill();
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      angle += 0.00008;
      const colors = getThemeColors();

      const cx = width / 2, cy = height / 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.translate(-cx, -cy);

      nebulae.forEach((n) => {
        n.x += n.driftX;
        n.y += n.driftY;
        if (n.x < -n.r) n.x = width + n.r;
        if (n.x > width + n.r) n.x = -n.r;
        if (n.y < -n.r) n.y = height + n.r;
        if (n.y > height + n.r) n.y = -n.r;
        const hue = n.isPurple ? colors.purple : colors.cyan;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r);
        grad.addColorStop(0, `rgba(${hue},${n.alpha})`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      });

      drawStarLayer(starsFar, colors);
      drawStarLayer(starsMid, colors);
      drawStarLayer(starsNear, colors);

      ctx.restore();
      ctx.shadowBlur = 0;

      maybeSpawnStreak();
      streaks.forEach((st) => {
        st.x += st.vx;
        st.alpha -= 0.006;
        ctx.strokeStyle = `rgba(200,225,255,${Math.max(st.alpha, 0)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * (st.len / 4), st.y);
        ctx.stroke();
      });
      streaks = streaks.filter((st) => st.alpha > 0 && st.x > -100 && st.x < width + 100);

      animationId = requestAnimationFrame(draw);
    }

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="galaxy-canvas" />;
}

function Screen() {
  const [activeId, setActiveId] = useState(null);
  const [time, setTime] = useState("00:00:00");
  const [menuOpen, setMenuOpen] = useState(false);
  const [booted, setBooted] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const [gateCovering, setGateCovering] = useState(false);
  const [ringExiting, setRingExiting] = useState(false);

  const [windows, setWindows] = useState([]);
  const zCounter = useRef(100);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(`${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 900) setMenuOpen(false);
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  function bringToFront(id) {
    zCounter.current += 1;
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, zIndex: zCounter.current } : w))
    );
  }

  function openWindow(id) {
    const isMobile = window.innerWidth <= 900;
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) {
        zCounter.current += 1;
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, zIndex: zCounter.current } : w));
      }
      zCounter.current += 1;
      return [
        ...prev,
        {
          id, zIndex: zCounter.current, minimized: false,
          x: isMobile ? 8 : 80 + Math.random() * 120,
          y: isMobile ? 8 : 40 + Math.random() * 80,
        },
      ];
    });
  }

  function closeWindow(id) {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }

  function minimizeWindow(id) {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  }

  function handleNavClick(id) {
    setActiveId(id);
    setMenuOpen(false);
    openWindow(id);
  }

  function launchReactionGame() {
    console.log("launchReactionGame fired"); // TEMP DEBUG
    setWindows([]);
    setRingExiting(true);
    setTimeout(() => setGateCovering(true), 600);
    setTimeout(() => setGameActive(true), 600 + 750);
    setTimeout(() => setGateCovering(false), 600 + 850);
  }

  function exitReactionGame() {
    setGateCovering(true);
    setTimeout(() => {
      setGameActive(false);
      setRingExiting(false);
    }, 750);
    setTimeout(() => setGateCovering(false), 850);
  }

  const initials = getInitials(NAME);

  return (
    <>
    <RotateOverlay />
    <div className="screen">
      
      {!booted && <BootScreen onDone={() => setBooted(true)} />}
      <GalaxyBackground />

      <div className={`ui-layer ${gameActive || gateCovering ? "ui-hidden" : ""}`}>
        <div id="topnav">
          <div id="brand">
            <div className="mark" aria-label={initials}>
              <span className="mark-initials">{initials}</span>
            </div>
            <div className="id">
              <div className="name glitch-text" data-text="NITIN KAIRA">
                NITIN&nbsp;KAIRA
              </div>
              <div className="tag">PERSONAL AI SYSTEM · NK-OS</div>
            </div>
          </div>

          <div id="navlinks" className={menuOpen ? "open" : ""}>
            {NAV_ITEMS.map((n) => (
              <button
                key={n.id}
                className={`nav-btn${activeId === n.id ? " active" : ""}`}
                onClick={() => handleNavClick(n.id)}
              >
                {n.label}
              </button>
            ))}
          </div>

          <div id="status-cluster">
            <span className="status-online">
              <span className="dot"></span>ONLINE
            </span>
            <span id="clock">{time}</span>
          </div>

          <button
            id="menu-toggle"
            className={menuOpen ? "open" : ""}
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div id="desktop">
          <Cockpit onOpen={openWindow} exiting={ringExiting} />
          {windows.map((w) => {
            const config = getWindowConfig(w.id);
            return (
              <Window
                key={w.id}
                id={w.id}
                title={config.title}
                x={w.x}
                y={w.y}
                w={config.w}
                h={config.h}
                zIndex={w.zIndex}
                minimized={w.minimized}
                noPad={w.id === "terminal"}
                onClose={closeWindow}
                onMinimize={minimizeWindow}
                onFocus={bringToFront}
              >
                {renderWindowContent(w.id, openWindow, launchReactionGame)}
              </Window>
            );
          })}
        </div>

        <div id="mini-dock">
          {windows
            .filter((w) => w.minimized)
            .map((w) => (
              <div
                key={w.id}
                className="dock-chip"
                onClick={() => openWindow(w.id)}
              >
                {(getWindowConfig(w.id)).title}
              </div>
            ))}
        </div>

        <Assistant onOpen={openWindow} />
      </div>

      <GateTransition covering={gateCovering} />
      {gameActive && <ReactionGame onClose={exitReactionGame} />}
    </div>
  </>
  );
}

export default Screen;