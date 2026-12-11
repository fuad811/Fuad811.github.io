/*
 * game.js – "Campus Walk", an explorable About page.
 * Move with arrow keys / WASD, the on-screen pad, or click any open tile
 * to walk there. Each stop reveals part of the resume and adds a stamp.
 * Content comes from game-data.js (MAP and STOPS).
 */
(function () {
  const board = document.getElementById("board");
  const panel = document.getElementById("stop-panel");
  const passport = document.getElementById("passport");
  const counter = document.getElementById("stamp-count");
  const finale = document.getElementById("finale");

  const ROWS = MAP.length;
  const COLS = MAP[0].length;
  const BLOCKED = new Set(["T", "W"]);
  const visited = new Set();
  const stopKeys = Object.keys(STOPS);

  let player = { r: 0, c: 0 };
  let walkTimer = null;
  const cells = [];

  // ---------- Build the board ----------
  board.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${ROWS}, 1fr)`;
  MAP.forEach((row, r) => {
    cells[r] = [];
    [...row].forEach((ch, c) => {
      const cell = document.createElement("div");
      cell.className = "tile " + tileClass(ch);
      if (ch === "S") player = { r, c };
      if (STOPS[ch]) {
        cell.innerHTML = `<span class="stop-icon">${STOPS[ch].icon}</span><span class="stop-label">${STOPS[ch].name}</span>`;
        cell.dataset.stop = ch;
      } else if (ch === "T") {
        cell.textContent = (r + c) % 3 === 0 ? "🌲" : "🌳";
      }
      cell.addEventListener("click", () => walkTo(r, c));
      board.appendChild(cell);
      cells[r][c] = cell;
    });
  });

  const token = document.createElement("div");
  token.className = "player";
  token.setAttribute("aria-label", "You");
  board.appendChild(token);

  // ---------- Passport ----------
  stopKeys.forEach((k) => {
    const s = document.createElement("li");
    s.id = "stamp-" + k;
    s.innerHTML = `<span>${STOPS[k].icon}</span>${STOPS[k].stamp}`;
    s.title = "Visit " + STOPS[k].name;
    s.addEventListener("click", () => visited.has(k) && showStop(k));
    passport.appendChild(s);
  });

  function tileClass(ch) {
    if (ch === "T") return "tree";
    if (ch === "W") return "water";
    if (ch === "#" || ch === "S") return "path";
    if (STOPS[ch]) return "stop";
    return "grass";
  }

  function placeToken() {
    token.style.transform = `translate(${player.c * 100}%, ${player.r * 100}%)`;
    token.style.width = `${100 / COLS}%`;
    token.style.height = `${100 / ROWS}%`;
  }

  function canStand(r, c) {
    return r >= 0 && c >= 0 && r < ROWS && c < COLS && !BLOCKED.has(MAP[r][c]);
  }

  function step(dr, dc) {
    const r = player.r + dr, c = player.c + dc;
    if (!canStand(r, c)) {
      token.classList.remove("bump");
      void token.offsetWidth; // restart animation
      token.classList.add("bump");
      return false;
    }
    player = { r, c };
    placeToken();
    const ch = MAP[r][c];
    if (STOPS[ch]) showStop(ch);
    return true;
  }

  // Breadth-first search for click-to-walk.
  function findPath(tr, tc) {
    const key = (r, c) => r + "," + c;
    const prev = new Map([[key(player.r, player.c), null]]);
    const queue = [[player.r, player.c]];
    while (queue.length) {
      const [r, c] = queue.shift();
      if (r === tr && c === tc) break;
      for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nr = r + dr, nc = c + dc;
        if (canStand(nr, nc) && !prev.has(key(nr, nc))) {
          prev.set(key(nr, nc), [r, c]);
          queue.push([nr, nc]);
        }
      }
    }
    if (!prev.has(key(tr, tc))) return null;
    const path = [];
    for (let at = [tr, tc]; at; at = prev.get(key(at[0], at[1]))) path.unshift(at);
    return path.slice(1);
  }

  function walkTo(r, c) {
    clearInterval(walkTimer);
    const path = findPath(r, c);
    if (!path) return;
    walkTimer = setInterval(() => {
      const next = path.shift();
      if (!next) return clearInterval(walkTimer);
      step(next[0] - player.r, next[1] - player.c);
    }, 120);
  }

  function showStop(k) {
    const s = STOPS[k];
    panel.innerHTML = `
      <p class="eyebrow">${s.icon} Stop ${stopKeys.indexOf(k) + 1} of ${stopKeys.length}</p>
      <h2>${s.name}</h2>
      <p>${s.text}</p>
      <ul>${s.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    panel.classList.remove("pop");
    void panel.offsetWidth;
    panel.classList.add("pop");

    if (!visited.has(k)) {
      visited.add(k);
      document.getElementById("stamp-" + k).classList.add("got");
      counter.textContent = `${visited.size} / ${stopKeys.length}`;
      if (visited.size === stopKeys.length) finale.hidden = false;
    }
  }

  // ---------- Controls ----------
  const DIRS = {
    ArrowUp: [-1, 0], w: [-1, 0], W: [-1, 0],
    ArrowDown: [1, 0], s: [1, 0], S: [1, 0],
    ArrowLeft: [0, -1], a: [0, -1], A: [0, -1],
    ArrowRight: [0, 1], d: [0, 1], D: [0, 1],
  };
  document.addEventListener("keydown", (e) => {
    const d = DIRS[e.key];
    if (!d) return;
    e.preventDefault();
    clearInterval(walkTimer);
    step(d[0], d[1]);
  });
  document.querySelectorAll("[data-dir]").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearInterval(walkTimer);
      const [dr, dc] = btn.dataset.dir.split(",").map(Number);
      step(dr, dc);
    });
  });

  document.getElementById("reset").addEventListener("click", () => location.reload());

  placeToken();
})();
