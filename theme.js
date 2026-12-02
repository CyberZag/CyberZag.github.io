(function () {
  var root = document.documentElement;
  var slot = document.getElementById("theme-slot");
  if (!slot) return;

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle";

  function systemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function current() {
    var set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return systemTheme();
  }

  function paint(mode) {
    btn.textContent = mode === "dark" ? "Use light theme" : "Use dark theme";
    var color = mode === "dark" ? "#141513" : "#f3f0e8";
    var lightMeta = document.querySelector('meta[name="theme-color"][media="(prefers-color-scheme: light)"]');
    var darkMeta = document.querySelector('meta[name="theme-color"][media="(prefers-color-scheme: dark)"]');
    if (lightMeta && mode === "light") lightMeta.setAttribute("content", color);
    if (darkMeta && mode === "dark") darkMeta.setAttribute("content", color);
  }

  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
    paint(next);
  });

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  if (media.addEventListener) {
    media.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) paint(current());
    });
  }

  paint(current());
  slot.appendChild(btn);
})();
