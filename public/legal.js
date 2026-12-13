// Apply the theme chosen on the main site before first paint. Mirrors the script in src/index.html.
try {
  var t = localStorage.getItem("portfolio-theme");
  if (t !== "light" && t !== "dark") {
    t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.setAttribute("data-theme", t);
} catch (e) {}
