// =========================================================
// MURA INTELLIGENT — Products (catalog) page
// ---------------------------------------------------------
// Semua kategori & produk diatur dari DATA di bawah ini.
// Tambah / ubah produk cukup edit array PRODUCTS.
// Gambar: img/catalog/<image>. Kalau file belum ada,
// otomatis muncul placeholder.
// =========================================================

// ---------- DATA: kategori & sub-kategori ----------
const CATEGORIES = [
  { id: "industrial-pc",  name: "Industrial PC",  subs: ["PanelCore", "TechCore", "SafeCore", "SiteCore"] },
  { id: "industrial-hub", name: "Industrial Hub", subs: ["Managed Switch", "Unmanaged Switch", "PoE Switch"] },
  { id: "remote-io",      name: "Remote I/O",     subs: ["Coupler", "Digital I/O", "Analog I/O"] },
  { id: "sensors",        name: "Sensors",        subs: ["Ultrasonic", "Radar", "Pressure"] },
  { id: "rfid-reader",    name: "RFID Reader",    subs: ["HF Reader", "UHF Reader"] },
  { id: "scanner",        name: "Scanner",        subs: ["Fixed-mount", "Handheld"] },
  { id: "smart-camera",   name: "Smart Camera",   subs: ["Dome", "Bullet", "PTZ"] },
];

// ---------- DATA: produk (contoh, ganti dengan data asli) ----------
const PRODUCTS = [
  // Industrial PC
  { id: "mra-s1exa",  name: "MRA-S1EXA",  desc: '10-inch Panel PC',  category: "industrial-pc", sub: "PanelCore", image: "mra-s1exa.png" },
  { id: "mra-s1exb",  name: "MRA-S1EXB",  desc: '12-inch Panel PC',  category: "industrial-pc", sub: "PanelCore", image: "mra-s1exb.png" },
  { id: "mra-s1exc",  name: "MRA-S1EXC",  desc: '15-inch Panel PC',  category: "industrial-pc", sub: "PanelCore", image: "mra-s1exc.png" },
  { id: "mra-t2exa",  name: "MRA-T2EXA",  desc: '10-inch Panel PC',  category: "industrial-pc", sub: "TechCore",  image: "mra-t2exa.png" },
  { id: "mra-t2exb",  name: "MRA-T2EXB",  desc: '15-inch Panel PC',  category: "industrial-pc", sub: "TechCore",  image: "mra-t2exb.png" },
  { id: "mra-t2exc",  name: "MRA-T2EXC",  desc: '17-inch Panel PC',  category: "industrial-pc", sub: "TechCore",  image: "mra-t2exc.png" },
  { id: "mra-f3exa",  name: "MRA-F3EXA",  desc: '15.6-inch Panel PC', category: "industrial-pc", sub: "SafeCore", image: "mra-f3exa.png" },
  { id: "mra-f3exb",  name: "MRA-F3EXB",  desc: '21.5-inch Panel PC', category: "industrial-pc", sub: "SafeCore", image: "mra-f3exb.png" },
  { id: "mra-w4exa",  name: "MRA-W4EXA",  desc: '15.6-inch Panel PC', category: "industrial-pc", sub: "SiteCore", image: "mra-w4exa.png" },
  { id: "mra-w4exb",  name: "MRA-W4EXB",  desc: '18.5-inch Panel PC', category: "industrial-pc", sub: "SiteCore", image: "mra-w4exb.png" },
  { id: "mra-w4exc",  name: "MRA-W4EXC",  desc: '21.5-inch Panel PC', category: "industrial-pc", sub: "SiteCore", image: "mra-w4exc.png" },
  { id: "mra-w4exd",  name: "MRA-W4EXD",  desc: '23.8-inch Panel PC', category: "industrial-pc", sub: "SiteCore", image: "mra-w4exd.png" },

  // Industrial Hub
  { id: "mrh-m8g",  name: "MRH-M8G",  desc: "8-port managed switch",   category: "industrial-hub", sub: "Managed Switch",   image: "mrh-m8g.png" },
  { id: "mrh-u5",   name: "MRH-U5",   desc: "5-port unmanaged switch", category: "industrial-hub", sub: "Unmanaged Switch", image: "mrh-u5.png" },
  { id: "mrh-p8",   name: "MRH-P8",   desc: "8-port PoE switch",       category: "industrial-hub", sub: "PoE Switch",       image: "mrh-p8.png" },

  // Remote I/O
  { id: "mri-c01",  name: "MRI-C01",  desc: "Modbus TCP coupler",      category: "remote-io", sub: "Coupler",    image: "mri-c01.png" },
  { id: "mri-d16",  name: "MRI-D16",  desc: "16-channel digital I/O",  category: "remote-io", sub: "Digital I/O", image: "mri-d16.png" },
  { id: "mri-a08",  name: "MRI-A08",  desc: "8-channel analog input",  category: "remote-io", sub: "Analog I/O", image: "mri-a08.png" },

  // Sensors
  { id: "mrs-u10",  name: "MRS-U10",  desc: "Ultrasonic level sensor", category: "sensors", sub: "Ultrasonic", image: "mrs-u10.png" },
  { id: "mrs-r20",  name: "MRS-R20",  desc: "Radar level sensor",      category: "sensors", sub: "Radar",      image: "mrs-r20.png" },
  { id: "mrs-p05",  name: "MRS-P05",  desc: "Pressure transmitter",    category: "sensors", sub: "Pressure",   image: "mrs-p05.png" },

  // RFID Reader
  { id: "mrr-h1",   name: "MRR-H1",   desc: "HF desktop reader",       category: "rfid-reader", sub: "HF Reader",  image: "mrr-h1.png" },
  { id: "mrr-u4",   name: "MRR-U4",   desc: "UHF fixed reader",        category: "rfid-reader", sub: "UHF Reader", image: "mrr-u4.png" },

  // Scanner
  { id: "mrc-f1",   name: "MRC-F1",   desc: "Fixed-mount scanner",     category: "scanner", sub: "Fixed-mount", image: "mrc-f1.png" },
  { id: "mrc-h2",   name: "MRC-H2",   desc: "Handheld scanner",        category: "scanner", sub: "Handheld",    image: "mrc-h2.png" },

  // Smart Camera
  { id: "mrv-d2",   name: "MRV-D2",   desc: "Indoor dome camera",      category: "smart-camera", sub: "Dome",   image: "mrv-d2.png" },
  { id: "mrv-b4",   name: "MRV-B4",   desc: "Outdoor bullet camera",   category: "smart-camera", sub: "Bullet", image: "mrv-b4.png" },
  { id: "mrv-p6",   name: "MRV-P6",   desc: "PTZ network camera",      category: "smart-camera", sub: "PTZ",    image: "mrv-p6.png" },
];

const PAGE_SIZE = 9; // jumlah produk per halaman

// =========================================================
(function () {
  const $ = (id) => document.getElementById(id);
  const catList = $("categoryList");
  const grid = $("productGrid");
  const heading = $("catHeading");
  const count = $("catCount");
  const search = $("catSearch");
  const empty = $("catEmpty");
  const chips = $("activeChips");
  const pager = $("pagination");
  const sideToggle = $("sideToggle");

  const chevron =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';
  const arrow =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  // ---------- State (bisa dari URL: products.html?category=sensors) ----------
  const params = new URLSearchParams(location.search);
  const state = {
    category: CATEGORIES.some((c) => c.id === params.get("category"))
      ? params.get("category")
      : CATEGORIES[0].id,
    subs: new Set(),
    query: "",
    page: Math.max(1, parseInt(params.get("page"), 10) || 1),
  };

  const escapeHtml = (s) =>
    s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Sidebar ----------
  function buildSidebar() {
    catList.innerHTML = CATEGORIES.map((cat) => {
      const subs = cat.subs
        .map((sub) => {
          const n = PRODUCTS.filter((p) => p.category === cat.id && p.sub === sub).length;
          return `
            <label class="ct-sub">
              <input type="checkbox" value="${escapeHtml(sub)}" />
              ${escapeHtml(sub)}
              <span class="num">${n}</span>
            </label>`;
        })
        .join("");
      return `
        <div class="ct-cat" data-cat="${cat.id}">
          <button class="ct-cat-btn" aria-expanded="false">${escapeHtml(cat.name)} ${chevron}</button>
          <div class="ct-subs">${subs}</div>
        </div>`;
    }).join("");

    catList.querySelectorAll(".ct-cat").forEach((el) => {
      el.querySelector(".ct-cat-btn").addEventListener("click", () => {
        if (state.category === el.dataset.cat) {
          el.classList.toggle("open"); // klik lagi = buka / tutup saja
          return;
        }
        selectCategory(el.dataset.cat);
      });

      el.querySelectorAll("input").forEach((cb) =>
        cb.addEventListener("change", () => {
          cb.checked ? state.subs.add(cb.value) : state.subs.delete(cb.value);
          state.page = 1;
          render();
        })
      );
    });
  }

  function selectCategory(id, keepPage = false) {
    state.category = id;
    state.subs.clear();
    if (!keepPage) state.page = 1;

    catList.querySelectorAll(".ct-cat").forEach((el) => {
      const active = el.dataset.cat === id;
      el.classList.toggle("open", active);
      el.querySelector(".ct-cat-btn").setAttribute("aria-expanded", active);
      el.querySelectorAll("input").forEach((cb) => (cb.checked = false));
    });


    heading.classList.remove("swap");
    void heading.offsetWidth;
    heading.classList.add("swap");

    render();
  }

  // ---------- Filter & render ----------
  function filtered() {
    const q = state.query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.category === state.category &&
        (state.subs.size === 0 || state.subs.has(p.sub)) &&
        (!q || `${p.name} ${p.desc} ${p.sub}`.toLowerCase().includes(q))
    );
  }

  function render() {
    const cat = CATEGORIES.find((c) => c.id === state.category);
    heading.textContent = cat.name.toUpperCase();
    document.title = `${cat.name} — Mura Intelligent`;

    const list = filtered();
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    state.page = Math.min(Math.max(1, state.page), totalPages);
    const start = (state.page - 1) * PAGE_SIZE;
    const visible = list.slice(start, start + PAGE_SIZE);

    count.textContent = list.length
      ? `Showing ${start + 1}–${start + visible.length} of ${list.length} product${list.length === 1 ? "" : "s"}`
      : "";

    grid.innerHTML = visible
      .map(
        (p, i) => `
        <a href="#" class="ct-card" data-id="${p.id}" style="--d:${i * 0.05}s">
          <div class="ct-card-media">
            <img src="img/catalog/${p.image}" alt="${escapeHtml(p.name)} ${escapeHtml(p.desc)}" loading="lazy" />
          </div>
          <div class="ct-card-body">
            <div>
              <h3>${escapeHtml(p.name)}</h3>
              <p>${escapeHtml(p.desc)}</p>
            </div>
            <span class="ct-arrow" aria-hidden="true">${arrow}</span>
          </div>
        </a>`
      )
      .join("");

    // placeholder kalau gambar belum ada
    grid.querySelectorAll(".ct-card-media img").forEach((img) => {
      img.addEventListener("error", () => img.parentElement.classList.add("no-img"), { once: true });
    });

    empty.hidden = list.length > 0;
    renderPagination(totalPages);
    syncUrl();

    renderChips();
  }

  // ---------- Pagination ----------
  // urutan nomor: 1 2 3 … 10  /  1 … 4 5 6 … 10  /  1 … 8 9 10
  function pageItems(current, total) {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 3) return [1, 2, 3, "…", total];
    if (current >= total - 2) return [1, "…", total - 2, total - 1, total];
    return [1, "…", current - 1, current, current + 1, "…", total];
  }

  function renderPagination(total) {
    if (total <= 1) {
      pager.hidden = true;
      pager.innerHTML = "";
      return;
    }
    pager.hidden = false;

    const nums = pageItems(state.page, total)
      .map((n) =>
        n === "…"
          ? `<span class="pg-gap" aria-hidden="true">…</span>`
          : `<button class="pg-num${n === state.page ? " active" : ""}" data-page="${n}"
               aria-label="Page ${n}"${n === state.page ? ' aria-current="page"' : ""}>${n}</button>`
      )
      .join("");

    pager.innerHTML = `
      <button class="pg-btn" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>Previous</button>
      ${nums}
      <button class="pg-btn" data-page="${state.page + 1}" ${state.page === total ? "disabled" : ""}>Next</button>`;

    pager.querySelectorAll("button[data-page]").forEach((btn) =>
      btn.addEventListener("click", () => goToPage(parseInt(btn.dataset.page, 10)))
    );
  }

  function goToPage(n) {
    state.page = n;
    render();
    // scroll halus ke atas daftar produk
    const top = heading.getBoundingClientRect().top + window.scrollY - (navbar?.offsetHeight || 0) - 24;
    window.scrollTo({ top, behavior: "smooth" });
  }

  function syncUrl() {
    const url = new URL(location.href);
    url.searchParams.set("category", state.category);
    state.page > 1 ? url.searchParams.set("page", state.page) : url.searchParams.delete("page");
    history.replaceState(null, "", url);
  }

  function renderChips() {
    const items = [...state.subs].map(
      (s) => `<button class="ct-chip" data-sub="${escapeHtml(s)}">${escapeHtml(s)} <span aria-hidden="true">×</span></button>`
    );
    if (state.query) {
      items.push(`<button class="ct-chip" data-query="1">"${escapeHtml(state.query)}" <span aria-hidden="true">×</span></button>`);
    }
    chips.innerHTML = items.join("");

    chips.querySelectorAll(".ct-chip").forEach((chip) =>
      chip.addEventListener("click", () => {
        if (chip.dataset.query) {
          state.query = "";
          search.value = "";
        } else {
          state.subs.delete(chip.dataset.sub);
          const cb = catList.querySelector(`.ct-cat.open input[value="${CSS.escape(chip.dataset.sub)}"]`);
          if (cb) cb.checked = false;
        }
        state.page = 1;
        render();
      })
    );
  }

  // ---------- Events ----------
  let t;
  search.addEventListener("input", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      state.query = search.value.trim();
      state.page = 1;
      render();
    }, 200);
  });


  $("resetFilter").addEventListener("click", () => {
    search.value = "";
    state.query = "";
    selectCategory(state.category);
  });

  // buka / tutup daftar kategori (di HP default tertutup)
  function setSidebar(open) {
    sideToggle.setAttribute("aria-expanded", open);
    catList.classList.toggle("collapsed", !open);
  }
  sideToggle.addEventListener("click", () =>
    setSidebar(sideToggle.getAttribute("aria-expanded") !== "true")
  );
  if (window.matchMedia("(max-width: 860px)").matches) setSidebar(false);

  // ---------- Init ----------
  buildSidebar();
  selectCategory(state.category, true);
  heading.classList.remove("swap");
})();
