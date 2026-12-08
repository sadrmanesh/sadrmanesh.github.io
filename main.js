(function () {
  var root = document.documentElement;
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
  function pick() {
    var p = new URLSearchParams(location.search).get("lang");
    if (p === "fa" || p === "en") return p;
    if (location.hash === "#fa" || location.hash === "#en") return location.hash.slice(1);
    try { var s = localStorage.getItem("lang"); if (s === "fa" || s === "en") return s; } catch (e) {}
    return (navigator.language || "").toLowerCase().indexOf("fa") === 0 ? "fa" : "en";
  }
  function set(l) {
    root.classList.add("js");
    root.setAttribute("data-lang", l);
    root.lang = l;
    root.dir = l === "fa" ? "rtl" : "ltr";
    var links = document.querySelectorAll(".switch a");
    for (var i = 0; i < links.length; i++) links[i].classList.toggle("on", links[i].getAttribute("data-lang") === l);
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest(".switch a");
    if (!a) return;
    e.preventDefault();
    set(a.getAttribute("data-lang"));
    history.replaceState(null, "", "#" + a.getAttribute("data-lang"));
  });
  set(pick());
})();
