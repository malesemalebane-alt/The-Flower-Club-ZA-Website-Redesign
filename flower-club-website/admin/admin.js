/* The Flower Club admin: shared script for every admin page.
   Data is saved in this browser (localStorage). A production store needs a server and database. */

/* 1. HELPERS */
const $ = (i) => document.getElementById(i);
const q = (s) => document.querySelector(s);
const qa = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const ld = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) || d;
  } catch (e) {
    return d;
  }
};
const uid = (p) => p + Math.random().toString(36).slice(2, 9);
const DAY = 864e5;
const page = document.body.dataset.page;
const params = new URLSearchParams(location.search);
const fd = (t, o) =>
  new Date(t).toLocaleDateString(
    "en-ZA",
    o || { day: "numeric", month: "short", year: "numeric" },
  );
const RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const hex = (b) =>
  [...new Uint8Array(b)].map((x) => ("0" + x.toString(16)).slice(-2)).join("");

/* 2. ICONS */
const IC = {
  dashboard:
    '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
  package:
    '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  layers:
    '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 15l4-4 3 3 5-6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  content: '<path d="M5 3h10l4 4v14H5z"/><path d="M14 3v5h5M8 13h8M8 17h6"/>',
  percent:
    '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
  print:
    '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  image:
    '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>',
  up: '<path d="M5 15l7-7 7 7"/>',
  down: '<path d="M5 9l7 7 7-7"/>',
};
const ic = (n, c) =>
  '<svg class="i' +
  (c ? " " + c : "") +
  '" viewBox="0 0 24 24" aria-hidden="true">' +
  IC[n] +
  "</svg>";

/* 3. SEED DATA (sample data so the dashboard is not empty; removable in Settings) */
function rng(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function seed() {
  const r = rng(20261130),
    now = Date.now();
  const SP = [
    [
      "Linen Overshirt",
      "Tops",
      1450,
      0,
      "#6f8a77",
      [
        ["Sage", "#6f8a77"],
        ["Gold", "#C69B50"],
        ["Ivory", "#F5F3EC"],
      ],
      "A relaxed overshirt in washed linen. Wear it buttoned as a shirt or open over a tee.",
    ],
    [
      "Pleated Trouser",
      "Bottoms",
      1290,
      990,
      "#30483A",
      [
        ["Forest", "#30483A"],
        ["Stone", "#8c8672"],
      ],
      "High-waisted trousers with a single pleat and a straight, easy leg.",
    ],
    [
      "Heavy Cotton Tee",
      "Tops",
      550,
      0,
      "#a6b09c",
      [
        ["Ivory", "#F5F3EC"],
        ["Forest", "#30483A"],
        ["Gold", "#C69B50"],
      ],
      "A boxy tee in dense cotton jersey that keeps its shape wash after wash.",
    ],
    [
      "Wrap Midi Dress",
      "Dresses",
      1790,
      0,
      "#8a7a52",
      [
        ["Gold", "#C69B50"],
        ["Forest", "#30483A"],
      ],
      "A fluid wrap dress with an adjustable tie waist and a midi length.",
    ],
    [
      "Merino Knit",
      "Knitwear",
      1650,
      1320,
      "#4d6656",
      [
        ["Moss", "#4d6656"],
        ["Ivory", "#F5F3EC"],
      ],
      "A fine-gauge merino jumper. Light enough for layering, warm enough on its own.",
    ],
    [
      "Canvas Tote",
      "Accessories",
      420,
      0,
      "#b9a074",
      [
        ["Sand", "#b9a074"],
        ["Forest", "#30483A"],
      ],
      "A sturdy canvas tote with an inside pocket, sized for daily carrying.",
    ],
  ];
  const products = SP.map((s, i) => {
    const sizes = s[1] == "Accessories" ? ["One size"] : ["S", "M", "L", "XL"],
      v = {};
    const colours = s[5].map((c) => ({ n: c[0], h: c[1] }));
    colours.forEach((c) =>
      sizes.forEach((z) => {
        const x = r();
        v[z + "|" + c.n] =
          x < 0.1
            ? 0
            : x < 0.25
              ? 1 + Math.floor(r() * 5)
              : 8 + Math.floor(r() * 30);
      }),
    );
    return {
      id: i + 1,
      name: s[0],
      cat: s[1],
      price: s[2],
      sale: s[3],
      desc: s[6],
      tone: s[4],
      colours,
      sizes,
      v,
      images: [],
      featured: i < 4,
      status: "Active",
      created: now - DAY * (40 + Math.floor(r() * 400)),
    };
  });
  const names = [
    "Thandi Mokoena",
    "Pieter van der Merwe",
    "Aisha Patel",
    "Sipho Dlamini",
    "Lerato Khumalo",
    "Johan Botha",
    "Naledi Mahlangu",
    "Zanele Nkosi",
    "Riaan Pretorius",
    "Fatima Hendricks",
    "Kagiso Molefe",
    "Megan Smith",
    "Themba Zulu",
    "Anele Ndlovu",
  ];
  const customers = names.map((n, i) => ({
    id: "c" + (i + 1),
    name: n,
    email:
      n
        .toLowerCase()
        .replace(/[^a-z ]/g, "")
        .replace(" ", ".")
        .replace(/ /g, "") + "@example.com",
    joined: now - DAY * Math.floor(60 + r() * 640),
    sample: true,
  }));
  const cities = [
    "Pretoria, Gauteng",
    "Johannesburg, Gauteng",
    "Cape Town, Western Cape",
    "Durban, KwaZulu-Natal",
    "Gqeberha, Eastern Cape",
    "Bloemfontein, Free State",
  ];
  const orders = [];
  for (let n = 0; n < 130; n++) {
    const age = Math.floor(Math.pow(r(), 1.7) * 730),
      c = customers[Math.floor(r() * customers.length)],
      items = [];
    for (let k = 0, m = 1 + Math.floor(r() * 3); k < m; k++) {
      const p = products[Math.floor(r() * products.length)],
        col = p.colours[Math.floor(r() * p.colours.length)];
      items.push({
        pid: p.id,
        name: p.name,
        size: p.sizes[Math.floor(r() * p.sizes.length)],
        colour: col.n,
        qty: 1 + Math.floor(r() * 2),
        price: p.sale || p.price,
      });
    }
    const sub = items.reduce((a, i) => a + i.qty * i.price, 0);
    let status =
      age < 3
        ? "Pending"
        : age < 6
          ? r() < 0.5
            ? "Processing"
            : "Shipped"
          : r() < 0.07
            ? "Cancelled"
            : "Delivered";
    orders.push({
      id: "FC" + (1000 + n),
      cid: c.id,
      ts: now - age * DAY - Math.floor(r() * DAY),
      items,
      total: sub + (sub < 1500 ? 99 : 0),
      status,
      pay:
        status == "Cancelled"
          ? "Refunded"
          : status == "Pending"
            ? "Pending"
            : "Paid",
      method: r() < 0.7 ? "Card" : "Instant EFT",
      addr: "Address on file, " + cities[Math.floor(r() * cities.length)],
      note: "",
      restocked: status == "Cancelled",
      sample: true,
    });
  }
  return {
    v: 1,
    products,
    customers,
    orders,
    admins: [],
    log: [],
    discounts: [
      {
        id: "d1",
        code: "WELCOME10",
        type: "percent",
        value: 10,
        min: 0,
        limit: 0,
        used: 18,
        expires: "",
        on: true,
      },
      {
        id: "d2",
        code: "FREESHIP",
        type: "fixed",
        value: 99,
        min: 800,
        limit: 200,
        used: 41,
        expires: "",
        on: true,
      },
    ],
    content: {
      bar: "Free delivery on orders over R1,500",
      heroHead: "Wear what grows with you",
      heroText:
        "Considered everyday clothing, cut simply and made to last past the season.",
      heroImgs: [null, null, null],
      promo: { text: "", link: "shop.html", on: false },
      cats: ["Tops", "Dresses"],
      featured: [1, 2, 3, 4],
      about:
        "The Flower Club began with one idea: a wardrobe should feel as natural as a garden. We choose fabrics that soften with wear and keep every silhouette simple enough to wear for years.",
      footer:
        "The Flower Club, [add registered company name, registration number and physical address], South Africa. hello@theflowerclub.co.za",
    },
    settings: {
      name: "The Flower Club",
      logo: null,
      currency: "ZAR",
      email: "hello@theflowerclub.co.za",
      phone: "",
      address: "",
      shipFee: 99,
      freeOver: 1500,
      vat: 15,
      incVat: true,
      provider: "PayFast",
      mode: "sandbox",
      merchant: "",
      low: 5,
    },
  };
}

/* 4. DATA STORE */
let db = ld("flc-db", null) || seed();
function save() {
  try {
    localStorage.setItem("flc-db", JSON.stringify(db));
    return true;
  } catch (e) {
    toast("Storage is full. Remove some images and try again.", "bad");
    return false;
  }
}
const CUR = { ZAR: "R", USD: "$", EUR: "€", GBP: "£" };
const money = (n) =>
  (CUR[db.settings.currency] || "R") + Math.round(n).toLocaleString("en-ZA");
const cust = (id) => db.customers.filter((c) => c.id == id)[0];
const prod = (id) => db.products.filter((p) => p.id == id)[0];
const valid = (o) => o.status != "Cancelled";
const custOrders = (id) => db.orders.filter((o) => o.cid == id);
const spend = (id) =>
  custOrders(id)
    .filter(valid)
    .reduce((a, o) => a + o.total, 0);
function stock(p) {
  let t = 0,
    low = 0,
    out = 0;
  Object.keys(p.v).forEach((k) => {
    const n = p.v[k];
    t += n;
    if (n == 0) out++;
    else if (n <= db.settings.low) low++;
  });
  return { t, low, out, st: t == 0 ? "out" : low || out ? "low" : "in" };
}
/* bring orders and accounts made on the storefront into the admin */
function sync() {
  const so = ld("flc-orders", []),
    us = ld("flc-users", {});
  let ch = false;
  const mk = (em, name) => {
    let c = db.customers.filter((x) => x.email == em)[0];
    if (!c) {
      c = {
        id: uid("c"),
        name: name || em.split("@")[0],
        email: em,
        joined: Date.now(),
      };
      db.customers.push(c);
      ch = true;
    }
    return c;
  };
  Object.keys(us).forEach((em) => mk(em, us[em].name));
  so.forEach((o) => {
    if (db.orders.some((x) => x.id == o.id)) return;
    const c = mk(o.em, (us[o.em] || {}).name);
    const items = o.items.map((i) => {
      const p = db.products.filter((x) => x.name == i.n)[0],
        col = p ? p.colours[0].n : "";
      if (p && p.v[i.sz + "|" + col] != null)
        p.v[i.sz + "|" + col] = Math.max(0, p.v[i.sz + "|" + col] - i.q);
      return {
        pid: p ? p.id : 0,
        name: i.n,
        size: i.sz,
        colour: col,
        qty: i.q,
        price: p ? p.sale || p.price : 0,
      };
    });
    db.orders.push({
      id: o.id,
      cid: c.id,
      ts: Date.now(),
      items,
      total: o.t,
      status: "Pending",
      pay: "Pending",
      method: "Demo checkout",
      addr: "Not recorded",
      note: "",
      restocked: false,
    });
    ch = true;
  });
  if (ch) save();
}

/* 5. UI HELPERS */
function toast(msg, type) {
  const t = document.createElement("div");
  t.className = "toast " + (type || "ok");
  t.setAttribute("role", type == "bad" ? "alert" : "status");
  t.textContent = msg;
  ($("toasts") || document.body).appendChild(t);
  setTimeout(() => t.remove(), 4000);
}
function modal(html) {
  const o = document.createElement("div");
  o.className = "ov";
  o.innerHTML =
    '<div class="md gl" role="dialog" aria-modal="true">' + html + "</div>";
  document.body.appendChild(o);
  const f = o.querySelector("input,select,textarea,button");
  if (f) f.focus();
  o.addEventListener("click", (e) => {
    if (e.target == o || e.target.closest("[data-close]")) o.remove();
  });
  o.addEventListener("keydown", (e) => {
    if (e.key == "Escape") o.remove();
  });
  return o;
}
function confirmBox(msg, label) {
  return new Promise((res) => {
    const o = modal(
      "<h2>Please confirm</h2><p>" +
        esc(msg) +
        '</p><div class="pa"><button class="btn" data-close>Cancel</button><button class="btn gold danger-fill" id="cf-ok">' +
        esc(label || "Confirm") +
        "</button></div>",
    );
    $("cf-ok").onclick = () => {
      o.remove();
      res(true);
    };
    o.addEventListener("click", (e) => {
      if (e.target == o || e.target.closest("[data-close]")) res(false);
    });
  });
}
function csv(name, head, rows) {
  const cell = (c) => {
    let s = String(c);
    if (typeof c == "string" && /^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.replace(/"/g, '""') + '"';
  };
  const s = [head]
    .concat(rows)
    .map((r) => r.map(cell).join(","))
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([s], { type: "text/csv" }));
  a.download = name + ".csv";
  document.body.appendChild(a);
  a.click();
  a.remove();
  toast("Exported " + name + ".csv");
}
function resize(file, max) {
  return new Promise((res, rej) => {
    const img = new Image(),
      url = URL.createObjectURL(file);
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height)),
        c = document.createElement("canvas");
      c.width = img.width * k;
      c.height = img.height * k;
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.8));
    };
    img.onerror = () => rej();
    img.src = url;
  });
}
const head = (t, sub, act) =>
  '<div class="ph"><div><h1>' +
  t +
  "</h1>" +
  (sub ? "<p>" + sub + "</p>" : "") +
  '</div><div class="pa">' +
  (act || "") +
  "</div></div>";
const pill = (t, c) => '<span class="pill ' + c + '">' + esc(t) + "</span>";
const OS = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const OC = {
  Pending: "warn",
  Processing: "info",
  Shipped: "info",
  Delivered: "ok",
  Cancelled: "bad",
};
const PS = ["Pending", "Paid", "Failed", "Refunded"];
const PC = { Pending: "warn", Paid: "ok", Failed: "bad", Refunded: "bad" };
const thumb = (p) =>
  '<span class="th" style="--tone:' +
  p.tone +
  '">' +
  (p.images[0]
    ? '<img src="' + p.images[0] + '" alt="">'
    : '<span class="mark"></span>') +
  "</span>";
const opts = (a, sel) =>
  a
    .map(
      (x) =>
        "<option" + (x == sel ? " selected" : "") + ">" + esc(x) + "</option>",
    )
    .join("");
const cats = () => [...new Set(db.products.map((p) => p.cat))].sort();

/* 6. DATA TABLE (search, filters, sorting, pagination) */
function DT(o) {
  const st = { page: 1, sort: -1, dir: 1 },
    host = $(o.el);
  let cur = [];
  function rows() {
    const t = o.q && $(o.q) ? $(o.q).value.toLowerCase() : "";
    const r = o.rows().filter(
      (x) =>
        (!t || o.search(x).toLowerCase().indexOf(t) > -1) &&
        (o.filters || []).every((f) => {
          const v = $(f[0]).value;
          return !v || f[1](x, v);
        }),
    );
    if (st.sort >= 0) {
      const c = o.cols[st.sort];
      r.sort((a, b) => {
        const A = c.s(a),
          B = c.s(b);
        return (A > B ? 1 : A < B ? -1 : 0) * st.dir;
      });
    }
    return r;
  }
  function draw() {
    const r = (cur = rows()),
      per = o.per || 8,
      pages = Math.max(1, Math.ceil(r.length / per));
    if (st.page > pages) st.page = pages;
    const v = r.slice((st.page - 1) * per, st.page * per);
    host.innerHTML = r.length
      ? '<div class="tw"><table><thead><tr>' +
        o.cols
          .map(
            (c, i) =>
              "<th" +
              (c.s ? ' data-s="' + i + '" tabindex="0" role="button"' : "") +
              ">" +
              c.h +
              (st.sort == i ? (st.dir > 0 ? " ▲" : " ▼") : "") +
              "</th>",
          )
          .join("") +
        "</tr></thead><tbody>" +
        v
          .map(
            (x, i) =>
              '<tr data-i="' +
              ((st.page - 1) * per + i) +
              '"' +
              (o.href ? ' class="click"' : "") +
              ">" +
              o.cols.map((c) => "<td>" + c.f(x) + "</td>").join("") +
              "</tr>",
          )
          .join("") +
        '</tbody></table></div><div class="pgn"><span>' +
        r.length +
        " result" +
        (r.length == 1 ? "" : "s") +
        '</span><div><button class="btn sm" data-pg="-1"' +
        (st.page < 2 ? " disabled" : "") +
        ">Previous</button> <span>Page " +
        st.page +
        " of " +
        pages +
        '</span> <button class="btn sm" data-pg="1"' +
        (st.page >= pages ? " disabled" : "") +
        ">Next</button></div></div>"
      : '<div class="empty">' +
        ic("search", "big") +
        "<p>" +
        (o.empty || "Nothing to show.") +
        "</p></div>";
  }
  host.onclick = (e) => {
    const th = e.target.closest("th[data-s]");
    if (th) {
      const i = +th.dataset.s;
      st.dir = st.sort == i ? -st.dir : 1;
      st.sort = i;
      draw();
      return;
    }
    const pg = e.target.closest("[data-pg]");
    if (pg) {
      st.page += +pg.dataset.pg;
      draw();
      return;
    }
    const tr = e.target.closest("tr[data-i]");
    if (!tr) return;
    const row = cur[+tr.dataset.i],
      a = e.target.closest("[data-act]");
    if (a) {
      o.act(a.dataset.act, row, draw);
      return;
    }
    if (e.target.closest("a,button,input,select")) return;
    if (o.href) location.href = o.href(row);
  };
  [o.q].concat((o.filters || []).map((f) => f[0])).forEach((i) => {
    const el = i && $(i);
    if (el)
      el.addEventListener("input", () => {
        st.page = 1;
        draw();
      });
  });
  draw();
  return { draw };
}

/* 7. CHARTS */
function spark(a) {
  const m = Math.max(...a, 1),
    p = a
      .map((v, i) => (i * 100) / (a.length - 1) + "," + (26 - (v / m) * 24))
      .join(" ");
  return (
    '<svg class="spark" viewBox="0 0 100 28" preserveAspectRatio="none" aria-hidden="true"><polyline points="' +
    p +
    '" fill="none" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>'
  );
}
function line(host, labels, cur, prev, fmt) {
  const hp = !!prev;
  prev = prev || cur.map(() => 0);
  const W = 700,
    H = 260,
    L = 58,
    Rr = 14,
    T = 14,
    B = 30,
    n = labels.length,
    max = Math.max(...cur, ...prev, 1);
  const mag = Math.pow(10, Math.floor(Math.log10(max))),
    top = Math.ceil(max / mag) * mag;
  const x = (i) => L + (i * (W - L - Rr)) / Math.max(1, n - 1),
    y = (v) => T + (H - T - B) * (1 - v / top);
  const path = (a) =>
    a
      .map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + " " + y(v).toFixed(1))
      .join("");
  let g = "";
  for (let k = 0; k <= 4; k++) {
    const v = (top * k) / 4;
    g +=
      '<line x1="' +
      L +
      '" x2="' +
      (W - Rr) +
      '" y1="' +
      y(v) +
      '" y2="' +
      y(v) +
      '" class="gl-l"/><text x="' +
      (L - 8) +
      '" y="' +
      (y(v) + 4) +
      '" text-anchor="end">' +
      (v >= 1000 ? Math.round(v / 1000) + "k" : v) +
      "</text>";
  }
  const step = Math.ceil(n / 7);
  labels.forEach((l, i) => {
    if (i % step == 0 || i == n - 1)
      g +=
        '<text x="' +
        x(i) +
        '" y="' +
        (H - 8) +
        '" text-anchor="middle">' +
        esc(l) +
        "</text>";
  });
  host.innerHTML =
    '<div class="chart"><svg viewBox="0 0 ' +
    W +
    " " +
    H +
    '" role="img" aria-label="Line chart of revenue over time">' +
    g +
    '<path d="' +
    path(cur) +
    "L" +
    x(n - 1) +
    " " +
    y(0) +
    "L" +
    x(0) +
    " " +
    y(0) +
    'Z" class="area"/>' +
    (hp ? '<path d="' + path(prev) + '" class="ln-prev"/>' : "") +
    '<path d="' +
    path(cur) +
    '" class="ln-cur"/><line class="cross" y1="' +
    T +
    '" y2="' +
    (H - B) +
    '" x1="0" x2="0" opacity="0"/><circle class="dot" r="5" opacity="0"/></svg><div class="tip" hidden></div></div>';
  const svg = host.querySelector("svg"),
    tip = host.querySelector(".tip"),
    cr = svg.querySelector(".cross"),
    dot = svg.querySelector(".dot");
  const move = (e) => {
    const b = svg.getBoundingClientRect(),
      px = ((e.clientX - b.left) / b.width) * W;
    const i = Math.max(
      0,
      Math.min(n - 1, Math.round(((px - L) / (W - L - Rr)) * (n - 1))),
    );
    cr.setAttribute("x1", x(i));
    cr.setAttribute("x2", x(i));
    cr.setAttribute("opacity", 1);
    dot.setAttribute("cx", x(i));
    dot.setAttribute("cy", y(cur[i]));
    dot.setAttribute("opacity", 1);
    tip.hidden = false;
    tip.innerHTML =
      "<b>" +
      esc(labels[i]) +
      "</b><br>" +
      fmt(cur[i]) +
      (hp ? "<br><span>Previous: " + fmt(prev[i]) + "</span>" : "");
    tip.style.left = Math.min(Math.max((x(i) / W) * 100, 12), 88) + "%";
  };
  svg.addEventListener("pointermove", move);
  svg.addEventListener("pointerleave", () => {
    tip.hidden = true;
    cr.setAttribute("opacity", 0);
    dot.setAttribute("opacity", 0);
  });
}
function sum(s, e) {
  return db.orders
    .filter((o) => valid(o) && o.ts >= s && o.ts < e)
    .reduce((a, o) => a + o.total, 0);
}
function series(mode) {
  const n = { d: 14, w: 12, m: 12, y: 3 }[mode],
    now = new Date(),
    lab = [],
    cur = [],
    prev = [];
  const sod = +new Date(now.getFullYear(), now.getMonth(), now.getDate()),
    f = (t, o) => fd(t, o);
  for (let i = 0; i < n; i++) {
    const k = n - 1 - i;
    let s, e, ps, pe, l;
    if (mode == "d") {
      s = sod - k * DAY;
      e = s + DAY;
      ps = s - n * DAY;
      pe = e - n * DAY;
      l = f(s, { day: "numeric", month: "short" });
    } else if (mode == "w") {
      e = sod + DAY - k * 7 * DAY;
      s = e - 7 * DAY;
      ps = s - n * 7 * DAY;
      pe = e - n * 7 * DAY;
      l = f(e - DAY, { day: "numeric", month: "short" });
    } else if (mode == "m") {
      const d0 = new Date(now.getFullYear(), now.getMonth() - k, 1);
      s = +d0;
      e = +new Date(d0.getFullYear(), d0.getMonth() + 1, 1);
      ps = +new Date(d0.getFullYear() - 1, d0.getMonth(), 1);
      pe = +new Date(d0.getFullYear() - 1, d0.getMonth() + 1, 1);
      l = f(s, { month: "short", year: "2-digit" });
    } else {
      const y = now.getFullYear() - k;
      s = +new Date(y, 0, 1);
      e = +new Date(y + 1, 0, 1);
      ps = +new Date(y - 1, 0, 1);
      pe = s;
      l = "" + y;
    }
    lab.push(l);
    cur.push(sum(s, e));
    prev.push(sum(ps, pe));
  }
  return { lab, cur, prev };
}
const pct = (a, b) => (b ? Math.round(((a - b) / b) * 100) : a ? 100 : 0);
function salesCard(id) {
  const names = { d: "Daily", w: "Weekly", m: "Monthly", y: "Yearly" };
  $(id).innerHTML =
    '<div class="card"><div class="ch"><div><h2>Sales overview</h2><p class="sub" id="' +
    id +
    '-sum"></p></div><div class="pa"><div class="seg" role="group" aria-label="Time range">' +
    Object.keys(names)
      .map(
        (k) =>
          '<button data-m="' +
          k +
          '" aria-pressed="' +
          (k == "m") +
          '">' +
          names[k] +
          "</button>",
      )
      .join("") +
    '</div><button class="btn sm" id="' +
    id +
    '-x">' +
    ic("download") +
    'Export report</button></div></div><div id="' +
    id +
    '-c"></div></div>';
  let mode = "m",
    s;
  const draw = () => {
    s = series(mode);
    const a = s.cur.reduce((x, y) => x + y, 0),
      b = s.prev.reduce((x, y) => x + y, 0),
      d = pct(a, b);
    $(id + "-sum").innerHTML =
      "Total sales <b>" +
      money(a) +
      "</b> · " +
      (d >= 0 ? "up " : "down ") +
      Math.abs(d) +
      "% on the previous period (" +
      money(b) +
      ")";
    line($(id + "-c"), s.lab, s.cur, s.prev, money);
  };
  $(id).onclick = (e) => {
    const b = e.target.closest("[data-m]");
    if (b) {
      mode = b.dataset.m;
      qa("#" + id + " [data-m]").forEach((x) =>
        x.setAttribute("aria-pressed", x == b),
      );
      draw();
    }
  };
  $(id + "-x").onclick = () =>
    csv(
      "sales-" + names[mode].toLowerCase(),
      ["Period", "Revenue", "Previous period revenue"],
      s.lab.map((l, i) => [l, s.cur[i], s.prev[i]]),
    );
  draw();
}

/* 8. AUTH, ROLES AND SHELL */
const ACCESS = {
  staff: [
    "dashboard",
    "products",
    "product-edit",
    "orders",
    "order",
    "customers",
    "customer",
    "inventory",
  ],
  manager: [
    "dashboard",
    "products",
    "product-edit",
    "orders",
    "order",
    "customers",
    "customer",
    "inventory",
    "content",
    "discounts",
    "reports",
  ],
  owner: "*",
};
const NAV = [
  ["index.html", "Dashboard", "dashboard", "dashboard"],
  ["products.html", "Products", "products", "package"],
  ["orders.html", "Orders", "orders", "orders"],
  ["customers.html", "Customers", "customers", "users"],
  ["inventory.html", "Inventory", "inventory", "layers"],
  ["content.html", "Content", "content", "content"],
  ["discounts.html", "Discounts", "discounts", "percent"],
  ["reports.html", "Reports", "reports", "chart"],
  ["settings.html", "Settings", "settings", "gear"],
];
let me = null;
const allowed = (p) =>
  ACCESS[me.role] == "*" || ACCESS[me.role].indexOf(p) > -1;
const can = (a) => me.role != "staff" || a != "delete";
function hashPw(pw, salt) {
  const enc = new TextEncoder();
  return crypto.subtle
    .importKey("raw", enc.encode(pw), "PBKDF2", false, ["deriveBits"])
    .then((k) =>
      crypto.subtle.deriveBits(
        {
          name: "PBKDF2",
          salt: enc.encode(salt),
          iterations: 100000,
          hash: "SHA-256",
        },
        k,
        256,
      ),
    )
    .then(hex);
}
const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
function shell() {
  const group =
    {
      product: "products",
      order: "orders",
      customer: "customers",
      "product-edit": "products",
    }[page] || page;
  const cur = group == "dashboard" ? "index.html" : group + ".html";
  $("side").innerHTML =
    '<a class="brand" href="index.html"><span class="mark" role="img" aria-label="The Flower Club logo"></span>The Flower Club</a><p class="tiny">Admin</p><nav aria-label="Admin">' +
    NAV.filter((n) => allowed(n[2]))
      .map(
        (n) =>
          '<a href="' +
          n[0] +
          '"' +
          (n[0] == cur ? ' aria-current="page"' : "") +
          ">" +
          ic(n[3]) +
          n[1] +
          "</a>",
      )
      .join("") +
    "</nav>";
  $("top").innerHTML =
    '<button class="btn sm menu" id="mn" aria-label="Open menu">' +
    ic("menu") +
    '</button><span class="tiny-d">Signed in as <b>' +
    esc(me.name) +
    "</b> (" +
    me.role +
    ')</span><div class="pa"><a class="btn sm" href="../index.html" target="_blank" rel="noopener">' +
    ic("external") +
    'View store</a><button class="btn sm" id="out">' +
    ic("logout") +
    "Sign out</button></div>";
  $("mn").onclick = () => $("side").classList.toggle("open");
  $("out").onclick = () => {
    localStorage.removeItem("flc-admin");
    location.href = "login.html";
  };
}

/* 9. PAGES */
const pages = {};

pages.login = () => {
  const first = !db.admins.length,
    lock = ld("flc-lock", { n: 0, until: 0 });
  $("main").innerHTML =
    '<div class="gl card auth"><span class="mark big" role="img" aria-label="The Flower Club logo"></span><h1>' +
    (first ? "Set up the admin account" : "Admin sign in") +
    '</h1><p class="sub">' +
    (first
      ? "Create the first owner account for this store."
      : "Sign in to manage The Flower Club.") +
    '</p><form class="f" id="lf" novalidate>' +
    (first
      ? '<label>Your name<input id="a-n" autocomplete="name"></label>'
      : "") +
    '<label>Email<input id="a-e" type="email" autocomplete="email"></label><label>Password' +
    (first ? " (10 characters or more)" : "") +
    '<input id="a-p" type="password" autocomplete="' +
    (first ? "new" : "current") +
    '-password"></label>' +
    (first
      ? '<label>Confirm password<input id="a-c" type="password" autocomplete="new-password"></label>'
      : "") +
    '<div class="fe" id="le" role="alert"></div><button class="btn gold">' +
    ic("lock") +
    (first ? "Create account" : "Sign in") +
    '</button></form><p class="sub">This prototype saves data in this browser only. A live store needs a server-side login and database.</p></div>';
  const err = (m) => {
    $("le").textContent = m;
  };
  $("lf").onsubmit = (e) => {
    e.preventDefault();
    const em = $("a-e").value.trim().toLowerCase(),
      pw = $("a-p").value;
    if (!RE.test(em))
      return err("Enter a valid email address, like name@example.com.");
    if (first) {
      if (!$("a-n").value.trim()) return err("Enter your name.");
      if (pw.length < 10)
        return err("Use a password with at least 10 characters.");
      if (pw != $("a-c").value) return err("The passwords don’t match.");
      const salt = newSalt();
      hashPw(pw, salt).then((h) => {
        const a = {
          id: uid("a"),
          name: $("a-n").value.trim(),
          email: em,
          role: "owner",
          salt,
          hash: h,
        };
        db.admins.push(a);
        save();
        localStorage.setItem(
          "flc-admin",
          JSON.stringify({ id: a.id, exp: Date.now() + 8 * 36e5 }),
        );
        location.href = "index.html";
      });
      return;
    }
    const lk = ld("flc-lock", { n: 0, until: 0 });
    if (Date.now() < lk.until)
      return err("Too many attempts. Try again in a minute.");
    const a = db.admins.filter((x) => x.email == em)[0];
    hashPw(pw, a ? a.salt : "x").then((h) => {
      if (!a || a.hash != h) {
        lk.n++;
        if (lk.n >= 5) {
          lk.until = Date.now() + 60000;
          lk.n = 0;
        }
        localStorage.setItem("flc-lock", JSON.stringify(lk));
        return err("Email or password is incorrect. Check both and try again.");
      }
      localStorage.removeItem("flc-lock");
      localStorage.setItem(
        "flc-admin",
        JSON.stringify({ id: a.id, exp: Date.now() + 8 * 36e5 }),
      );
      location.href = "index.html";
    });
  };
};

pages.dashboard = () => {
  const now = Date.now(),
    v = db.orders.filter(valid);
  const win = (a, b, f) =>
    f.filter((x) => x.t >= now - b * DAY && x.t < now - a * DAY).length;
  const revIn = (a, b) =>
    v
      .filter((o) => o.ts >= now - b * DAY && o.ts < now - a * DAY)
      .reduce((s, o) => s + o.total, 0);
  const weekly = (fn) =>
    Array.from({ length: 12 }, (_, i) =>
      fn(now - (12 - i) * 7 * DAY, now - (11 - i) * 7 * DAY),
    );
  const cards = [
    [
      "Total revenue",
      money(v.reduce((a, o) => a + o.total, 0)),
      pct(revIn(0, 30), revIn(30, 60)),
      weekly((s, e) => sum(s, e)),
    ],
    [
      "Total orders",
      db.orders.length,
      pct(
        win(
          0,
          30,
          db.orders.map((o) => ({ t: o.ts })),
        ),
        win(
          30,
          60,
          db.orders.map((o) => ({ t: o.ts })),
        ),
      ),
      weekly((s, e) => db.orders.filter((o) => o.ts >= s && o.ts < e).length),
    ],
    [
      "Total products",
      db.products.length,
      pct(
        db.products.length,
        db.products.filter((p) => p.created < now - 30 * DAY).length,
      ),
      weekly((s, e) => db.products.filter((p) => p.created < e).length),
    ],
    [
      "Total customers",
      db.customers.length,
      pct(
        db.customers.length,
        db.customers.filter((c) => c.joined < now - 30 * DAY).length,
      ),
      weekly((s, e) => db.customers.filter((c) => c.joined < e).length),
    ],
  ];
  const sold = {};
  v.forEach((o) =>
    o.items.forEach((i) => {
      sold[i.pid] = (sold[i.pid] || 0) + i.qty;
    }),
  );
  const top = db.products
    .filter((p) => sold[p.id])
    .sort((a, b) => sold[b.id] - sold[a.id])
    .slice(0, 5);
  const alerts = db.products
    .map((p) => ({ p, s: stock(p) }))
    .filter((x) => x.s.st != "in");
  $("main").innerHTML =
    head("Dashboard", "A summary of sales, orders and stock.") +
    (db.orders.some((o) => o.sample)
      ? '<p class="note">' +
        ic("alert") +
        " The figures include sample data. Remove it in Settings when you are ready.</p>"
      : "") +
    '<div class="stats">' +
    cards
      .map(
        (c) =>
          '<div class="card stat"><span class="sub">' +
          c[0] +
          '</span><b class="v">' +
          c[1] +
          '</b><span class="delta ' +
          (c[2] >= 0 ? "ok" : "bad") +
          '">' +
          ic(c[2] >= 0 ? "up" : "down") +
          Math.abs(c[2]) +
          '% vs last 30 days</span><span class="sp">' +
          spark(c[3]) +
          "</span></div>",
      )
      .join("") +
    '</div><div id="sales"></div>' +
    '<div class="g2"><div class="card"><h2>Recent orders</h2><div id="ro"></div></div><div class="stack"><div class="card"><h2>Top-selling products</h2>' +
    (top.length
      ? top
          .map(
            (p) =>
              '<div class="row">' +
              thumb(p) +
              "<div><b>" +
              esc(p.name) +
              '</b><span class="sub">' +
              money(p.sale || p.price) +
              " each</span></div><b>" +
              sold[p.id] +
              " sold</b></div>",
          )
          .join("")
      : '<p class="sub">No sales yet.</p>') +
    '</div><div class="card"><h2>Inventory alerts</h2>' +
    (alerts.length
      ? alerts
          .map(
            (x) =>
              '<a class="row" href="inventory.html">' +
              thumb(x.p) +
              "<div><b>" +
              esc(x.p.name) +
              '</b><span class="sub">' +
              (x.s.t == 0
                ? "All variants out of stock"
                : x.s.out + " out of stock, " + x.s.low + " low") +
              "</span></div>" +
              pill(
                x.s.st == "out" ? "Out" : "Restock",
                x.s.st == "out" ? "bad" : "warn",
              ) +
              "</a>",
          )
          .join("")
      : '<p class="sub">All products are well stocked.</p>') +
    "</div></div></div>";
  salesCard("sales");
  DT({
    el: "ro",
    per: 7,
    rows: () => db.orders.slice().sort((a, b) => b.ts - a.ts),
    search: () => "",
    href: (o) => "order.html?id=" + o.id,
    empty: "No orders yet.",
    cols: [
      { h: "Order", f: (o) => "<b>" + o.id + "</b>" },
      { h: "Customer", f: (o) => esc((cust(o.cid) || {}).name) },
      {
        h: "Product",
        f: (o) =>
          esc(o.items[0].name) +
          (o.items.length > 1 ? " +" + (o.items.length - 1) : ""),
      },
      { h: "Total", f: (o) => money(o.total) },
      { h: "Payment", f: (o) => pill(o.pay, PC[o.pay]) },
      { h: "Fulfilment", f: (o) => pill(o.status, OC[o.status]) },
      { h: "Date", f: (o) => fd(o.ts) },
    ],
  });
};

pages.products = () => {
  $("main").innerHTML =
    head(
      "Products",
      "Add, edit and remove products.",
      '<a class="btn gold" href="product-edit.html">' +
        ic("plus") +
        "Add new product</a>",
    ) +
    '<div class="card tools"><label class="sbox">' +
    ic("search") +
    '<input id="p-q" type="search" placeholder="Search products" aria-label="Search products"></label><select id="p-c" aria-label="Category"><option value="">All categories</option>' +
    opts(cats()) +
    '</select><select id="p-s" aria-label="Stock"><option value="">All stock</option><option value="in">In stock</option><option value="low">Low stock</option><option value="out">Out of stock</option></select><select id="p-t" aria-label="Status"><option value="">All statuses</option><option>Active</option><option>Draft</option></select></div><div class="card" id="pt"></div>';
  DT({
    el: "pt",
    q: "p-q",
    per: 8,
    rows: () => db.products,
    search: (p) => p.name + " " + p.cat,
    href: (p) => "product-edit.html?id=" + p.id,
    empty: "No products match. Clear the search or add a new product.",
    filters: [
      ["p-c", (p, v) => p.cat == v],
      ["p-s", (p, v) => stock(p).st == v],
      ["p-t", (p, v) => p.status == v],
    ],
    cols: [
      { h: "Image", f: thumb },
      {
        h: "Product",
        s: (p) => p.name.toLowerCase(),
        f: (p) => "<b>" + esc(p.name) + "</b>",
      },
      { h: "Category", s: (p) => p.cat, f: (p) => esc(p.cat) },
      {
        h: "Price",
        s: (p) => p.sale || p.price,
        f: (p) =>
          (p.sale ? "<s>" + money(p.price) + "</s> " : "") +
          money(p.sale || p.price),
      },
      {
        h: "Stock",
        s: (p) => stock(p).t,
        f: (p) => {
          const s = stock(p);
          return (
            s.t +
            " " +
            pill(
              s.st == "in" ? "In stock" : s.st == "low" ? "Low" : "Out",
              s.st == "in" ? "ok" : s.st == "low" ? "warn" : "bad",
            )
          );
        },
      },
      {
        h: "Status",
        s: (p) => p.status,
        f: (p) => pill(p.status, p.status == "Active" ? "ok" : "info"),
      },
      {
        h: "Actions",
        f: (p) =>
          '<a class="btn sm" href="product-edit.html?id=' +
          p.id +
          '">' +
          ic("edit") +
          "Edit</a>" +
          (can("delete")
            ? ' <button class="btn sm danger" data-act="del">' +
              ic("trash") +
              "Delete</button>"
            : ""),
      },
    ],
    act: (a, p, draw) =>
      confirmBox(
        "Delete “" + p.name + "”? This can’t be undone.",
        "Delete product",
      ).then((ok) => {
        if (ok) {
          db.products = db.products.filter((x) => x != p);
          save();
          toast("Product deleted.");
          draw();
        }
      }),
  });
};

pages["product-edit"] = () => {
  const ex = prod(params.get("id")),
    SZ = ["XS", "S", "M", "L", "XL", "XXL", "One size"];
  const p = ex
    ? JSON.parse(JSON.stringify(ex))
    : {
        id: 0,
        name: "",
        cat: "",
        price: "",
        sale: 0,
        desc: "",
        tone: "#6f8a77",
        colours: [{ n: "Ivory", h: "#F5F3EC" }],
        sizes: ["S", "M", "L"],
        v: {},
        images: [],
        featured: false,
        status: "Draft",
        created: Date.now(),
      };
  $("main").innerHTML =
    head(
      ex ? "Edit product" : "Add new product",
      "",
      '<a class="btn" href="products.html">Back to products</a>',
    ) +
    '<form id="pf" class="f g2f" novalidate><div class="stack"><div class="card f"><h2>Details</h2><label>Product name<input id="f-n" value="' +
    esc(p.name) +
    '"></label><label>Description<textarea id="f-d" rows="5">' +
    esc(p.desc) +
    '</textarea></label><label>Category<select id="f-c"><option value="">Select a category</option>' +
    opts(cats(), p.cat) +
    '<option value="__new">New category…</option></select></label><div class="r2"><label>Selling price<input id="f-p" type="number" min="0" step="1" value="' +
    esc(p.price) +
    '"></label><label>Sale price (optional)<input id="f-s" type="number" min="0" step="1" value="' +
    (p.sale || "") +
    '"></label></div></div>' +
    '<div class="card f"><h2>Images</h2><p class="sub">Up to 4 images. They are resized to save space.</p><div id="imgs" class="imgs"></div><label class="btn" style="width:fit-content">' +
    ic("image") +
    'Upload images<input id="f-i" type="file" accept="image/*" multiple class="vh"></label></div>' +
    '<div class="card f"><h2>Sizes, colours and stock</h2><div><b class="lbl">Sizes</b><div id="szs" class="chips"></div></div><div><b class="lbl">Colours</b><div id="cls"></div><button type="button" class="btn sm" id="addc">' +
    ic("plus") +
    'Add colour</button></div><div><b class="lbl">Stock quantity</b><div class="tw" id="vg"></div></div></div></div>' +
    '<div class="stack"><div class="card f"><h2>Publish</h2><label class="chk"><input id="f-f" type="checkbox"' +
    (p.featured ? " checked" : "") +
    '> Featured product</label><div class="fe" id="pe" role="alert"></div><button class="btn gold" data-st="Active">' +
    ic("check") +
    'Publish</button><button class="btn" data-st="Draft">Save as draft</button></div></div></form>';
  const sizes = () => SZ.filter((s) => p.sizes.indexOf(s) > -1);
  const imgs = () => {
    $("imgs").innerHTML = p.images.length
      ? p.images
          .map(
            (s, i) =>
              '<div class="im"><img src="' +
              s +
              '" alt="Product image ' +
              (i + 1) +
              '"><button type="button" class="btn sm danger" data-rm="' +
              i +
              '" aria-label="Remove image ' +
              (i + 1) +
              '">' +
              ic("x") +
              "</button></div>",
          )
          .join("")
      : '<p class="sub">No images yet.</p>';
  };
  const cols = () => {
    $("cls").innerHTML = p.colours
      .map(
        (c, i) =>
          '<div class="cr"><input type="color" data-ch="' +
          i +
          '" value="' +
          c.h +
          '" aria-label="Colour swatch"><input data-cn="' +
          i +
          '" value="' +
          esc(c.n) +
          '" aria-label="Colour name"><button type="button" class="btn sm danger" data-rc="' +
          i +
          '" aria-label="Remove colour">' +
          ic("x") +
          "</button></div>",
      )
      .join("");
  };
  const szs = () => {
    $("szs").innerHTML = SZ.map(
      (s) =>
        '<button type="button" class="chip" aria-pressed="' +
        (p.sizes.indexOf(s) > -1) +
        '" data-sz="' +
        s +
        '">' +
        s +
        "</button>",
    ).join("");
  };
  const grid = () => {
    const S = sizes();
    $("vg").innerHTML =
      S.length && p.colours.length
        ? "<table><thead><tr><th>Colour</th>" +
          S.map((s) => "<th>" + s + "</th>").join("") +
          "</tr></thead><tbody>" +
          p.colours
            .map(
              (c, ci) =>
                "<tr><td>" +
                esc(c.n || "Colour " + (ci + 1)) +
                "</td>" +
                S.map(
                  (s) =>
                    '<td><input type="number" min="0" step="1" data-v="' +
                    s +
                    "|" +
                    ci +
                    '" value="' +
                    (p.v[s + "|" + c.n] || 0) +
                    '" aria-label="Stock ' +
                    esc(c.n) +
                    " " +
                    s +
                    '"></td>',
                ).join("") +
                "</tr>",
            )
            .join("") +
          "</tbody></table>"
        : '<p class="sub">Choose at least one size and add a colour.</p>';
  };
  const keep = () =>
    qa("[data-v]").forEach((i) => {
      const [s, ci] = i.dataset.v.split("|");
      p.v[s + "|" + p.colours[+ci].n] = Math.max(0, parseInt(i.value) || 0);
    });
  imgs();
  cols();
  szs();
  grid();
  $("f-c").onchange = (e) => {
    if (e.target.value == "__new") {
      const n = (prompt("New category name") || "").trim();
      if (n) {
        e.target.insertBefore(new Option(n, n), e.target.lastChild);
        e.target.value = n;
      } else e.target.value = "";
    }
  };
  $("f-i").onchange = async (e) => {
    for (const f of e.target.files) {
      if (p.images.length >= 4) break;
      try {
        p.images.push(await resize(f, 900));
      } catch (x) {
        toast("Couldn’t read " + f.name, "bad");
      }
    }
    imgs();
    e.target.value = "";
  };
  $("pf").addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.rm) {
      p.images.splice(+t.dataset.rm, 1);
      imgs();
    }
    if (t.dataset.sz) {
      keep();
      const i = p.sizes.indexOf(t.dataset.sz);
      i > -1 ? p.sizes.splice(i, 1) : p.sizes.push(t.dataset.sz);
      szs();
      grid();
    }
    if (t.id == "addc") {
      keep();
      p.colours.push({ n: "", h: "#C69B50" });
      cols();
      grid();
    }
    if (t.dataset.rc) {
      keep();
      p.colours.splice(+t.dataset.rc, 1);
      cols();
      grid();
    }
  });
  $("cls").addEventListener("input", (e) => {
    const d = e.target.dataset;
    if (d.cn !== undefined) {
      keep();
      const old = p.colours[+d.cn].n;
      p.colours[+d.cn].n = e.target.value;
      Object.keys(p.v).forEach((k) => {
        if (k.split("|")[1] == old) {
          p.v[k.split("|")[0] + "|" + e.target.value] = p.v[k];
          delete p.v[k];
        }
      });
    }
    if (d.ch !== undefined) p.colours[+d.ch].h = e.target.value;
  });
  $("cls").addEventListener("change", grid);
  $("pf").onsubmit = (e) => {
    e.preventDefault();
    const st = (e.submitter || {}).dataset ? e.submitter.dataset.st : "Draft",
      err = (m) => {
        $("pe").textContent = m;
      };
    keep();
    const name = $("f-n").value.trim(),
      price = +$("f-p").value,
      sale = +$("f-s").value || 0,
      cat = $("f-c").value;
    if (name.length < 2) return err("Enter a product name.");
    if (!cat) return err("Select a category.");
    if (!(price > 0)) return err("Enter a selling price greater than zero.");
    if (sale && sale >= price)
      return err("The sale price must be lower than the selling price.");
    if (!p.sizes.length) return err("Choose at least one size.");
    if (!p.colours.length || p.colours.some((c) => !c.n.trim()))
      return err("Add at least one colour and name every colour.");
    const v = {};
    sizes().forEach((s) =>
      p.colours.forEach((c) => {
        v[s + "|" + c.n] = p.v[s + "|" + c.n] || 0;
      }),
    );
    const np = Object.assign(p, {
      name,
      desc: $("f-d").value.trim(),
      cat,
      price,
      sale,
      sizes: sizes(),
      v,
      featured: $("f-f").checked,
      status: st,
      tone: p.colours[0].h,
    });
    if (ex) db.products[db.products.indexOf(ex)] = np;
    else {
      np.id = Math.max(0, ...db.products.map((x) => x.id)) + 1;
      db.products.push(np);
    }
    if (save()) {
      toast(st == "Active" ? "Product published." : "Draft saved.");
      setTimeout(() => (location.href = "products.html"), 600);
    }
  };
};

pages.orders = () => {
  const counts = OS.map((s) =>
    pill(s + " " + db.orders.filter((o) => o.status == s).length, OC[s]),
  ).join(" ");
  $("main").innerHTML =
    head("Orders", "Manage customer purchases.", counts) +
    '<div class="card tools"><label class="sbox">' +
    ic("search") +
    '<input id="o-q" type="search" placeholder="Search by order number, customer or product" aria-label="Search orders"></label><select id="o-s" aria-label="Order status"><option value="">All statuses</option>' +
    opts(OS) +
    '</select><select id="o-p" aria-label="Payment status"><option value="">All payments</option>' +
    opts(PS) +
    '</select></div><div class="card" id="ot"></div>';
  DT({
    el: "ot",
    q: "o-q",
    per: 10,
    rows: () => db.orders,
    empty: "No orders match your search.",
    href: (o) => "order.html?id=" + o.id,
    search: (o) =>
      o.id +
      " " +
      (cust(o.cid) || {}).name +
      " " +
      o.items.map((i) => i.name).join(" "),
    filters: [
      ["o-s", (o, v) => o.status == v],
      ["o-p", (o, v) => o.pay == v],
    ],
    cols: [
      { h: "Order", s: (o) => o.id, f: (o) => "<b>" + o.id + "</b>" },
      {
        h: "Customer",
        s: (o) => (cust(o.cid) || {}).name,
        f: (o) => esc((cust(o.cid) || {}).name),
      },
      { h: "Items", f: (o) => o.items.reduce((a, i) => a + i.qty, 0) },
      { h: "Total", s: (o) => o.total, f: (o) => money(o.total) },
      { h: "Payment", s: (o) => o.pay, f: (o) => pill(o.pay, PC[o.pay]) },
      {
        h: "Status",
        s: (o) => o.status,
        f: (o) => pill(o.status, OC[o.status]),
      },
      { h: "Date", s: (o) => o.ts, f: (o) => fd(o.ts) },
    ],
  });
};

function invoice(o) {
  const c = cust(o.cid) || {},
    s = db.settings,
    sub = o.items.reduce((a, i) => a + i.qty * i.price, 0),
    ship = o.total - sub,
    vat = s.incVat ? (o.total * s.vat) / (100 + s.vat) : (sub * s.vat) / 100;
  let a = $("print-area");
  if (!a) {
    a = document.createElement("div");
    a.id = "print-area";
    document.body.appendChild(a);
  }
  a.innerHTML =
    "<h1>" +
    esc(s.name) +
    "</h1><p>" +
    esc(s.address) +
    "<br>" +
    esc(s.email) +
    " " +
    esc(s.phone) +
    "</p><h2>Tax invoice " +
    o.id +
    "</h2><p>Date: " +
    fd(o.ts) +
    "<br>Bill to: " +
    esc(c.name) +
    " (" +
    esc(c.email) +
    ")<br>Ship to: " +
    esc(o.addr) +
    "</p><table><tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>" +
    o.items
      .map(
        (i) =>
          "<tr><td>" +
          esc(i.name) +
          " (" +
          esc(i.size) +
          ", " +
          esc(i.colour) +
          ")</td><td>" +
          i.qty +
          "</td><td>" +
          money(i.price) +
          "</td><td>" +
          money(i.qty * i.price) +
          "</td></tr>",
      )
      .join("") +
    "</table><p>Subtotal: " +
    money(sub) +
    "<br>Delivery: " +
    (ship > 0 ? money(ship) : "Free") +
    "<br>VAT (" +
    s.vat +
    "%" +
    (s.incVat ? " included" : "") +
    "): " +
    money(vat) +
    "<br><b>Total: " +
    money(o.total) +
    "</b></p><p>Payment: " +
    esc(o.method) +
    " (" +
    o.pay +
    ")</p>";
  window.print();
}
pages.order = () => {
  const o = db.orders.filter((x) => x.id == params.get("id"))[0];
  if (!o) {
    $("main").innerHTML =
      head("Order not found") +
      '<div class="card empty"><p>We can’t find that order.</p><a class="btn gold" href="orders.html">Back to orders</a></div>';
    return;
  }
  const c = cust(o.cid) || {},
    sub = o.items.reduce((a, i) => a + i.qty * i.price, 0);
  $("main").innerHTML =
    head(
      "Order " + o.id,
      fd(o.ts) +
        " · " +
        pill(o.status, OC[o.status]) +
        " " +
        pill(o.pay, PC[o.pay]),
      '<a class="btn" href="orders.html">Back to orders</a><button class="btn" id="pr">' +
        ic("print") +
        "Print invoice</button>",
    ) +
    '<div class="g2"><div class="stack"><div class="card"><h2>Purchased products</h2><div class="tw"><table><thead><tr><th>Product</th><th>Variant</th><th>Qty</th><th>Price</th><th>Total</th></tr></thead><tbody>' +
    o.items
      .map(
        (i) =>
          "<tr><td><b>" +
          esc(i.name) +
          "</b></td><td>" +
          esc(i.size) +
          ", " +
          esc(i.colour) +
          "</td><td>" +
          i.qty +
          "</td><td>" +
          money(i.price) +
          "</td><td>" +
          money(i.qty * i.price) +
          "</td></tr>",
      )
      .join("") +
    '</tbody></table></div><div class="tots"><span>Subtotal</span><span>' +
    money(sub) +
    "</span><span>Delivery</span><span>" +
    (o.total - sub > 0 ? money(o.total - sub) : "Free") +
    "</span><b>Total</b><b>" +
    money(o.total) +
    '</b></div></div><div class="card"><h2>Customer</h2><p><a href="customer.html?id=' +
    o.cid +
    '"><b>' +
    esc(c.name) +
    "</b></a><br>" +
    esc(c.email) +
    '</p><p class="sub">Shipping address</p><p>' +
    esc(o.addr) +
    '</p></div></div><form class="card f" id="of"><h2>Update order</h2><label>Fulfilment status<select id="o-st">' +
    opts(OS, o.status) +
    '</select></label><label>Payment status<select id="o-pay">' +
    opts(PS, o.pay) +
    '</select></label><p class="sub">Payment method: ' +
    esc(o.method) +
    '</p><label>Internal note<textarea id="o-n" rows="3">' +
    esc(o.note) +
    '</textarea></label><button class="btn gold">' +
    ic("check") +
    "Save changes</button></form></div>";
  $("pr").onclick = () => invoice(o);
  $("of").onsubmit = (e) => {
    e.preventDefault();
    const ns = $("o-st").value;
    if (ns == "Cancelled" && !o.restocked) {
      o.items.forEach((i) => {
        const p = prod(i.pid);
        if (p && p.v[i.size + "|" + i.colour] != null)
          p.v[i.size + "|" + i.colour] += i.qty;
      });
      o.restocked = true;
      toast("Order cancelled and stock returned to inventory.");
    } else if (o.status == "Cancelled" && ns != "Cancelled" && o.restocked) {
      o.items.forEach((i) => {
        const p = prod(i.pid);
        if (p && p.v[i.size + "|" + i.colour] != null)
          p.v[i.size + "|" + i.colour] = Math.max(
            0,
            p.v[i.size + "|" + i.colour] - i.qty,
          );
      });
      o.restocked = false;
    }
    o.status = ns;
    o.pay = $("o-pay").value;
    o.note = $("o-n").value.trim();
    if (save()) {
      toast("Order updated.");
      pages.order();
    }
  };
};

pages.customers = () => {
  $("main").innerHTML =
    head("Customers", "View customer profiles and spending.") +
    '<div class="card tools"><label class="sbox">' +
    ic("search") +
    '<input id="c-q" type="search" placeholder="Search by name or email" aria-label="Search customers"></label></div><div class="card" id="ct"></div>';
  DT({
    el: "ct",
    q: "c-q",
    per: 10,
    rows: () => db.customers,
    search: (c) => c.name + " " + c.email,
    href: (c) => "customer.html?id=" + c.id,
    empty: "No customers match your search.",
    cols: [
      {
        h: "Customer",
        s: (c) => c.name,
        f: (c) => "<b>" + esc(c.name) + "</b>",
      },
      { h: "Email", s: (c) => c.email, f: (c) => esc(c.email) },
      { h: "Registered", s: (c) => c.joined, f: (c) => fd(c.joined) },
      {
        h: "Orders",
        s: (c) => custOrders(c.id).length,
        f: (c) => custOrders(c.id).length,
      },
      { h: "Total spend", s: (c) => spend(c.id), f: (c) => money(spend(c.id)) },
    ],
  });
};
pages.customer = () => {
  const c = cust(params.get("id"));
  if (!c) {
    $("main").innerHTML =
      head("Customer not found") +
      '<div class="card empty"><a class="btn gold" href="customers.html">Back to customers</a></div>';
    return;
  }
  const os = custOrders(c.id).sort((a, b) => b.ts - a.ts),
    sp = spend(c.id);
  $("main").innerHTML =
    head(
      esc(c.name),
      "Customer since " + fd(c.joined),
      '<a class="btn" href="customers.html">Back to customers</a><a class="btn" href="mailto:' +
        esc(c.email) +
        '">' +
        ic("mail") +
        "Email customer</a>",
    ) +
    '<div class="stats"><div class="card stat"><span class="sub">Email</span><b class="v sm">' +
    esc(c.email) +
    '</b></div><div class="card stat"><span class="sub">Orders</span><b class="v">' +
    os.length +
    '</b></div><div class="card stat"><span class="sub">Total spend</span><b class="v">' +
    money(sp) +
    '</b></div><div class="card stat"><span class="sub">Average order</span><b class="v">' +
    money(os.filter(valid).length ? sp / os.filter(valid).length : 0) +
    '</b></div></div><div class="card"><h2>Order history</h2>' +
    (os.length
      ? '<div class="tw"><table><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead><tbody>' +
        os
          .map(
            (o) =>
              '<tr class="click" onclick="location.href=\'order.html?id=' +
              o.id +
              '\'"><td><a href="order.html?id=' +
              o.id +
              '"><b>' +
              o.id +
              "</b></a></td><td>" +
              fd(o.ts) +
              "</td><td>" +
              o.items.map((i) => esc(i.name)).join(", ") +
              "</td><td>" +
              money(o.total) +
              "</td><td>" +
              pill(o.status, OC[o.status]) +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table></div>"
      : '<p class="sub">This customer has not placed an order yet.</p>') +
    "</div>";
};

pages.inventory = () => {
  const all = db.products.map((p) => ({ p, s: stock(p) }));
  $("main").innerHTML =
    head(
      "Inventory",
      "Stock levels by size and colour. Low stock is " +
        db.settings.low +
        " or fewer.",
    ) +
    '<div class="stats"><div class="card stat"><span class="sub">Units in stock</span><b class="v">' +
    all.reduce((a, x) => a + x.s.t, 0) +
    '</b></div><div class="card stat"><span class="sub">Products out of stock</span><b class="v">' +
    all.filter((x) => x.s.st == "out").length +
    '</b></div><div class="card stat"><span class="sub">Need restocking</span><b class="v">' +
    all.filter((x) => x.s.st == "low").length +
    '</b></div></div><div class="card tools"><label class="sbox">' +
    ic("search") +
    '<input id="i-q" type="search" placeholder="Search inventory" aria-label="Search inventory"></label><select id="i-s" aria-label="Stock filter"><option value="">All stock</option><option value="low">Low stock</option><option value="out">Out of stock</option></select></div><div id="iv"></div><div class="card"><h2>Recent stock adjustments</h2><div id="lg"></div></div>';
  const draw = () => {
    const t = $("i-q").value.toLowerCase(),
      f = $("i-s").value;
    const l = db.products.filter(
      (p) =>
        (!t || p.name.toLowerCase().indexOf(t) > -1) &&
        (!f || stock(p).st == f || (f == "low" && stock(p).st == "low")),
    );
    $("iv").innerHTML = l.length
      ? l
          .map((p) => {
            const s = stock(p);
            return (
              '<div class="card"><div class="row">' +
              thumb(p) +
              "<div><b>" +
              esc(p.name) +
              '</b><span class="sub">' +
              s.t +
              " units</span></div>" +
              pill(
                s.st == "in"
                  ? "In stock"
                  : s.st == "low"
                    ? "Restock"
                    : "Out of stock",
                s.st == "in" ? "ok" : s.st == "low" ? "warn" : "bad",
              ) +
              '</div><div class="tw"><table class="vt"><thead><tr><th>Colour</th>' +
              p.sizes.map((z) => "<th>" + z + "</th>").join("") +
              "</tr></thead><tbody>" +
              p.colours
                .map(
                  (c) =>
                    "<tr><td>" +
                    esc(c.n) +
                    "</td>" +
                    p.sizes
                      .map((z) => {
                        const n = p.v[z + "|" + c.n] || 0;
                        return (
                          '<td><button class="cell ' +
                          (n == 0
                            ? "bad"
                            : n <= db.settings.low
                              ? "warn"
                              : "") +
                          '" data-p="' +
                          p.id +
                          '" data-k="' +
                          esc(z + "|" + c.n) +
                          '" aria-label="Adjust ' +
                          esc(p.name + " " + c.n + " " + z) +
                          ", " +
                          n +
                          ' in stock">' +
                          n +
                          "</button></td>"
                        );
                      })
                      .join("") +
                    "</tr>",
                )
                .join("") +
              "</tbody></table></div></div>"
            );
          })
          .join("")
      : '<div class="card empty"><p>No products match.</p></div>';
    $("lg").innerHTML = db.log.length
      ? '<div class="tw"><table><thead><tr><th>When</th><th>Product</th><th>Change</th><th>Reason</th><th>By</th></tr></thead><tbody>' +
        db.log
          .slice(0, 10)
          .map(
            (l) =>
              "<tr><td>" +
              fd(l.ts) +
              "</td><td>" +
              esc(l.name) +
              " (" +
              esc(l.k.replace("|", ", ")) +
              ")</td><td>" +
              (l.d > 0 ? "+" : "") +
              l.d +
              "</td><td>" +
              esc(l.note) +
              "</td><td>" +
              esc(l.who) +
              "</td></tr>",
          )
          .join("") +
        "</tbody></table></div>"
      : '<p class="sub">No adjustments yet.</p>';
  };
  ["i-q", "i-s"].forEach((i) => $(i).addEventListener("input", draw));
  $("iv").onclick = (e) => {
    const b = e.target.closest(".cell");
    if (!b) return;
    const p = prod(b.dataset.p),
      k = b.dataset.k,
      cur = p.v[k] || 0;
    const o = modal(
      "<h2>Adjust stock</h2><p><b>" +
        esc(p.name) +
        "</b> · " +
        esc(k.replace("|", ", ")) +
        " · currently " +
        cur +
        '</p><form class="f" id="af" novalidate><label>Action<select id="a-m"><option value="add">Add stock</option><option value="rem">Remove stock</option><option value="set">Set exact quantity</option></select></label><label>Quantity<input id="a-q" type="number" min="0" step="1" value="1"></label><label>Reason<select id="a-r"><option>Delivery received</option><option>Stock count</option><option>Damaged or lost</option><option>Return</option><option>Other</option></select></label><div class="fe" id="ae" role="alert"></div><div class="pa"><button type="button" class="btn" data-close>Cancel</button><button class="btn gold">Save adjustment</button></div></form>',
    );
    $("af").onsubmit = (ev) => {
      ev.preventDefault();
      const n = $("a-q").value,
        m = $("a-m").value;
      if (!/^\d+$/.test(n))
        return ($("ae").textContent = "Enter a whole number, 0 or more.");
      let nv = m == "add" ? cur + +n : m == "rem" ? cur - +n : +n;
      if (nv < 0)
        return ($("ae").textContent =
          "You can’t remove more than the " + cur + " in stock.");
      p.v[k] = nv;
      db.log.unshift({
        ts: Date.now(),
        name: p.name,
        k,
        d: nv - cur,
        note: $("a-r").value,
        who: me.name,
      });
      db.log = db.log.slice(0, 60);
      if (save()) {
        o.remove();
        toast("Stock updated.");
        pages.inventory();
      }
    };
  };
  draw();
};

pages.content = () => {
  const c = db.content;
  const slot = (i) =>
    '<div class="slot"><div class="sl" id="sl' +
    i +
    '">' +
    (c.heroImgs[i]
      ? '<img src="' + c.heroImgs[i] + '" alt="Hero image ' + (i + 1) + '">'
      : ic("image")) +
    '</div><label class="btn sm">Upload<input type="file" accept="image/*" class="vh" data-hi="' +
    i +
    '"></label>' +
    (c.heroImgs[i]
      ? '<button type="button" class="btn sm danger" data-hr="' +
        i +
        '">Remove</button>'
      : "") +
    "</div>";
  $("main").innerHTML =
    head(
      "Content",
      "Edit the storefront without changing code. Changes appear on the home page when it next loads.",
    ) +
    '<form id="cf" class="f" novalidate><div class="card f"><h2>Homepage hero</h2><label>Heading<input id="c-h" value="' +
    esc(c.heroHead) +
    '"></label><label>Description<textarea id="c-t" rows="2">' +
    esc(c.heroText) +
    '</textarea></label><b class="lbl">Hero images (the home page loops through three)</b><div class="slots">' +
    [0, 1, 2].map(slot).join("") +
    '</div></div><div class="card f"><h2>Promotional banners</h2><label>Announcement bar text<input id="c-b" value="' +
    esc(c.bar) +
    '"></label><label class="chk"><input id="c-po" type="checkbox"' +
    (c.promo.on ? " checked" : "") +
    '> Show a promotional message in the announcement bar instead</label><label>Promotional message<input id="c-pt" value="' +
    esc(c.promo.text) +
    '"></label></div><div class="card f"><h2>Featured collections and products</h2><b class="lbl">Featured collection (the “Explore collection” button opens it)</b><select id="c-cat" aria-label="Featured collection"><option value="">All products</option>' +
    opts(cats(), c.cats[0]) +
    '</select><b class="lbl">Featured products on the home page</b><div class="checks">' +
    db.products
      .map(
        (p) =>
          '<label class="chk"><input type="checkbox" data-fp="' +
          p.id +
          '"' +
          (c.featured.indexOf(p.id) > -1 ? " checked" : "") +
          "> " +
          esc(p.name) +
          "</label>",
      )
      .join("") +
    '</div></div><div class="card f"><h2>About section and footer</h2><label>About text<textarea id="c-a" rows="4">' +
    esc(c.about) +
    '</textarea></label><label>Footer information<textarea id="c-f" rows="2">' +
    esc(c.footer) +
    '</textarea></label></div><div class="fe" id="ce" role="alert"></div><div><button class="btn gold">' +
    ic("check") +
    "Save content</button></div></form>";
  const redo = () => {
    [0, 1, 2].forEach((i) => {
      $("sl" + i).innerHTML = c.heroImgs[i]
        ? '<img src="' + c.heroImgs[i] + '" alt="Hero image ' + (i + 1) + '">'
        : ic("image");
    });
  };
  $("cf").addEventListener("change", async (e) => {
    const i = e.target.dataset.hi;
    if (i === undefined || !e.target.files[0]) return;
    try {
      c.heroImgs[+i] = await resize(e.target.files[0], 1600);
      redo();
      toast("Image ready. Save to publish it.");
    } catch (x) {
      toast("Couldn’t read that image.", "bad");
    }
  });
  $("cf").addEventListener("click", (e) => {
    const b = e.target.closest("[data-hr]");
    if (b) {
      c.heroImgs[+b.dataset.hr] = null;
      redo();
    }
  });
  $("cf").onsubmit = (e) => {
    e.preventDefault();
    if (!$("c-h").value.trim())
      return ($("ce").textContent = "Enter a hero heading.");
    if ($("c-po").checked && !$("c-pt").value.trim())
      return ($("ce").textContent =
        "Enter the promotional message or turn it off.");
    Object.assign(c, {
      heroHead: $("c-h").value.trim(),
      heroText: $("c-t").value.trim(),
      bar: $("c-b").value.trim(),
      about: $("c-a").value.trim(),
      footer: $("c-f").value.trim(),
      cats: $("c-cat").value ? [$("c-cat").value] : [],
      featured: qa("[data-fp]:checked").map((x) => +x.dataset.fp),
    });
    c.promo = {
      text: $("c-pt").value.trim(),
      link: "shop.html",
      on: $("c-po").checked,
    };
    if (save()) {
      $("ce").textContent = "";
      toast("Content saved. Reload the store’s home page to see it.");
    }
  };
};

pages.discounts = () => {
  $("main").innerHTML =
    head(
      "Discounts",
      "Create promotional codes.",
      '<button class="btn gold" id="nd">' +
        ic("plus") +
        "New discount code</button>",
    ) +
    '<div class="card tools"><label class="sbox">' +
    ic("search") +
    '<input id="d-q" type="search" placeholder="Search codes" aria-label="Search codes"></label></div><div class="card" id="dt"></div>';
  const form = (d) => {
    const x = d || {
      code: "",
      type: "percent",
      value: "",
      min: 0,
      limit: 0,
      expires: "",
      on: true,
    };
    const o = modal(
      "<h2>" +
        (d ? "Edit" : "New") +
        ' discount code</h2><form class="f" id="df" novalidate><label>Code<input id="d-c" value="' +
        esc(x.code) +
        '" style="text-transform:uppercase"></label><div class="r2"><label>Type<select id="d-t"><option value="percent"' +
        (x.type == "percent" ? " selected" : "") +
        '>Percentage off</option><option value="fixed"' +
        (x.type == "fixed" ? " selected" : "") +
        '>Amount off</option></select></label><label>Value<input id="d-v" type="number" min="0" value="' +
        x.value +
        '"></label></div><div class="r2"><label>Minimum order<input id="d-m" type="number" min="0" value="' +
        x.min +
        '"></label><label>Usage limit (0 = none)<input id="d-l" type="number" min="0" value="' +
        x.limit +
        '"></label></div><label>Expiry date (optional)<input id="d-e" type="date" value="' +
        x.expires +
        '"></label><label class="chk"><input id="d-o" type="checkbox"' +
        (x.on ? " checked" : "") +
        '> Active</label><div class="fe" id="de" role="alert"></div><div class="pa"><button type="button" class="btn" data-close>Cancel</button><button class="btn gold">Save code</button></div></form>',
    );
    $("df").onsubmit = (e) => {
      e.preventDefault();
      const code = $("d-c").value.trim().toUpperCase(),
        v = +$("d-v").value,
        t = $("d-t").value,
        err = (m) => ($("de").textContent = m);
      if (!/^[A-Z0-9]{3,20}$/.test(code))
        return err("Use 3 to 20 letters or numbers for the code.");
      if (db.discounts.some((y) => y.code == code && y != d))
        return err("That code already exists.");
      if (!(v > 0) || (t == "percent" && v > 100))
        return err(
          t == "percent"
            ? "Enter a percentage between 1 and 100."
            : "Enter an amount greater than zero.",
        );
      const n = {
        id: d ? d.id : uid("d"),
        code,
        type: t,
        value: v,
        min: +$("d-m").value || 0,
        limit: +$("d-l").value || 0,
        used: d ? d.used : 0,
        expires: $("d-e").value,
        on: $("d-o").checked,
      };
      if (d) db.discounts[db.discounts.indexOf(d)] = n;
      else db.discounts.push(n);
      if (save()) {
        o.remove();
        toast("Discount saved.");
        t2.draw();
      }
    };
  };
  const t2 = DT({
    el: "dt",
    q: "d-q",
    rows: () => db.discounts,
    search: (d) => d.code,
    empty: "No discount codes yet. Create your first code.",
    cols: [
      { h: "Code", s: (d) => d.code, f: (d) => "<b>" + esc(d.code) + "</b>" },
      {
        h: "Discount",
        s: (d) => d.value,
        f: (d) => (d.type == "percent" ? d.value + "%" : money(d.value)),
      },
      { h: "Minimum order", f: (d) => (d.min ? money(d.min) : "None") },
      {
        h: "Used",
        s: (d) => d.used,
        f: (d) => d.used + (d.limit ? " / " + d.limit : ""),
      },
      { h: "Expires", f: (d) => (d.expires ? fd(d.expires) : "Never") },
      {
        h: "Status",
        f: (d) => pill(d.on ? "Active" : "Off", d.on ? "ok" : "info"),
      },
      {
        h: "Actions",
        f: (d) =>
          '<button class="btn sm" data-act="edit">' +
          ic("edit") +
          'Edit</button> <button class="btn sm" data-act="tog">' +
          (d.on ? "Turn off" : "Turn on") +
          "</button>" +
          (can("delete")
            ? ' <button class="btn sm danger" data-act="del">' +
              ic("trash") +
              "Delete</button>"
            : ""),
      },
    ],
    act: (a, d, draw) => {
      if (a == "edit") form(d);
      if (a == "tog") {
        d.on = !d.on;
        save();
        draw();
      }
      if (a == "del")
        confirmBox("Delete code " + d.code + "?", "Delete code").then((ok) => {
          if (ok) {
            db.discounts = db.discounts.filter((x) => x != d);
            save();
            toast("Code deleted.");
            draw();
          }
        });
    },
  });
  $("nd").onclick = () => form();
};

pages.reports = () => {
  const v = db.orders.filter(valid),
    rev = v.reduce((a, o) => a + o.total, 0),
    sold = {},
    catRev = {};
  v.forEach((o) =>
    o.items.forEach((i) => {
      const p = prod(i.pid) || {};
      sold[i.pid] = sold[i.pid] || { u: 0, r: 0 };
      sold[i.pid].u += i.qty;
      sold[i.pid].r += i.qty * i.price;
      catRev[p.cat || "Other"] =
        (catRev[p.cat || "Other"] || 0) + i.qty * i.price;
    }),
  );
  const best = db.products
    .map((p) => ({
      p,
      u: (sold[p.id] || {}).u || 0,
      r: (sold[p.id] || {}).r || 0,
      st: stock(p).t,
    }))
    .sort((a, b) => b.u - a.u);
  const cm = Object.keys(catRev).sort((a, b) => catRev[b] - catRev[a]),
    mx = Math.max(1, ...cm.map((k) => catRev[k]));
  const now = new Date(),
    ml = [],
    mc = [];
  for (let k = 11; k >= 0; k--) {
    const e = +new Date(now.getFullYear(), now.getMonth() - k + 1, 1);
    ml.push(fd(e - 1, { month: "short", year: "2-digit" }));
    mc.push(db.customers.filter((c) => c.joined < e).length);
  }
  $("main").innerHTML =
    head(
      "Reports",
      "Analyse business performance. Every report can be exported as CSV.",
    ) +
    '<div class="stats"><div class="card stat"><span class="sub">Total revenue</span><b class="v">' +
    money(rev) +
    '</b></div><div class="card stat"><span class="sub">Orders</span><b class="v">' +
    v.length +
    '</b></div><div class="card stat"><span class="sub">Average order value</span><b class="v">' +
    money(v.length ? rev / v.length : 0) +
    '</b></div><div class="card stat"><span class="sub">Customers</span><b class="v">' +
    db.customers.length +
    '</b></div></div><div id="rs"></div>' +
    '<div class="g2e"><div class="card"><div class="ch"><h2>Sales by category</h2><button class="btn sm" id="x-cat">' +
    ic("download") +
    "CSV</button></div>" +
    (cm.length
      ? cm
          .map(
            (k) =>
              '<div class="bar-r"><span>' +
              esc(k) +
              '</span><div class="bt"><div style="width:' +
              (catRev[k] / mx) * 100 +
              '%"></div></div><b>' +
              money(catRev[k]) +
              "</b></div>",
          )
          .join("")
      : '<p class="sub">No sales yet.</p>') +
    '</div><div class="card"><div class="ch"><h2>Customer growth</h2><button class="btn sm" id="x-cu">' +
    ic("download") +
    'CSV</button></div><div id="cg"></div></div></div>' +
    '<div class="card"><div class="ch"><h2>Best-selling products and inventory performance</h2><button class="btn sm" id="x-pr">' +
    ic("download") +
    'CSV</button></div><div class="tw"><table><thead><tr><th>Product</th><th>Units sold</th><th>Revenue</th><th>In stock</th><th>Sell-through</th></tr></thead><tbody>' +
    best
      .map(
        (b) =>
          "<tr><td><b>" +
          esc(b.p.name) +
          "</b></td><td>" +
          b.u +
          "</td><td>" +
          money(b.r) +
          "</td><td>" +
          b.st +
          "</td><td>" +
          (b.u + b.st ? Math.round((b.u / (b.u + b.st)) * 100) : 0) +
          "%</td></tr>",
      )
      .join("") +
    "</tbody></table></div></div>";
  salesCard("rs");
  line($("cg"), ml, mc, null, (n) => n + " customers");
  $("x-cat").onclick = () =>
    csv(
      "sales-by-category",
      ["Category", "Revenue"],
      cm.map((k) => [k, catRev[k]]),
    );
  $("x-cu").onclick = () =>
    csv(
      "customer-growth",
      ["Month", "Total customers"],
      ml.map((l, i) => [l, mc[i]]),
    );
  $("x-pr").onclick = () =>
    csv(
      "product-performance",
      ["Product", "Units sold", "Revenue", "In stock", "Sell-through %"],
      best.map((b) => [
        b.p.name,
        b.u,
        b.r,
        b.st,
        b.u + b.st ? Math.round((b.u / (b.u + b.st)) * 100) : 0,
      ]),
    );
};

pages.settings = () => {
  const s = db.settings;
  $("main").innerHTML =
    head("Settings", "Configure the store.") +
    '<div class="g2e"><form class="card f" id="s1" novalidate><h2>Store</h2><label>Store name<input id="s-n" value="' +
    esc(s.name) +
    '"></label><label>Currency<select id="s-cur">' +
    Object.keys(CUR)
      .map(
        (k) =>
          "<option" +
          (k == s.currency ? " selected" : "") +
          ">" +
          k +
          "</option>",
      )
      .join("") +
    '</select></label><b class="lbl">Logo</b><div class="logo-prev" id="lp">' +
    (s.logo
      ? '<img src="' + s.logo + '" alt="Store logo">'
      : '<span class="mark big"></span>') +
    '</div><label class="btn sm" style="width:fit-content">Upload logo<input id="s-l" type="file" accept="image/*" class="vh"></label><label>Contact email<input id="s-e" type="email" value="' +
    esc(s.email) +
    '"></label><label>Phone<input id="s-ph" value="' +
    esc(s.phone) +
    '"></label><label>Business address<textarea id="s-a" rows="2">' +
    esc(s.address) +
    '</textarea></label><div class="fe" role="alert"></div><button class="btn gold">Save store settings</button></form>' +
    '<div class="stack"><form class="card f" id="s2" novalidate><h2>Shipping, tax and stock</h2><div class="r2"><label>Delivery fee<input id="s-sf" type="number" min="0" value="' +
    s.shipFee +
    '"></label><label>Free delivery over<input id="s-fo" type="number" min="0" value="' +
    s.freeOver +
    '"></label></div><div class="r2"><label>VAT rate (%)<input id="s-v" type="number" min="0" max="100" value="' +
    s.vat +
    '"></label><label>Low-stock level<input id="s-lo" type="number" min="0" value="' +
    s.low +
    '"></label></div><label class="chk"><input id="s-iv" type="checkbox"' +
    (s.incVat ? " checked" : "") +
    '> Prices include VAT</label><div class="fe" role="alert"></div><button class="btn gold">Save</button></form>' +
    '<form class="card f" id="s3" novalidate><h2>Payment provider</h2><label>Provider<select id="s-pp">' +
    opts(["PayFast", "Yoco", "Paystack", "Stripe"], s.provider) +
    '</select></label><label>Mode<select id="s-pm">' +
    opts(["sandbox", "live"], s.mode) +
    '</select></label><label>Merchant ID<input id="s-mi" value="' +
    esc(s.merchant) +
    '"></label><p class="sub">Secret keys must never be stored in the browser. Add them to the server that processes payments.</p><div class="fe" role="alert"></div><button class="btn gold">Save</button></form></div></div>' +
    '<div class="card"><div class="ch"><h2>Administrator accounts</h2><button class="btn gold sm" id="aa">' +
    ic("plus") +
    'Add administrator</button></div><div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Actions</th></tr></thead><tbody>' +
    db.admins
      .map(
        (a) =>
          "<tr><td><b>" +
          esc(a.name) +
          "</b></td><td>" +
          esc(a.email) +
          "</td><td>" +
          a.role +
          "</td><td>" +
          (a.id == me.id
            ? '<span class="sub">You</span>'
            : '<button class="btn sm danger" data-ra="' +
              a.id +
              '">' +
              ic("trash") +
              "Remove</button>") +
          "</td></tr>",
      )
      .join("") +
    '</tbody></table></div><p class="sub">Owner: everything. Manager: everything except settings. Staff: orders, customers, inventory and products, without deleting.</p></div>' +
    '<div class="card"><h2>Sample data</h2><p class="sub">The dashboard starts with sample orders and customers so you can see how it works.</p><button class="btn danger" id="rs-d">' +
    ic("trash") +
    "Remove sample data</button></div>";
  const err = (f, m) => {
    q("#" + f + " .fe").textContent = m;
  };
  const done = (f) => {
    if (save()) {
      err(f, "");
      toast("Settings saved.");
    }
  };
  $("s-l").onchange = async (e) => {
    if (e.target.files[0]) {
      s.logo = await resize(e.target.files[0], 300);
      $("lp").innerHTML = '<img src="' + s.logo + '" alt="Store logo">';
      toast("Logo ready. Save to keep it.");
    }
  };
  $("s1").onsubmit = (e) => {
    e.preventDefault();
    if (!$("s-n").value.trim()) return err("s1", "Enter the store name.");
    if ($("s-e").value && !RE.test($("s-e").value))
      return err("s1", "Enter a valid email address.");
    Object.assign(s, {
      name: $("s-n").value.trim(),
      currency: $("s-cur").value,
      email: $("s-e").value.trim(),
      phone: $("s-ph").value.trim(),
      address: $("s-a").value.trim(),
    });
    done("s1");
  };
  $("s2").onsubmit = (e) => {
    e.preventDefault();
    const f = (i) => +$(i).value;
    if (
      [f("s-sf"), f("s-fo"), f("s-v"), f("s-lo")].some(
        (n) => isNaN(n) || n < 0,
      ) ||
      f("s-v") > 100
    )
      return err("s2", "Enter valid numbers. VAT must be between 0 and 100.");
    Object.assign(s, {
      shipFee: f("s-sf"),
      freeOver: f("s-fo"),
      vat: f("s-v"),
      low: f("s-lo"),
      incVat: $("s-iv").checked,
    });
    done("s2");
  };
  $("s3").onsubmit = (e) => {
    e.preventDefault();
    Object.assign(s, {
      provider: $("s-pp").value,
      mode: $("s-pm").value,
      merchant: $("s-mi").value.trim(),
    });
    done("s3");
  };
  $("aa").onclick = () => {
    const o = modal(
      '<h2>Add administrator</h2><form class="f" id="nf" novalidate><label>Name<input id="n-n"></label><label>Email<input id="n-e" type="email"></label><label>Role<select id="n-r"><option>manager</option><option>staff</option><option>owner</option></select></label><label>Password (10 characters or more)<input id="n-p" type="password" autocomplete="new-password"></label><div class="fe" id="ne" role="alert"></div><div class="pa"><button type="button" class="btn" data-close>Cancel</button><button class="btn gold">Add administrator</button></div></form>',
    );
    $("nf").onsubmit = (e) => {
      e.preventDefault();
      const em = $("n-e").value.trim().toLowerCase(),
        e2 = (m) => ($("ne").textContent = m);
      if (!$("n-n").value.trim()) return e2("Enter a name.");
      if (!RE.test(em)) return e2("Enter a valid email address.");
      if ($("n-p").value.length < 10)
        return e2("Use a password with at least 10 characters.");
      if (db.admins.some((a) => a.email == em))
        return e2("An administrator with this email already exists.");
      const salt = newSalt();
      hashPw($("n-p").value, salt).then((h) => {
        db.admins.push({
          id: uid("a"),
          name: $("n-n").value.trim(),
          email: em,
          role: $("n-r").value,
          salt,
          hash: h,
        });
        if (save()) {
          o.remove();
          toast("Administrator added.");
          pages.settings();
        }
      });
    };
  };
  q("tbody").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ra]");
    if (b)
      confirmBox("Remove this administrator?", "Remove").then((ok) => {
        if (ok) {
          db.admins = db.admins.filter((a) => a.id != b.dataset.ra);
          save();
          toast("Administrator removed.");
          pages.settings();
        }
      });
  });
  $("rs-d").onclick = () =>
    confirmBox(
      "Remove all sample orders and customers? Real orders stay.",
      "Remove sample data",
    ).then((ok) => {
      if (ok) {
        db.orders = db.orders.filter((o) => !o.sample);
        db.customers = db.customers.filter((c) => !c.sample);
        save();
        toast("Sample data removed.");
      }
    });
};

/* 10. START */
(function () {
  if (page == "login") {
    if (!db.admins.length || !ld("flc-admin", null)) return pages.login();
  }
  const s = ld("flc-admin", null);
  me = s && s.exp > Date.now() && db.admins.filter((a) => a.id == s.id)[0];
  if (!me) {
    localStorage.removeItem("flc-admin");
    if (page != "login") return location.replace("login.html");
    return pages.login();
  }
  if (page == "login") return location.replace("index.html");
  sync();
  shell();
  if (!allowed(page)) {
    $("main").innerHTML =
      head("Access denied") +
      '<div class="card empty"><p>Your role doesn’t include this page.</p><a class="btn gold" href="index.html">Back to dashboard</a></div>';
    return;
  }
  pages[page]();
})();
