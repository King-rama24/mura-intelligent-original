// =========================================================
// MURA INTELLIGENT — Support page
// =========================================================

(function () {
  // ---------------------------------------------------------
  // 1. Scroll reveal (kartu muncul bergantian)
  // ---------------------------------------------------------
  const cards = document.querySelectorAll(".sp-card");
  cards.forEach((card, i) => card.style.setProperty("--d", `${(i % 4) * 0.08}s`));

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
  document.querySelectorAll(".sp-reveal").forEach((el) => obs.observe(el));

  // ---------------------------------------------------------
  // 2. Cari topik
  // ---------------------------------------------------------
  const search = document.getElementById("topicSearch");
  const empty = document.getElementById("topicEmpty");

  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      let shown = 0;

      cards.forEach((card) => {
        const text = `${card.textContent} ${card.dataset.keywords || ""}`.toLowerCase();
        const match = !q || text.includes(q);
        card.classList.toggle("hide", !match);
        if (match) {
          card.classList.add("in-view"); // pastikan langsung terlihat
          shown++;
        }
      });

      empty.hidden = shown > 0;
    });
  }
})();
