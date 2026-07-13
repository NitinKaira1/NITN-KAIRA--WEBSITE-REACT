/* ================= DATA ================= */

export const PROJECTS = [
  {
    id: "nkflow",
    title: "nkflow",
    tag: "ACTIVE",
    date: "Sep 2025",
    stack: ["Python", "LangChain", "OpenAI API"],
    desc: "Python library that generates fully coded files (HTML, CSS, JS, etc.) from natural language prompts.",
    details:
      "A single-call API — pass a prompt and output filename — that writes complete, working code to disk and can optionally execute it. Built on LangChain with LLM-driven code generation.",
    link: "github.com/NitinKaira1/nkflow",
  },
  {
    id: "leadintel",
    title: "LeadIntel",
    tag: "DEPLOYED",
    date: "Jun 2026",
    stack: ["Python"],
    desc: "Lead generation tool that discovers business websites from search results and extracts contact emails.",
    details:
      "Built an export pipeline to organize leads into Excel sheets for sales/marketing use, turning raw search results into ready-to-use outreach lists.",
    link: "github.com/NitinKaira1/LeadIntel",
  },
  {
    id: "master-tapper",
    title: "Master Tapper",
    tag: "SHIPPED",
    date: "May 2025",
    stack: ["Unity", "C#"],
    desc: "Tap-based game built in Unity, published live on itch.io.",
    details:
      "Designed and developed the full gameplay loop, UI, and core mechanics from scratch as a solo project.",
    link: "nitinkai.itch.io/master-tapper",
  },
  {
    id: "wishbound",
    title: "Wishbound",
    tag: "DEPLOYED",
    date: "Oct 2025",
    stack: ["Python"],
    desc: "Interactive narrative game where player choices ('wishes') shape branching story outcomes.",
    details:
      "Designed game logic to handle multiple story paths and consequences based on user decisions, with a fully branching narrative tree.",
    link: "github.com/NitinKaira1/Wishbound",
  },
  {
    id: "chibi",
    title: "AI Assistant (Chibi)",
    tag: "IN PROGRESS",
    date: "Ongoing",
    stack: ["Python", "Offline AI Models", "API Integration"],
    desc: "Real-time AI assistant with a chibi-style interface combining offline models, live search, and API calls.",
    details:
      "Implementing automatic application detection and launch functionality by locating and opening installed programs via stored file paths.",
    link: null,
  },
];

export const SKILL_CATEGORIES = {
  Languages: [
    ["Python", "Strong"],
    ["Java", "Solid"],
    ["C / C++", "Solid"],
    ["C#", "Solid"],
    ["JavaScript", "Solid"],
    ["HTML / CSS", "Strong"],
  ],
  "Data & ML": [
    ["Machine Learning", "Solid"],
    ["Data Analysis", "Solid"],
    ["Statistics & Probability", "Working"],
  ],
  "Tools & Systems": [
    ["SQL (MySQL)", "Solid"],
    ["Git / GitHub", "Strong"],
    ["PyQt6", "Working"],
  ],
  "Game Dev": [
    ["Unity", "Solid"],
    ["Game Design", "Solid"],
  ],
  Core: [
    ["API Integration", "Strong"],
    ["Problem Solving", "Strong"],
  ],
};

export const ARSENAL = [
  { name: "Python", icon: "🐍", rarity: "LEGENDARY", desc: "Primary language across ML projects, tools, and automation scripts.", strength: 95, proj: "nkflow, LeadIntel, Wishbound" },
  { name: "Unity", icon: "🎮", rarity: "EPIC", desc: "Game engine used to build and ship Master Tapper.", strength: 78, proj: "Master Tapper" },
  { name: "C#", icon: "🎮", rarity: "RARE", desc: "Gameplay scripting language paired with Unity.", strength: 74, proj: "Master Tapper" },
  { name: "LangChain", icon: "🔗", rarity: "EPIC", desc: "LLM orchestration framework powering natural-language-to-code generation.", strength: 80, proj: "nkflow" },
  { name: "SQL", icon: "🗄️", rarity: "RARE", desc: "MySQL for structured data storage and querying.", strength: 72, proj: "Coursework, side projects" },
  { name: "Git / GitHub", icon: "🌿", rarity: "LEGENDARY", desc: "Version control — used across every shipped project.", strength: 90, proj: "All projects" },
  { name: "PyQt6", icon: "🖥️", rarity: "RARE", desc: "Desktop GUI toolkit for building local Python applications.", strength: 65, proj: "AI Assistant (Chibi)" },
  { name: "JavaScript", icon: "🟨", rarity: "RARE", desc: "Used for web-facing tooling and generated front-end code.", strength: 70, proj: "nkflow output" },
];

export const MISSIONS = [
  { id: "MISSION 001", title: "Started B.Tech AI & Data Science", reward: "+100 XP", done: true },
  { id: "MISSION 002", title: "Shipped Master Tapper on itch.io", reward: "+200 XP", done: true },
  { id: "MISSION 003", title: "Built nkflow — AI Code Generator", reward: "+300 XP", done: true },
  { id: "MISSION 004", title: "Built Wishbound — Branching Story Game", reward: "+250 XP", done: true },
  { id: "MISSION 005", title: "Deployed LeadIntel", reward: "+300 XP", done: true },
  { id: "MISSION 006", title: "Ship AI Assistant (Chibi)", reward: "+400 XP", done: false },
  { id: "MISSION 007", title: "Land AI/ML or Game Dev Internship", reward: "??? XP", done: false },
];

/* ================= WINDOW SIZE CONFIG ================= */

export const WINDOW_CONFIG = {
  home: { title: "HOME // DASHBOARD", w: 600, h: 460 },
  projects: { title: "PROJECT DATABASE", w: 680, h: 520 },
  skills: { title: "NEURAL SKILL SCANNER", w: 560, h: 460 },
  terminal: { title: "TERMINAL", w: 520, h: 380 },
  arsenal: { title: "ARSENAL // INVENTORY", w: 600, h: 460 },
  missions: { title: "MISSION LOG", w: 460, h: 480 },
  lab: { title: "FUN LAB", w: 480, h: 320 },
  contact: { title: "CONTACT // SECURE CHANNEL", w: 420, h: 480 },
};

export function getWindowConfig(id) {
  if (WINDOW_CONFIG[id]) return WINDOW_CONFIG[id];
  const proj = PROJECTS.find((p) => `proj-${p.id}` === id);
  if (proj) return { title: proj.title.toUpperCase(), w: 460, h: 420 };
  return { title: id, w: 480, h: 380 };
}

/* ================= CONTENT RENDERERS ================= */

function HomeContent() {
  return (
    <div>
      <div className="id-card">
        <div className="eyebrow">USER DETECTED</div>
        <div className="big-name">NITIN KAIRA</div>
        <div className="role-tags">
          <span className="tag-chip">AI/ML STUDENT</span>
          <span className="tag-chip">GAME DEV</span>
          <span className="tag-chip">DELHI, INDIA</span>
        </div>
        <div className="status-line">
          <span className="dot-inline"></span> STATUS: SEEKING INTERNSHIP
        </div>
        <div className="hairline"></div>
        <div className="eyebrow">CURRENT OBJECTIVE</div>
        <div className="objective">
          B.Tech AI & Data Science student building ML tools and games — seeking
          an internship in AI/ML or game development.
        </div>
      </div>
      <div className="widget-grid">
        <div className="widget">
          <div className="w-label">EDUCATION</div>
          <div className="w-value" style={{ fontSize: "13px" }}>ADGIPS, GGSIPU</div>
          <div className="w-sub">B.Tech AI & DS · Exp. 2028</div>
        </div>
        <div className="widget">
          <div className="w-label">CGPA</div>
          <div className="w-value">8.44</div>
          <div className="w-sub">through 3rd semester</div>
        </div>
        <div className="widget">
          <div className="w-label">PROJECTS SHIPPED</div>
          <div className="w-value">{PROJECTS.filter((p) => p.tag !== "IN PROGRESS").length}</div>
          <div className="w-sub">public repos & builds</div>
        </div>
        <div className="widget">
          <div className="w-label">CURRENT BUILD</div>
          <div className="w-value" style={{ fontSize: "13px" }}>AI Assistant (Chibi)</div>
          <div className="w-sub">In progress</div>
        </div>
        <div className="widget">
          <div className="w-label">LOCATION</div>
          <div className="w-value" style={{ fontSize: "13px" }}>Delhi / NCR</div>
          <div className="w-sub">Available immediately</div>
        </div>
        <div className="widget">
          <div className="w-label">LANGUAGES</div>
          <div className="w-value" style={{ fontSize: "13px" }}>EN · HI</div>
          <div className="w-sub">Fluent</div>
        </div>
      </div>
    </div>
  );
}

function ProjectsContent({ openWindow }) {
  return (
    <div>
      <div className="eyebrow">CLASSIFIED PROJECT DATABASE — {PROJECTS.length} FILES INDEXED</div>
      <div className="hairline"></div>
      <div className="file-grid">
        {PROJECTS.map((p) => (
          <div
            key={p.id}
            className="file-card"
            onClick={() => openWindow(`proj-${p.id}`)}
          >
            <div className="stamp">{p.tag}</div>
            <div className="fid">{p.date}</div>
            <div className="ftitle">{p.title}</div>
            <div className="fdesc">{p.desc}</div>
            <div className="stack-row">
              {p.stack.map((s) => (
                <span className="stack-chip" key={s}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectDetailContent({ projectId }) {
  const p = PROJECTS.find((x) => x.id === projectId);
  if (!p) return <p>Project not found.</p>;
  return (
    <div>
      <div className="detail-hero"></div>
      <div className="eyebrow">{p.date} // {p.tag}</div>
      <div className="section-title">{p.title}</div>
      <div className="detail-grid">
        <div className="detail-block">
          <div className="k">TECH STACK</div>
          <div className="v">{p.stack.join(", ")}</div>
        </div>
        <div className="detail-block">
          <div className="k">STATUS</div>
          <div className="v">{p.tag}</div>
        </div>
        <div className="detail-block" style={{ gridColumn: "1/-1" }}>
          <div className="k">OVERVIEW</div>
          <div className="v">{p.desc}</div>
        </div>
        <div className="detail-block" style={{ gridColumn: "1/-1" }}>
          <div className="k">DETAILS</div>
          <div className="v">{p.details}</div>
        </div>
      </div>
      {p.link && (
        <div className="link-row">
          <button
            className="ghost-btn"
            onClick={() => window.open(`https://${p.link}`, "_blank")}
          >
            OPEN LINK ↗
          </button>
        </div>
      )}
    </div>
  );
}

function SkillsContent() {
  const cats = Object.keys(SKILL_CATEGORIES);
  return (
    <div>
      <div className="eyebrow">NEURAL SCAN — ALL CATEGORIES</div>
      <div className="hairline"></div>
      {cats.map((cat) => (
        <div key={cat} style={{ marginBottom: "14px" }}>
          <div className="eyebrow" style={{ opacity: 0.9 }}>{cat.toUpperCase()}</div>
          {SKILL_CATEGORIES[cat].map(([name, conf]) => (
            <div className="skill-node" key={name}>
              <span className="sname">{name}</span>
              <span className="sconf">{conf}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

import Terminal from "./Terminal";

function ArsenalContent({ openWindow }) {
  return (
    <div>
      <div className="eyebrow">EQUIPPED TECHNOLOGIES — {ARSENAL.length} ITEMS</div>
      <div className="hairline"></div>
      <div className="inv-grid">
        {ARSENAL.map((it) => (
          <div
            className="inv-item"
            key={it.name}
            onClick={() => alert(`${it.name}\n\n${it.desc}\n\nUsed in: ${it.proj}`)}
          >
            <div className="icon">{it.icon}</div>
            <div className="iname">{it.name}</div>
            <div className="irarity">{it.rarity}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MissionsContent() {
  return (
    <div>
      <div className="eyebrow">MISSION LOG</div>
      <div className="hairline"></div>
      {MISSIONS.map((m) => (
        <div className={`mission-item ${m.done ? "done" : "locked"}`} key={m.id}>
          <div className="mid">{m.id}</div>
          <div className="mtitle">{m.title}</div>
          {m.done ? (
            <div className="mreward">REWARD: {m.reward} · COMPLETE</div>
          ) : (
            <div className="mlockedtxt">🔒 IN PROGRESS</div>
          )}
        </div>
      ))}
    </div>
  );
}

function LabContent({ onPlayReaction }) {
  return (
    <div>
      <div className="eyebrow">EXPERIMENTAL ZONE — HANDLE WITH CARE</div>
      <div className="hairline"></div>
      <div className="lab-tiles">
        <div className="lab-tile" onClick={onPlayReaction}>
          <div className="licon">⚡</div>
          <div className="ltitle">REACTION TEST</div>
        </div>
      </div>
    </div>
  );
}

function ContactContent() {
  const whatsappNumber = "919315971704";
  const whatsappMessage = encodeURIComponent(
    "Hi Nitin, I came across your portfolio and wanted to connect!"
  );

  return (
    <div>
      <div className="eyebrow">SECURE TRANSMISSION CHANNEL</div>
      <div className="hairline"></div>
      <p style={{ fontSize: "13px", color: "var(--text)", marginBottom: "16px", lineHeight: "1.5" }}>
        Pick a channel below — it'll open directly, pre-filled and ready to send.
      </p>

      <div className="contact-buttons">

        <a
          className="contact-btn whatsapp"
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="cb-icon">💬</span>
          <span className="cb-label">WhatsApp Me</span>
        </a>

        <a
          className="contact-btn email"
          href="mailto:kairaoketime@gmail.com?subject=Portfolio%20Inquiry&body=Hi%20Nitin%2C%0A%0A"
        >
          <span className="cb-icon">✉️</span>
          <span className="cb-label">Send Email</span>
        </a>

        <a
          className="contact-btn call"
          href="tel:+919315971704"
        >
          <span className="cb-icon">📞</span>
          <span className="cb-label">Call Me</span>
        </a>

      </div>

      <div className="hairline"></div>
      <div className="eyebrow">OTHER CHANNELS</div>
      <div className="contact-links">
        <span
          className="tag-chip"
          onClick={() => window.open("https://github.com/NitinKaira1", "_blank")}
        >
          GITHUB
        </span>
        <span
          className="tag-chip"
          onClick={() =>
            window.open("https://linkedin.com/in/nitin-kaira-5b7a46242", "_blank")
          }
        >
          LINKEDIN
        </span>
      </div>

      <div
        style={{
          marginTop: "14px",
          fontFamily: "var(--font-mono)",
          fontSize: "11px",
          color: "var(--dim)",
        }}
      >
        Delhi, India · Available immediately for internships
      </div>
    </div>
  );
}

/* ================= ROUTER ================= */

export function renderWindowContent(id, openWindow, onPlayReaction) {
  if (id.startsWith("proj-")) {
    const projectId = id.replace("proj-", "");
    return <ProjectDetailContent projectId={projectId} />;
  }
  switch (id) {
    case "home":
      return <HomeContent />;
    case "projects":
      return <ProjectsContent openWindow={openWindow} />;
    case "skills":
      return <SkillsContent />;
    case "terminal":
      return <Terminal />;
    case "arsenal":
      return <ArsenalContent openWindow={openWindow} />;
    case "missions":
      return <MissionsContent />;
    case "lab":
      return <LabContent onPlayReaction={onPlayReaction} />;
    case "contact":
      return <ContactContent />;
    default:
      return <p>No content.</p>;
  }
}