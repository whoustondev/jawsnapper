(() => {
  const el = document.getElementById("swap");
  if (!el) return;
  const words = ["keep running.", "ship.", "stay up.", "get used."];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % words.length;
    el.style.opacity = "0";
    setTimeout(() => { el.textContent = words[i]; el.style.opacity = "1"; }, 180);
  }, 2200);
  el.style.transition = "opacity .18s ease";
})();
