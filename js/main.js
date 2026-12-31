(function () {
  "use strict";

  var cfg = window.SITE_CONFIG;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // ---- Fill in text and links from config ----
  $$("[data-config]").forEach(function (node) {
    var key = node.getAttribute("data-config");
    if (cfg[key] !== undefined) node.textContent = cfg[key];
  });
  $$("[data-ig]").forEach(function (a) { a.href = cfg.instagram; });
  $("#footer-email").href = "mailto:" + cfg.email;
  $("#footer-catalog").href = cfg.catalogUrl;
  $("#year").textContent = new Date().getFullYear();

  // ---- Mobile menu ----
  var toggle = $(".nav-toggle");
  var nav = $("#nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$("#nav a").forEach(function (a) {
    a.addEventListener("click", function () {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  // ---- Packages ----
  var pkgGrid = $("#packages-grid");
  var pkgSelect = $("#f-package");
  cfg.packages.forEach(function (p) {
    var card = el("article", "package" + (p.featured ? " is-featured" : ""));
    if (p.featured) card.appendChild(el("span", "badge", "Most booked"));
    card.appendChild(el("h3", null, p.name));
    if (p.price) card.appendChild(el("p", "price", p.price));
    card.appendChild(el("p", "duration", p.duration));
    card.appendChild(el("p", "desc", p.description));

    var list = el("ul", "features");
    p.features.forEach(function (f) { list.appendChild(el("li", null, f)); });
    card.appendChild(list);

    var btn = el("button", "btn " + (p.featured ? "btn-primary" : "btn-ghost"), "Book " + p.name);
    btn.type = "button";
    btn.addEventListener("click", function () {
      pkgSelect.value = p.id;
      $("#book").scrollIntoView({ behavior: "smooth" });
      setTimeout(function () { $("#f-name").focus(); }, 500);
    });
    card.appendChild(btn);
    pkgGrid.appendChild(card);

    var opt = el("option", null, p.name + (p.price ? " — " + p.price : ""));
    opt.value = p.id;
    pkgSelect.appendChild(opt);
  });

  // ---- Gallery with category filter and lightbox ----
  var gallery = $("#gallery");
  var filters = $("#filters");
  var categories = ["All"];
  cfg.gallery.forEach(function (g) {
    if (categories.indexOf(g.category) === -1) categories.push(g.category);
  });

  var currentList = cfg.gallery.slice();

  function renderGallery(category) {
    gallery.innerHTML = "";
    currentList = cfg.gallery.filter(function (g) {
      return category === "All" || g.category === category;
    });
    currentList.forEach(function (g, i) {
      var fig = el("figure", "tile");
      var img = el("img");
      img.loading = "lazy";
      img.alt = g.alt;
      img.src = g.src;
      // If the photo file is missing, show a neutral tile instead of a broken image.
      img.addEventListener("error", function () { fig.classList.add("is-missing"); img.remove(); });
      fig.appendChild(img);
      fig.tabIndex = 0;
      fig.setAttribute("role", "button");
      fig.setAttribute("aria-label", "Open photo: " + g.alt);
      fig.addEventListener("click", function () { openLightbox(i); });
      fig.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
      });
      gallery.appendChild(fig);
    });
  }

  categories.forEach(function (c, idx) {
    var b = el("button", "filter" + (idx === 0 ? " is-active" : ""), c);
    b.type = "button";
    b.addEventListener("click", function () {
      $$(".filter", filters).forEach(function (x) { x.classList.remove("is-active"); });
      b.classList.add("is-active");
      renderGallery(c);
    });
    filters.appendChild(b);
  });
  renderGallery("All");

  // Lightbox
  var lb = $("#lightbox");
  var lbImg = $("#lb-img");
  var lbCaption = $("#lb-caption");
  var lbIndex = 0;

  function showLightbox(i) {
    if (!currentList.length) return;
    lbIndex = (i + currentList.length) % currentList.length;
    lbImg.src = currentList[lbIndex].src;
    lbImg.alt = currentList[lbIndex].alt;
    lbCaption.textContent = currentList[lbIndex].alt;
  }
  function openLightbox(i) {
    showLightbox(i);
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $(".lb-close").focus();
  }
  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
  }
  $(".lb-close").addEventListener("click", closeLightbox);
  $(".lb-prev").addEventListener("click", function () { showLightbox(lbIndex - 1); });
  $(".lb-next").addEventListener("click", function () { showLightbox(lbIndex + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") showLightbox(lbIndex + 1);
  });

  // ---- Booking form ----
  var form = $("#booking-form");
  var note = $("#form-note");
  var dateInput = $("#f-date");

  // Block past dates
  var today = new Date();
  dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  function buildMessage() {
    var data = new FormData(form);
    var pkg = cfg.packages.filter(function (p) { return p.id === data.get("package"); })[0];
    var lines = [
      "Booking request from website",
      "",
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Phone: " + (data.get("phone") || "-"),
      "Package: " + (pkg ? pkg.name + (pkg.price ? " (" + pkg.price + ")" : "") : "-"),
      "Preferred date: " + data.get("date"),
      "Preferred time: " + data.get("time"),
      "Location / notes: " + (data.get("notes") || "-")
    ];
    return lines.join("\n");
  }

  function isValid() {
    if (!form.reportValidity()) return false;
    return true;
  }

  $$("[data-channel]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!isValid()) {
        note.textContent = "Please fill in the highlighted fields.";
        return;
      }
      var msg = buildMessage();
      var channel = btn.getAttribute("data-channel");
      if (channel === "whatsapp") {
        window.open("https://wa.me/" + cfg.whatsapp + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      } else {
        var subject = "Booking request — " + $("#f-name").value;
        window.location.href = "mailto:" + cfg.email +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(msg);
      }
      note.textContent = "Thanks! Your request is ready to send. I'll reply within 24 hours.";
    });
  });
})();
