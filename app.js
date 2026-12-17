/* AKS by Atif Abbas — website logic.
   You normally don't need to edit this file.
   Products come from the Google Sheet (see sheetLink in products.js). */

(function () {
  const $ = (s) => document.querySelector(s);
  const money = (n) => SHOP.currency + Number(n || 0).toLocaleString("en-IN");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;

  let ITEMS = []; // all products currently shown

  /* Colour palettes for placeholder art, per category */
  const PALETTES = {
    bridal:  ["#8d1a28", "#4a0911"],
    lehenga: ["#b2456e", "#5e1638"],
    suits:   ["#2f6b5a", "#123a30"],
    silk:    ["#a8742a", "#5a3a0c"],
    cotton:  ["#5b7fa6", "#26405e"],
    casual:  ["#8a6b9c", "#45305a"],
    shawls:  ["#7a5a43", "#3b2618"]
  };
  function placeholder(category, label) {
    const [a, b] = PALETTES[category] || ["#8d1a28", "#4a0911"];
    const bg = `radial-gradient(circle at 50% 50%, transparent 10px, rgba(232,211,154,.28) 11px, transparent 12px), linear-gradient(150deg, ${a}, ${b})`;
    return `<div class="ph" style="background-image:${bg}">${esc(label)}</div>`;
  }
  function imageHTML(p, label) {
    if (!p.image) return placeholder(p.category, label === undefined ? catName(p.category) : label);
    const alt = p.altImage ? ` data-alt="${esc(p.altImage)}"` : "";
    return `<img src="${esc(p.image)}"${alt} alt="${esc(p.name)}" loading="lazy" onerror="window.__imgFail(this)">`;
  }
  // If a photo fails, try the backup link once, then show a placeholder.
  window.__imgFail = function (img) {
    if (img.dataset.alt) { const a = img.dataset.alt; img.removeAttribute("data-alt"); img.src = a; return; }
    img.outerHTML = `<div class="ph" style="background:linear-gradient(150deg,#8d1a28,#4a0911)">Photo coming soon</div>`;
  };

  /* ---------- Google Sheet helpers ---------- */
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(cell); rows.push(row); row = []; cell = "";
      } else cell += c;
    }
    if (cell !== "" || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }
  // Turn a Google Drive share link into a direct picture link.
  function photoLinks(link) {
    link = (link || "").trim();
    if (!link) return ["", ""];
    const m = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (m && /google\.com/.test(link)) {
      return ["https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1200",
              "https://lh3.googleusercontent.com/d/" + m[1] + "=w1200"];
    }
    return [link, ""];
  }
  // Turn a Google Drive or YouTube video link into a playable link.
  function videoLink(link) {
    link = (link || "").trim();
    if (!link) return "";
    const yt = link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{6,})/);
    if (yt && /youtu/.test(link)) return "https://www.youtube.com/embed/" + yt[1];
    const d = link.match(/\/d\/([\w-]{20,})/) || link.match(/[?&]id=([\w-]{20,})/);
    if (d) return "https://drive.google.com/file/d/" + d[1] + "/preview";
    return "";
  }
  function matchCategory(text) {
    const t = (text || "").trim().toLowerCase();
    if (!t) return "other";
    const hit = CATEGORIES.find((c) => t === c.id || t === c.name.toLowerCase() ||
      t.startsWith(c.id.replace(/s$/, "")) || c.name.toLowerCase().startsWith(t));
    return hit ? hit.id : t;
  }
  const num = (v) => Number(String(v || "").replace(/[^\d.]/g, "")) || 0;
  const yes = (v) => /^(y|yes|true|1|sold|sold out|haan|ha)$/i.test(String(v || "").trim());

  function rowsToItems(rows) {
    if (!rows.length) return [];
    const head = rows[0].map((h) => h.trim().toLowerCase());
    const col = (...names) => head.findIndex((h) => names.some((n) => h.includes(n)));
    const C = {
      name: col("name"), price: col("price"), old: col("old", "mrp", "original"),
      section: col("section", "category"), tag: col("tag", "label"), video: col("video"),
      desc: col("desc", "detail"), sold: col("sold")
    };
    if (C.old === C.price) C.old = -1;
    // "price" also matches "old price" — make sure price column is the plain one
    const plain = head.findIndex((h) => h === "price");
    if (plain >= 0) C.price = plain;
    const get = (r, i) => (i >= 0 ? (r[i] || "").trim() : "");
    // every column whose heading has "photo" (Photo, Photo 2, Photo 3 ...)
    const photoCols = head.map((h, i) => (/photo|image|picture/.test(h) ? i : -1)).filter((i) => i >= 0);
    const used = {};
    return rows.slice(1)
      .filter((r) => get(r, C.name))
      .map((r) => {
        const name = get(r, C.name);
        let id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        used[id] = (used[id] || 0) + 1; if (used[id] > 1) id += "-" + used[id];
        const gallery = photoCols
          .flatMap((i) => get(r, i).split(/[\s,]+/))
          .filter((l) => l.trim())
          .map(photoLinks)
          .filter((pl) => pl[0]);
        const [image, altImage] = gallery[0] || ["", ""];
        return {
          id, name, image, altImage, gallery, video: videoLink(get(r, C.video)),
          price: num(get(r, C.price)), oldPrice: num(get(r, C.old)),
          category: matchCategory(get(r, C.section)),
          tag: get(r, C.tag), description: get(r, C.desc), soldOut: yes(get(r, C.sold))
        };
      })
      .reverse(); // newest rows (bottom of sheet) appear first
  }

  async function loadProducts() {
    const backup = PRODUCTS.map((p) => ({ ...p, id: String(p.id) }));
    if (!SHOP.sheetLink) return backup;
    try {
      const url = SHOP.sheetLink + (SHOP.sheetLink.includes("?") ? "&" : "?") + "t=" + Date.now();
      const res = await fetch(url);
      if (!res.ok) throw new Error(res.status);
      const items = rowsToItems(parseCSV(await res.text()));
      return items.length ? items : backup;
    } catch (e) {
      console.warn("Could not load Google Sheet, showing backup products.", e);
      return backup;
    }
  }

  /* ---------- Logo ---------- */
  if (SHOP.logo) {
    document.querySelectorAll(".logo").forEach((el) => {
      el.classList.add("has-img");
      el.innerHTML = `<img src="${esc(SHOP.logo)}" alt="${esc(SHOP.name)} logo" class="logo-img">` +
        `<span class="logo-text"><span class="logo-mark">AKS</span><span class="logo-sub">by Atif Abbas</span></span>`;
    });
  }

  /* ---------- Shop details ---------- */
  document.querySelectorAll("[data-shop]").forEach((el) => { el.textContent = SHOP[el.dataset.shop] || ""; });
  $("#phoneLink").href = "tel:" + SHOP.phone.replace(/\s/g, "");
  const waBase = "https://wa.me/" + SHOP.whatsapp;
  const hello = encodeURIComponent("Hello " + SHOP.name + ", I'd like to know more about your collection.");
  $("#waLink").href = waBase + "?text=" + hello;
  $("#waFloat").href = waBase + "?text=" + hello;
  $("#waFoot").href = waBase + "?text=" + hello;
  const insta = "https://instagram.com/" + (SHOP.instagram || "").replace("@", "");
  $("#instaLink").href = insta; $("#instaLink").textContent = "@" + SHOP.instagram;
  $("#instaFoot").href = insta;
  $("#fbLink").href = SHOP.facebookLink; $("#fbLink").textContent = SHOP.facebookName;
  $("#fbFoot").href = SHOP.facebookLink;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Mobile menu ---------- */
  $("#menuBtn").onclick = () => $("#nav").classList.toggle("open");
  document.querySelectorAll("#nav a").forEach((a) => (a.onclick = () => $("#nav").classList.remove("open")));

  /* ---------- Categories ---------- */
  function renderCategories() {
    $("#catGrid").innerHTML = CATEGORIES.map((c) => {
      const sample = ITEMS.find((p) => p.category === c.id && p.image);
      const art = sample ? `<div class="art">${imageHTML(sample)}</div>` : `<div class="art">${placeholder(c.id, "")}</div>`;
      return `<div class="cat-card" data-cat="${c.id}">${art}<div class="txt"><h3>${esc(c.name)}</h3><p>${esc(c.note)}</p></div></div>`;
    }).join("");
    document.querySelectorAll(".cat-card").forEach((card) => {
      card.onclick = () => { setFilter(card.dataset.cat); $("#shop").scrollIntoView(); };
    });
  }

  /* ---------- Filters & products ---------- */
  let current = "all";
  $("#filters").innerHTML =
    `<button class="filter active" data-f="all">All</button>` +
    CATEGORIES.map((c) => `<button class="filter" data-f="${c.id}">${esc(c.name)}</button>`).join("");
  document.querySelectorAll(".filter").forEach((b) => (b.onclick = () => setFilter(b.dataset.f)));
  $("#search").oninput = render;
  $("#sort").onchange = render;

  function setFilter(f) {
    current = f;
    document.querySelectorAll(".filter").forEach((b) => b.classList.toggle("active", b.dataset.f === f));
    render();
  }

  function render() {
    const q = $("#search").value.trim().toLowerCase();
    let list = ITEMS.filter((p) =>
      (current === "all" || p.category === current) &&
      (!q || (p.name + " " + p.description + " " + catName(p.category)).toLowerCase().includes(q))
    );
    const s = $("#sort").value;
    if (s === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (s === "high") list = [...list].sort((a, b) => b.price - a.price);
    // sold-out items go to the end
    list = [...list.filter((p) => !p.soldOut), ...list.filter((p) => p.soldOut)];

    $("#emptyMsg").hidden = list.length > 0;
    $("#productGrid").innerHTML = list.map((p) => `
      <article class="product${p.soldOut ? " sold" : ""}">
        <div class="product-img" data-view="${p.id}">
          ${p.soldOut ? `<span class="tag sale">Sold Out</span>` : p.tag ? `<span class="tag ${p.tag.toLowerCase() === "sale" ? "sale" : ""}">${esc(p.tag)}</span>` : ""}
          ${imageHTML(p)}
          ${(p.gallery || []).length > 1 || p.video ? `<span class="more">${(p.gallery || []).length > 1 ? "📷 " + p.gallery.length : ""}${(p.gallery || []).length > 1 && p.video ? " · " : ""}${p.video ? "▶ Video" : ""}</span>` : ""}
        </div>
        <div class="product-info">
          <span class="product-cat">${esc(catName(p.category))}</span>
          <h3 class="product-name" data-view="${p.id}">${esc(p.name)}</h3>
          <div class="price">${p.price ? `<strong>${money(p.price)}</strong>` : `<strong>Ask for price</strong>`}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</div>
          ${p.soldOut ? `<button class="add-btn" disabled>Sold Out</button>` : `<button class="add-btn" data-add="${p.id}">Add to Bag</button>`}
        </div>
      </article>`).join("");

    document.querySelectorAll("[data-view]").forEach((el) => (el.onclick = () => openModal(el.dataset.view)));
    document.querySelectorAll("[data-add]").forEach((el) => (el.onclick = () => { addToCart(el.dataset.add); flash(el); }));
  }

  function flash(btn) {
    btn.classList.add("added"); btn.textContent = "Added ✓";
    setTimeout(() => { btn.classList.remove("added"); btn.textContent = "Add to Bag"; }, 1200);
  }

  /* ---------- Product modal ---------- */
  function openModal(id) {
    const p = ITEMS.find((x) => x.id === id);
    if (!p) return;
    $("#modalBody").innerHTML = `
      <div class="modal-gallery">
        <div class="modal-img" id="modalMain">${imageHTML(p, p.name)}</div>
        ${(p.gallery || []).length > 1 || p.video ? `<div class="thumbs">${(p.gallery || []).map((g, i) =>
          `<button class="thumb${i === 0 ? " active" : ""}" data-i="${i}"><img src="${esc(g[0])}" alt="Photo ${i + 1}"></button>`).join("")}${p.video
          ? `<button class="thumb thumb-video" data-video="1">▶<br><small>Video</small></button>` : ""}</div>` : ""}
      </div>
      <div class="modal-info">
        <span class="product-cat">${esc(catName(p.category))}</span>
        <h3>${esc(p.name)}</h3>
        <div class="price">${p.price ? `<strong>${money(p.price)}</strong>` : `<strong>Ask for price</strong>`}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}</div>
        <p>${esc(p.description)}</p>
        <p style="font-size:13px">${p.soldOut ? "This piece is sold out. Message us for similar designs." : "Available in multiple sizes & colours. Contact us to confirm availability and fittings."}</p>
        ${p.soldOut ? "" : `<button class="btn btn-gold" id="modalAdd">Add to Bag</button>`}
        <a class="btn btn-outline" style="color:var(--maroon)" target="_blank" rel="noopener"
           href="${waBase}?text=${encodeURIComponent("Hello, I'm interested in: " + p.name + (p.price ? " (" + money(p.price) + ")" : ""))}">Ask on WhatsApp</a>
      </div>`;
    $("#modal").hidden = false;
    document.querySelectorAll(".thumb").forEach((b) => (b.onclick = () => {
      if (b.dataset.video) {
        $("#modalMain").innerHTML = `<iframe class="modal-video" src="${esc(p.video)}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
      } else {
        const g = p.gallery[+b.dataset.i];
        $("#modalMain").innerHTML = imageHTML({ ...p, image: g[0], altImage: g[1] }, p.name);
      }
      document.querySelectorAll(".thumb").forEach((x) => x.classList.toggle("active", x === b));
    }));
    if (!p.soldOut) $("#modalAdd").onclick = () => { addToCart(p.id); $("#modal").hidden = true; openCart(); };
  }
  function closeModal() { $("#modal").hidden = true; $("#modalBody").innerHTML = ""; }
  $("#closeModal").onclick = closeModal;
  $("#modal").onclick = (e) => { if (e.target.id === "modal") closeModal(); };

  /* ---------- Cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem("aks-cart2")) || {}; } catch (e) { cart = {}; }
  const save = () => { try { localStorage.setItem("aks-cart2", JSON.stringify(cart)); } catch (e) {} };

  function addToCart(id) { cart[id] = (cart[id] || 0) + 1; save(); renderCart(); toast("Added to bag"); }
  function changeQty(id, d) { cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; save(); renderCart(); }
  const cartItems = () => Object.entries(cart)
    .map(([id, qty]) => ({ p: ITEMS.find((x) => x.id === id), qty }))
    .filter((i) => i.p && !i.p.soldOut);

  function renderCart() {
    const items = cartItems();
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.p.price, 0);
    $("#cartCount").textContent = count;
    $("#cartTotal").textContent = money(total);
    $("#checkoutBtn").disabled = count === 0;
    $("#checkoutBtn").style.opacity = count ? 1 : .5;

    $("#cartItems").innerHTML = items.length ? items.map(({ p, qty }) => `
      <div class="cart-item">
        <div class="cart-thumb">${imageHTML(p, "")}</div>
        <div>
          <h4>${esc(p.name)}</h4>
          <small>${p.price ? money(p.price) : "Ask for price"}</small>
          <div class="qty"><button data-q="${p.id}" data-d="-1">−</button><span>${qty}</span><button data-q="${p.id}" data-d="1">+</button></div>
        </div>
        <button class="remove" data-q="${p.id}" data-d="-${qty}">Remove</button>
      </div>`).join("") : `<p class="cart-empty">Your bag is empty.</p>`;
    document.querySelectorAll("[data-q]").forEach((b) => (b.onclick = () => changeQty(b.dataset.q, +b.dataset.d)));
  }

  function openCart() { $("#cart").classList.add("open"); $("#overlay").classList.add("show"); }
  function closeCart() { $("#cart").classList.remove("open"); $("#overlay").classList.remove("show"); }
  $("#cartBtn").onclick = openCart;
  $("#closeCart").onclick = closeCart;
  $("#overlay").onclick = closeCart;

  $("#checkoutBtn").onclick = () => {
    const items = cartItems();
    if (!items.length) return;
    const lines = items.map((i, n) => `${n + 1}. ${i.p.name} x ${i.qty}` + (i.p.price ? ` = ${money(i.p.price * i.qty)}` : ""));
    const total = items.reduce((s, i) => s + i.qty * i.p.price, 0);
    const msg = `Hello ${SHOP.name}, I would like to order:\n\n${lines.join("\n")}\n\nTotal: ${money(total)}\n\nName:\nAddress:`;
    window.open(waBase + "?text=" + encodeURIComponent(msg), "_blank");
  };

  /* ---------- Toast ---------- */
  const t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t);
  let tt;
  function toast(m) { t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 1500); }

  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeCart(); closeModal(); } });

  /* ---------- Start ---------- */
  $("#productGrid").innerHTML = `<p class="empty" style="grid-column:1/-1">Loading collection…</p>`;
  renderCategories();
  renderCart();
  loadProducts().then((items) => {
    ITEMS = items;
    renderCategories();
    render();
    renderCart();
  });
})();
