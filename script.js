(() => {
  "use strict";
  const birthday = new Date("2026-12-25T00:00:00+05:30").getTime();
  const ids = ["days", "hours", "minutes", "seconds"];
  const pad = value => String(value).padStart(2, "0");

  function updateCountdown() {
    const remaining = Math.max(0, birthday - Date.now());
    const values = [
      Math.floor(remaining / 86400000),
      Math.floor((remaining % 86400000) / 3600000),
      Math.floor((remaining % 3600000) / 60000),
      Math.floor((remaining % 60000) / 1000)
    ];
    ids.forEach((id, index) => {
      const element = document.getElementById(id);
      if (element) element.textContent = pad(values[index]);
    });
  }

  const snow = document.getElementById("snow");
  if (snow && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (let i = 0; i < 42; i += 1) {
      const flake = document.createElement("span");
      flake.className = "flake";
      flake.textContent = "❄";
      flake.style.left = Math.random() * 100 + "%";
      flake.style.animationDuration = 7 + Math.random() * 12 + "s";
      flake.style.animationDelay = -Math.random() * 18 + "s";
      flake.style.fontSize = 8 + Math.random() * 13 + "px";
      snow.appendChild(flake);
    }
  }

  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");
  if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", () => {
      surpriseMessage.hidden = false;
      surpriseMessage.scrollIntoView({ behavior: "smooth", block: "center" });
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      for (let i = 0; i < 35; i += 1) {
        const confetti = document.createElement("span");
        confetti.textContent = ["✦", "❄", "🎉", "★"][Math.floor(Math.random() * 4)];
        confetti.style.cssText = `position:fixed;z-index:20;left:${Math.random() * 100}vw;top:-24px;font-size:${14 + Math.random() * 20}px;pointer-events:none;animation:fall ${2 + Math.random() * 3}s linear forwards`;
        document.body.appendChild(confetti);
        window.setTimeout(() => confetti.remove(), 5200);
      }
    });
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();