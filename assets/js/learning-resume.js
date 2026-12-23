(function () {
  var key = "angui-last-lesson";
  var id = new URLSearchParams(location.search).get("id");
  var title = document.getElementById("kdTitle");
  if (title && title.textContent && id) {
    try { localStorage.setItem(key, JSON.stringify({ id: id, title: title.textContent })); } catch (e) {}
  }
  var slot = document.getElementById("resumeLesson");
  if (!slot) return;
  var last;
  try { last = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) {}
  if (!last || typeof last.id !== "string" || typeof last.title !== "string") return;
  var link = document.createElement("a");
  link.className = "resume-link";
  link.href = "./pages/knowledge-detail.html?id=" + encodeURIComponent(last.id);
  link.textContent = "继续上次阅读 · " + last.title;
  slot.appendChild(link);
  slot.hidden = false;
})();
