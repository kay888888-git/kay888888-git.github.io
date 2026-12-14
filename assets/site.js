// Language switch (ko / en). Both languages are in the HTML; this only chooses which one is shown.
(function () {
  var root = document.documentElement;
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ko" || q === "en") return q;
    try { var s = localStorage.getItem("cm_lang"); if (s === "ko" || s === "en") return s; } catch (e) {}
    return (navigator.language || "").toLowerCase().indexOf("ko") === 0 ? "ko" : "en";
  }
  function set(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    try { localStorage.setItem("cm_lang", l); } catch (e) {}
  }
  set(pick());
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest("[data-set]");
    if (b) set(b.getAttribute("data-set"));
  });
  var y = document.querySelectorAll("[data-year]");
  for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
})();
