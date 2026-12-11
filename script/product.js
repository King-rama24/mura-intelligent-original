document.addEventListener("DOMContentLoaded", () => {

  /* =======================================================
     1. NAVBAR (hamburger + shadow saat scroll)
     ======================================================= */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  const setMenu = (open) => {
    navLinks.classList.toggle("open", open);
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
  };

  hamburger.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));

  document.addEventListener("click", (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });
  navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* =======================================================
     2. ROUTER – satu HTML, banyak "halaman"
        #home  #products  #catalog
     ======================================================= */
  const pages = {
    home: document.getElementById("page-home"),
    products: document.getElementById("page-products"),
    catalog: document.getElementById("page-catalog"),
  };
  const navAnchors = navLinks.querySelectorAll("a[data-route]");
  let current = null;

  const showPage = (name) => {
    if (name === current) return;
    current = name;
    Object.entries(pages).forEach(([key, el]) => { el.hidden = key !== name; });

    // Catalog dianggap bagian dari Products
    const activeRoute = name === "catalog" ? "products" : name;
    navAnchors.forEach((a) => a.classList.toggle("active", a.dataset.route === activeRoute));

    document.title = pages[name].dataset.title;
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const route = () => {
    const hash = location.hash.slice(1);
    if (pages[hash]) showPage(hash);
    else if (!current) showPage("home");   // hash lain (mis. #product-list) = scroll biasa
  };

  window.addEventListener("hashchange", route);
  route();

  /* =======================================================
     3. CATALOG (filter, search, pagination)
     ======================================================= */
  const CATEGORIES = [
    { id: "pc",      name: "Industrial PC",  series: ["PanelCore", "TechCore", "SafeCore", "SiteCore"] },
    { id: "hub",     name: "Industrial Hub", series: ["HubCore", "HubLite"] },
    { id: "rio",     name: "Remote I/O",     series: ["IOCore", "IOLite"] },
    { id: "sensors", name: "Sensors",        series: ["LevelCore", "FlowCore"] },
    { id: "rfid",    name: "RFID Reader",    series: ["ReadCore"] },
    { id: "scanner", name: "Scanner",        series: ["ScanCore"] },
    { id: "camera",  name: "Smart Camera",   series: ["VisionCore"] },
  ];

  const DESC = {
    pc: ["10-inch Panel PC", "12-inch Panel PC", "15-inch Panel PC"],
    hub: ["8-port Ethernet Hub"],
    rio: ["16-channel Remote I/O"],
    sensors: ["Ultrasonic Sensor"],
    rfid: ["UHF RFID Reader"],
    scanner: ["2D Barcode Scanner"],
    camera: ["Smart Vision Camera"],
  };

  // Data contoh – ganti dengan produk asli / fetch dari API
  const PRODUCTS = [];
  CATEGORIES.forEach((cat) => {
    cat.series.forEach((series, si) => {
      const count = cat.id === "pc" ? 8 : 3;
      for (let i = 0; i < count; i++) {
        const d = DESC[cat.id];
        PRODUCTS.push({
          key: `${cat.id}:${series}`,
          category: cat.id,
          name: `MRA-${cat.id === "pc" ? "S" : "H"}${si + 1}${String.fromCharCode(69 + (i % 4))}XA`,
          desc: d[i % d.length],
          variant: (si + i) % 3,
          href: "#",
        });
      }
    });
  });

  const PER_PAGE = 9;
  const state = {
    checked: new Set(["pc:PanelCore", "pc:TechCore"]),
    open: new Set(["pc"]),
    query: "",
    page: 1,
  };

  const filterBody = document.getElementById("filterBody");
  const filterToggle = document.getElementById("filterToggle");
  const grid = document.getElementById("cardGrid");
  const emptyState = document.getElementById("emptyState");
  const pagination = document.getElementById("pagination");
  const title = document.getElementById("listTitle");
  const search = document.getElementById("searchInput");

  const art = (cat, variant) => {
    if (cat !== "pc") {
      return `<svg viewBox="0 0 160 120" aria-hidden="true"><rect x="30" y="20" width="100" height="80" rx="8" fill="#2d3236"/><rect x="40" y="34" width="80" height="12" rx="2" fill="#0f1214"/><circle cx="52" cy="40" r="3" fill="#2ecc71"/><g fill="#8a9096"><rect x="40" y="58" width="22" height="14" rx="2"/><rect x="69" y="58" width="22" height="14" rx="2"/><rect x="98" y="58" width="22" height="14" rx="2"/></g></svg>`;
    }
    const tab = variant === 0 ? `<rect x="14" y="2" width="22" height="6" rx="2" fill="#bdbdc1"/>` : "";
    const frame = variant === 0 ? "#cfcfd3" : variant === 1 ? "#d9d9dc" : "#111";
    const bezel = variant === 2 ? "#000" : "#151515";
    return `<svg viewBox="0 0 160 120" aria-hidden="true">${tab}
      <rect x="8" y="8" width="144" height="104" rx="5" fill="${frame}"/>
      <rect x="13" y="13" width="134" height="94" rx="3" fill="${bezel}"/>
      <rect x="20" y="20" width="120" height="80" fill="#454545"/>
      <text x="80" y="62" text-anchor="middle" font-family="Inter Tight, Arial, sans-serif" font-size="7" font-weight="600" fill="#fff">mura–intelligent</text>
    </svg>`;
  };

  const chevDown = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  const chevRight = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`;
  const arrowIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>`;

  const renderFilter = () => {
    filterBody.innerHTML = CATEGORIES.map((cat) => {
      const isOpen = state.open.has(cat.id);
      const items = isOpen
        ? `<ul class="series-list">${cat.series.map((s) => {
            const key = `${cat.id}:${s}`;
            return `<li><label><input type="checkbox" data-key="${key}" ${state.checked.has(key) ? "checked" : ""}> ${s}</label></li>`;
          }).join("")}</ul>`
        : "";
      return `<div class="cat">
        <button class="cat-head" data-cat="${cat.id}" aria-expanded="${isOpen}">
          <span>${cat.name}</span>${isOpen ? chevDown : chevRight}
        </button>${items}
      </div>`;
    }).join("");
  };

  filterBody.addEventListener("click", (e) => {
    const btn = e.target.closest(".cat-head");
    if (!btn) return;
    const id = btn.dataset.cat;
    state.open.has(id) ? state.open.delete(id) : state.open.add(id);
    renderFilter();
  });

  filterBody.addEventListener("change", (e) => {
    const box = e.target.closest("input[type=checkbox]");
    if (!box) return;
    box.checked ? state.checked.add(box.dataset.key) : state.checked.delete(box.dataset.key);
    state.page = 1;
    renderList();
  });

  filterToggle.addEventListener("click", () => {
    const open = filterToggle.getAttribute("aria-expanded") === "true";
    filterToggle.setAttribute("aria-expanded", String(!open));
    filterBody.hidden = open;
    filterToggle.classList.toggle("closed", open);
  });

  search.addEventListener("input", () => {
    state.query = search.value.trim().toLowerCase();
    state.page = 1;
    renderList();
  });

  const getFiltered = () =>
    PRODUCTS.filter((p) => {
      const inSeries = state.checked.size === 0 || state.checked.has(p.key);
      const inQuery = !state.query || `${p.name} ${p.desc}`.toLowerCase().includes(state.query);
      return inSeries && inQuery;
    });

  const renderTitle = () => {
    const cats = new Set([...state.checked].map((k) => k.split(":")[0]));
    title.textContent = cats.size === 1
      ? CATEGORIES.find((c) => c.id === [...cats][0]).name
      : "All Products";
  };

  const pageList = (total, current) => {
    if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
    const nums = [1, 2, 3];
    if (current > 3 && current < total) nums.splice(1, 2, current - 1, current);
    return [...new Set(nums)].concat(["…"]);
  };

  const renderPagination = (total) => {
    if (total <= 1) { pagination.innerHTML = ""; return; }
    const nums = pageList(total, state.page).map((n) =>
      n === "…"
        ? `<span class="pg pg-gap">…</span>`
        : `<button class="pg ${n === state.page ? "active" : ""}" data-page="${n}" ${n === state.page ? 'aria-current="page"' : ""}>${n}</button>`
    ).join("");
    pagination.innerHTML = `
      <button class="pg pg-wide" data-page="${state.page - 1}" ${state.page === 1 ? "disabled" : ""}>Previous</button>
      ${nums}
      <button class="pg pg-wide" data-page="${state.page + 1}" ${state.page === total ? "disabled" : ""}>Next</button>`;
  };

  pagination.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-page]");
    if (!btn || btn.disabled) return;
    state.page = Number(btn.dataset.page);
    renderList();
    document.querySelector(".listing").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  function renderList() {
    renderTitle();
    const items = getFiltered();
    const total = Math.max(1, Math.ceil(items.length / PER_PAGE));
    if (state.page > total) state.page = total;
    const slice = items.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);

    grid.innerHTML = slice.map((p) => `
      <article class="p-card">
        <a href="${p.href}" class="p-art" tabindex="-1" aria-hidden="true">${art(p.category, p.variant)}</a>
        <div class="p-info">
          <div>
            <h2>${p.name}</h2>
            <p>${p.desc}</p>
          </div>
          <a href="${p.href}" class="p-go" aria-label="View ${p.name}">${arrowIcon}</a>
        </div>
      </article>`).join("");

    emptyState.hidden = items.length > 0;
    renderPagination(items.length ? total : 0);
  }

  renderFilter();
  renderList();
});
