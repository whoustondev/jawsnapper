(() => {
  const canvas = document.getElementById("stack");
  const startBtn = document.getElementById("start");
  const pad = document.getElementById("pad");
  if (!canvas || !startBtn) return;
  const ctx = canvas.getContext("2d");
  const cols = 10, rows = 16, size = 24;
  const shapes = [[[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,0,0],[1,1,1]], [[0,0,1],[1,1,1]]];
  let board, piece, score, timer, running = false;

  function fresh() {
    board = Array.from({length: rows}, () => Array(cols).fill(0));
    score = 0;
    piece = spawn();
    draw();
  }
  function spawn() { return {s: shapes[Math.floor(Math.random()*shapes.length)], x: 3, y: 0}; }
  function hit(p, dx, dy) {
    return p.s.some((row, y) => row.some((cell, x) => cell && (board[p.y+y+dy] === undefined || board[p.y+y+dy][p.x+x+dx] !== 0)));
  }
  function lock() {
    piece.s.forEach((row, y) => row.forEach((cell, x) => { if (cell && board[piece.y+y]) board[piece.y+y][piece.x+x] = 1; }));
    const before = board.length;
    board = board.filter(row => row.some(c => !c));
    score += before - board.length;
    while (board.length < rows) board.unshift(Array(cols).fill(0));
    piece = spawn();
    if (hit(piece, 0, 0)) stop();
  }
  function rotate() {
    const s = piece.s[0].map((_, i) => piece.s.map(row => row[i]).reverse());
    const old = piece.s; piece.s = s; if (hit(piece, 0, 0)) piece.s = old; draw();
  }
  function nudge(dx) { if (!hit(piece, dx, 0)) piece.x += dx; draw(); }
  function drop() { if (hit(piece, 0, 1)) lock(); else piece.y++; draw(); }
  function hard() { while (!hit(piece, 0, 1)) piece.y++; lock(); }
  function act(dir) {
    if (!running) return;
    if (dir === "left") nudge(-1);
    if (dir === "right") nudge(1);
    if (dir === "up") rotate();
    if (dir === "down") hard();
  }
  function draw() {
    ctx.fillStyle = "#10202b";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    board.forEach((row, y) => row.forEach((cell, x) => { if (cell) { ctx.fillStyle = "#7fbfce"; ctx.fillRect(x*size, y*size, size-1, size-1); } }));
    if (piece) piece.s.forEach((row, y) => row.forEach((cell, x) => { if (cell) { ctx.fillStyle = "#e3b15a"; ctx.fillRect((piece.x+x)*size, (piece.y+y)*size, size-1, size-1); } }));
    ctx.fillStyle = "#fff";
    ctx.fillText(running ? "Lines " + score : "Press start", 8, 16);
  }
  function stop() { running = false; clearInterval(timer); startBtn.textContent = "Start"; draw(); }
  function start() {
    if (running) return;
    fresh(); running = true; startBtn.textContent = "Running"; timer = setInterval(drop, 520);
  }
  function dirFrom(el, x, y) {
    const r = el.getBoundingClientRect();
    const dx = x - (r.left + r.width / 2);
    const dy = y - (r.top + r.height / 2);
    if (Math.abs(dx) < 24 && Math.abs(dy) < 24) return "up";
    return Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
  }
  startBtn.addEventListener("click", start);
  const stage = document.getElementById("stage");
  if (stage) {
    stage.addEventListener("touchmove", (e) => e.preventDefault(), {passive: false});
    stage.addEventListener("gesturestart", (e) => e.preventDefault());
  }
  if (pad) pad.addEventListener("pointerdown", (e) => { e.preventDefault(); act(dirFrom(pad, e.clientX, e.clientY)); });
  let sx = 0, sy = 0;
  canvas.addEventListener("pointerdown", (e) => { sx = e.clientX; sy = e.clientY; });
  canvas.addEventListener("pointerup", (e) => {
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.hypot(dx, dy) < 18) act("up");
    else act(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
  });
  window.addEventListener("keydown", (e) => {
    if (!running) return;
    if (e.key === "ArrowLeft") act("left");
    if (e.key === "ArrowRight") act("right");
    if (e.key === "ArrowUp") act("up");
    if (e.key === "ArrowDown") act("down");
  });
  fresh();
})();
