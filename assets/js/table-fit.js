(function () {
  document.querySelectorAll("main table").forEach(function (table) {
    if (table.closest(".table-wrap, .responsive-table")) return;
    var wrap = document.createElement("div");
    wrap.className = "responsive-table";
    table.before(wrap);
    wrap.appendChild(table);
  });
})();
