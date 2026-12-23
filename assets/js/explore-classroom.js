(function () {
  var id = new URLSearchParams(location.search).get("id");
  var root = document.getElementById("kdContent");
  if (!root || !root.firstElementChild) return;
  if (id !== "temperature") {
    var scenarios = {
      protection: [["基本绝缘","观察基础防护与附加防护的关系。"],["双重绝缘","基本绝缘与附加绝缘分别提供防护。"],["加强绝缘","按适用要求评估等效防护水平。"]],
      productclass: [["Ⅰ类","关注保护连接与基本绝缘。"],["Ⅱ类","关注双重或加强绝缘。"],["Ⅲ类","关注安全特低电压供电条件。"]],
      leakage: [["电容耦合","交流电压可通过电容产生电流。"],["测量网络","实际接触电流需要按适用方法测量。"],["条件变化","频率、电压与电容都会影响理想电容电流。"]],
      grounding: [["连接","查看保护导体与可触及导电部分的连接关系。"],["连续性","连接可靠性需要通过适用方法验证。"],["记录","保存测量条件与结果。"]],
      cti: [["材料","材料组与耐电痕化特性有关。"],["环境","污染和凝露影响表面绝缘。"],["核对","按材料报告及适用标准确认。"]],
      ovc: [["系统","确认供电系统条件。"],["类别","识别预期瞬态环境。"],["评估","按适用标准确定冲击要求。"]],
      "working-voltage": [["电压","识别绝缘两端的工作电压。"],["空气路径","电气间隙对应空气中的距离。"],["表面路径","爬电距离沿绝缘表面测量。"]],
      selv: [["电源","确认供电源的隔离条件。"],["回路","识别电路与其他电路的隔离。"],["验证","按产品要求核对电压及防护。"]],
      energy: [["来源","识别可接触的能量来源。"],["路径","了解能量如何传递。"],["防护","评估适用的防护措施。"]],
      battery: [["电芯","观察电芯状态与温度的关系。"],["电池包","关注结构与热量传递。"],["系统","结合保护功能与验证证据评估。"]],
      "fire-design": [["材料","关注材料的适用温度与阻燃资料。"],["结构","评估内部热源与周围部件。"],["验证","按适用标准确认试验要求。"]],
      flame: [["试样","确认材料、厚度与状态。"],["评价","区分不同燃烧性能评价方法。"],["证据","核对报告适用范围。"]],
      firetests: [["选择","根据产品要求确定试验项目。"],["条件","核对试样与试验条件。"],["记录","保存试验结果和适用依据。"]],
      emc: [["发射","观察设备产生的电磁骚扰。"],["抗扰","理解外部干扰对功能的影响。"],["验证","区分测试项目及适用条件。"]],
      dmcm: [["差模","关注导体之间的差模信号。"],["共模","关注相对参考地的共模信号。"],["测量","根据测试配置区分路径。"]],
      harmonic: [["基波","观察周期信号的基本频率。"],["谐波","观察整数倍频率的分量。"],["频谱","比较各频率分量的幅值。"]],
      transient: [["来源","识别瞬态扰动来源。"],["响应","观察系统对扰动的响应。"],["验证","按适用试验规范评价。"]],
      ip: [["固体防护","第一位特征数字描述固体异物防护。"],["进水防护","第二位特征数字描述进水防护。"],["条件","具体试验条件见适用标准。"]],
      ik: [["外壳","确认评价区域与样品状态。"],["冲击","理解规定条件下的机械冲击。"],["检查","检查试验后的状态。"]],
      environment: [["准备","记录样品初始状态。"],["暴露","根据试验规范设置环境条件。"],["恢复","按要求恢复并检查功能。"]],
      drop: [["准备","确认样品状态与试验条件。"],["接触","姿态和接触面影响响应。"],["检查","记录损伤与功能变化。"]],
      rohs: [["材料清单","建立零部件与材料清单。"],["供应商证据","检查声明与检测报告的覆盖范围。"],["复核","核对适用限制及豁免。"]],
      risk: [["识别","记录危险源与使用情形。"],["控制","评估并记录风险控制措施。"],["复核","验证措施有效性与剩余风险。"]],
      certprocess: [["市场","确定目标市场与产品类别。"],["要求","识别适用标准及认证路径。"],["证据","整理测试报告与技术文件。"]]
    };
    var steps = scenarios[id];
    if (!steps) return;
    var panel = document.createElement("section");
    panel.className = "interactive-lesson explore-panel";
    var title = document.createElement("h2");
    title.textContent = "场景探索";
    panel.appendChild(title);
    var intro = document.createElement("p");
    intro.textContent = "选择观察角度，查看对应的工程关注点。";
    panel.appendChild(intro);
    var controls = document.createElement("div");
    controls.className = "lesson-steps";
    var detail = document.createElement("p");
    detail.className = "lesson-detail";
    detail.setAttribute("aria-live", "polite");
    function select(index) {
      Array.from(controls.children).forEach(function (button, i) {
        button.setAttribute("aria-pressed", String(i === index));
      });
      detail.textContent = steps[index][1];
    }
    steps.forEach(function (step, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.textContent = step[0];
      button.addEventListener("click", function () { select(index); });
      controls.appendChild(button);
    });
    panel.appendChild(controls);
    panel.appendChild(detail);
    if (id === "leakage") {
      var lab = document.createElement("div");
      lab.className = "explore-grid";
      lab.innerHTML = '<div><label>电容 <output></output><input type="range" min="100" max="10000" step="100" value="1000"></label><label>电压 <output></output><input type="range" min="10" max="250" value="230"></label><label>频率 <output></output><input type="range" min="50" max="60" value="50"></label></div><div><p class="lesson-detail" aria-live="polite"></p><p>理想正弦电容模型，不能代替接触电流测量。</p></div>';
      var inputs = Array.from(lab.querySelectorAll("input"));
      function updateLeakage() {
        var values = inputs.map(function (input) { return Number(input.value); });
        lab.querySelectorAll("output").forEach(function (out, i) { out.textContent = values[i] + [" pF"," V"," Hz"][i]; });
        var current = 2 * Math.PI * values[2] * values[0] * 1e-12 * values[1] * 1000;
        lab.querySelector(".lesson-detail").textContent = "I = 2πfCV ≈ " + current.toFixed(3) + " mA";
      }
      inputs.forEach(function (input) { input.addEventListener("input", updateLeakage); });
      panel.appendChild(lab);
      updateLeakage();
    }
    var lesson = root.querySelector(".interactive-lesson");
    if (lesson) {
      var detailAnchor = lesson.querySelector(".lesson-detail");
      if (detailAnchor) detailAnchor.after(panel); else lesson.appendChild(panel);
    } else root.prepend(panel);
    select(0);
    return;
  }
  var panel = document.createElement("section");
  panel.className = "interactive-lesson explore-panel";
  panel.innerHTML = '<h2>探索实验 · 功耗与温升</h2><p>使用简化稳态热阻模型，拖动滑块观察温度变化。此模型不用于合规判定。</p>' +
    '<div class="explore-grid"><div><label>功耗 <output id="explorePower"></output><input id="powerRange" type="range" min="0" max="30" step="0.5" value="5"></label>' +
    '<label>热阻 <output id="exploreResistance"></output><input id="resistanceRange" type="range" min="1" max="30" step="1" value="10"></label>' +
    '<label>环境温度 <output id="exploreAmbient"></output><input id="ambientRange" type="range" min="0" max="60" value="25"></label></div>' +
    '<div><svg viewBox="0 0 240 140" role="img" aria-label="温度变化示意"><rect x="28" y="12" width="28" height="106" rx="14" fill="var(--card-2)" stroke="currentColor"/><rect id="heatBar" x="34" y="118" width="16" height="0" rx="8" fill="var(--accent)"/><circle cx="42" cy="119" r="15" fill="var(--accent)"/><text id="heatLabel" x="75" y="72" fill="currentColor" font-size="22"></text></svg><p id="heatFormula" aria-live="polite"></p></div></div>' +
    '';
  var lesson = root.querySelector(".interactive-lesson");
  if (lesson) lesson.appendChild(panel); else root.prepend(panel);
  var p = panel.querySelector("#powerRange"), r = panel.querySelector("#resistanceRange"), a = panel.querySelector("#ambientRange");
  var presets = document.createElement("div");
  presets.className = "lesson-steps";
  presets.setAttribute("aria-label", "实验场景");
  [["低功耗", 2, 10, 25], ["较高功耗", 10, 10, 25], ["高环境温度", 5, 10, 50]].forEach(function (preset) {
    var button = document.createElement("button");
    button.type = "button";
    button.textContent = preset[0];
    button.addEventListener("click", function () {
      p.value = preset[1]; r.value = preset[2]; a.value = preset[3];
      update();
    });
    presets.appendChild(button);
  });
  panel.querySelector(".explore-grid").before(presets);
  function update() {
    var power = Number(p.value), resistance = Number(r.value), ambient = Number(a.value);
    var rise = power * resistance, temperature = ambient + rise;
    panel.querySelector("#explorePower").textContent = power + " W";
    panel.querySelector("#exploreResistance").textContent = resistance + " K/W";
    panel.querySelector("#exploreAmbient").textContent = ambient + " °C";
    var height = Math.min(100, temperature / 960 * 100);
    panel.querySelector("#heatBar").setAttribute("y", 118 - height);
    panel.querySelector("#heatBar").setAttribute("height", height);
    panel.querySelector("#heatLabel").textContent = temperature.toFixed(1) + " °C";
    panel.querySelector("#heatFormula").textContent = "ΔT = " + power + " × " + resistance + " = " + rise.toFixed(1) + " K";
  }
  [p,r,a].forEach(function (input) { input.addEventListener("input", update); });
  update();
})();
