// =========================================================
// MURA INTELLIGENT — Showcase (bento) & CTA
// =========================================================

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------
  // 1. Scroll reveal dengan delay berurutan
  // ---------------------------------------------------------
  const revealEls = document.querySelectorAll(".sc-reveal");
  revealEls.forEach((el, i) => {
    // kartu dalam satu grid muncul bergantian
    if (el.closest(".bento")) el.style.setProperty("--d", `${(i % 6) * 0.08}s`);
  });

  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in-view");
        revealObs.unobserve(entry.target);
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObs.observe(el));

  // ---------------------------------------------------------
  // 2. Counter 0 → 100%
  // ---------------------------------------------------------
  const counters = document.querySelectorAll(".counter");

  function runCounter(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const counterObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        counterObs.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => counterObs.observe(c));

  // ---------------------------------------------------------
  // 3. Tabs Industrial PC (auto-rotate)
  // ---------------------------------------------------------
  const tabsCard = document.getElementById("ipcTabs");
  if (tabsCard) {
    const tabs = Array.from(tabsCard.querySelectorAll(".tab"));
    const panels = Array.from(tabsCard.querySelectorAll(".tab-panel"));
    const indicator = tabsCard.querySelector(".tab-indicator");
    const TAB_MS = 4500;
    tabsCard.style.setProperty("--tab-ms", `${TAB_MS}ms`);

    let current = 0;
    let timer = null;
    let inView = false;
    let hovering = false;

    function show(index) {
      if (index === current) return;
      const prev = panels[current];
      prev.classList.remove("active");
      prev.classList.add("leaving");
      setTimeout(() => prev.classList.remove("leaving"), 700);

      current = (index + tabs.length) % tabs.length;
      tabs.forEach((t, i) => {
        t.classList.toggle("active", i === current);
        t.setAttribute("aria-selected", i === current ? "true" : "false");
      });
      panels[current].classList.add("active");
      indicator.style.setProperty("--i", current);
    }

    // restart animasi bar progress
    function restartBar() {
      tabsCard.classList.remove("playing");
      void indicator.offsetWidth;
      tabsCard.classList.add("playing");
    }

    const canPlay = () => !reduceMotion && inView && !hovering && !document.hidden;

    function schedule() {
      clearTimeout(timer);
      if (!canPlay()) {
        tabsCard.classList.add("paused");
        return;
      }
      tabsCard.classList.remove("paused");
      restartBar();
      timer = setTimeout(() => {
        show(current + 1);
        schedule();
      }, TAB_MS);
    }

    tabs.forEach((tab, i) =>
      tab.addEventListener("click", () => {
        show(i);
        schedule();
      })
    );

    tabsCard.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { show(current + 1); tabs[current].focus(); schedule(); }
      if (e.key === "ArrowLeft")  { show(current - 1); tabs[current].focus(); schedule(); }
    });

    tabsCard.addEventListener("mouseenter", () => { hovering = true; schedule(); });
    tabsCard.addEventListener("mouseleave", () => { hovering = false; schedule(); });
    document.addEventListener("visibilitychange", schedule);

    new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        schedule();
      },
      { threshold: 0.5 }
    ).observe(tabsCard);
  }

  // ---------------------------------------------------------
  // 4. CTA: glow biru mengikuti kursor
  // ---------------------------------------------------------
  const cta = document.querySelector(".cta");
  if (cta && !reduceMotion) {
    cta.addEventListener("mousemove", (e) => {
      const r = cta.getBoundingClientRect();
      cta.style.setProperty("--mx", `${e.clientX - r.left}px`);
      cta.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }
})();
