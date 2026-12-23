(function () {
  var root = document.getElementById("sopRoot");
  if (!root) return;
  var headings = Array.from(root.querySelectorAll("h2")).filter(function (h) { return h.parentElement === root; });
  if (!headings.length) return;
  var nav = document.createElement("nav");
  nav.className = "topic-toc no-print";
  nav.setAttribute("aria-label", "试验文档目录");
  var label = document.createElement("strong");
  label.textContent = "快速定位";
  nav.appendChild(label);
  headings.forEach(function (h, index) {
    if (!h.id) h.id = "sop-section-" + (index + 1);
    h.style.scrollMarginTop = "90px";
    var link = document.createElement("a");
    link.href = "#" + h.id;
    link.textContent = h.textContent;
    nav.appendChild(link);
  });
  headings[0].before(nav);
})();
