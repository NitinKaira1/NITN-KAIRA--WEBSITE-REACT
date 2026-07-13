# NK-OS — Nitin Kaira's Portfolio

A personal AI-system-themed portfolio built as a fully interactive, draggable-window desktop environment — not just a page you scroll, but an OS you explore.

🔗 **Live site:** [(https://nitin-kaira.netlify.app/)]

---

## Features

- 🖥️ **Window manager** — draggable, resizable, minimizable windows for every section (Projects, Skills, Terminal, Arsenal, Missions, Lab, Contact)
- 🌌 **Living galaxy background** — multi-depth parallax starfield with drifting nebulae and passing star streaks
- 🎵 **Central audio core** — an animated ring visualizer that reacts to real audio playback, with an idle pixel-art face (blinking, winking, random expressions) when nothing's playing
- 💻 **Working terminal** — real commands (`whoami`, `projects`, `skills`, `contact`, `fortune`, `cowsay`, and more), with command history via ↑/↓ arrows
- 🎨 **Live theme switching** — type `theme <color>` in the terminal to re-skin the entire interface (green, red, amber, blue, pink, mono) instantly
- 🤖 **FRIDAY AI assistant** — a floating orb-based chat assistant that can open windows and answer basic questions
- 🎮 **Hidden reaction-test mini-game** — triggered from the Lab, with a full cinematic transition sequence (ring spin-out → sliding gate → space-themed reflex game)
- 📱 **Mobile-aware** — responsive navbar with hamburger menu, landscape-optimized layout, and a rotate-device prompt for portrait mode

## Tech Stack

- **React** (Vite)
- **Vanilla CSS** with CSS custom properties for live theming
- **Canvas API** for the starfield, audio ring, and pixel-face animations
- **Web Audio API** for real-time audio visualization

## Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm run dev

# Build for production
npm run build
```

## Project Structure
src/
├── components/
│   ├── Screen.jsx          # Main app shell — navbar, window manager, background
│   ├── Window.jsx           # Reusable draggable/resizable window component
│   ├── windowContent.jsx    # Content for each window (Home, Projects, Skills, etc.)
│   ├── Terminal.jsx         # Interactive terminal with commands + theming
│   ├── Cockpit.jsx          # Central audio ring, pixel face, music player
│   ├── Assistant.jsx        # FRIDAY floating AI assistant
│   ├── BootScreen.jsx       # Startup boot animation
│   ├── GateTransition.jsx   # Sliding gate transition for the mini-game
│   ├── ReactionGame.jsx     # Hidden reaction-test mini-game
│   ├── RotateOverlay.jsx    # Portrait-mode rotate prompt
│   └── screen.css           # All styling
public/
└── audio/                   # Music tracks for the audio player

## Terminal Commands

Type `help` inside the Terminal window to see the full list. Highlights:
- `whoami`, `about`, `skills`, `projects`, `contact`, `resume`, `education`, `status`
- `theme <name>` — switch color themes (default, green, red, amber, blue, pink, mono)
- A few easter eggs worth finding on your own 👀

## Contact

- 📧 kairaoketime@gmail.com
- 💬 [WhatsApp](https://wa.me/919315971704)
- 🔗 [LinkedIn](https://linkedin.com/in/nitin-kaira-5b7a46242)
- 💻 [GitHub](https://github.com/NitinKaira1)

---

Built with equal parts curiosity, caffeine, and an unreasonable love for sci-fi UIs.
