(function () {
  var main = document.querySelector("main.page");
  if (!main) return;
  var sections = Array.from(main.children).filter(function (el) {
    return el.tagName === "SECTION" && Array.from(el.children).some(function (child) { return child.tagName === "H2"; });
  });
  if (!sections.length) return;
  var nav = document.createElement("nav");
  nav.className = "topic-toc";
  nav.setAttribute("aria-label", "专题阅读顺序");
  var label = document.createElement("strong");
  label.textContent = "本页阅读";
  nav.appendChild(label);
  sections.forEach(function (section, index) {
    var heading = section.querySelector("h2");
    if (!section.id) section.id = "topic-section-" + (index + 1);
    var link = document.createElement("a");
    link.href = "#" + section.id;
    link.textContent = heading.textContent.trim().replace(/^\d+[.、]\s*/, "");
    nav.appendChild(link);
    if (!/常见坑|常见误区|相关学习|参考资料|扩展阅读/.test(heading.textContent)) return;
    var details = document.createElement("details");
    details.className = "topic-disclosure";
    var summary = document.createElement("summary");
    summary.textContent = link.textContent;
    section.insertBefore(details, heading);
    details.appendChild(summary);
    heading.remove();
    while (details.nextSibling) details.appendChild(details.nextSibling);
  });
  main.insertBefore(nav, sections[0]);
  function reveal() {
    var target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
    if (!target) return;
    var details = target.querySelector("details.topic-disclosure");
    if (details) details.open = true;
    var parent = target.closest("details");
    while (parent) { parent.open = true; parent = parent.parentElement.closest("details"); }
  }
  nav.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var target = document.getElementById(link.hash.slice(1));
    var details = target && target.querySelector("details.topic-disclosure");
    if (details) details.open = true;
  });
  window.addEventListener("hashchange", reveal);
  reveal();
})();
