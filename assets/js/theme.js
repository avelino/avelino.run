// Theme toggle. The initial data-theme is set by the inline script in <head>.
(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try {
      var t = localStorage.getItem("theme");
      return t === "light" || t === "dark" ? t : null;
    } catch (e) {
      return null;
    }
  }

  function apply(theme) {
    root.dataset.theme = theme;
    if (btn) btn.setAttribute("aria-pressed", String(theme === "dark"));
  }

  apply(root.dataset.theme === "dark" ? "dark" : "light");

  // The button ships hidden: without this script it would do nothing.
  if (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      apply(next);
      var live = document.getElementById("sr-status");
      if (live) live.textContent = (next === "dark" ? "Dark" : "Light") + " theme on";
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
    });
  }

  // Follow the system only while the reader has not chosen a theme.
  if (mq.addEventListener) {
    mq.addEventListener("change", function (e) {
      if (!saved()) apply(e.matches ? "dark" : "light");
    });
  }
})();
