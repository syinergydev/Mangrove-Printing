/* Mangrove Printing — Demo Konsep SynergyDev */
(function () {
  "use strict";
  var root = document.documentElement;

  /* ---------- Navigasi mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  function setMenu(open) {
    if (!toggle || !links) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    links.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  }
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
    window.matchMedia("(min-width: 901px)").addEventListener("change", function (m) {
      if (m.matches) setMenu(false);
    });
  }

  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* ---------- Motion (GSAP + ScrollTrigger, dengan fallback) ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var gsapOK = !!(window.gsap && window.ScrollTrigger) && !reduce;

  function failSafe() {
    root.classList.remove("has-gsap");
  }

  if (!gsapOK) {
    failSafe();
  } else {
    try {
      gsap.registerPlugin(ScrollTrigger);
      var ease = "power3.out";

      var hero = document.querySelector(".hero");
      if (hero) {
        gsap.fromTo(".hero h1 .l span", { y: "105%" }, { y: "0%", duration: 0.9, stagger: 0.12, ease: ease });
        gsap.to(".hero-in", { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, delay: 0.35, ease: ease });
      } else {
        gsap.fromTo(".page-head .hero-in, .page-head h1, .page-head .lead", { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: ease, clearProps: "all" });
      }

      ScrollTrigger.batch(".reveal", {
        start: "top 88%",
        once: true,
        onEnter: function (els) {
          gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: ease, overwrite: true });
        }
      });

      document.querySelectorAll(".stagger").forEach(function (group) {
        ScrollTrigger.create({
          trigger: group,
          start: "top 86%",
          once: true,
          onEnter: function () {
            gsap.to(group.children, { opacity: 1, y: 0, duration: 0.7, stagger: 0.09, ease: ease });
          }
        });
      });

      /* jaga-jaga: bila scroll melompat (anchor/gulir cepat), tampilkan elemen yang terlewat */
      var sweepTimer;
      var sweep = function () {
        var vh = window.innerHeight;
        document.querySelectorAll(".reveal,.stagger>*").forEach(function (el) {
          if (gsap.isTweening(el) || parseFloat(getComputedStyle(el).opacity) > 0.01) return;
          var r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top < vh * 0.9) {
            gsap.to(el, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
          }
        });
      };
      window.addEventListener("scroll", function () {
        window.clearTimeout(sweepTimer);
        sweepTimer = window.setTimeout(sweep, 300);
      }, { passive: true });
      window.setTimeout(sweep, 2500);
    } catch (err) {
      failSafe();
      if (window.console) console.warn("Motion dinonaktifkan:", err);
    }
  }
  window.MangroveMotion = {
    ok: gsapOK,
    cards: function (els) {
      if (!gsapOK || !els.length) return;
      gsap.fromTo(els, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.025, ease: "power2.out", clearProps: "transform" });
    }
  };
})();
