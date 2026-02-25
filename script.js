/* ============================================================
   CHRONO — Digital Stopclock
   script.js
   ============================================================ */

/* ----------------------------------------------------------
   State Variables
   ---------------------------------------------------------- */
let startTime     = 0;       // Wall-clock time when timer last started
let elapsed       = 0;       // Total ms elapsed (persists across pause/resume)
let timerInterval = null;    // setInterval handle
let running       = false;   // Is the timer currently ticking?
let laps          = [];      // Array of { total, lapTime } objects
let lastLapElapsed = 0;      // Elapsed ms at the moment of the last lap

/* ----------------------------------------------------------
   DOM References
   ---------------------------------------------------------- */
const timeMain       = document.getElementById('timeMain');
const timeMs         = document.getElementById('timeMs');
const statusPill     = document.getElementById('statusPill');
const statusText     = document.getElementById('statusText');
const mainBtn        = document.getElementById('mainBtn');
const lapBtn         = document.getElementById('lapBtn');
const resetBtn       = document.getElementById('resetBtn');
const lapsList       = document.getElementById('lapsList');
const emptyLaps      = document.getElementById('emptyLaps');
const lapCount       = document.getElementById('lapCount');
const lapsCountLabel = document.getElementById('lapsCountLabel');
const progressBar    = document.getElementById('progressBar');

/* ----------------------------------------------------------
   Utility — Time Formatters
   ---------------------------------------------------------- */

/**
 * Formats milliseconds into HH:MM:SS string.
 * @param {number} ms
 * @returns {string}
 */
function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return [
    String(h).padStart(2, '0'),
    String(m).padStart(2, '0'),
    String(s).padStart(2, '0'),
  ].join(':');
}

/**
 * Formats milliseconds into centisecond suffix, e.g. ".07"
 * @param {number} ms
 * @returns {string}
 */
function formatMs(ms) {
  return '.' + String(Math.floor((ms % 1000) / 10)).padStart(2, '0');
}

/* ----------------------------------------------------------
   Progress Ring
   ---------------------------------------------------------- */

/** Circumference of the SVG circle (r = 54) */
const CIRCUMFERENCE = 2 * Math.PI * 54; // ≈ 339.29

/**
 * Updates the SVG progress ring to reflect elapsed seconds within
 * the current minute (one full sweep = 60 seconds).
 * @param {number} ms
 */
function updateProgress(ms) {
  const secsInMin = (ms / 1000) % 60;
  const pct = secsInMin / 60;
  progressBar.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
}

/* ----------------------------------------------------------
   Core Timer Tick
   ---------------------------------------------------------- */

/**
 * Called every ~30ms by setInterval.
 * Uses Date.now() anchoring so accuracy never drifts.
 */
function tick() {
  elapsed = Date.now() - startTime;
  timeMain.textContent = formatTime(elapsed);
  timeMs.textContent   = formatMs(elapsed);
  updateProgress(elapsed);
}

/* ----------------------------------------------------------
   UI State Manager
   ---------------------------------------------------------- */

/**
 * Updates all UI elements to reflect the running / paused state.
 * @param {boolean} state - true = running, false = paused/stopped
 */
function setRunning(state) {
  running = state;

  // Time display colour
  timeMain.classList.toggle('running', state);

  // Status pill
  statusPill.classList.toggle('running', state);
  statusText.textContent = state
    ? 'RUNNING'
    : elapsed > 0 ? 'PAUSED' : 'READY';

  // Main button label & colour
  mainBtn.textContent = state
    ? 'Pause'
    : elapsed > 0 ? 'Resume' : 'Start';
  mainBtn.classList.toggle('pause-mode', state);

  // Lap button — only active while running
  lapBtn.disabled = !state;

  // Reset button — only available when paused with elapsed time
  resetBtn.disabled = state || elapsed === 0;
}

/* ----------------------------------------------------------
   Event Listeners
   ---------------------------------------------------------- */

/** START / PAUSE / RESUME */
mainBtn.addEventListener('click', () => {
  if (!running) {
    // Start or resume: anchor startTime to current wall clock
    startTime     = Date.now() - elapsed;
    timerInterval = setInterval(tick, 30);
    setRunning(true);
    resetBtn.disabled = true;   // Can't reset while running
  } else {
    // Pause: freeze elapsed, clear interval
    clearInterval(timerInterval);
    setRunning(false);
    resetBtn.disabled = false;
  }
});

/** RESET */
resetBtn.addEventListener('click', () => {
  // Stop any running interval
  clearInterval(timerInterval);

  // Reset all state variables
  elapsed        = 0;
  lastLapElapsed = 0;
  laps           = [];

  // Reset display
  timeMain.textContent                     = '00:00:00';
  timeMs.textContent                       = '.00';
  progressBar.style.strokeDashoffset      = CIRCUMFERENCE;
  lapCount.textContent                     = '0';
  lapsCountLabel.textContent              = '—';

  // Reset laps list to empty state
  lapsList.innerHTML = '';
  lapsList.appendChild(emptyLaps);
  emptyLaps.style.display = '';

  // Reset button states
  setRunning(false);
  resetBtn.disabled     = true;
  mainBtn.textContent   = 'Start';
  mainBtn.classList.remove('pause-mode');
});

/** LAP */
lapBtn.addEventListener('click', () => {
  if (!running) return;

  const lapTime = elapsed - lastLapElapsed;
  laps.push({ total: elapsed, lapTime });
  lastLapElapsed = elapsed;

  renderLaps();
});

/* ----------------------------------------------------------
   Lap List Renderer
   ---------------------------------------------------------- */

/**
 * Re-renders the full lap list, recalculating best/slowest
 * badges on every update.
 */
function renderLaps() {
  // Update counters
  lapCount.textContent       = laps.length;
  lapsCountLabel.textContent = laps.length + (laps.length === 1 ? ' LAP' : ' LAPS');

  // Hide empty placeholder
  emptyLaps.style.display = 'none';

  // Find fastest and slowest lap times (only meaningful with 2+ laps)
  const times   = laps.map(l => l.lapTime);
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);

  // Clear and rebuild list (newest lap at top)
  lapsList.innerHTML = '';

  [...laps].reverse().forEach((lap, i) => {
    const idx       = laps.length - i;
    const isFastest = laps.length > 1 && lap.lapTime === minTime;
    const isSlowest = laps.length > 1 && lap.lapTime === maxTime;

    // Build row element
    const item = document.createElement('div');
    item.className = 'lap-item'
      + (isFastest ? ' fastest' : '')
      + (isSlowest ? ' slowest' : '');

    // Badge markup
    const badge = isFastest
      ? '<span class="lap-badge fast">Best</span>'
      : isSlowest
        ? '<span class="lap-badge slow">Slow</span>'
        : '<span class="lap-badge normal">—</span>';

    item.innerHTML = `
      <span class="lap-num">LAP ${String(idx).padStart(2, '0')}</span>
      <span class="lap-time">${formatTime(lap.lapTime)}${formatMs(lap.lapTime)}</span>
      ${badge}
    `;

    lapsList.appendChild(item);
  });
}
