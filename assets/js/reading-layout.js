(function () {
  var toc = document.getElementById("readingToc");
  var content = document.getElementById("kdContent");
  if (!toc || !content) return;
  var headings = content.querySelectorAll("h2, h3, .reading-disclosure > summary");
  headings.forEach(function (heading, index) {
    if (!heading.id) heading.id = "reading-section-" + index;
    var link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent;
    link.addEventListener("click", function () {
      var parent = heading.closest("details");
      while (parent) {
        parent.open = true;
        parent = parent.parentElement.closest("details");
      }
    });
    toc.appendChild(link);
  });
  if (!headings.length) toc.closest(".reading-toc").hidden = true;
  if (window.matchMedia("(max-width:800px)").matches) toc.closest("details").open = false;
  if ("IntersectionObserver" in window) {
    var links = Array.from(toc.querySelectorAll("a"));
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-15% 0px -65% 0px" });
    headings.forEach(function (heading) { observer.observe(heading); });
  }
})();
