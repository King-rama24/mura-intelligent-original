// =========================================================
// MURA INTELLIGENT — Solutions carousel & Embedded banner
// =========================================================

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------
  // 1. Scroll reveal
  // ---------------------------------------------------------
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
  document.querySelectorAll(".so-reveal").forEach((el) => revealObs.observe(el));

  // ---------------------------------------------------------
  // 2. Solutions carousel (3 kartu per halaman)
  // ---------------------------------------------------------
  const carousel = document.getElementById("solCarousel");
  const track = document.getElementById("solTrack");
  const barsWrap = document.getElementById("solBars");
  const prevBtn = document.getElementById("solPrev");
  const nextBtn = document.getElementById("solNext");

  if (carousel && track) {
    const cards = Array.from(track.children);
    const AUTOPLAY_MS = 5000;
    barsWrap.style.setProperty("--sol-ms", `${AUTOPLAY_MS}ms`);

    let page = 0;
    let timer = null;
    let inView = false;
    let hovering = false;

    const visible = () =>
      parseInt(getComputedStyle(carousel).getPropertyValue("--visible"), 10) || 1;
    const gap = () => parseFloat(getComputedStyle(track).columnGap) || 0;
    const pageCount = () => Math.ceil(cards.length / visible());

    // posisi geser (dalam px) untuk halaman tertentu
    function offsetFor(p) {
      const v = visible();
      const first = Math.min(p * v, cards.length - v);
      return first * (cards[0].offsetWidth + gap());
    }

    function buildBars() {
      barsWrap.innerHTML = "";
      for (let i = 0; i < pageCount(); i++) {
        const bar = document.createElement("button");
        bar.className = "sol-bar";
        bar.setAttribute("aria-label", `Go to slide ${i + 1}`);
        bar.addEventListener("click", () => goTo(i));
        barsWrap.appendChild(bar);
      }
      barsWrap.classList.toggle("static", reduceMotion);
      updateBars();
    }

    function updateBars() {
      Array.from(barsWrap.children).forEach((b, i) => {
        b.classList.remove("active");
        b.setAttribute("aria-current", i === page ? "true" : "false");
      });
      const active = barsWrap.children[page];
      if (active) {
        void active.offsetWidth; // restart animasi
        active.classList.add("active");
      }
    }

    function goTo(p, animate = true) {
      const total = pageCount();
      page = (p + total) % total; // looping
      if (!animate) track.style.transition = "none";
      track.style.transform = `translateX(${-offsetFor(page)}px)`;
      if (!animate) {
        void track.offsetWidth;
        track.style.transition = "";
      }
      updateBars();
      schedule();
    }

    prevBtn.addEventListener("click", () => goTo(page - 1));
    nextBtn.addEventListener("click", () => goTo(page + 1));

    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(page + 1); }
      if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(page - 1); }
    });

    // --- Drag / swipe (mouse & touch) ---
    let startX = 0, startY = 0, dx = 0, dragging = false, moved = false, locked = null;

    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = false;
      locked = null;
      dx = 0;
      startX = e.clientX;
      startY = e.clientY;
      stop();
    });

    window.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      dx = e.clientX - startX;
      const dy = e.clientY - startY;
      // tentukan arah gesture dulu supaya scroll vertikal di HP tetap jalan
      if (locked === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
        locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      }
      if (locked !== "x") return;
      moved = true;
      track.classList.add("dragging");
      track.style.transform = `translateX(${-offsetFor(page) + dx}px)`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      track.classList.remove("dragging");
      if (moved && Math.abs(dx) > 60) {
        goTo(dx < 0 ? page + 1 : page - 1);
      } else {
        goTo(page);
      }
    };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);

    // jangan buka link setelah drag
    track.addEventListener(
      "click",
      (e) => {
        if (moved) {
          e.preventDefault();
          moved = false;
        }
      },
      true
    );

    // --- Autoplay ---
    const canPlay = () => !reduceMotion && inView && !hovering && !document.hidden;

    function stop() {
      clearTimeout(timer);
      barsWrap.classList.add("paused");
    }

    function schedule() {
      clearTimeout(timer);
      if (!canPlay()) { barsWrap.classList.add("paused"); return; }
      barsWrap.classList.remove("paused");
      timer = setTimeout(() => goTo(page + 1), AUTOPLAY_MS);
    }

    carousel.addEventListener("mouseenter", () => { hovering = true; stop(); });
    carousel.addEventListener("mouseleave", () => { hovering = false; updateBars(); schedule(); });
    document.addEventListener("visibilitychange", () => { updateBars(); schedule(); });

    new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) { updateBars(); schedule(); } else stop();
      },
      { threshold: 0.4 }
    ).observe(carousel);

    // --- Resize ---
    let lastVisible = visible();
    let rt;
    window.addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (visible() !== lastVisible) {
          lastVisible = visible();
          page = Math.min(page, pageCount() - 1);
          buildBars();
        }
        goTo(page, false);
      }, 150);
    });

    buildBars();
    goTo(0, false);
  }

  // ---------------------------------------------------------
  // 3. Banner: melebar + parallax saat di-scroll
  // ---------------------------------------------------------
  const banner = document.getElementById("embeddedBanner");
  if (banner && !reduceMotion) {
    let ticking = false;

    const update = () => {
      const r = banner.getBoundingClientRect();
      const vh = window.innerHeight;

      // reveal: 0 saat banner baru muncul di bawah, 1 saat sudah 60% naik
      const reveal = Math.min(Math.max((vh - r.top) / (vh * 0.6), 0), 1);
      banner.style.setProperty("--reveal", reveal.toFixed(3));

      // parallax: gambar bergerak lebih lambat dari scroll
      const center = r.top + r.height / 2 - vh / 2;
      banner.style.setProperty("--parallax", `${(-center * 0.12).toFixed(1)}px`);

      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", update);
    update();
  } else if (banner) {
    banner.style.setProperty("--reveal", 1);
  }
})();
