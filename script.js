/* AARAM — interactions (all UI copy stays inside the cipher alphabet) */
(function () {
  "use strict";

  /* reveal on scroll */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 5, 4) * 65) + "ms";
      io.observe(el);
    });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* mobile navigation */
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* cursor glow */
  var glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    var gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    var cx = gx, cy = gy, raf = null;
    window.addEventListener("pointermove", function (e) {
      gx = e.clientX; gy = e.clientY; glow.classList.add("on");
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    window.addEventListener("pointerleave", function () { glow.classList.remove("on"); });
    function loop() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = "translate3d(" + cx + "px," + cy + "px,0) translate(-50%,-50%)";
      if (Math.abs(gx - cx) > 0.5 || Math.abs(gy - cy) > 0.5) raf = requestAnimationFrame(loop);
      else raf = null;
    }
  }

  /* subtle tilt on the dashboard mockup */
  var visual = document.querySelector("[data-tilt]");
  if (visual && window.matchMedia("(pointer: fine)").matches) {
    var card = visual.querySelector(".dashboard");
    visual.addEventListener("pointermove", function (e) {
      var r = visual.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = "rotateY(" + (-7 + px * 9) + "deg) rotateX(" + (3 - py * 7) + "deg) translateY(-4px)";
    });
    visual.addEventListener("pointerleave", function () {
      card.style.transform = "";
    });
  }

  /* faq accordion */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));
  faqItems.forEach(function (item) {
    var btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var willOpen = !item.classList.contains("open");
      faqItems.forEach(function (other) {
        other.classList.remove("open");
        var b = other.querySelector(".faq-question");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* monthly / yearly pricing switch */
  var billingButtons = Array.prototype.slice.call(document.querySelectorAll(".billing-btn"));
  billingButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mode = btn.getAttribute("data-billing");
      billingButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      document.querySelectorAll(".price-value").forEach(function (el) {
        el.textContent = el.getAttribute(mode === "yearly" ? "data-yearly" : "data-monthly");
      });
    });
  });

  /* newsletter form — letters and spaces only, so the cipher stays intact */
  var form = document.getElementById("newsForm");
  var email = document.getElementById("newsEmail");
  var msg = document.getElementById("newsMsg");
  if (form && email && msg) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var value = email.value.trim().toUpperCase();
      var valid = /^[A-Z ]+$/.test(value) && value.replace(/ /g, "").length >= 4;
      msg.textContent = valid ? "YOU ARE ON THE LIST" : "ENTER A VALID NAME";
      msg.style.color = valid ? "var(--lime)" : "var(--amber)";
      if (valid) { email.value = ""; }
    });
  }
})();
