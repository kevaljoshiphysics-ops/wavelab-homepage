/* WaveLab - app.js */
(function () {
  "use strict";

  /* Simulation registry.
     When a simulation is ready, set its `url` (for example "simulations/shm.html").
     The Open Simulation button then navigates there. Until then it shows a notice. */
  var SIMULATIONS = {
    "shm":            { name: "Simple Harmonic Motion",         url: null },
    "projectile":     { name: "Projectile Motion",              url: null },
    "ydse":           { name: "Young's Double Slit Experiment", url: null },
    "electric-field": { name: "Electric Field and Charges",     url: null },
    "photoelectric":  { name: "Photoelectric Effect",           url: null }
  };

  /* Toast */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 3600);
  }

  /* Open Simulation buttons */
  document.querySelectorAll(".open").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var sim = SIMULATIONS[btn.dataset.sim];
      if (!sim) return;
      if (sim.url) { window.location.href = sim.url; return; }
      showToast(sim.name + " is still being built. It will open here when it is ready.");
    });
  });

  /* Mobile menu */
  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", function () {
    setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 760) setMenu(false); });

  /* Highlight the nav link for the section in view */
  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove("active"); });
        var id = en.target.id === "home" ? "top" : en.target.id;
        if (links[id]) links[id].classList.add("active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["home", "simulations", "about"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  /* Hero: two wave sources. Overlapping rings form an interference pattern.
     The violet source follows the pointer. */
  var canvas = document.getElementById("waves");
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext("2d");
  var hero = document.getElementById("home");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, t = 0, raf = 0, moved = false;
  var A = { x: 0, y: 0 }, B = { x: 0, y: 0 }, target = { x: 0, y: 0 };
  var GAP = 26;

  function resize() {
    var r = canvas.getBoundingClientRect();
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var narrow = W < 760;
    A.x = W * (narrow ? .78 : .74); A.y = H * (narrow ? .8 : .5);
    if (!moved) {
      target.x = B.x = W * (narrow ? .2 : .9);
      target.y = B.y = H * (narrow ? .92 : .76);
    }
    draw();
  }

  function rings(p, color) {
    var max = Math.hypot(W, H);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    for (var r = t % GAP; r < max; r += GAP) {
      ctx.globalAlpha = Math.max(0, .6 * (1 - r / max));
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = "lighter";
    rings(A, "#22d3ee");
    rings(B, "#8b5cf6");
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
  }

  function frame() {
    t += .5;
    B.x += (target.x - B.x) * .06;
    B.y += (target.y - B.y) * .06;
    draw();
    raf = requestAnimationFrame(frame);
  }

  function moveSource(e) {
    var r = canvas.getBoundingClientRect();
    moved = true;
    target.x = e.clientX - r.left;
    target.y = e.clientY - r.top;
    if (reduceMotion) { B.x = target.x; B.y = target.y; draw(); }
  }
  hero.addEventListener("pointermove", moveSource);
  hero.addEventListener("pointerdown", moveSource);
  window.addEventListener("resize", resize);
  resize();

  if (!reduceMotion && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { if (!raf) raf = requestAnimationFrame(frame); }
      else { cancelAnimationFrame(raf); raf = 0; }
    }).observe(hero);
  } else if (!reduceMotion) {
    raf = requestAnimationFrame(frame);
  }
})();
