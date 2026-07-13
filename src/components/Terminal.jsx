import { useState, useRef, useEffect } from "react";

/* ============================================================
   THEMES — each maps to your CSS variables
   ============================================================ */
const THEMES = {
  // 💜 Default
default: {
  "--purple": "#9d6bff",
  "--cyan": "#4be6ff",
  "--purple-dim": "#5b3fa6",
  "--text": "#dbe6ff",
  "--glow-p": "rgba(157,107,255,.55)",
  "--glow-c": "rgba(75,230,255,.5)"
},

// 💚 Matrix
matrix: {
  "--purple": "#00ff41",
  "--cyan": "#7cff9f",
  "--purple-dim": "#008f28",
  "--text": "#d6ffe0",
  "--glow-p": "rgba(0,255,65,.6)",
  "--glow-c": "rgba(124,255,159,.45)"
},

// ❤️ Red
red: {
  "--purple": "#ff4d5e",
  "--cyan": "#ff8f6b",
  "--purple-dim": "#992530",
  "--text": "#ffd9de",
  "--glow-p": "rgba(255,77,94,.55)",
  "--glow-c": "rgba(255,143,107,.5)"
},

// 🟡 Gold
gold: {
  "--purple": "#ffd700",
  "--cyan": "#fff3a0",
  "--purple-dim": "#9c7b00",
  "--text": "#fffbe3",
  "--glow-p": "rgba(255,215,0,.65)",
  "--glow-c": "rgba(255,243,160,.5)"
},

// 🔵 JARVIS
jarvis: {
  "--purple": "#008cff",
  "--cyan": "#5ce1ff",
  "--purple-dim": "#004b8f",
  "--text": "#e8f8ff",
  "--glow-p": "rgba(0,140,255,.65)",
  "--glow-c": "rgba(92,225,255,.55)"
},

// 🩷 Cyberpunk
cyberpunk: {
  "--purple": "#ff008c",
  "--cyan": "#00f7ff",
  "--purple-dim": "#800047",
  "--text": "#fff0f8",
  "--glow-p": "rgba(255,0,140,.65)",
  "--glow-c": "rgba(0,247,255,.55)"
},

// 🟠 Lava
lava: {
  "--purple": "#ff4500",
  "--cyan": "#ffd000",
  "--purple-dim": "#8a2300",
  "--text": "#fff1d6",
  "--glow-p": "rgba(255,69,0,.65)",
  "--glow-c": "rgba(255,208,0,.55)"
},

// ⚪ Monochrome
mono: {
  "--purple": "#dbe6ff",
  "--cyan": "#ffffff",
  "--purple-dim": "#7488b3",
  "--text": "#f2f2f2",
  "--glow-p": "rgba(219,230,255,.4)",
  "--glow-c": "rgba(255,255,255,.4)"
},

// 🟣 Royal
royal: {
  "--purple": "#6f42ff",
  "--cyan": "#b794ff",
  "--purple-dim": "#382080",
  "--text": "#ede7ff",
  "--glow-p": "rgba(111,66,255,.6)",
  "--glow-c": "rgba(183,148,255,.5)"
},

// ☢️ Toxic
toxic: {
  "--purple": "#b4ff00",
  "--cyan": "#e6ff66",
  "--purple-dim": "#618800",
  "--text": "#fbffe3",
  "--glow-p": "rgba(180,255,0,.65)",
  "--glow-c": "rgba(230,255,102,.5)"
},
amber: {
  "--purple": "#FFB000",
  "--cyan": "#FFE27A",
  "--purple-dim": "#8A5A00",
  "--text": "#FFF8E8",
  "--glow-p": "rgba(255,176,0,.65)",
  "--glow-c": "rgba(255,226,122,.55)"
},

// 🩸 Blood Red
bloodred: {
  "--purple": "#B00020",
  "--cyan": "#FF4A57",
  "--purple-dim": "#4A000D",
  "--text": "#FFE8EB",
  "--glow-p": "rgba(176,0,32,.65)",
  "--glow-c": "rgba(255,74,87,.55)"
},
// 🏺 Pharaoh
pharaoh: {
  "--purple": "#FBC02D",      // Royal Gold
  "--cyan": "#C62828",        // Crimson
  "--purple-dim": "#FF8F00",  // Burnt Amber
  "--text": "#F5F5DC",        // Beige
  "--glow-p": "rgba(251,192,45,.65)",
  "--glow-c": "rgba(198,40,40,.55)"
},
};

function applyTheme(name) {
  const theme = THEMES[name];
  if (!theme) return false;
  const root = document.documentElement;
  Object.entries(theme).forEach(([key, val]) => {
    root.style.setProperty(key, val);
  });
  window.__nkosCurrentTheme = name;
  return true;
}

const COMMANDS = {
  whoami: () => `NITIN KAIRA — B.Tech AI & Data Science student, Delhi, India.`,
  about: () =>
    `AI/ML enthusiast and game developer. Building ML tools, LLM pipelines, and games since 2024.\nCurrently working on: AI Assistant (Chibi).`,
  skills: () =>
    `Languages: Python, Java, C/C++, C#, JavaScript, HTML/CSS\nCore: Machine Learning, Data Analysis, API Integration, Game Dev\nTools: SQL, Git/GitHub, Unity, PyQt6`,
  projects: () =>
    `nkflow — AI code generator [ACTIVE]\nLeadIntel — Lead gen tool [DEPLOYED]\nMaster Tapper — Unity game [SHIPPED]\nWishbound — Branching story game [DEPLOYED]\nAI Assistant (Chibi) — [IN PROGRESS]`,
  contact: () =>
    `Email: kairaoketime@gmail.com\nPhone: +91 9315971704\nGitHub: github.com/NitinKaira1\nLinkedin: linkedin.com/in/nitin-kaira-5b7a46242`,
  resume: () => `Preparing resume download... resume_nitin_kaira.pdf`,
  education: () =>
    `B.Tech AI & Data Science — Dr. Akhilesh Das Gupta Institute of Professional Studies (GGSIPU)\nExpected 2028 · CGPA 8.44/10 (through 3rd semester)`,
  status: () => `Available immediately for internships. Delhi/NCR preferred.`,
  sudo: () => `Nice try. Access denied — this isn't that kind of system.`,
  matrix: () => `Wake up, Nitin... the code has you.`,
  coffee: () => `☕ Brewing... coffee level restored to 100%.`,
  fortune: () => {
    const fortunes = [
      "A clean git log is worth a thousand commits.",
      "Ship it, then fix it.",
      "The bug is always in the last place you look — because you stop looking after you find it.",
      "Debugging is like being a detective in a crime movie where you are also the murderer.",
    ];
    return fortunes[Math.floor(Math.random() * fortunes.length)];
  },
  cowsay: (arg) => {
    const text = arg || "moo";
    const border = "-".repeat(text.length + 2);
    return ` ${border}\n< ${text} >\n ${border}\n        \\   ^__^\n         \\  (oo)\\_______\n            (__)\\       )\\/\\\n                ||----w |\n                ||     ||`;
  },
  hire: () => `Smart move. Redirecting you to the contact channel...`,
  itchio: () => `Opening nitinkai.itch.io/master-tapper (simulated).`,
  theme: (arg) => {
    if (!arg) {
      return `Usage: theme <name>\nAvailable: ${Object.keys(THEMES).join(", ")}`;
    }
    const ok = applyTheme(arg);
    if (!ok) {
      return `Unknown theme '${arg}'. Available: ${Object.keys(THEMES).join(", ")}`;
    }
    return `Theme switched to '${arg}'.`;
  },
};

function Terminal() {
  const [lines, setLines] = useState([
    { type: "system", text: "NK-OS TERMINAL v2.6 — type 'help' to see available commands." },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(null);
  const bodyRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  // Only focus the input if the tap/click actually landed on the input row —
  // prevents the mobile keyboard from popping up (and causing scroll issues)
  // just from tapping the scrollback area.
  function focusInput(e) {
    if (e && e.target.closest(".term-input-row")) {
      inputRef.current?.focus();
    }
  }

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const newLines = [{ type: "input", text: trimmed }];
    const lower = trimmed.toLowerCase();
    const [cmd, ...rest] = lower.split(" ");
    const arg = rest.join(" ");

    if (cmd === "clear") {
      setLines([]);
      setHistory((h) => [...h, trimmed]);
      setHistoryIndex(null);
      return;
    }

    if (cmd === "help") {
      const commandList = ["help", ...Object.keys(COMMANDS), "clear"].join(" · ");
      newLines.push({ type: "output", text: `Available commands:\n${commandList}` });
      setLines((prev) => [...prev, ...newLines]);
      setHistory((h) => [...h, trimmed]);
      setHistoryIndex(null);
      return;
    }

    const handler = COMMANDS[lower] || COMMANDS[cmd];

    if (handler) {
      const output = handler(arg);
      newLines.push({ type: "output", text: output });
    } else {
      const funnies = [
        `Command not found: '${trimmed}'. Even my AI core is confused.`,
        `'${trimmed}' is not recognized. Try 'help' before you break something.`,
        `Unknown command. FRIDAY is judging you silently.`,
      ];
      newLines.push({
        type: "error",
        text: funnies[Math.floor(Math.random() * funnies.length)],
      });
    }

    setLines((prev) => [...prev, ...newLines]);
    setHistory((h) => [...h, trimmed]);
    setHistoryIndex(null);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIndex =
        historyIndex === null ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex === null) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(null);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
    }
  }

  return (
    <div className="terminal" onClick={focusInput}>
      <div className="term-scroll" ref={bodyRef}>
        {lines.map((l, i) => (
          <div key={i} className={`term-line term-${l.type}`}>
            {l.type === "input" ? (
              <>
                <span className="prompt-tag">nitin@nk-os:~$</span> {l.text}
              </>
            ) : (
              l.text.split("\n").map((t, j) => <div key={j}>{t}</div>)
            )}
          </div>
        ))}
      </div>
      <div className="term-input-row">
        <span className="prompt-tag">nitin@nk-os:~$</span>
        <input
          ref={inputRef}
          className="term-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          spellCheck="false"
        />
      </div>
    </div>
  );
}

export default Terminal;