(function () {
  "use strict";
  var d = document, root = d.documentElement;
  var drawer = d.getElementById("mobDrawer"), overlay = d.getElementById("mobOverlay");
  var toggle = d.getElementById("navToggle"), closeBtn = d.getElementById("mobClose");
  function openMenu() {
    drawer.classList.add("open"); overlay.classList.add("open");
    toggle.setAttribute("aria-expanded", "true"); root.style.overflow = "hidden";
  }
  function closeMenu() {
    drawer.classList.remove("open"); overlay.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false"); root.style.overflow = "";
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", closeMenu);
    drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    window.addEventListener("resize", function () { if (window.innerWidth > 768) closeMenu(); });
  }
  var qs = d.querySelectorAll(".faq-q");
  Array.prototype.forEach.call(qs, function (q) {
    q.addEventListener("click", function () {
      var item = q.parentNode, panel = item.querySelector(".faq-a");
      var isOpen = item.classList.contains("open");
      if (isOpen) { item.classList.remove("open"); panel.style.maxHeight = "0px"; q.setAttribute("aria-expanded", "false"); }
      else { item.classList.add("open"); panel.style.maxHeight = panel.scrollHeight + "px"; q.setAttribute("aria-expanded", "true"); }
    });
  });
  var triggers = d.querySelectorAll(".nav-trigger");
  Array.prototype.forEach.call(triggers, function (t) {
    t.addEventListener("click", function () { t.focus(); });
  });
})();
