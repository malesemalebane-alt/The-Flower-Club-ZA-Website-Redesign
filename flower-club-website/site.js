/* The Flower Club: shared script loaded by every page. */

/* 1. HELPERS */
var $ = function (i) {
  return document.getElementById(i);
};
var q = function (s) {
  return document.querySelector(s);
};
var qa = function (s) {
  return Array.prototype.slice.call(document.querySelectorAll(s));
};
var R = function (n) {
  return "R" + n.toLocaleString("en-ZA");
};
var esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c];
  });
};
var RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
function ld(k, d) {
  try {
    return JSON.parse(localStorage.getItem(k)) || d;
  } catch (e) {
    return d;
  }
}
function sv(k, v) {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch (e) {}
}
var body = document.body,
  page = body.dataset.page;

/* 2. ICONS */
var IC = {
  cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 7H6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  heart:
    '<path d="M12 20s-8-4.7-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.3 12 20 12 20z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  truck:
    '<path d="M2 6h11v10H2zM13 9h4l3 3v4h-7"/><circle cx="6.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
  return: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  shield:
    '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.2"/>',
  package:
    '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  logout: '<path d="M9 4H5v16h4M16 8l4 4-4 4M20 12H9"/>',
  "arrow-left": '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  "arrow-right": '<path d="M5 12h14M13 6l6 6-6 6"/>',
  instagram:
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  google: '<path d="M20 12h-8v3.5h4.7A5 5 0 1 1 15 8.6"/>',
  apple:
    '<path d="M12 8c-2-1.6-6-.8-6 3.5 0 3.5 2.5 8 4.5 8 .8 0 1-.5 1.5-.5s.7.5 1.5.5c2 0 4.5-4.5 4.5-8 0-4.300-4-5.100-6-3.500z"/><path d="M12 8c0-2 1-3.500 3-4"/>',
};
function ic(n, c) {
  return (
    '<svg class="i i-' +
    n +
    (c ? " " + c : "") +
    '" viewBox="0 0 24 24" aria-hidden="true">' +
    IC[n] +
    "</svg>"
  );
}

/* 3. PRODUCT DATA */
var P = [
  {
    id: 1,
    n: "Linen Overshirt",
    cat: "Tops",
    p: 1450,
    s: 0,
    t: "#6f8a77",
    c: [
      ["Sage", "#6f8a77"],
      ["Gold", "#C69B50"],
      ["Ivory", "#F5F3EC"],
    ],
    d: "A relaxed overshirt in washed linen. Wear it buttoned as a shirt or open over a tee.",
    url: "product-linen-overshirt.html",
  },
  {
    id: 2,
    n: "Pleated Trouser",
    cat: "Bottoms",
    p: 1290,
    s: 990,
    t: "#30483A",
    c: [
      ["Forest", "#30483A"],
      ["Stone", "#8c8672"],
    ],
    d: "High-waisted trousers with a single pleat and a straight, easy leg.",
    url: "product-pleated-trouser.html",
  },
  {
    id: 3,
    n: "Heavy Cotton Tee",
    cat: "Tops",
    p: 550,
    s: 0,
    t: "#a6b09c",
    c: [
      ["Ivory", "#F5F3EC"],
      ["Forest", "#30483A"],
      ["Gold", "#C69B50"],
    ],
    d: "A boxy tee in dense cotton jersey that keeps its shape wash after wash.",
    url: "product-heavy-cotton-tee.html",
  },
  {
    id: 4,
    n: "Wrap Midi Dress",
    cat: "Dresses",
    p: 1790,
    s: 0,
    t: "#8a7a52",
    c: [
      ["Gold", "#C69B50"],
      ["Forest", "#30483A"],
    ],
    d: "A fluid wrap dress with an adjustable tie waist and a midi length.",
    url: "product-wrap-midi-dress.html",
  },
  {
    id: 5,
    n: "Merino Knit",
    cat: "Knitwear",
    p: 1650,
    s: 1320,
    t: "#4d6656",
    c: [
      ["Moss", "#4d6656"],
      ["Ivory", "#F5F3EC"],
    ],
    d: "A fine-gauge merino jumper. Light enough for layering, warm enough on its own.",
    url: "product-merino-knit.html",
  },
  {
    id: 6,
    n: "Canvas Tote",
    cat: "Accessories",
    p: 420,
    s: 0,
    t: "#b9a074",
    c: [
      ["Sand", "#b9a074"],
      ["Forest", "#30483A"],
    ],
    d: "A sturdy canvas tote with an inside pocket, sized for daily carrying.",
    url: "product-canvas-tote.html",
  },
];
var u = function (p) {
  return p.s || p.p;
};
var pid = function (i) {
  return P.filter(function (x) {
    return x.id == i;
  })[0];
};

/* 4. STATE (saved in the browser; a backend would replace this) */
var cart = ld("flc-cart2", []),
  wish = ld("flc-wish", {}),
  users = ld("flc-users", {});
var sess = ld("flc-sess", null),
  orders = ld("flc-orders", []);
var sel = { sz: "", c: 0, q: 1 };

/* 5. CART */
var EMPTY =
  '<div class="empty">' +
  ic("cart", "big") +
  "<p>Your cart is empty.<br>Add a piece from the shop to get started.</p></div>";
function T() {
  var s = 0;
  cart.forEach(function (l) {
    s += l.q * u(pid(l.id));
  });
  var d = s && s < 1500 ? 99 : 0;
  return { s: s, d: d, t: s + d };
}
function lineHTML(l) {
  var p = pid(l.id);
  return (
    '<div class="line"><a class="t" href="' +
    p.url +
    '" style="--tone:' +
    p.t +
    '" aria-label="' +
    p.n +
    '"></a><div><div class="ln">' +
    p.n +
    '</div><div class="sub">' +
    l.sz +
    ", " +
    p.c[l.c][0] +
    '</div><div class="qty"><button data-m="' +
    l.k +
    '" aria-label="Decrease quantity">' +
    ic("minus") +
    "</button>" +
    l.q +
    '<button data-p="' +
    l.k +
    '" aria-label="Increase quantity">' +
    ic("plus") +
    "</button></div></div><b>" +
    R(l.q * u(p)) +
    "</b></div>"
  );
}
function linesHTML() {
  return cart.length ? cart.map(lineHTML).join("") : EMPTY;
}
function sumHTML() {
  var t = T(),
    b = "";
  if (page == "cart") {
    b = cart.length
      ? '<a class="btn gold bl ib" href="checkout.html">' +
        ic("lock") +
        "Go to checkout</a>"
      : '<a class="btn ghost bl" href="shop.html">Continue shopping</a>';
  }
  return (
    '<h2 class="sh">Order summary</h2><div class="tr"><span>Subtotal</span><span>' +
    R(t.s) +
    '</span></div><div class="tr"><span>Delivery</span><span>' +
    (t.d ? R(t.d) : "Free") +
    '</span></div><div class="tr tt"><span>Total</span><span>' +
    R(t.t) +
    "</span></div>" +
    b
  );
}
function render() {
  var n = 0;
  cart.forEach(function (l) {
    n += l.q;
  });
  $("count").textContent = n;
  $("lines").innerHTML = linesHTML();
  $("total").textContent = R(T().s);
  $("checkout").disabled = !n;
  if ($("cart-lines")) $("cart-lines").innerHTML = linesHTML();
  if ($("summary")) $("summary").innerHTML = sumHTML();
  sv("flc-cart2", cart);
}
function add(id, sz, c, d) {
  var k = id + "-" + sz + "-" + c,
    l = cart.filter(function (x) {
      return x.k == k;
    })[0];
  if (l) {
    l.q += d;
    if (l.q < 1)
      cart = cart.filter(function (x) {
        return x.k != k;
      });
  } else if (d > 0) cart.push({ k: k, id: id, sz: sz, c: c, q: 1 });
  render();
  if (d > 0) {
    var b = $("cartbtn");
    b.classList.remove("bump");
    void b.offsetWidth;
    b.classList.add("bump");
  }
}
function chg(k, d) {
  var l = cart.filter(function (x) {
    return x.k == k;
  })[0];
  if (l) add(l.id, l.sz, l.c, d);
}
function tog(o) {
  document.body.classList.toggle("open", o);
  $("drawer").setAttribute("aria-hidden", !o);
}
function syncWish() {
  qa("[data-w]").forEach(function (b) {
    b.setAttribute("aria-pressed", !!wish[b.dataset.w]);
  });
}

/* 6. FORM HELPERS */
function fe(f, m, ok) {
  var e = q("#" + f + " .fe");
  if (!e) return;
  e.textContent = m;
  e.className = "fe" + (ok ? " ok" : "");
}
var v = function (i) {
  return $(i).value.trim();
};
function H(s) {
  return crypto.subtle
    .digest("SHA-256", new TextEncoder().encode(s))
    .then(function (b) {
      return Array.prototype.map
        .call(new Uint8Array(b), function (x) {
          return ("0" + x.toString(16)).slice(-2);
        })
        .join("");
    });
}
function gate() {
  if (!sess) {
    location.replace("login.html?next=" + page + ".html");
    return false;
  }
  return true;
}
function nextUrl() {
  var n = new URLSearchParams(location.search).get("next");
  return /^[a-z-]+\.html$/.test(n || "") ? n : "account.html";
}

/* 7. PAGE SCRIPTS (one per page, picked by <body data-page>) */
var pages = {};

pages.home = function () {
  var S = qa(".s"),
    D = qa(".dots button"),
    cur = 0,
    tm;
  function go(i) {
    cur = i;
    S.forEach(function (s, k) {
      s.classList.toggle("on", k == i);
    });
    D.forEach(function (d, k) {
      d.classList.remove("on");
      if (k == i) {
        void d.offsetWidth;
        d.classList.add("on");
      }
    });
    clearInterval(tm);
    tm = setInterval(function () {
      go((cur + 1) % S.length);
    }, 12000);
  }
  D.forEach(function (d, k) {
    d.onclick = function () {
      go(k);
    };
  });
  go(0);
};

pages.shop = function () {
  var g = $("sg"),
    cards = qa("#sg .card"),
    cat = new URLSearchParams(location.search).get("cat");
  if (cat) $("fc").value = cat;
  function run() {
    var s = $("fq").value.toLowerCase(),
      c = $("fc").value,
      m = +$("fm").value || 1e9,
      so = $("fs").value,
      n = 0;
    cards
      .slice()
      .sort(function (a, b) {
        return so == "lo"
          ? a.dataset.price - b.dataset.price
          : so == "hi"
            ? b.dataset.price - a.dataset.price
            : a.dataset.id - b.dataset.id;
      })
      .forEach(function (el) {
        var ok =
          (!s || el.dataset.name.toLowerCase().indexOf(s) > -1) &&
          (!c || el.dataset.cat == c) &&
          +el.dataset.price <= m;
        el.hidden = !ok;
        if (ok) n++;
        g.appendChild(el);
      });
    $("none").hidden = n > 0;
  }
  ["fq", "fc", "fm", "fs"].forEach(function (i) {
    $(i).addEventListener("input", run);
  });
  run();
};

pages.product = function () {
  sel = { sz: "", c: 0, q: 1 };
};

pages.cart = function () {};

pages.checkout = function () {
  if (!cart.length) {
    $("co-wrap").innerHTML =
      '<div class="gl pad" style="grid-column:1/-1">' +
      EMPTY +
      '<p style="text-align:center"><a class="btn gold" href="shop.html">Continue shopping</a></p></div>';
  } else if (sess && $("c-em")) {
    $("c-em").value = sess;
  }
};

pages.confirmation = function () {
  var o = ld("flc-last", null);
  $("conf").innerHTML = o
    ? ic("check", "big ok") +
      "<p>Order <b>" +
      o.id +
      "</b> is confirmed. We’ve sent the details to " +
      esc(o.em) +
      "</p><p>Total: <b>" +
      R(o.t) +
      '</b></p><p><a class="btn gold" href="orders.html">View order history</a></p>'
    : '<p>No recent order found. <a href="shop.html" style="text-decoration:underline">Continue shopping</a></p>';
};

pages.login = function () {
  if (sess) location.replace("account.html");
};
pages.register = function () {
  if (sess) location.replace("account.html");
};

pages.account = function () {
  if (!gate()) return;
  $("a-name").textContent = (users[sess] || {}).name || "";
  $("a-email").textContent = sess;
};

pages.orders = function () {
  if (!gate()) return;
  var o = orders.filter(function (x) {
    return x.em == sess;
  });
  $("orders").innerHTML = o.length
    ? o
        .map(function (x) {
          return (
            '<div class="ord gl"><div><b>' +
            x.id +
            "</b><small>" +
            x.date +
            "</small><small>" +
            x.items
              .map(function (i) {
                return esc(i.n) + " (" + i.sz + ") x" + i.q;
              })
              .join(", ") +
            "</small></div><div><b>" +
            R(x.t) +
            '</b><small class="ib">' +
            ic("package") +
            x.status +
            "</small></div></div>"
          );
        })
        .join("")
    : '<div class="gl pad">No orders yet. <a href="shop.html" style="text-decoration:underline">Start shopping</a></div>';
};

pages.wishlist = function () {
  if (!gate()) return;
  var n = 0;
  qa("#sg .card").forEach(function (c) {
    c.hidden = !wish[c.dataset.id];
    if (wish[c.dataset.id]) n++;
  });
  $("none").hidden = n > 0;
};

/* 8. EVENT HANDLERS */
document.addEventListener("click", function (e) {
  var t = e.target.closest("button,a,[data-href]") || e.target,
    d = t.dataset || {};
  if (d.href && t.tagName == "DIV") {
    location.href = d.href;
    return;
  }
  if (d.a) add(+d.a, "M", 0, 1);
  if (d.p) chg(d.p, 1);
  if (d.m) chg(d.m, -1);
  if (d.w) {
    wish[d.w] = !wish[d.w];
    sv("flc-wish", wish);
    syncWish();
    if (page == "wishlist") pages.wishlist();
  }
  if (page == "product") {
    var p = pid(body.dataset.pid);
    if (d.sz) {
      sel.sz = d.sz;
      qa(".sz button").forEach(function (b) {
        b.setAttribute("aria-pressed", b == t);
      });
      $("pe").textContent = "";
    }
    if (d.col !== undefined) {
      sel.c = +d.col;
      qa(".cl button").forEach(function (b) {
        b.setAttribute("aria-pressed", b == t);
      });
      $("cn").textContent = p.c[sel.c][0];
      $("pm").style.setProperty(
        "--mk",
        p.c[sel.c][1] == "#F5F3EC" ? "#30483A" : "",
      );
    }
    if (d.th) {
      $("pm").style.setProperty("--tone", d.th);
      qa(".thumbs button").forEach(function (b) {
        b.setAttribute("aria-pressed", b == t);
      });
    }
    if (d.q) {
      sel.q = Math.max(1, Math.min(9, sel.q + +d.q));
      $("qv").textContent = sel.q;
    }
    if (d.addp) {
      if (!sel.sz) {
        $("pe").textContent = "Select a size to add this to your cart.";
        return;
      }
      add(+d.addp, sel.sz, sel.c, sel.q);
      tog(true);
    }
  }
  if (d.nav) {
    tog(false);
    location.href = d.nav;
  }
  if (d.out !== undefined) {
    sess = null;
    sv("flc-sess", null);
    location.href = "index.html";
  }
  if (
    d.del !== undefined &&
    confirm("Delete your account and order history from this browser?")
  ) {
    delete users[sess];
    sv("flc-users", users);
    orders = orders.filter(function (o) {
      return o.em != sess;
    });
    sv("flc-orders", orders);
    sv("flc-sess", null);
    location.href = "index.html";
  }
  if (d.forgot)
    fe(
      "login",
      "Password reset needs an email service, which isn’t connected yet. Email hello@theflowerclub.co.za and we’ll help.",
      1,
    );
  if (t.id == "menu") {
    var s = $("links").classList.toggle("show");
    t.setAttribute("aria-expanded", s);
  } else if (t.closest && t.closest("#links"))
    $("links").classList.remove("show");
});

document.addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target.id;
  if (f == "news") {
    var m = $("msg");
    if (!RE.test(v("em"))) {
      m.textContent = "Enter a valid email address, like name@example.com.";
      return;
    }
    m.textContent = "You’re subscribed. Thanks for joining.";
    $("em").value = "";
  }
  if (f == "login") {
    var em = v("l-em").toLowerCase();
    if (!RE.test(em) || !$("l-pw").value) {
      fe(f, "Enter your email and password.");
      return;
    }
    H($("l-pw").value).then(function (h) {
      if (!users[em] || users[em].h != h) {
        fe(f, "Email or password is incorrect. Check both and try again.");
        return;
      }
      sess = em;
      sv("flc-sess", sess);
      location.href = nextUrl();
    });
  }
  if (f == "reg") {
    var em2 = v("r-em").toLowerCase();
    if (!v("r-n")) return fe(f, "Enter your full name.");
    if (!RE.test(em2))
      return fe(f, "Enter a valid email address, like name@example.com.");
    if ($("r-pw").value.length < 8)
      return fe(f, "Use a password with at least 8 characters.");
    if (!$("r-ok").checked)
      return fe(f, "Accept the terms and privacy policy to create an account.");
    if (users[em2])
      return fe(
        f,
        "An account with this email already exists. Sign in instead.",
      );
    H($("r-pw").value).then(function (h) {
      users[em2] = { name: v("r-n"), h: h };
      sv("flc-users", users);
      sess = em2;
      sv("flc-sess", sess);
      location.href = "account.html";
    });
  }
  if (f == "co") {
    var r = [
      ["c-fn", "your full name"],
      ["c-ad", "your street address"],
      ["c-ci", "your city or town"],
      ["c-pc", "your postal code"],
    ];
    for (var i = 0; i < r.length; i++)
      if (!v(r[i][0])) return fe(f, "Enter " + r[i][1] + ".");
    if (!RE.test(v("c-em")))
      return fe(f, "Enter a valid email address, like name@example.com.");
    if (v("c-ph").replace(/\D/g, "").length < 9)
      return fe(f, "Enter a phone number with at least 9 digits.");
    if (!v("c-pr")) return fe(f, "Select your province.");
    if (!$("c-ok").checked)
      return fe(f, "Accept the terms and conditions to place your order.");
    var o = {
      id: "FC" + String(Date.now()).slice(-6),
      em: v("c-em").toLowerCase(),
      date: new Date().toLocaleDateString("en-ZA", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      status: "Processing",
      t: T().t,
      items: cart.map(function (l) {
        return { n: pid(l.id).n, sz: l.sz, q: l.q };
      }),
    };
    orders.unshift(o);
    sv("flc-orders", orders);
    sv("flc-last", o);
    cart = [];
    render();
    location.href = "confirmation.html";
  }
  if (f == "ct") {
    if (!v("t-n") || !RE.test(v("t-em")) || !v("t-m"))
      return fe(f, "Enter your name, a valid email and a message.");
    fe(f, "Opening your email app to send this message.", 1);
    location.href =
      "mailto:hello@theflowerclub.co.za?subject=" +
      encodeURIComponent("Message from " + v("t-n")) +
      "&body=" +
      encodeURIComponent(v("t-m") + "\n\n" + v("t-em"));
  }
});

$("cartbtn").onclick = function () {
  tog(true);
};
$("close").onclick = $("scrim").onclick = function () {
  tog(false);
};
document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") tog(false);
});

/* 9. START */
if (!ld("flc-ck", 0)) {
  var ck = document.createElement("div");
  ck.className = "ck gl";
  ck.innerHTML =
    ic("info") +
    '<span>We use essential storage for your cart and sign-in. See our <a href="cookies.html" style="text-decoration:underline">cookie policy</a>.</span><button>Got it</button>';
  ck.querySelector("button").onclick = function () {
    sv("flc-ck", 1);
    ck.remove();
  };
  document.body.appendChild(ck);
}
/* 9b. CONTENT SET IN THE ADMIN (admin/content.html) */
function applyContent() {
  var db = ld("flc-db", null);
  if (!db || !db.content) return;
  var c = db.content, bar = q(".bar"), t = c.promo && c.promo.on && c.promo.text ? c.promo.text : c.bar;
  if (bar && t) bar.lastChild.textContent = " " + t;
  var legal = q(".legal");
  if (legal && c.footer) legal.textContent = c.footer;
  if (page != "home") return;
  var h = q(".hc h1"), p = q(".hc p"), a = q(".about .gl p");
  if (h && c.heroHead) h.textContent = c.heroHead;
  if (p && c.heroText) p.textContent = c.heroText;
  if (a && c.about) a.textContent = c.about;
  qa(".s").forEach(function (s, i) {
    if (c.heroImgs && c.heroImgs[i]) s.style.setProperty("--bg", "url(" + c.heroImgs[i] + ") center/cover");
  });
  if (c.featured && c.featured.length) {
    qa(".grid .card").forEach(function (el) { el.hidden = c.featured.indexOf(+el.dataset.id) < 0; });
  }
  var ex = q(".hc .ghost");
  if (ex && c.cats && c.cats[0]) ex.href = "shop.html?cat=" + encodeURIComponent(c.cats[0]);
}

applyContent();
syncWish();
render();
if (pages[page]) pages[page]();
