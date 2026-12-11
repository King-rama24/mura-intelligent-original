// =========================================================
// MURA INTELLIGENT — Our Products (carousel)
// =========================================================

// =========================================================
// 1. Scroll reveal umum (judul section, carousel, kontrol)
// =========================================================
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document
  .querySelectorAll(".reveal, #productCarousel")
  .forEach((el) => revealObserver.observe(el));

// =========================================================
// 2. Product carousel
// =========================================================
(function initProductCarousel() {
  const carousel = document.getElementById("productCarousel");
  const track = document.getElementById("carouselTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const controls = document.getElementById("carouselControls");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  if (!carousel || !track) return;

  const cards = Array.from(track.children);
  const AUTOPLAY_MS = 5000; // samakan dengan --autoplay di style.css
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let current = 0;
  let timer = null;
  let inView = false;
  let hovering = false;

  // --- Helper ukuran ---
  const visible = () =>
    parseInt(getComputedStyle(carousel).getPropertyValue("--visible"), 10) || 1;

  const step = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return cards[0].offsetWidth + gap;
  };

  const pageCount = () => {
    const v = visible();
    return Math.max(1, Math.ceil((cards.length - v) / v) + 1);
  };

  // --- Dots ---
  function buildDots() {
    dotsWrap.innerHTML = "";
    const total = pageCount();
    for (let i = 0; i < total; i++) {
      const dot = document.createElement("button");
      dot.className = "dot";
      dot.setAttribute("aria-label", `Go to page ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    }
    controls.classList.toggle("static", total <= 1 || reduceMotion);
    prevBtn.hidden = nextBtn.hidden = total <= 1;
    setActiveDot(current, true);
  }

  function setActiveDot(page, force = false) {
    const dots = dotsWrap.children;
    if (!force && dots[page]?.classList.contains("active")) return;
    Array.from(dots).forEach((d, i) => {
      d.classList.remove("active");
      d.setAttribute("aria-current", i === page ? "true" : "false");
    });
    if (dots[page]) {
      void dots[page].offsetWidth; // restart animasi bar
      dots[page].classList.add("active");
    }
  }

  // --- Navigasi ---
  function goTo(page, smooth = true) {
    const total = pageCount();
    current = (page + total) % total; // looping
    const v = visible();
    const index = Math.max(0, Math.min(current * v, cards.length - v));
    track.scrollTo({ left: index * step(), behavior: smooth ? "smooth" : "auto" });
    setActiveDot(current, true);
    restartAutoplay();
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));

  // Sinkronkan dot saat user scroll/swipe manual
  let ticking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const max = track.scrollWidth - track.clientWidth;
        const total = pageCount();
        const page =
          track.scrollLeft >= max - 2
            ? total - 1
            : Math.round(track.scrollLeft / (visible() * step()));
        if (page !== current) {
          current = page;
          setActiveDot(current);
        }
        ticking = false;
      });
    },
    { passive: true }
  );

  // Keyboard: panah kiri/kanan
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    if (e.key === "ArrowLeft")  { e.preventDefault(); goTo(current - 1); }
  });

  // --- Drag pakai mouse (touch sudah native swipe) ---
  let isDown = false, dragged = false, startX = 0, startScroll = 0;

  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    isDown = true;
    dragged = false;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    stopAutoplay();
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) > 5) {
      dragged = true;
      track.classList.add("dragging");
    }
    if (dragged) track.scrollLeft = startScroll - dx;
  });

  window.addEventListener("pointerup", () => {
    if (!isDown) return;
    isDown = false;
    if (dragged) {
      track.classList.remove("dragging");
      // snap ke kartu terdekat
      const index = Math.round(track.scrollLeft / step());
      track.scrollTo({ left: index * step(), behavior: "smooth" });
    }
    restartAutoplay();
  });

  // cegah link terbuka setelah drag
  track.addEventListener(
    "click",
    (e) => {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
      }
    },
    true
  );

  // --- Autoplay ---
  const canPlay = () =>
    !reduceMotion && inView && !hovering && !document.hidden && pageCount() > 1;

  function stopAutoplay() {
    clearTimeout(timer);
    timer = null;
    controls.classList.add("paused");
  }

  function restartAutoplay() {
    clearTimeout(timer);
    if (!canPlay()) { controls.classList.add("paused"); return; }
    controls.classList.remove("paused");
    setActiveDot(current, true);
    timer = setTimeout(() => goTo(current + 1), AUTOPLAY_MS);
  }

  // jeda saat kursor/fokus ada di carousel
  [carousel, controls].forEach((el) => {
    el.addEventListener("mouseenter", () => { hovering = true; stopAutoplay(); });
    el.addEventListener("mouseleave", () => { hovering = false; restartAutoplay(); });
  });
  carousel.addEventListener("focusin", () => { hovering = true; stopAutoplay(); });
  carousel.addEventListener("focusout", () => { hovering = false; restartAutoplay(); });

  document.addEventListener("visibilitychange", restartAutoplay);

  // autoplay hanya jalan kalau section terlihat
  new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      inView ? restartAutoplay() : stopAutoplay();
    },
    { threshold: 0.4 }
  ).observe(carousel);

  // --- Resize: jumlah kartu per halaman bisa berubah ---
  let lastVisible = visible();
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (visible() !== lastVisible) {
        lastVisible = visible();
        current = Math.min(current, pageCount() - 1);
        buildDots();
      }
      goTo(current, false);
    }, 150);
  });

  buildDots();
})();
