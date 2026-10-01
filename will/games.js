(() => {
  const snakeCanvas = document.getElementById("snake");
  const stackCanvas = document.getElementById("stack");
  if (snakeCanvas) startSnake(snakeCanvas);
  if (stackCanvas) startStack(stackCanvas);

  function startSnake(canvas) {
    const ctx = canvas.getContext("2d");
    const grid = 20;
    let snake = [{x: 8, y: 10}];
    let dir = {x: 1, y: 0};
    let next = {x: 1, y: 0};
    let food = {x: 14, y: 8};
    let alive = true;
    let score = 0;
    function place() { food = {x: Math.floor(Math.random()*20), y: Math.floor(Math.random()*20)}; }
    function turn(x, y) { if (x === -dir.x && y === -dir.y) return; next = {x, y}; }
    window.addEventListener("keydown", (e) => {
      const map = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0], w:[0,-1], s:[0,1], a:[-1,0], d:[1,0]};
      if (map[e.key]) { e.preventDefault(); turn(...map[e.key]); }
    });
    canvas.addEventListener("pointerdown", (e) => {
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2;
      const y = e.clientY - r.top - r.height/2;
      if (Math.abs(x) > Math.abs(y)) turn(x > 0 ? 1 : -1, 0);
      else turn(0, y > 0 ? 1 : -1);
    });
    setInterval(() => {
      if (!alive) return;
      dir = next;
      const head = {x: snake[0].x + dir.x, y: snake[0].y + dir.y};
      if (head.x < 0 || head.y < 0 || head.x >= 20 || head.y >= 20 || snake.some(p => p.x === head.x && p.y === head.y)) alive = false;
      else {
        snake.unshift(head);
        if (head.x === food.x && head.y === food.y) { score += 1; place(); }
        else snake.pop();
      }
      ctx.fillStyle = "#10202b"; ctx.fillRect(0,0,canvas.width,canvas.height);
      ctx.fillStyle = "#e3b15a"; ctx.fillRect(food.x*grid, food.y*grid, grid-1, grid-1);
      ctx.fillStyle = "#eef4f7"; snake.forEach(p => ctx.fillRect(p.x*grid, p.y*grid, grid-1, grid-1));
      ctx.fillStyle = "#fff"; ctx.font = "16px Inter, sans-serif";
      ctx.fillText(alive ? "Score " + score : "Done. Tap to restart. " + score, 12, 24);
      if (!alive) canvas.onclick = () => { snake=[{x:8,y:10}]; dir={x:1,y:0}; next=dir; score=0; alive=true; };
    }, 140);
  }

  function startStack(canvas) {
    const ctx = canvas.getContext("2d");
    const cols = 10, rows = 16, size = 24;
    const shapes = [[[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]], [[1,0,0],[1,1,1]], [[0,0,1],[1,1,1]]];
    let board = Array.from({length: rows}, () => Array(cols).fill(0));
    let piece = spawn();
    let score = 0;
    function spawn() { return {s: shapes[Math.floor(Math.random()*shapes.length)], x: 3, y: 0}; }
    function hit(p, dx, dy) {
      return p.s.some((row, y) => row.some((cell, x) => cell && (board[p.y+y+dy] === undefined || board[p.y+y+dy][p.x+x+dx] !== 0)));
    }
    function lock() {
      piece.s.forEach((row, y) => row.forEach((cell, x) => { if (cell && board[piece.y+y]) board[piece.y+y][piece.x+x] = 1; }));
      board = board.filter(row => row.some(c => !c));
      score += rows - board.length;
      while (board.length < rows) board.unshift(Array(cols).fill(0));
      piece = spawn();
      if (hit(piece, 0, 0)) board = Array.from({length: rows}, () => Array(cols).fill(0));
    }
    function rotate() {
      const s = piece.s[0].map((_, i) => piece.s.map(row => row[i]).reverse());
      const old = piece.s; piece.s = s; if (hit(piece, 0, 0)) piece.s = old;
    }
    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" && !hit(piece, -1, 0)) piece.x--;
      if (e.key === "ArrowRight" && !hit(piece, 1, 0)) piece.x++;
      if (e.key === "ArrowUp") rotate();
      if (e.key === "ArrowDown" && !hit(piece, 0, 1)) piece.y++;
    });
    setInterval(() => {
      if (hit(piece, 0, 1)) lock(); else piece.y++;
      ctx.fillStyle = "#10202b"; ctx.fillRect(0,0,canvas.width,canvas.height);
      board.forEach((row, y) => row.forEach((cell, x) => { if (cell) { ctx.fillStyle = "#7fbfce"; ctx.fillRect(x*size, y*size, size-1, size-1); } }));
      piece.s.forEach((row, y) => row.forEach((cell, x) => { if (cell) { ctx.fillStyle = "#e3b15a"; ctx.fillRect((piece.x+x)*size, (piece.y+y)*size, size-1, size-1); } }));
      ctx.fillStyle = "#fff"; ctx.fillText("Lines " + score, 8, 16);
    }, 500);
  }
})();
