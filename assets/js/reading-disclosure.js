(function () {
  var content = document.getElementById("kdContent");
  if (!content) return;
  var card = content.querySelector("section.card");
  if (!card) return;
  var reference = document.createElement("p");
  reference.className = "reading-reference";
  var refLink = document.createElement("a");
  refLink.href = "./verification.html";
  refLink.textContent = "查看数值核对说明";
  reference.appendChild(document.createTextNode("教学参考 · 具体适用条件请核对产品标准原文。"));
  reference.appendChild(refLink);
  card.prepend(reference);
  Array.from(card.children).forEach(function (heading) {
    if (!/^H[23]$/.test(heading.tagName) || !/^(常见误区|参考资料|扩展阅读)$/.test(heading.textContent.trim())) return;
    var details = document.createElement("details");
    details.className = "reading-disclosure";
    var summary = document.createElement("summary");
    summary.textContent = heading.textContent;
    if (heading.id) summary.id = heading.id;
    var level = Number(heading.tagName.slice(1));
    card.insertBefore(details, heading);
    details.appendChild(summary);
    heading.remove();
    while (details.nextElementSibling && !new RegExp("^H[1-" + level + "]$").test(details.nextElementSibling.tagName)) {
      details.appendChild(details.nextElementSibling);
    }
  });
  Array.from(content.children).forEach(function (item) {
    if (item.tagName !== "DIV" || !item.querySelector("[data-cq-check]")) return;
    var details = document.createElement("details");
    details.className = "reading-disclosure";
    var summary = document.createElement("summary");
    summary.textContent = "阶段练习 · 本卡自测";
    item.before(details);
    details.appendChild(summary);
    details.appendChild(item);
  });
  function revealHash() {
    var target;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { return; }
    while (target) {
      if (target.tagName === "DETAILS") target.open = true;
      target = target.parentElement;
    }
  }
  window.addEventListener("hashchange", revealHash);
  revealHash();
})();
