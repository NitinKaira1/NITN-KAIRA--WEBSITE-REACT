import { useEffect, useState, useRef } from "react";

const BOOT_MESSAGES = [
  "INITIALIZING NEURAL CORE",
  "LOADING PERSONAL DATABASE",
  "CALIBRATING HOLOGRAPHIC LAYER",
  "AUTHENTICATING USER",
  "SYNCING PROJECT ARCHIVES",
  "AI ONLINE",
  "SYSTEM READY",
];

function BootScreen({ onDone }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone; // always keep latest without retriggering effect

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i >= BOOT_MESSAGES.length) {
        clearInterval(interval);
        setTimeout(() => {
          setFading(true);
          setTimeout(() => onDoneRef.current(), 700);
        }, 300);
        return;
      }
      setLines((prev) => [...prev, BOOT_MESSAGES[i]]);
      setProgress(Math.round(((i + 1) / BOOT_MESSAGES.length) * 100));
      i++;
    }, 340);
    return () => clearInterval(interval);
  }, []); // empty deps — runs exactly once, no matter how many times parent re-renders

  return (
    <div className={`boot-screen ${fading ? "fade-out" : ""}`}>
      <svg className="boot-ring" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="50" fill="none" stroke="#3d2a6b" strokeWidth="2" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="#4be6ff" strokeWidth="2" strokeDasharray="60 260" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="2.2s" repeatCount="indefinite" />
        </circle>
        <circle cx="60" cy="60" r="34" fill="none" stroke="#9d6bff" strokeWidth="1.4" strokeDasharray="20 180" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="360 60 60" to="0 60 60" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>
      <div className="boot-lines">
        {lines.map((line, i) => (
          <div className="boot-line" key={i}>
            &gt; {line}
            <span className="boot-ok">[ OK ]</span>
          </div>
        ))}
      </div>
      <div className="boot-bar-wrap">
        <div className="boot-bar" style={{ width: `${progress}%` }}></div>
      </div>
    </div>
  );
}

export default BootScreen;