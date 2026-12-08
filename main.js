(function () {
  var root = document.documentElement;
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());
  var titles = {
    en: "Naser Sadrmanesh (ناصر صدرمنش) · AI Engineer & Blockchain Specialist",
    fa: "ناصر صدرمنش، مهندس هوش مصنوعی و متخصص بلاکچین"
  };
  function set(l) {
    root.classList.add("js");
    root.setAttribute("data-lang", l);
    root.lang = l;
    root.dir = l === "fa" ? "rtl" : "ltr";
    document.title = titles[l];
    var btns = document.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-lang") === l;
      btns[i].classList.toggle("on", on);
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest(".lang-btn");
    if (!b) return;
    set(b.getAttribute("data-lang"));
  });
  set(root.getAttribute("data-lang") === "fa" ? "fa" : "en");
})();
