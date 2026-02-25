# ⏱ CHRONO — Digital Stopclock

A sleek, modern, fully responsive digital stopclock built with **vanilla HTML, CSS, and JavaScript** — split cleanly into three separate files. No frameworks, no build tools, no dependencies.

---
## 🚀 Project Preview

<p align="center">
  <img src="Stop watch.png" width="410"/>
</p>

----

## 📁 Project Structure

```
chrono-stopclock/
│
├── index.html   ← HTML structure & layout
├── style.css    ← All styles, animations, and design tokens
└── script.js    ← Timer logic, lap tracking, DOM updates
```

---

## ✨ Features

- **Start / Pause / Resume** — Full control over the timer
- **Lap Recording** — Capture lap times with automatic **Best** and **Slowest** highlighting
- **Millisecond Precision** — Displays hours, minutes, seconds, and centiseconds
- **Animated Progress Ring** — Visual 60-second sweep per minute
- **Smooth Animations** — Lap entries animate in, status pill pulses while running
- **Ambient Aesthetic UI** — Grid background, glowing blobs, gradient accent bar
- **Fully Responsive** — Works on mobile, tablet, and desktop
- **Zero Dependencies** — Just three plain files

---

## 🚀 Running Locally (From Scratch)

> **Important:** Because the files reference each other (`index.html` links to `style.css` and `script.js`), you **cannot** simply double-click `index.html` in some browsers — the browser may block local file loading. Use one of the methods below instead.

---

### Option 1 — VS Code + Live Server ✅ Recommended

1. **Download** the three files into a folder, e.g. `chrono-stopclock/`
2. **Install VS Code** → [https://code.visualstudio.com](https://code.visualstudio.com)
3. **Install the Live Server extension**
   - Open VS Code → press `Ctrl+Shift+X` (Windows/Linux) or `Cmd+Shift+X` (Mac)
   - Search **"Live Server"** by Ritwick Dey → click **Install**
4. Open the `chrono-stopclock/` folder in VS Code (`File → Open Folder`)
5. Right-click `index.html` in the Explorer panel → **"Open with Live Server"**
6. Your browser opens at:
   ```
   http://127.0.0.1:5500/index.html
   ```

> 💡 Any file you save will hot-reload in the browser automatically.

---

### Option 2 — Python built-in server

If you have Python installed (check with `python --version`):

```bash
# Navigate to your project folder
cd path/to/chrono-stopclock

# Python 3
python -m http.server 8080

# Python 2 (older systems)
python -m SimpleHTTPServer 8080
```

Then open your browser at:
```
http://localhost:8080
```

---

### Option 3 — Node.js (npx serve)

If you have Node.js installed:

```bash
cd path/to/chrono-stopclock
npx serve .
```

Follow the URL printed in your terminal.

---

### Option 4 — Node.js (http-server, global install)

```bash
npm install -g http-server
cd path/to/chrono-stopclock
http-server
```

Open `http://localhost:8080` in your browser.

---

## 🎮 How to Use

| Button | State | Action |
|--------|-------|--------|
| **Start** | Idle | Begin timing |
| **Pause** | Running | Freeze the timer |
| **Resume** | Paused | Continue from where paused |
| **Lap** | Running only | Record current lap split |
| **Reset** | Paused only | Clear all data and return to zero |

### Lap Badges
Requires at least **2 laps** to activate:
- 🟢 **Best** — Fastest individual lap (teal border + highlight)
- 🔴 **Slow** — Slowest individual lap (red border + highlight)

---

## 🎨 Customising the Design

All design tokens live at the top of `style.css` inside `:root {}`:

```css
:root {
  --bg:      #080a0f;   /* Page background colour */
  --card:    #111827;   /* Clock card background */
  --accent:  #00f5c4;   /* Primary accent — teal glow, ring, running state */
  --accent2: #7c3aed;   /* Secondary accent — purple ambient blob */
  --accent3: #f59e0b;   /* Pause button amber colour */
  --text:    #f0f4ff;   /* Primary text */
  --muted:   #4b5563;   /* Secondary / muted text */
}
```

**To retheme the entire app**, just change `--accent` — the glow, progress ring, running time display, and lap highlights all update automatically.

---

## 🛠 File Reference

### `index.html`
Pure semantic HTML. Contains:
- Page `<head>` with Google Fonts and `style.css` link
- DOM structure: header, clock card, lap section, footer
- `<script src="script.js">` at the bottom of `<body>`

### `style.css`
All visual styling. Sections (marked with comments):
- CSS Custom Properties (design tokens)
- Reset & base styles
- Background grid overlay
- Ambient blobs
- Layout wrapper
- Header
- Clock card + gradient accent bar
- Status pill + pulse animation
- Time display
- Progress ring (SVG)
- Control buttons (primary / secondary / pause-mode)
- Lap list + lap rows + fastest/slowest highlights
- Empty state placeholder
- Footer
- Responsive breakpoints

### `script.js`
All application logic. Sections (marked with comments):
- **State variables** — `elapsed`, `running`, `laps`, etc.
- **DOM references** — cached `getElementById` calls
- **Formatters** — `formatTime(ms)`, `formatMs(ms)`
- **Progress ring** — `updateProgress(ms)`
- **Tick function** — called every 30ms while running
- **`setRunning(state)`** — central UI state manager
- **Event listeners** — Start/Pause, Reset, Lap buttons
- **`renderLaps()`** — rebuilds the lap list DOM with badge logic

---

## 📐 Technical Notes

### Timer Accuracy (No Drift)
The timer anchors to `Date.now()` rather than summing interval ticks:

```js
// On start/resume:
startTime = Date.now() - elapsed;

// On every tick:
elapsed = Date.now() - startTime;
```

This means pausing, resuming, or browser throttling will **never cause drift** — accuracy is always tied to the system wall clock.

### Render Rate
`setInterval(tick, 30)` ≈ 33 fps — smooth enough for centisecond display without being wasteful.

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 88+ | ✅ Full |
| Firefox 85+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 88+ | ✅ Full |
| Mobile (iOS/Android) | ✅ Responsive |

---

*Built for precision. Designed for humans.*
