// =========================================================
// MURA INTELLIGENT — About Us & Sector CTA
// =========================================================

(function () {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );
  document.querySelectorAll(".ab-reveal").forEach((el) => obs.observe(el));
})();
