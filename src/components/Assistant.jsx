import { useState, useRef, useEffect } from "react";

const QUICK_PHRASES = ["Open terminal", "Show projects", "Play music", "Show skills"];

function Assistant({ onOpen }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const logRef = useRef(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  function toggle() {
    setOpen((v) => {
      if (!v && messages.length === 0) {
        setMessages([{ text: "FRIDAY online. Ask me to open a module, show projects, or play music.", user: false }]);
      }
      return !v;
    });
  }

  function send(text) {
    const val = (text ?? input).trim();
    if (!val) return;
    setMessages((m) => [...m, { text: val, user: true }]);
    setInput("");
    setTimeout(() => {
      const lower = val.toLowerCase();
      let reply = "I'm not sure how to help with that yet — try 'open terminal' or 'show projects'.";
      if (lower.includes("project")) { reply = "Opening the project database now."; onOpen("projects"); }
      else if (lower.includes("terminal")) { reply = "Launching terminal."; onOpen("terminal"); }
      else if (lower.includes("skill")) { reply = "Running a neural scan of my skill set."; onOpen("skills"); }
      else if (lower.includes("contact")) { reply = "Opening the secure contact channel."; onOpen("contact"); }
      else if (lower.includes("mission")) { reply = "Pulling up the mission log."; onOpen("missions"); }
      else if (lower.includes("arsenal") || lower.includes("inventory")) { reply = "Opening arsenal inventory."; onOpen("arsenal"); }
      else if (lower.includes("lab") || lower.includes("game")) { reply = "Opening the experimental lab."; onOpen("lab"); }
      else if (lower.includes("music") || lower.includes("play")) { reply = "♪ Music core is centered on your desktop — press play."; }
      else if (lower.includes("who")) { reply = "Nitin Kaira — B.Tech AI & Data Science student, Delhi, India."; }
      setMessages((m) => [...m, { text: reply, user: false }]);
    }, 400);
  }

  return (
    <div id="ai-assistant">
      {open && (
        <div className="ai-panel open">
          <div className="ai-header">
            <span>F.R.I.D.A.Y // ASSISTANT</span>
            <span className="ai-close" onClick={() => setOpen(false)}>✕</span>
          </div>
          <div className="ai-log" ref={logRef}>
            {messages.map((m, i) => (
              <div key={i} className={`ai-msg ${m.user ? "user" : ""}`}>{m.text}</div>
            ))}
          </div>
          <div className="ai-quick">
            {QUICK_PHRASES.map((q) => (
              <div key={q} className="ai-chip" onClick={() => send(q)}>{q}</div>
            ))}
          </div>
          <div className="ai-input-row">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask FRIDAY anything..."
            />
            <button onClick={() => send()}>➤</button>
          </div>
        </div>
      )}
      <div id="ai-orb" onClick={toggle}><div className="core"></div></div>
    </div>
  );
}

export default Assistant;