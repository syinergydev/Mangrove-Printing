/* Mangrove Printing v2 — Demo Konsep SynergyDev */
(function () {
  "use strict";
  var root = document.documentElement;

  /* ---------- Header + menu mobile ---------- */
  var header = document.querySelector(".site-header");
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    if (!btn || !nav) return;
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    nav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  }
  if (btn && nav) {
    btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (m) { if (m.matches) setMenu(false); });
  }
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- Tab kategori (layanan): tandai bagian aktif ---------- */
  var tabs = document.querySelectorAll(".tabs a");
  if (tabs.length && "IntersectionObserver" in window) {
    var map = {};
    tabs.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          tabs.forEach(function (t) { t.classList.remove("on"); });
          var a = map[en.target.id];
          if (a) { a.classList.add("on"); a.scrollIntoView({ block: "nearest", inline: "center" }); }
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- Motion (GSAP + ScrollTrigger) dengan fallback ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsapOK = !!(window.gsap && window.ScrollTrigger) && !reduce;
  if (!gsapOK) {
    root.classList.remove("has-gsap");
  } else {
    try {
      gsap.registerPlugin(ScrollTrigger);
      var ease = "power3.out";

      if (document.querySelector(".hero")) {
        gsap.to(".hero h1 .l>span", { y: "0%", duration: 0.95, stagger: 0.12, ease: ease });
        gsap.to(".hero-in", { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 0.3, ease: ease });
        gsap.to(".img-in", { opacity: 1, scale: 1, duration: 1.3, stagger: 0.15, delay: 0.2, ease: "power2.out" });
      } else {
        gsap.from(".page-head .crumbs, .page-head h1, .page-head .lead", { opacity: 0, y: 14, duration: 0.8, stagger: 0.08, ease: ease });
      }

      ScrollTrigger.batch(".reveal", {
        start: "top 90%", once: true,
        onEnter: function (els) { gsap.to(els, { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: ease, overwrite: true }); }
      });
      document.querySelectorAll(".stagger").forEach(function (g) {
        ScrollTrigger.create({
          trigger: g, start: "top 88%", once: true,
          onEnter: function () { gsap.to(g.children, { opacity: 1, y: 0, duration: 0.75, stagger: 0.08, ease: ease }); }
        });
      });

      /* jaga-jaga untuk lompatan scroll (anchor/gulir cepat) */
      var t;
      var sweep = function () {
        var vh = window.innerHeight;
        document.querySelectorAll(".reveal,.stagger>*").forEach(function (el) {
          if (gsap.isTweening(el) || parseFloat(getComputedStyle(el).opacity) > 0.01) return;
          var r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top < vh * 0.92) gsap.to(el, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
        });
      };
      window.addEventListener("scroll", function () { window.clearTimeout(t); t = window.setTimeout(sweep, 300); }, { passive: true });
      window.setTimeout(sweep, 2500);
    } catch (err) {
      root.classList.remove("has-gsap");
      if (window.console) console.warn("Motion dinonaktifkan:", err);
    }
  }
  window.MangroveMotion = {
    ok: gsapOK,
    cards: function (els) {
      if (!gsapOK || !els.length) return;
      gsap.fromTo(els, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, ease: "power2.out" });
    }
  };
})();
