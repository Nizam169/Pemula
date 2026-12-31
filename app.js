// Nizam portfolio — navbar morph, jam WIB, scroll reveal, parallax, ripple
(function () {
  "use strict";

  // Navbar: scroll turun -> lingkaran logo tengah, scroll naik -> melebar lagi
  var navbar = document.getElementById("navbar");
  var lastY = window.scrollY;
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (y > 140 && y > lastY + 4) navbar.classList.add("shrunk");
    else if (y < lastY - 4 || y <= 140) navbar.classList.remove("shrunk");
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  document.getElementById("navLogo").addEventListener("click", function () {
    navbar.classList.remove("shrunk");
  });

  // Jam Jakarta real-time
  var clock = document.getElementById("clock");
  function tickClock() {
    try {
      clock.textContent = new Intl.DateTimeFormat("id-ID", {
        hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta"
      }).format(new Date()).replace(".", ":") + " WIB";
    } catch (e) { clock.textContent = "WIB"; }
  }
  tickClock();
  setInterval(tickClock, 30000);
  document.getElementById("year").textContent = new Date().getFullYear();

  // Scroll reveal
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  // Parallax orb pelan
  var orbs = document.querySelectorAll(".orb");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced) {
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      orbs.forEach(function (orb, i) {
        orb.style.transform = "translateY(" + (y * (0.04 + i * 0.03)) + "px)";
      });
    }, { passive: true });
  }

  // Ripple saat tap
  document.querySelectorAll(".ripple").forEach(function (el) {
    el.addEventListener("pointerdown", function (ev) {
      var r = el.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var dot = document.createElement("span");
      dot.className = "ripple-dot";
      dot.style.width = dot.style.height = d + "px";
      dot.style.left = (ev.clientX - r.left - d / 2) + "px";
      dot.style.top = (ev.clientY - r.top - d / 2) + "px";
      el.appendChild(dot);
      setTimeout(function () { dot.remove(); }, 700);
    });
  });
})();
