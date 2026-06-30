/* =========================================================
   Just Finances — interacciones
   ========================================================= */
(function () {
  "use strict";

  /* ---------- 1. i18n (ES / EN) ---------- */
  var dict = window.JF_I18N || {};
  var STORE = "jf-lang";

  function applyLang(lang) {
    var table = dict[lang];
    if (!table) return;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (table[key] != null) el.textContent = table[key];
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (table[key] != null) el.setAttribute("placeholder", table[key]);
    });

    document.documentElement.lang = lang;
    try { localStorage.setItem(STORE, lang); } catch (e) {}

    document.querySelectorAll(".lang-toggle__opt").forEach(function (opt) {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
    });
  }

  var saved = "es";
  try { saved = localStorage.getItem(STORE) || "es"; } catch (e) {}
  applyLang(saved);

  var langToggle = document.getElementById("langToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function (e) {
      var opt = e.target.closest(".lang-toggle__opt");
      var next;
      if (opt) {
        next = opt.getAttribute("data-lang");
      } else {
        next = document.documentElement.lang === "es" ? "en" : "es";
      }
      applyLang(next);
    });
  }

  /* ---------- 2. Header sticky ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (window.scrollY > 20) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 3. Menú móvil ---------- */
  var burger = document.getElementById("navBurger");
  var nav = document.getElementById("nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- 4. Scroll reveal ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 5. Contadores ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1400, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { co.observe(el); });
  }

  /* ---------- 6. Tilt en la hex-card ---------- */
  var tilt = document.querySelector("[data-tilt] .hex-card");
  var tiltWrap = document.querySelector("[data-tilt]");
  if (tilt && tiltWrap && window.matchMedia("(pointer:fine)").matches) {
    tiltWrap.addEventListener("mousemove", function (e) {
      var r = tiltWrap.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = "rotateY(" + (x * 8) + "deg) rotateX(" + (-y * 8) + "deg)";
    });
    tiltWrap.addEventListener("mouseleave", function () {
      tilt.style.transform = "";
    });
  }

  /* ---------- 7. Modal video ---------- */
  var modal = document.getElementById("videoModal");
  var playBtn = document.getElementById("playVideo");
  function openModal() { if (modal) { modal.hidden = false; document.body.style.overflow = "hidden"; } }
  function closeModal() { if (modal) { modal.hidden = true; document.body.style.overflow = ""; } }
  if (playBtn) playBtn.addEventListener("click", openModal);
  if (modal) {
    modal.querySelectorAll("[data-close]").forEach(function (el) {
      el.addEventListener("click", closeModal);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });

  /* ---------- 8. FAQ: solo uno abierto ---------- */
  var accs = document.querySelectorAll(".acc");
  accs.forEach(function (acc) {
    acc.addEventListener("toggle", function () {
      if (acc.open) {
        accs.forEach(function (other) { if (other !== acc) other.open = false; });
      }
    });
  });

  /* ---------- 9. Formulario embudo ---------- */
  var form = document.getElementById("leadForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      ["name", "email", "phone"].forEach(function (id) {
        var input = form.querySelector("#" + id);
        var valid = input.value.trim() !== "" && (id !== "email" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(input.value));
        input.classList.toggle("is-error", !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;

      var success = document.getElementById("formSuccess");
      // Aquí se integraría el envío real (Clientify / webhook / email).
      form.querySelectorAll(".field, button[type=submit], .lead-form__legal").forEach(function (el) {
        el.style.display = "none";
      });
      if (success) success.hidden = false;
    });
    form.querySelectorAll("input").forEach(function (input) {
      input.addEventListener("input", function () { input.classList.remove("is-error"); });
    });
  }

  /* ---------- 10. Año footer ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- 11. Modo captura Figma ----------
     Si la URL trae #figmacapture=..., prepara la página (muestra todas las
     secciones y los contadores) e inyecta el script de captura de Figma.
     No afecta la web normal. */
  if (location.hash.indexOf("figmacapture") !== -1) {
    document.querySelectorAll(".reveal").forEach(function (e) {
      e.classList.add("is-visible");
    });
    document.querySelectorAll("[data-count]").forEach(function (el) {
      var t = el.getAttribute("data-count"),
        p = el.getAttribute("data-prefix") || "",
        s = el.getAttribute("data-suffix") || "";
      el.textContent = p + t + s;
    });
    var cap = document.createElement("script");
    cap.src = "https://mcp.figma.com/mcp/html-to-design/capture.js";
    cap.async = true;
    document.head.appendChild(cap);
  }
})();
