// =========================================================
// MURA INTELLIGENT — Applications page
// =========================================================

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------
  // 1. Scroll reveal (kartu muncul bergantian per baris)
  // ---------------------------------------------------------
  document.querySelectorAll(".ap-card").forEach((card, i) =>
    card.style.setProperty("--d", `${(i % 3) * 0.1}s`)
  );
  document.querySelectorAll(".ap-feature").forEach((card, i) =>
    card.style.setProperty("--d", `${i * 0.1}s`)
  );

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".ap-reveal").forEach((el) => obs.observe(el));

  // ---------------------------------------------------------
  // 2. Angka statistik di hero naik dari 0
  // ---------------------------------------------------------
  function countUp(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || "";
    if (reduceMotion) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  window.addEventListener("load", () => {
    // tunggu animasi masuk hero dulu
    setTimeout(() => document.querySelectorAll(".ap-num").forEach(countUp), 900);
  });

  // ---------------------------------------------------------
  // 3. Datang dari link sektor (misal applications.html#energy-power):
  //    scroll ke kartu itu dan beri highlight sebentar
  // ---------------------------------------------------------
  function highlightFromHash() {
    const id = location.hash.slice(1);
    const card = id && document.getElementById(id);
    if (!card || !card.classList.contains("ap-card")) return;

    card.classList.add("in-view");
    setTimeout(() => {
      card.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      card.classList.add("highlight");
      setTimeout(() => card.classList.remove("highlight"), 2200);
    }, 600);
  }
  window.addEventListener("load", highlightFromHash);
  window.addEventListener("hashchange", highlightFromHash);
})();
