/* =========================================================
   Vista Mar Hospedaje · Pelluhue, Maule
   ========================================================= */
(function () {
  "use strict";

  var WA_NUMBER = "56984241012";

  /* ---------- Año dinámico ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav: fondo al hacer scroll ---------- */
  var nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 60);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById("burger");
  var navLinks = document.getElementById("navLinks");
  function closeMenu() {
    navLinks.classList.remove("is-open");
    burger.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
  if (burger) {
    burger.addEventListener("click", function () {
      var open = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- Hero: pase de diapositivas ---------- */
  var slides = Array.prototype.slice.call(
    document.querySelectorAll("#heroSlides .hero__slide")
  );
  if (slides.length > 1) {
    var idx = 0;
    setInterval(function () {
      slides[idx].classList.remove("is-active");
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add("is-active");
    }, 7000);
  }

  /* ---------- Reveal al hacer scroll ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* Respaldo: si algo falla, mostrar todo el contenido */
  window.addEventListener("load", function () {
    setTimeout(function () {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }, 1600);
  });

  /* ---------- Cifras animadas ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var strip = document.querySelector(".strip");
    if (strip) {
      var animateCount = function (el) {
        var raw = el.textContent.trim();
        var m = raw.match(/^(\d+)(.*)$/);
        if (!m) return;
        var target = parseInt(m[1], 10);
        var suffix = m[2];
        var t0 = null;
        var dur = 1100;
        el.textContent = "0" + suffix;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            animateCount(e.target);
            sio.unobserve(e.target);
          }
        });
      }, { threshold: 0.6 });
      strip.querySelectorAll(".strip__item strong").forEach(function (s) {
        sio.observe(s);
      });
    }
  }

  /* ---------- Galería: filtros ---------- */
  var filters = document.getElementById("filters");
  var items = Array.prototype.slice.call(
    document.querySelectorAll("#gallery .g-item")
  );

  if (filters) {
    filters.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      filters.querySelectorAll(".filter").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");

      var cat = btn.getAttribute("data-filter");
      items.forEach(function (item) {
        var show = cat === "all" || item.getAttribute("data-cat") === cat;
        item.classList.toggle("is-hidden", !show);
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  var lbCaption = document.getElementById("lbCaption");
  var lbClose = document.getElementById("lbClose");
  var lbPrev = document.getElementById("lbPrev");
  var lbNext = document.getElementById("lbNext");
  var lbCounter = document.getElementById("lbCounter");

  var currentList = [];
  var currentIndex = 0;

  function visibleItems() {
    return items.filter(function (it) {
      return !it.classList.contains("is-hidden");
    });
  }

  function show(index) {
    if (!currentList.length) return;
    currentIndex = (index + currentList.length) % currentList.length;
    var fig = currentList[currentIndex];
    lbImg.src = fig.getAttribute("data-src");
    lbImg.alt = fig.getAttribute("data-caption") || "";
    lbCaption.textContent = fig.getAttribute("data-caption") || "";
    if (lbCounter) {
      var pad = function (n) { return (n < 10 ? "0" : "") + n; };
      lbCounter.textContent = pad(currentIndex + 1) + " / " + pad(currentList.length);
    }
  }

  function openLightbox(fig) {
    currentList = visibleItems();
    currentIndex = currentList.indexOf(fig);
    if (currentIndex < 0) currentIndex = 0;
    show(currentIndex);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openLightboxWith(list, start) {
    if (!list || !list.length) return;
    currentList = list;
    currentIndex = start || 0;
    show(currentIndex);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  items.forEach(function (fig) {
    fig.addEventListener("click", function () { openLightbox(fig); });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { show(currentIndex - 1); });
  if (lbNext) lbNext.addEventListener("click", function () { show(currentIndex + 1); });

  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    /* deslizar en móvil */
    var touchX = null;
    lightbox.addEventListener("touchstart", function (e) {
      if (e.touches.length === 1) touchX = e.touches[0].clientX;
    }, { passive: true });
    lightbox.addEventListener("touchend", function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) show(currentIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  document.addEventListener("keydown", function (e) {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") show(currentIndex - 1);
    if (e.key === "ArrowRight") show(currentIndex + 1);
  });

  /* ---------- Carruseles de "El entorno" ---------- */
  document.querySelectorAll(".place__slider").forEach(function (slider) {
    var track = slider.querySelector(".place__track");
    var imgs = Array.prototype.slice.call(track.querySelectorAll("img"));
    if (imgs.length < 2) return;

    var dotsWrap = slider.querySelector(".place__dots");
    var prev = slider.querySelector(".place__nav--prev");
    var next = slider.querySelector(".place__nav--next");
    var i = 0;
    var timer = null;

    imgs.forEach(function (img, k) {
      var d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", "Ir a la foto " + (k + 1));
      if (k === 0) d.className = "is-active";
      d.addEventListener("click", function () { go(k); start(); });
      dotsWrap.appendChild(d);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function render() {
      track.style.transform = "translateX(-" + i * 100 + "%)";
      dots.forEach(function (d, k) {
        d.classList.toggle("is-active", k === i);
      });
    }
    function go(k) {
      i = (k + imgs.length) % imgs.length;
      render();
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function start() {
      stop();
      timer = setInterval(function () { go(i + 1); }, 4500);
    }

    if (prev) prev.addEventListener("click", function () { go(i - 1); start(); });
    if (next) next.addEventListener("click", function () { go(i + 1); start(); });
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);

    imgs.forEach(function (img) {
      img.addEventListener("click", function () { openLightboxWith(imgs, i); });
    });

    render();
    start();
  });

  /* ---------- Formulario -> WhatsApp ---------- */
  var form = document.getElementById("bookingForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var nombre = (document.getElementById("fNombre").value || "").trim();
      var desde = document.getElementById("fDesde").value;
      var hasta = document.getElementById("fHasta").value;
      var personas = document.getElementById("fPersonas").value;
      var mensaje = (document.getElementById("fMensaje").value || "").trim();

      if (!nombre) {
        document.getElementById("fNombre").focus();
        alert("Por favor, cuéntanos tu nombre.");
        return;
      }

      var lineas = ["Hola, quiero consultar por Vista Mar Hospedaje en Pelluhue."];
      lineas.push("Nombre: " + nombre);
      if (desde || hasta) {
        lineas.push("Fechas: " + (desde || "?") + " al " + (hasta || "?"));
      }
      if (personas) lineas.push("Huéspedes: " + personas);
      if (mensaje) lineas.push("Mensaje: " + mensaje);

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lineas.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }
})();
