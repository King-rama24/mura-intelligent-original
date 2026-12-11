// =========================================================
// MURA INTELLIGENT — Navbar & Hero interactions
// =========================================================

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const features = document.getElementById("features");

// 1. Jalankan animasi pembuka setelah halaman (termasuk font & gambar) siap
window.addEventListener("load", () => {
  requestAnimationFrame(() => document.body.classList.add("loaded"));
  // feature strip baru diamati setelah animasi hero hampir selesai
  if (features) setTimeout(() => observer.observe(features), 1300);
});

// 2. Toggle menu mobile
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

// Tutup menu setelah link diklik
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

// 3. Navbar jadi blur + shadow saat di-scroll
const onScroll = () => {
  navbar.classList.toggle("scrolled", window.scrollY > 10);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 4. Feature strip muncul saat masuk layar
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);
