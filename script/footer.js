// =========================================================
// MURA INTELLIGENT — Footer
// =========================================================

(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------
  // 1. Kolom footer muncul bergantian
  // ---------------------------------------------------------
  const cols = document.querySelectorAll(".ft-reveal");
  cols.forEach((el, i) => el.style.setProperty("--d", `${i * 0.1}s`));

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
  cols.forEach((el) => obs.observe(el));

  // ---------------------------------------------------------
  // 2. Tahun copyright otomatis
  // ---------------------------------------------------------
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ---------------------------------------------------------
  // 3. Back to top
  // ---------------------------------------------------------
  const backTop = document.getElementById("backTop");
  if (backTop) {
    backTop.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })
    );
  }

  // ---------------------------------------------------------
  // 4. Watermark berputar pelan mengikuti scroll
  // ---------------------------------------------------------
  const mark = document.querySelector(".footer-watermark");
  if (mark && !reduceMotion) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          mark.style.setProperty("--rot", `${(window.scrollY * 0.03) % 360}deg`);
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  // ---------------------------------------------------------
  // 5. Form "Drop Your Email"
  //    Validasi di browser. Untuk benar-benar menyimpan / mengirim
  //    email, isi FORM_ENDPOINT dengan URL backend kamu
  //    (misal file PHP di Laragon: "send-email.php").
  // ---------------------------------------------------------
  const FORM_ENDPOINT = ""; // contoh: "send-email.php"

  const form = document.getElementById("emailForm");
  if (!form) return;

  const input = form.querySelector("input");
  const button = form.querySelector("button");
  const msg = document.getElementById("formMsg");
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setMsg(text, type = "") {
    msg.textContent = text;
    msg.className = `form-msg ${type}`;
  }

  input.addEventListener("input", () => {
    form.classList.remove("error");
    setMsg("");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = input.value.trim();

    if (!emailRe.test(email)) {
      form.classList.remove("error");
      void form.offsetWidth; // restart animasi shake
      form.classList.add("error");
      setMsg("Please enter a valid email address.", "err");
      input.focus();
      return;
    }

    form.classList.add("loading");
    button.disabled = true;

    try {
      if (FORM_ENDPOINT) {
        const res = await fetch(FORM_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({ email }),
        });
        if (!res.ok) throw new Error("Request failed");
      } else {
        // belum ada backend: simulasi singkat
        await new Promise((r) => setTimeout(r, 900));
      }
      setMsg("Thank you! We'll get in touch with you soon.", "ok");
      form.reset();
    } catch (err) {
      setMsg("Something went wrong. Please try again.", "err");
    } finally {
      form.classList.remove("loading");
      button.disabled = false;
    }
  });
})();
