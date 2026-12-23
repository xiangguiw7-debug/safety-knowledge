(function () {
  var lessons = {
    leakage: [
      ["电源", "交流电压会使电容产生交流电流。"],
      ["耦合路径", "寄生电容和滤波电容可能形成电流路径。"],
      ["测量", "实际接触电流需按适用标准使用测量网络。"]
    ],
    grounding: [
      ["金属外壳", "可触及导电部分需要按产品防护方式评估。"],
      ["保护导体", "保护连接应保持可靠连续。"],
      ["验证", "根据适用标准检查连接及保护措施。"]
    ],
    insulation: [
      ["工作条件", "先确定绝缘两端的电压和使用环境。"],
      ["绝缘结构", "分别考虑固体绝缘、空气间隙和表面路径。"],
      ["验证依据", "按产品标准核对距离及相关试验要求。"]
    ]
  };
  var id = new URLSearchParams(location.search).get("id") || "";
  var maps = {
    stdguide:"spacing-flow", protection:"insulation-classes", productclass:"class-ii",
    access:"insulation-classes", cti:"cti-groups", ovc:"surge-levels",
    "working-voltage":"creepage-clearance", leakage:"leakage-network", grounding:"grounding-bonding",
    selv:"selv-limits", energy:"hazard-map", components:null,
    "fire-design":"fire-test", flame:"fire-test", firetests:"fire-test",
    temperature:"temperature-rise", battery:null, mechanical:null,
    functional:"insulation-chain", optical:null, radhaz:null,
    rohs:null, explosion:null, emc:"emc-matrix", dmcm:"dmcm",
    harmonic:null, transient:"surge-levels", ip:"ip-code", ik:null,
    environment:"env-sequence", drop:null, biocompat:null,
    risk:null, software:null, certprocess:null
  };
  var key = id;
  var topicSteps = {
    components: [["器件资料","确认额定参数与使用条件。"],["安装环境","评估温度、负载及安装方式。"],["验证","结合产品要求核对器件适用性。"]],
    battery: [["电芯","电芯状态影响整体热行为。"],["电池包","结构与热管理影响热量传递。"],["系统","结合保护功能与验证记录评估风险。"]],
    mechanical: [["危险区域","识别运动部件与可触及区域。"],["防护结构","理解隔离、防护罩与联锁的作用。"],["验证","依据适用要求检查防护有效性。"]],
    optical: [["光源","识别光谱与发光特征。"],["暴露条件","考虑距离、时间和观察方式。"],["评价","依据适用的光生物安全要求评价。"]],
    radhaz: [["来源","识别产品可能产生的辐射类型。"],["暴露","考虑使用场景和暴露条件。"],["评价","按对应类型选择适用标准。"]],
    rohs: [["材料","建立材料与零部件清单。"],["证据","收集供应商声明及必要的检测资料。"],["复核","结合市场要求核对限制物质及豁免。"]],
    explosion: [["条件","识别可能积聚压力或可燃物的情形。"],["防护","评估适用的结构与风险控制措施。"],["验证","结合产品要求和专业试验验证。"]],
    harmonic: [["输入","非线性负载可能产生谐波电流。"],["频谱","谐波可按基波频率的整数倍分析。"],["评价","按设备类别与适用要求评估。"]],
    ik: [["外壳","识别需要评价的外壳部位。"],["冲击","冲击等级描述规定条件下的机械防护。"],["检查","按适用标准评价试验后的状态。"]],
    drop: [["条件","确定产品形态与运输使用场景。"],["事件","跌落响应与质量、姿态和接触面有关。"],["检查","按试验规范检查损伤与功能。"]],
    biocompat: [["接触","识别材料接触性质和持续时间。"],["评估","结合已有材料和生物学证据。"],["验证","按适用评价计划确定所需证据。"]],
    risk: [["识别","列出危险源与可预见情形。"],["控制","评估风险并记录控制措施。"],["复核","检查措施有效性与剩余风险。"]],
    software: [["需求","明确软件在产品安全功能中的作用。"],["实现","保持需求与设计之间的可追溯性。"],["验证","记录测试证据和变更影响。"]],
    certprocess: [["范围","确定产品类别和目标市场。"],["要求","识别适用标准与认证路径。"],["证据","整理测试报告和技术文件。"]]
  };
  var content = document.getElementById("kdContent");
  if (!Object.prototype.hasOwnProperty.call(maps, key) || !content || !content.firstElementChild) return;
  var figure = document.createElement("figure");
  figure.className = "lesson-reference dgm";
  if (window.AnguiDiagram && maps[key]) {
    figure.innerHTML = AnguiDiagram.get(maps[key]);
    var caption = document.createElement("figcaption");
    caption.textContent = "参考示意 · " + AnguiDiagram.caption(maps[key]);
    figure.appendChild(caption);
  }
  var headings = Array.from(content.querySelectorAll("section.card h3")).filter(function (heading) {
    return !/自测|测验|练习|复习/.test(heading.textContent);
  }).slice(0, 3);
  var contextual = headings.map(function (heading) {
    var next = heading.nextElementSibling;
    var text = next ? next.textContent.trim() : heading.textContent;
    return [heading.textContent, text.slice(0, 220)];
  });
  var currentLessons = topicSteps[key] || lessons[key] || (contextual.length ? contextual : [
    ["理解主题", content.querySelector("h2")?.textContent || "阅读主题"],
    ["查看依据", "结合正文中的适用条件与标准来源核对。"],
    ["继续学习", "通过本页自测与关联资源巩固理解。"]
  ]);
  while (currentLessons.length < 3) {
    currentLessons.push(["继续学习", "结合正文中的适用条件、相关知识和自测进一步理解。"]);
  }
  var section = document.createElement("section");
  section.className = "interactive-lesson";
  section.innerHTML = '<h2>交互探索</h2><p>选择主题节点，查看对应说明。可展开或收起参考图。</p>';
  var steps = document.createElement("div");
  steps.className = "lesson-steps";
  var detail = document.createElement("p");
  detail.className = "lesson-detail";
  detail.setAttribute("aria-live", "polite");
  var more = document.createElement("details");
  more.className = "lesson-more";
  more.innerHTML = '<summary>查看正文对应章节</summary>';
  var chapterLinks = document.createElement("div");
  var chapterHeadings = Array.from(content.querySelectorAll("section.card h3")).filter(function (h) {
    return !/自测|测验|练习|复习/.test(h.textContent);
  });
  chapterHeadings.forEach(function (heading, index) {
    if (!heading.id) heading.id = "topic-chapter-" + index;
    var link = document.createElement("a");
    link.href = "#" + heading.id;
    link.textContent = heading.textContent;
    chapterLinks.appendChild(link);
  });
  more.appendChild(chapterLinks);
  function select(index) {
    Array.from(steps.children).forEach(function (button, i) {
      button.setAttribute("aria-pressed", String(i === index));
    });
    detail.textContent = currentLessons[index][1];
  }
  currentLessons.forEach(function (step, index) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = (index + 1) + " · " + step[0];
    button.addEventListener("click", function () { select(index); });
    steps.appendChild(button);
  });
  if (figure.firstElementChild) {
    var layerToggle = document.createElement("button");
    layerToggle.type = "button";
    layerToggle.className = "lesson-layer-toggle";
    layerToggle.textContent = "显示 / 隐藏参考图";
    layerToggle.setAttribute("aria-expanded", "true");
    layerToggle.addEventListener("click", function () {
      figure.hidden = !figure.hidden;
      layerToggle.setAttribute("aria-expanded", String(!figure.hidden));
    });
    section.appendChild(layerToggle);
    section.appendChild(figure);
  }
  section.appendChild(steps);
  section.appendChild(detail);
  if (chapterHeadings.length) section.appendChild(more);
  content.insertBefore(section, content.firstElementChild);
  select(0);
})();
