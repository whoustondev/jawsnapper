(() => {
  const ticker = document.querySelector(".ticker");
  const track = ticker?.querySelector(".ticker-track");
  const initialGroups = track ? [...track.querySelectorAll(".ticker-group")] : [];
  if (!ticker || !track || initialGroups.length === 0) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let animationFrame = null;
  let lastTimestamp = 0;
  let offset = 0;
  let groupGap = 0;
  const speed = 72;
  const templateMarkup = initialGroups[0].outerHTML;

  function fillTrack() {
    track.innerHTML = templateMarkup + templateMarkup;
    const minimumWidth = ticker.clientWidth * 2.5;
    while (track.scrollWidth < minimumWidth) {
      track.insertAdjacentHTML("beforeend", templateMarkup);
    }
  }

  function measure() {
    track.style.transform = "translateX(0)";
    offset = 0;
    groupGap = parseFloat(window.getComputedStyle(track).gap) || 0;
  }

  function step(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const deltaSeconds = (timestamp - lastTimestamp) / 1000;
    lastTimestamp = timestamp;
    offset -= speed * deltaSeconds;
    let firstGroup = track.firstElementChild;
    while (firstGroup) {
      const firstWidth = firstGroup.getBoundingClientRect().width + groupGap;
      if (-offset < firstWidth) break;
      offset += firstWidth;
      track.appendChild(firstGroup);
      firstGroup = track.firstElementChild;
    }
    track.style.transform = `translateX(${offset}px)`;
    animationFrame = window.requestAnimationFrame(step);
  }

  function start() {
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    lastTimestamp = 0;
    fillTrack();
    measure();
    if (reducedMotion.matches) return;
    animationFrame = window.requestAnimationFrame(step);
  }

  window.addEventListener("resize", start);
  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", start);
  }
  if (document.fonts?.ready) document.fonts.ready.then(start);
  else window.addEventListener("load", start, { once: true });
})();
