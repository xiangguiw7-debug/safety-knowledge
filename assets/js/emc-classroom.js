(function () {
  var main = document.querySelector("main.page");
  if (!main) return;
  var cases = [
    {name:"传导发射", source:"开关电源", path:"电源线", target:"测量接收机", text:"设备产生的骚扰经电源端口进入测量系统。区分共模与差模后再评估滤波和布局。", link:"emc-ce.html"},
    {name:"辐射发射", source:"高速电路", path:"空间与线缆", target:"测量天线", text:"电流环路与线缆共模电流可能产生辐射。布线、屏蔽和连接方式会影响结果。", link:"emc-re.html"},
    {name:"静电放电", source:"静电放电", path:"外壳与接口", target:"敏感电路", text:"放电可能通过外壳、连接器或耦合路径影响设备。评价功能表现与恢复情况。", link:"emc-esd.html"},
    {name:"射频抗扰", source:"射频骚扰", path:"空间或线缆", target:"设备电路", text:"辐射与传导抗扰采用不同的耦合方式。按产品要求确认端口、频段和性能判据。", link:"sop-radiated-immunity.html"}
  ];
  var panel = document.createElement("section");
  panel.className = "emc-classroom";
  panel.innerHTML = '<h2>交互课堂 · 观察骚扰路径</h2><p>选择试验项目，观察来源、路径与评价对象。</p><div class="emc-tabs" role="group" aria-label="试验项目"></div><div class="emc-flow" aria-live="polite"></div><p class="emc-explanation" aria-live="polite"></p><a class="btn emc-link">查看专题</a>';
  main.querySelector(".page-head").after(panel);
  var tabs = panel.querySelector(".emc-tabs");
  function select(index) {
    var item = cases[index];
    Array.from(tabs.children).forEach(function (b, i) { b.setAttribute("aria-pressed", String(i === index)); });
    var flow = panel.querySelector(".emc-flow");
    flow.replaceChildren();
    [["来源",item.source],["路径",item.path],["评价对象",item.target]].forEach(function (pair) {
      var node = document.createElement("div");
      var label = document.createElement("small");
      label.textContent = pair[0];
      var value = document.createElement("strong");
      value.textContent = pair[1];
      node.append(label, value);
      flow.appendChild(node);
    });
    panel.querySelector(".emc-explanation").textContent = item.text;
    panel.querySelector(".emc-link").href = "./" + item.link;
  }
  cases.forEach(function (item, i) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = item.name;
    button.addEventListener("click", function () { select(i); });
    tabs.appendChild(button);
  });
  select(0);
  var modes = document.createElement("section");
  modes.className = "emc-classroom";
  modes.innerHTML = '<h2>交互课堂 · 共模与差模</h2><p>切换模式，观察两根导体上的示意电流方向。</p><div class="emc-tabs"><button type="button" data-mode="dm">差模</button><button type="button" data-mode="cm">共模</button></div><svg viewBox="0 0 420 180" role="img" aria-label="两根导体电流方向示意"><g fill="none" stroke="currentColor" stroke-width="2"><path d="M45 50H375 M45 110H375 M45 155H375" stroke-dasharray="0"/><path d="M45 145v20m-10-10h20m-16 5h12m-9 5h6"/></g><g class="emc-arrows" stroke="var(--accent)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g fill="currentColor" font-size="13"><text x="8" y="45">线 A</text><text x="8" y="105">线 B</text><text x="300" y="148">参考平面</text></g></svg><p class="emc-explanation" aria-live="polite"></p><a href="./knowledge-detail.html?id=dmcm">阅读共模与差模知识卡</a>';
  panel.after(modes);
  function mode(type) {
    modes.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.mode === type)); });
    var arrow = function (y, reverse) { return reverse ? "M270 "+y+"H150m12 -8-12 8 12 8" : "M150 "+y+"H270m-12 -8 12 8-12 8"; };
    modes.querySelector(".emc-arrows").innerHTML = '<path d="'+arrow(50,false)+'"/><path d="'+arrow(110,type === "dm")+'"/>';
    modes.querySelector(".emc-explanation").textContent = type === "dm" ? "差模电流在两根导体上方向相反，回路主要由两根导体构成。" : "共模电流在两根导体上同向，返回路径可能经寄生电容、机壳或参考平面。示意图省略具体回流路径。";
  }
  modes.querySelectorAll("button").forEach(function (b) { b.addEventListener("click", function () { mode(b.dataset.mode); }); });
  mode("dm");
})();
