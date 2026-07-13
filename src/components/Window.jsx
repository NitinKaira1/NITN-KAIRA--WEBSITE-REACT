import { useRef, useState, useEffect } from "react";

function Window({
  id, title, children, x = 80, y = 80, w = 480, h = 380,
  zIndex, minimized, onClose, onMinimize, onFocus, noPad = false,
}) {
  const winRef = useRef(null);
  const [pos, setPos] = useState({
    x: Math.min(x, Math.max(0, window.innerWidth - 100)),
    y,
  });
  const [size, setSize] = useState({
    w: Math.min(w, window.innerWidth - 20),
    h: Math.min(h, window.innerHeight - 100),
  });
  const [maximized, setMaximized] = useState(false);
  const prevRect = useRef(null);
  const dragState = useRef(null);
  const resizeState = useRef(null);

  function getPoint(e) {
    if (e.touches && e.touches[0]) return { clientX: e.touches[0].clientX, clientY: e.touches[0].clientY };
    return { clientX: e.clientX, clientY: e.clientY };
  }

  useEffect(() => {
    function handleMove(e) {
      const p = getPoint(e);
      if (dragState.current) {
        const { ox, oy } = dragState.current;
        const maxX = window.innerWidth - 60;
        const maxY = window.innerHeight - 60;
        setPos({
          x: Math.max(0, Math.min(maxX, p.clientX - ox)),
          y: Math.max(0, Math.min(maxY, p.clientY - oy - 64)),
        });
        if (e.cancelable) e.preventDefault();
      }
      if (resizeState.current) {
        const { sw, sh, sx, sy } = resizeState.current;
        setSize({ w: Math.max(280, sw + (p.clientX - sx)), h: Math.max(180, sh + (p.clientY - sy)) });
        if (e.cancelable) e.preventDefault();
      }
    }
    function handleUp() {
      dragState.current = null;
      resizeState.current = null;
    }
    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("touchmove", handleMove, { passive: false });
    window.addEventListener("touchend", handleUp);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", handleUp);
    };
  }, []);

  function startDrag(e) {
    if (e.target.closest(".win-btn")) return;
    onFocus(id);
    const p = getPoint(e);
    dragState.current = { ox: p.clientX - pos.x, oy: p.clientY - pos.y };
    if (e.type === "mousedown") e.preventDefault();
  }

  function startResize(e) {
    const p = getPoint(e);
    resizeState.current = { sw: size.w, sh: size.h, sx: p.clientX, sy: p.clientY };
    e.stopPropagation();
    if (e.type === "mousedown") e.preventDefault();
  }

  function toggleMax() {
    if (!maximized) {
      prevRect.current = { pos, size };
      setMaximized(true);
    } else {
      setPos(prevRect.current.pos);
      setSize(prevRect.current.size);
      setMaximized(false);
    }
  }

  if (minimized) return null;

  const style = maximized
    ? { left: "2vw", top: "2vh", width: "96vw", height: "90vh", zIndex }
    : { left: pos.x, top: pos.y, width: size.w, height: size.h, zIndex };

  return (
    <div className="window" style={style} ref={winRef} onMouseDown={() => onFocus(id)} onTouchStart={() => onFocus(id)}>
      <div className="win-glow-border"></div>
      <div className="win-header" onMouseDown={startDrag} onTouchStart={startDrag}>
        <div className="win-title">
          <span className="dotpulse"></span>
          {title}
        </div>
        <div className="win-controls">
          <div className="win-btn min" onClick={() => onMinimize(id)}>_</div>
          <div className="win-btn max" onClick={toggleMax}>▢</div>
          <div className="win-btn close" onClick={() => onClose(id)}>✕</div>
        </div>
      </div>
      <div className={`win-body${noPad ? " no-pad" : ""}`}>{children}</div>
      {!maximized && <div className="win-resize" onMouseDown={startResize} onTouchStart={startResize}></div>}
    </div>
  );
}

export default Window;