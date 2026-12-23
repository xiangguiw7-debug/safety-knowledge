// 全套测试 SOP 数据（执行级教学参考，正式测试以标准原文为准）
var SOP_DATA = [
  {
    "id": "hipot",
    "code": "AG-SOP-EL-001",
    "title": "耐压 / 介电强度测试",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60335-1、IEC 62368-1、IEC 60598-1、IEC 60601-1（按产品标准选择条款）",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证绝缘系统在规定的试验电压下不发生击穿或闪络。",
    "scope": "I 类、II 类、III 类产品的带电部件与可触及部件之间、初次级之间等绝缘路径。",
    "safety": [
      "高压危险，必须两人操作",
      "试验前确认设备接地与紧急停止",
      "试验后先降压再放电",
      "试验中禁止触摸样品和测试线"
    ],
    "environment": "标准实验室 15–35°C；相对湿度 45–75%（以标准为准）；样品表面清洁干燥。",
    "sample": [
      "完整成品或代表性样品",
      "数量按产品标准",
      "试验前完成外观检查",
      "若标准要求湿热预处理，先湿热后耐压"
    ],
    "equipment": [
      {
        "name": "AC/DC 耐压测试仪",
        "spec": "输出电压覆盖标准要求（常见 500V–5kV），漏电流可设定",
        "cal": "校准有效期内"
      },
      {
        "name": "高压测试线/夹",
        "spec": "绝缘耐压足够，接触良好",
        "cal": "每次检查"
      },
      {
        "name": "放电棒",
        "spec": "试验后放电用",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "确认样品已断电并完成放电，拆除不需要的测试连接",
      "按产品类别选择绝缘路径（带电↔可触及、初次级、基本/附加/加强绝缘）",
      "连接耐压仪高压端与低压端，确认极性/接线无误",
      "设置试验电压、漏电流限值和持续时间（常见 1min，按标准）",
      "从零平滑升压至试验电压，保持规定时间",
      "观察有无击穿、闪络、异响、异味",
      "降压至零并关闭电源",
      "用放电棒对被测路径放电",
      "记录电压、时间、漏电流、结果"
    ],
    "acceptance": [
      "无击穿、无闪络",
      "漏电流不超过设定值/标准限值",
      "试验后样品功能与外观正常"
    ],
    "records": {
      "fields": [
        "样品编号",
        "产品型号",
        "绝缘路径",
        "试验电压",
        "持续时间",
        "漏电流",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "耐压仪校准有效",
      "高压线绝缘完好",
      "样品已放电",
      "接线与图纸一致",
      "紧急停止可用",
      "试验后已放电"
    ],
    "notes": [
      "不同产品标准电压差异大，正式数值以标准为准",
      "湿热后测试注意凝露",
      "加强绝缘与双重绝缘分别按标准要求"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "insulation-resistance",
    "code": "AG-SOP-EL-002",
    "title": "绝缘电阻测试",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "产品标准对应条款（如 IEC 60335-1 第 16 章、IEC 62368-1）",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证绝缘在直流电压下保持足够的电阻，间接反映绝缘受潮或老化状态。",
    "scope": "带电部件与可触及部件、初次级之间等绝缘路径。",
    "safety": [
      "测试电压为直流高压，注意放电",
      "试验后必须对被测路径放电"
    ],
    "environment": "标准大气或湿热恢复后条件，按标准执行。",
    "sample": [
      "完整成品或绝缘件",
      "湿热试验后的样品可直接复测"
    ],
    "equipment": [
      {
        "name": "绝缘电阻测试仪 / 兆欧表",
        "spec": "常见 500V / 1000V DC，量程≥100MΩ",
        "cal": "校准有效期内"
      },
      {
        "name": "测试线",
        "spec": "绝缘良好",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "确认样品断电并放电",
      "选择测量路径（如带电↔可触及）",
      "设置 DC 试验电压（常见 500V 或 1000V）",
      "施加电压并保持约 1min，读取稳定电阻值",
      "记录测量值、电压、环境条件",
      "试验后放电"
    ],
    "acceptance": [
      "电阻值不低于标准限值（常见 0.5MΩ / 1MΩ 量级，以标准为准）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "测量路径",
        "试验电压",
        "电阻值",
        "环境温湿度",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "兆欧表校准有效",
      "样品已放电",
      "测量路径与标准一致",
      "读数已稳定",
      "试验后已放电"
    ],
    "notes": [
      "绝缘电阻与湿度强相关，记录环境",
      "湿热后测试按标准恢复时间执行"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "leakage",
    "code": "AG-SOP-EL-003",
    "title": "泄漏 / 接触电流测试",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60990、IEC 60335-1、IEC 62368-1、IEC 60601-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证正常工作和单一故障条件下，流过人体接触路径的电流不超过安全限值。",
    "scope": "可触及金属/外壳对地、L/N 对地等路径；医疗设备另测患者漏电流。",
    "safety": [
      "测量网络模拟人体，不等于可以直接摸",
      "注意被测设备接地状态"
    ],
    "environment": "标准实验室；按标准规定电源电压容差。",
    "sample": [
      "完整成品",
      "按标准要求设置开关、负载、极性"
    ],
    "equipment": [
      {
        "name": "泄漏电流测试仪",
        "spec": "支持 IEC 60990 A/B/C 网络",
        "cal": "校准有效期内"
      },
      {
        "name": "隔离变压器 / 调压器",
        "spec": "提供标准电压与容差",
        "cal": "每次检查"
      },
      {
        "name": "测量网络模块",
        "spec": "按标准选择",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按测量网络连接设备（如 A/B/C 网络）",
      "设置额定电压及标准容差（如 1.06 倍）",
      "切换最不利极性、开关位置和负载状态",
      "分别测量正常工作与单一故障状态",
      "记录每路径电流值",
      "与标准限值比较"
    ],
    "acceptance": [
      "不超过产品标准限值（家电 0.25/0.5/0.75/3.5mA 量级；医疗 µA 级）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "测量路径",
        "测量网络",
        "电源电压",
        "负载状态",
        "电流值",
        "限值",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "测量网络正确",
      "电源容差设置正确",
      "已覆盖最不利极性",
      "单一故障已测",
      "限值版本正确"
    ],
    "notes": [
      "Y 电容大小直接影响泄漏",
      "医疗设备按正常和单一故障分别判定"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "grounding",
    "code": "AG-SOP-EL-004",
    "title": "接地连续性 / 接地阻抗测试",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60335-1、IEC 60204-1、IEC 60601-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证 I 类产品保护接地回路低阻、连续、可靠。",
    "scope": "电源插头 PE 端到可触及金属外壳之间的接地路径。",
    "safety": [
      "试验电流大（10–25A 量级），注意发热",
      "夹持可靠，避免虚接"
    ],
    "environment": "标准实验室；样品断电。",
    "sample": [
      "I 类完整成品",
      "接地端子按最终状态紧固"
    ],
    "equipment": [
      {
        "name": "接地电阻测试仪 / 大电流发生器",
        "spec": "输出电流覆盖标准（常见 10–25A），带电压测量",
        "cal": "校准有效期内"
      },
      {
        "name": "毫欧表",
        "spec": "低阻测量",
        "cal": "校准有效期内"
      },
      {
        "name": "测试夹/探针",
        "spec": "接触电阻小",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "确认样品断电",
      "在 PE 端与可触及金属外壳间连接测试仪",
      "设置试验电流（按标准，如 25A）和持续时间（常见 1min 或按标准）",
      "通电并测量电压降",
      "计算电阻 R=V/I",
      "记录电流、电压、电阻、结果"
    ],
    "acceptance": [
      "接地电阻不超过标准限值（常见 ≤0.1Ω 量级，以标准为准）",
      "试验中无松动、无冒烟"
    ],
    "records": {
      "fields": [
        "样品编号",
        "测试点",
        "试验电流",
        "持续时间",
        "电压降",
        "电阻",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "电流源校准有效",
      "夹持点表面清洁",
      "端子已按规定力矩紧固",
      "测试路径为最终产品状态"
    ],
    "notes": [
      "接地端子不能兼作其它固定用途",
      "盐雾/振动后要复测接地连续性"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "temperature-rise",
    "code": "AG-SOP-EL-005",
    "title": "温升测试",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60335-1 第 11 章、IEC 62368-1、IEC 60598-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证产品在额定和异常负载下，各部件温升不超过材料与安全限值。",
    "scope": "绕组、半导体、外壳可触及面、端子、连接器、电池仓等。",
    "safety": [
      "高温部件注意烫伤",
      "测量过程设备可能发热，保持通风"
    ],
    "environment": "标准实验室 15–35°C；避免强气流直接吹样品。注意：基准环境温度按产品标准系列不同（家电 25°C、测量控制/电机/充电设施常为 40°C），计算与判定前先确认条款。",
    "sample": [
      "完整成品",
      "按标准选择最不利负载与电压"
    ],
    "equipment": [
      {
        "name": "温度记录仪",
        "spec": "多通道、分辨率 0.1°C",
        "cal": "校准有效期内"
      },
      {
        "name": "热电偶",
        "spec": "K 型等，适用温度范围足够",
        "cal": "每次检查"
      },
      {
        "name": "绕组电阻测量装置（微欧计/电桥）",
        "spec": "电阻法测温升用",
        "cal": "校准有效期内"
      },
      {
        "name": "负载 / 稳压电源",
        "spec": "按产品额定条件",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "粘贴热电偶到标准指定测量点",
      "绕组采用电阻法：先测冷态电阻和温度",
      "设置最不利负载和输入电压（如 0.94–1.06 倍额定）",
      "运行至温度稳定（常见 1h 内温升不超过 1K）",
      "记录各点温度和环境温度",
      "确认标准基准环境温度（如 60335 按 25°C，61010/60034 按 40°C）",
      "计算温升=实测温度−基准环境温度（按标准条款）",
      "与标准限值表比较"
    ],
    "acceptance": [
      "各部件温升不超过标准限值",
      "保护装置不误动作（按标准）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "测量点",
        "热电偶编号",
        "冷态电阻/温度",
        "稳定温度",
        "环境温度",
        "温升",
        "限值",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "热电偶位置正确",
      "环境温度已记录",
      "最不利负载已确认",
      "温度已稳定",
      "限值表版本正确"
    ],
    "notes": [
      "绕组电阻法比热电偶更准确",
      "高温部件附近材料要同时核对 RTI",
      "40°C 是 IEC 61010-1、IEC 60034-1、GB 12350 等体系的基准环境温度，不要套用 25°C",
      "区分基准温度（温升限值）与 40°C 高温工作试验（可靠性验证）"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "spacing",
    "code": "AG-SOP-EL-006",
    "title": "爬电 / 电气间隙测量",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60664-1（通用绝缘配合）、产品标准间距表（60335-1、62368-1、60598-1 灯具、60601-1 医疗 MOPP/MOOP）",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "确认带电部件之间、带电与可触及部件之间的空气距离和表面距离满足标准。",
    "scope": "PCB 走线、端子、变压器、光耦、外壳开孔等路径。",
    "safety": [
      "测量过程不涉及高压，但注意尖锐部件"
    ],
    "environment": "不适用；按污染等级和材料组在图纸/样品上测量。",
    "sample": [
      "PCB 或完整样品",
      "必要时制作剖面或拆解"
    ],
    "equipment": [
      {
        "name": "游标卡尺",
        "spec": "分辨率 0.01mm",
        "cal": "校准有效期内"
      },
      {
        "name": "塞尺",
        "spec": "测量窄槽/间隙",
        "cal": "校准有效期内"
      },
      {
        "name": "投影仪 / 影像测量仪",
        "spec": "复杂路径测量",
        "cal": "校准有效期内"
      },
      {
        "name": "放大镜",
        "spec": "观察槽宽和污染物",
        "cal": "—"
      }
    ],
    "steps": [
      "先定适用产品标准：灯具 GB 7000.1 第 11 章按工作电压 + 绝缘类型 + 材料 PTI（≥600 / <600）+ 灯具 IP 分类查表11.1 / 表11.2；医疗 GB 9706.1 8.7.3 按 MOPP / MOOP 数量 + 工作电压查表11 / 表12（不要用通用表 ×2 估算）",
      "通用绝缘配合（60335-1 / 62368-1 等）再按工作电压 + 污染等级 + 材料组查 GB/T 16935.1（IEC 60664-1）表",
      "识别需要测量的路径（带电↔可触及、初次级等）",
      "沿空气最短路径测电气间隙",
      "沿绝缘表面测爬电距离（含沟槽规则）",
      "记录路径、测量值、对应限值",
      "不合格路径拍照并标注位置"
    ],
    "acceptance": [
      "测量值不小于标准查表值",
      "考虑制造公差和工艺余量"
    ],
    "records": {
      "fields": [
        "样品编号",
        "路径编号",
        "路径描述",
        "工作电压",
        "污染等级",
        "材料组",
        "间隙值",
        "爬电值",
        "限值",
        "结果",
        "测量员",
        "日期"
      ]
    },
    "checklist": [
      "污染等级确认",
      "材料组确认",
      "测量路径完整",
      "沟槽规则已应用",
      "留有工艺余量"
    ],
    "notes": [
      "阻焊层不能直接算爬电",
      "浮空导体和金属件也要纳入路径"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "glow-wire",
    "code": "AG-SOP-FR-001",
    "title": "灼热丝试验（GWT）",
    "category": "fire",
    "categoryName": "防火",
    "standard": "IEC 60695-2-11 / GB/T 5169.13",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "模拟接触不良、过载等局部高温，验证材料自熄且不滴落引燃。",
    "scope": "外壳、绝缘件、PCB 支撑件等非金属材料。",
    "safety": [
      "试验产生高温和火焰，必须戴耐热手套",
      "周围不得放可燃物",
      "通风柜内操作"
    ],
    "environment": "标准实验室 15–35°C；样品按标准预处理。",
    "sample": [
      "规定尺寸样品",
      "数量按标准（常见 3–5 个）"
    ],
    "equipment": [
      {
        "name": "灼热丝试验仪",
        "spec": "镍铬丝、加热电源、热电偶、计时器",
        "cal": "校准有效期内"
      },
      {
        "name": "铺底层",
        "spec": "绢纸/木板按标准",
        "cal": "每次更换"
      }
    ],
    "steps": [
      "将样品固定在试验位置",
      "设置灼热丝目标温度（550/650/750/850°C，按标准）",
      "待温度稳定后，以约 0.8–1.2N 力顶住样品",
      "保持 30s 后移开灼热丝",
      "记录是否起燃、余焰时间、滴落情况",
      "更换样品重复测试"
    ],
    "acceptance": [
      "移开后 30s 内熄灭",
      "滴落物不引燃铺底层",
      "无持续火焰（按 GWFI 判据）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "材料/厚度",
        "灼热丝温度",
        "施加时间",
        "是否起燃",
        "余焰时间",
        "滴落引燃",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "温度已稳定",
      "力值正确",
      "铺底层已更换",
      "计时器准确",
      "通风安全"
    ],
    "notes": [
      "GWFI 是判定档，GWIT 是起燃温度",
      "材料厚度影响结果"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "needle-flame",
    "code": "AG-SOP-FR-002",
    "title": "针焰试验",
    "category": "fire",
    "categoryName": "防火",
    "standard": "IEC 60695-2-2 / GB/T 5169.5",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "模拟小火焰引燃后材料不持续燃烧、不蔓延。",
    "scope": "绝缘件、外壳、PCB 等部件。",
    "safety": [
      "明火操作，注意灭火器",
      "通风柜风速不能影响火焰"
    ],
    "environment": "标准实验室；通风柜内风速不能影响火焰；样品按正常使用方位固定；试验前完成火焰校准（100°C→700°C 约 23.5s±1.0s）。",
    "sample": [
      "规定尺寸/完整部件",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "针焰燃烧器",
        "spec": "丁烷/丙烷气源；喷管内径约 0.5mm；火焰总高 12mm±1mm；轴线与水平面约 45°；铜块校准 100°C→700°C 约 23.5s±1.0s",
        "cal": "每次量规确认"
      },
      {
        "name": "计时器",
        "spec": "0.1s 精度",
        "cal": "校准有效期内"
      },
      {
        "name": "铺底层",
        "spec": "白松木板（约 10mm 厚）+ 标准绢纸（12–30g/m²），置于样品下方约 200mm±5mm，每次更换",
        "cal": "每次更换"
      }
    ],
    "steps": [
      "确认火焰校准合格（100°C→700°C 约 23.5s±1.0s），用量规确认火焰总高 12mm±1mm",
      "燃烧器轴线与水平面约 45°，火焰尖端接触样品表面/边缘的指定施加点",
      "保持施加时间（常见 5/10/20/30s，由产品标准定）",
      "移开火焰并立即计时，记录余焰时间与余灼时间",
      "记录烧蚀长度、滴落物是否引燃铺底层",
      "更换样品（含新铺底层）重复"
    ],
    "acceptance": [
      "移开火焰后余焰/余灼在规定时间（常见 30s）内结束",
      "滴落物不引燃铺底层",
      "烧蚀长度不超限"
    ],
    "records": {
      "fields": [
        "样品编号",
        "材料",
        "火焰施加时间",
        "余焰时间",
        "余灼时间",
        "烧蚀长度",
        "滴落引燃",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "火焰校准合格（100°C→700°C 约 23.5s±1.0s）",
      "燃烧器与水平面约 45°，火焰尖端接触样品",
      "铺底层（绢纸+木板）已更换，距样品约 200mm±5mm",
      "通风不影响火焰"
    ],
    "notes": [
      "针焰是 IEC/EN 体系，UL 用 UL94+HWI/HAI 组合；喷口到样品距离以火焰尖端接触样品为准，不是固定毫米数"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "ball-pressure",
    "code": "AG-SOP-FR-003",
    "title": "球压试验",
    "category": "fire",
    "categoryName": "防火",
    "standard": "IEC 60695-10-2 / GB/T 5169.21",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证非金属材料在高温下不过度变形，防止带电件位移和间距减小。",
    "scope": "外壳、绝缘支撑件等非金属材料。",
    "safety": [
      "加热箱高温，注意烫伤"
    ],
    "environment": "加热箱温度按标准（常见 75°C / 125°C）。",
    "sample": [
      "厚度≥2.5mm 或叠加至该厚度",
      "表面平整"
    ],
    "equipment": [
      {
        "name": "球压装置",
        "spec": "5mm 钢球、约 20N 加载",
        "cal": "校准有效期内"
      },
      {
        "name": "加热箱",
        "spec": "温度均匀性满足标准",
        "cal": "校准有效期内"
      },
      {
        "name": "压痕测量工具",
        "spec": "读数精度 0.1mm",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "将钢球和加载装置置于样品表面",
      "放入设定温度的加热箱",
      "保持 1h",
      "取出冷却至室温",
      "测量压痕直径",
      "记录温度、压痕直径、结果"
    ],
    "acceptance": [
      "压痕直径常见 ≤2mm（以标准为准）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "材料",
        "试验温度",
        "加载力",
        "保持时间",
        "压痕直径",
        "限值",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "温度已稳定",
      "加载力正确",
      "保持时间准确",
      "测量工具校准有效"
    ],
    "notes": [
      "球压只测高温变形，不测燃烧"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "ul94",
    "code": "AG-SOP-FR-004",
    "title": "UL 94 垂直 / 水平燃烧试验",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 94（V-0/V-1/V-2/HB/5VA/5VB）",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "评价塑料材料在标准火焰下的燃烧、自熄和滴落行为。",
    "scope": "外壳、挡板、绝缘件等塑料材料。",
    "safety": [
      "明火操作，注意灭火器与通风"
    ],
    "environment": "预处理：23°C/50%RH 48h 一组；70°C 168h 一组（以 UL94 原文为准）。",
    "sample": [
      "常见 125mm × 13mm × 规定厚度（1.5mm/3.0mm）",
      "5V 另需板状样品"
    ],
    "equipment": [
      {
        "name": "UL94 燃烧箱",
        "spec": "符合 UL94 尺寸与通风",
        "cal": "定期确认"
      },
      {
        "name": "本生灯",
        "spec": "蓝色火焰约 20mm",
        "cal": "每次量规确认"
      },
      {
        "name": "样品夹具 / 计时器",
        "spec": "0.1s 精度",
        "cal": "校准有效期内"
      },
      {
        "name": "脱脂棉",
        "spec": "滴落判定用",
        "cal": "每次更换"
      }
    ],
    "steps": [
      "按厚度和预处理条件准备两组样品",
      "垂直燃烧：火焰施加 10s，移开，记录余焰；再施加第二次 10s",
      "记录每次余焰、总余焰、滴落是否引燃棉花",
      "水平燃烧：按标准测燃烧速率",
      "5V 试验：每次 5s、共 5 次，观察烧穿",
      "按 UL94 表判定等级"
    ],
    "acceptance": [
      "V-0：每次余焰≤10s，总余焰≤50s，无引燃棉花滴落",
      "V-1：每次≤30s，总≤250s，无引燃棉花",
      "V-2：同 V-1 但允许滴落引燃",
      "5VA 不烧穿；5VB 允许烧穿但自熄"
    ],
    "records": {
      "fields": [
        "样品编号",
        "材料/厚度",
        "预处理",
        "试验方式",
        "每次余焰",
        "总余焰",
        "滴落引燃",
        "烧穿",
        "等级",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "两组预处理完成",
      "火焰高度 20mm",
      "棉花位置正确",
      "计时器校准",
      "等级判定与厚度对应"
    ],
    "notes": [
      "UL94 等级与厚度强相关",
      "V-0 不等于灼热丝通过"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "ip",
    "code": "AG-SOP-EN-001",
    "title": "IP 防尘 / 防水试验",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60529 / GB/T 4208",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证外壳对固体异物和水的防护能力。",
    "scope": "按产品 IP 代码执行对应防尘和防水试验。",
    "safety": [
      "浸水/喷水注意电气安全",
      "样品可能带电，试验前确认断电"
    ],
    "environment": "防尘：粉尘箱 8h + 负压；防水：按代码使用滴水/喷水/浸水装置。",
    "sample": [
      "最终成品状态",
      "开孔、密封、透气阀按量产状态"
    ],
    "equipment": [
      {
        "name": "防尘箱（粉尘箱）",
        "spec": "带负压接口",
        "cal": "定期确认"
      },
      {
        "name": "滴水 / 淋水 / 喷水装置",
        "spec": "喷嘴、流量计、距离可调",
        "cal": "校准有效期内"
      },
      {
        "name": "浸水箱",
        "spec": "深度可调",
        "cal": "定期确认"
      },
      {
        "name": "计时器",
        "spec": "0.1s 精度",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "确认 IP 代码与对应试验条件",
      "防尘：样品放入粉尘箱，按标准施加负压并保持 8h",
      "防水：按代码执行滴水/喷水/强力喷水或浸水，控制水量、距离、时间",
      "试验后擦干外壳，检查内部有无粉尘/水进入",
      "按需进行耐压、泄漏、功能复测"
    ],
    "acceptance": [
      "IP5X：少量粉尘进入但不影响运行；IP6X：无粉尘进入",
      "防水：无有害进水，绝缘与功能正常"
    ],
    "records": {
      "fields": [
        "样品编号",
        "IP 代码",
        "试验项目",
        "试验条件",
        "持续时间",
        "检查结果",
        "复测结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "IP 代码正确",
      "样品为最终状态",
      "水量/距离/时间正确",
      "试验后内部检查",
      "安规复测已做"
    ],
    "notes": [
      "IPX7 通过不代表 IPX6 通过",
      "IP68 必须写明深度和时间"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "ik",
    "code": "AG-SOP-EN-002",
    "title": "IK 冲击试验",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 62262 / IEC 60068-2-75",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证外壳抵抗外部机械冲击的能力。",
    "scope": "外壳、透明件、接缝、开孔附近等薄弱位置。",
    "safety": [
      "冲击装置有反弹风险，注意站位"
    ],
    "environment": "按适用产品标准规定的环境与安装条件进行，记录夹具及支撑状态。",
    "sample": [
      "最终成品外壳",
      "样品数量与受试表面按产品标准及试验计划确定。"
    ],
    "equipment": [
      {
        "name": "弹簧冲击锤",
        "spec": "适用能量范围以装置校准与试验方法为准",
        "cal": "校准有效期内"
      },
      {
        "name": "摆锤冲击试验机",
        "spec": "适用能量范围以装置校准与试验方法为准",
        "cal": "校准有效期内"
      },
      {
        "name": "冲击点标记工具",
        "spec": "标记最薄弱点",
        "cal": "—"
      }
    ],
    "steps": [
      "确定 IK 代码与冲击能量",
      "选择最薄弱位置（透明件、接缝、开孔附近）",
      "按适用标准规定的次数、位置及方向施加冲击，逐点记录",
      "检查外壳、带电部件外露、间距变化",
      "复测 IP 或绝缘（按产品标准）"
    ],
    "acceptance": [
      "带电部件不外露",
      "绝缘相关距离满足适用产品要求",
      "如要求保持 IP 等级或功能，按相应要求复核"
    ],
    "records": {
      "fields": [
        "样品编号",
        "IK 代码",
        "冲击能量",
        "冲击点",
        "次数",
        "外观结果",
        "复测结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "冲击能量正确",
      "受试表面和冲击位置符合规定",
      "次数正确",
      "已完成规定的试验后检查"
    ],
    "notes": [
      "IK 与 IP 独立，高 IP 不代表高 IK"
    ],
    "industries": [
      "lighting",
      "machinery",
      "consumer",
      "outdoor"
    ]
  },
  {
    "id": "surge",
    "code": "AG-SOP-EMC-001",
    "title": "浪涌抗扰度测试",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-5 / GB/T 17626.5",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证设备在雷击/电网浪涌下性能不降级或能自恢复。",
    "scope": "电源口、通信口、信号口等。",
    "safety": [
      "浪涌发生器输出高能量，注意人身安全",
      "接地与等电位连接可靠"
    ],
    "environment": "标准实验室；EUT 按标准配置接地。",
    "sample": [
      "完整成品",
      "按标准连接负载和通信线"
    ],
    "equipment": [
      {
        "name": "浪涌发生器",
        "spec": "1.2/50μs–8/20μs 组合波，电压覆盖标准等级",
        "cal": "校准有效期内"
      },
      {
        "name": "耦合 / 去耦网络（CDN）",
        "spec": "按端口类型选择",
        "cal": "校准有效期内"
      },
      {
        "name": "示波器 / 差分探头",
        "spec": "监测波形",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "确定端口与试验等级（如 0.5/1/2kV）",
      "按标准连接 CDN 与 EUT",
      "选择线-线或线-地耦合方式",
      "施加正负极性浪涌，每极性至少 5 次（按标准）",
      "观察功能与性能判据",
      "记录结果"
    ],
    "acceptance": [
      "按标准性能判据 A/B/C（功能正常/自恢复/可重启等）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "端口",
        "试验等级",
        "耦合方式",
        "极性",
        "次数",
        "现象",
        "判据",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "发生器校准有效",
      "CDN 正确",
      "接地可靠",
      "极性/次数完整",
      "判据正确"
    ],
    "notes": [
      "通信口也要测",
      "防护器件要按能量选型"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "esd",
    "code": "AG-SOP-EMC-002",
    "title": "静电放电抗扰度测试（ESD）",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-2 / GB/T 17626.2",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证设备对接触和空气放电的耐受能力。",
    "scope": "可触及表面、连接器、缝隙、接地参考板耦合。",
    "safety": [
      "放电电压高，注意绝缘与安全距离"
    ],
    "environment": "标准大气；湿度影响放电结果，需记录。",
    "sample": [
      "完整成品",
      "按标准接地和布置"
    ],
    "equipment": [
      {
        "name": "ESD 模拟器",
        "spec": "接触/空气放电，电压覆盖 ±2/4/8/15kV 等",
        "cal": "校准有效期内"
      },
      {
        "name": "接地参考板",
        "spec": "按标准尺寸",
        "cal": "—"
      },
      {
        "name": "放电枪头",
        "spec": "尖头/圆头按标准",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "设置试验等级与极性",
      "接触放电：枪头垂直接触可触及金属并放电",
      "空气放电：枪头靠近缝隙/塑料表面放电",
      "对耦合板进行间接放电",
      "观察性能判据 A/B/C",
      "记录每点结果"
    ],
    "acceptance": [
      "按标准性能判据 A/B/C"
    ],
    "records": {
      "fields": [
        "样品编号",
        "放电点",
        "放电方式",
        "电压",
        "极性",
        "次数",
        "现象",
        "判据",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "模拟器校准有效",
      "湿度已记录",
      "放电点覆盖可触及面",
      "耦合板正确",
      "判据正确"
    ],
    "notes": [
      "空气放电与湿度相关",
      "塑料表面也要测"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "battery-short",
    "code": "AG-SOP-BT-001",
    "title": "电池外部短路测试",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133 / GB 31241",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "验证电池在外部短路时不起火、不爆炸、不泄漏。",
    "scope": "电芯、电池包。",
    "safety": [
      "短路电流大、温度高，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套",
      "旁边备灭火器"
    ],
    "environment": "按标准温度（如 20±5°C 或 55±5°C）；防爆箱通风。",
    "sample": [
      "按标准数量（常见 5 个）",
      "充电至标准规定状态"
    ],
    "equipment": [
      {
        "name": "短路测试装置",
        "spec": "低阻铜排/大电流开关，总电阻≤标准值（常见 0.1Ω 量级）",
        "cal": "校准有效期内"
      },
      {
        "name": "防爆箱",
        "spec": "带泄压和观察窗",
        "cal": "定期检查"
      },
      {
        "name": "温度/电压记录仪",
        "spec": "多通道、高速采样",
        "cal": "校准有效期内"
      },
      {
        "name": "热电偶",
        "spec": "贴在电池表面",
        "cal": "每次检查"
      }
    ],
    "steps": [
      "将电池放入防爆箱并贴热电偶",
      "连接电压/温度记录",
      "按标准用低阻回路短路电池正负极",
      "保持至温度回落或按标准时间",
      "记录最高温度、电压变化、外观",
      "检查是否起火、爆炸、泄漏"
    ],
    "acceptance": [
      "不起火、不爆炸、不泄漏",
      "外壳温度不超标准限值",
      "试验后电压满足标准要求"
    ],
    "records": {
      "fields": [
        "样品编号",
        "电池型号",
        "初始电压",
        "短路电阻",
        "环境温度",
        "最高温度",
        "持续时间",
        "外观",
        "电压变化",
        "结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "防爆箱可用",
      "短路电阻符合标准",
      "热电偶位置正确",
      "灭火器就位",
      "记录仪正常"
    ],
    "notes": [
      "电池需先按标准充放电预处理",
      "高温短路更严苛"
    ],
    "industries": [
      "battery",
      "consumer",
      "tools",
      "automotive"
    ],
  },
  {
    "id": "residual-voltage",
    "code": "EL-007",
    "title": "残余电压 / 插头放电",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 62368-1、IEC 60335-1 相关条款",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行残余电压 / 插头放电，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行残余电压 / 插头放电的产品或样品。",
    "safety": [
      "高压/大电流风险，按设备安全规程操作",
      "试验后必须放电"
    ],
    "environment": "断电后立即测量",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "示波器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "高压差分探头",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "峰值电压表",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "拔出插头或断开电源瞬间开始计时",
      "测插脚间电压"
    ],
    "acceptance": [
      "按标准规定时间（常见 1s）后电压或存储能量不超限"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "protective-impedance",
    "code": "EL-008",
    "title": "保护阻抗 / 限流元件",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 62368-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行保护阻抗 / 限流元件，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行保护阻抗 / 限流元件的产品或样品。",
    "safety": [
      "高压/大电流风险，按设备安全规程操作",
      "试验后必须放电"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "LCR 表",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "耐压测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "可调负载",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "测量元件阻抗、耐压与故障电流"
    ],
    "acceptance": [
      "单一故障后仍满足可触及能量/电压限值"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "insulation-coating",
    "code": "EL-009",
    "title": "绝缘涂层验证",
    "category": "electrical",
    "categoryName": "电气安全",
    "standard": "IEC 60664-3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行绝缘涂层验证，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行绝缘涂层验证的产品或样品。",
    "safety": [
      "高压/大电流风险，按设备安全规程操作",
      "试验后必须放电"
    ],
    "environment": "按涂层试验要求",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "涂层厚度仪（涡流/磁性）",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "耐压测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "测厚度、做划格附着力和涂层耐压"
    ],
    "acceptance": [
      "厚度与耐压满足 IEC 60664-3 要求"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "ul94-5v",
    "code": "FR-005",
    "title": "5VA / 5VB 燃烧",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 94",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行5VA / 5VB 燃烧，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行5VA / 5VB 燃烧的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "同 UL 94 预处理",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "UL94 燃烧箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "本生灯",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "棒/板夹具",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "火焰每次施加",
      "5s、共",
      "5",
      "次",
      "观察烧穿与余焰"
    ],
    "acceptance": [
      "5VA 不烧穿",
      "5VB 允许烧穿但规定时间内自熄，滴落不引燃"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "hwi",
    "code": "FR-006",
    "title": "HWI 热丝引燃",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 746A",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行HWI 热丝引燃，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行HWI 热丝引燃的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "热丝引燃试验仪（镍铬丝绕制",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "电流控制）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "镍铬丝缠绕样品并通电",
      "电流递增",
      "记录引燃时间"
    ],
    "acceptance": [
      "按引燃时间/电流划分等级（HWI 0–4 等）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "hai",
    "code": "FR-007",
    "title": "HAI 高电流电弧引燃",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 746A",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行HAI 高电流电弧引燃，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行HAI 高电流电弧引燃的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "高电流电弧引燃试验仪（可调电流",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "电极）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "电极间重复拉弧",
      "记录引燃所需电弧次数"
    ],
    "acceptance": [
      "按次数划分等级（HAI 0–4 等）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "cti-test",
    "code": "FR-008",
    "title": "CTI / PTI 漏电起痕",
    "category": "fire",
    "categoryName": "防火",
    "standard": "IEC 60112 / GB/T 4207",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行CTI / PTI 漏电起痕，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行CTI / PTI 漏电起痕的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "漏电起痕试验仪（滴液系统",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "可调电压",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "电极）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "电极间滴氯化铵溶液并逐步升压",
      "记录",
      "50",
      "滴内是否起痕"
    ],
    "acceptance": [
      "CTI 值分级：Ⅰ ≥600、Ⅱ 400–600、Ⅲa 175–400、Ⅲb 100–175"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "rti",
    "code": "FR-009",
    "title": "RTI 长期热老化",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 746B",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行RTI 长期热老化，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行RTI 长期热老化的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "按材料 RTI 温度长期老化",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "老化烘箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "拉伸/冲击试验机（性能保留验证）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "在设定温度老化多个周期",
      "测机械/电气性能保留"
    ],
    "acceptance": [
      "性能保留达到 UL 746B 要求，得到 RTI 等级"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "wire-flame",
    "code": "FR-010",
    "title": "线材 VW-1 / FT1",
    "category": "fire",
    "categoryName": "防火",
    "standard": "UL 1581、UL 2556",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行线材 VW-1 / FT1，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行线材 VW-1 / FT1的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "按线材标准预处理",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "线材燃烧试验箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "本生灯",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "计时器",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "火焰按标准施加多次（VW-1",
      "常见",
      "5",
      "次、每次",
      "15s）",
      "观察余焰/余灼"
    ],
    "acceptance": [
      "余焰/余灼时间与棉纸引燃符合 UL 1581 判据"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "gwit",
    "code": "FR-011",
    "title": "灼热丝起燃温度（GWIT）",
    "category": "fire",
    "categoryName": "防火",
    "standard": "IEC 60695-2-12",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行灼热丝起燃温度（GWIT），验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行灼热丝起燃温度（GWIT）的产品或样品。",
    "safety": [
      "明火/高温风险，准备灭火器",
      "通风柜内操作，周围不得放可燃物"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "灼热丝试验仪（可调温度）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "逐步升高灼热丝温度",
      "观察样品是否起燃"
    ],
    "acceptance": [
      "记录起燃温度，产品标准按 GWIT 档要求"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "cold",
    "code": "EN-003",
    "title": "低温试验",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行低温试验，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行低温试验的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "常见 -20°C / -40°C",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "低温试验箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "降温至目标并稳定",
      "保持",
      "2h/16h",
      "量级",
      "恢复后检查"
    ],
    "acceptance": [
      "无开裂、密封正常，功能与绝缘复测通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "dry-heat",
    "code": "EN-004",
    "title": "高温试验",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-2",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行高温试验，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行高温试验的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "常见 +55°C / +70°C / +85°C",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "高温试验箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "升温稳定后保持",
      "2h/16h",
      "量级",
      "恢复后检查"
    ],
    "acceptance": [
      "无变形、无滴落，温升/耐压复测通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "temp-cycling",
    "code": "EN-005",
    "title": "温度循环 / 温度冲击",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-14",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行温度循环 / 温度冲击，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行温度循环 / 温度冲击的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "-40°C ↔ +85°C 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "温度冲击箱（两箱式）或程序温循箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按标准循环次数与转换时间执行",
      "结束后恢复"
    ],
    "acceptance": [
      "无裂纹、无焊点失效，功能与绝缘通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "damp-heat-steady",
    "code": "EN-006",
    "title": "稳态湿热",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-78",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行稳态湿热，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行稳态湿热的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "40°C / 93%RH 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "恒温恒湿箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "箱内稳定后放入样品",
      "保持",
      "4/10/21/56",
      "天量级"
    ],
    "acceptance": [
      "恢复后耐压、泄漏、爬电检查通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "medical",
      "machinery",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "damp-heat-cyclic",
    "code": "EN-007",
    "title": "交变湿热",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-30",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行交变湿热，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行交变湿热的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "25°C ↔ 55°C / 95%RH 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "可程序恒温恒湿箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "执行",
      "24h",
      "循环",
      "含升温加湿、高温高湿、降温阶段"
    ],
    "acceptance": [
      "恢复后耐压、泄漏、接地复测通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "automotive",
      "consumer",
      "outdoor"
    ],
  },
  {
    "id": "vibration-sine",
    "code": "EN-008",
    "title": "正弦振动",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-6",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行正弦振动，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行正弦振动的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "标准实验室；3 轴",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "电动振动台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "正弦控制器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "加速度计",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按频率范围、振幅/加速度和扫频速率施加",
      "3",
      "轴分别执行"
    ],
    "acceptance": [
      "无松动、无共振损坏，绝缘间距未改变"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "vibration-random",
    "code": "EN-009",
    "title": "随机振动",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-64",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行随机振动，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行随机振动的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "按 ASD 谱型",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "随机振动控制系统",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "振动台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "加速度计",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按",
      "ASD",
      "谱型与时长（如",
      "30min/轴）施加"
    ],
    "acceptance": [
      "结构与功能完好，连接器/焊点未失效"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "battery",
      "automotive",
      "machinery",
      "consumer",
      "telecom"
    ],
  },
  {
    "id": "shock",
    "code": "EN-010",
    "title": "机械冲击",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-27",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行机械冲击，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行机械冲击的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "50g/11ms 或 100g/6ms 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "冲击试验台（半正弦波）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "3",
      "轴",
      "6",
      "向、每向",
      "3",
      "次",
      "记录冲击波形"
    ],
    "acceptance": [
      "外壳无开裂，带电部件不外露"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "drop",
    "code": "EN-011",
    "title": "自由跌落",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-31",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行自由跌落，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行自由跌落的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "按产品高度要求",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "跌落试验台（可调高度",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "释放机构）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按面、边、角顺序从规定高度跌落"
    ],
    "acceptance": [
      "无危险外露，绝缘与功能正常"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "salt-mist",
    "code": "EN-012",
    "title": "盐雾",
    "category": "environment",
    "categoryName": "环境",
    "standard": "IEC 60068-2-11 / 2-52",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "评估样品在规定盐雾环境下的腐蚀表现及相关性能变化。",
    "scope": "适用于产品规范或试验计划要求进行盐雾试验的样品。",
    "safety": [
      "按实验室规程操作设备，注意盐溶液和压缩空气相关风险。",
      "开箱前按设备规程停止喷雾并采取适当防护。"
    ],
    "environment": "根据选定方法及试验计划设置温度、溶液条件、喷雾收集率和持续时间。",
    "sample": [
      "完整成品或标准规定样品",
      "记录样品数量、表面状态与放置方向。"
    ],
    "equipment": [
      {
        "name": "盐雾试验箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "确认设备状态和溶液条件，记录试验前样品状态，再按选定方法执行规定的暴露程序。",
      "按适用方法进行恢复、必要的清洗与检查，记录腐蚀位置和程度。"
    ],
    "acceptance": [
      "按产品规范或试验计划判定腐蚀与功能变化；如要求，完成相关安全性能复测。"
    ],
    "records": {
      "fields": [
        "样品编号",
        "方法与严酷等级",
        "暴露时间与环境记录",
        "腐蚀观察与判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "lighting",
      "battery",
      "automotive",
      "machinery",
      "consumer",
      "outdoor"
    ],
  },
  {
    "id": "endurance",
    "code": "EN-013",
    "title": "老化 / 耐久",
    "category": "environment",
    "categoryName": "环境",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行老化 / 耐久，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行老化 / 耐久的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "按产品标准循环",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "负载台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "耐久试验机（电机/开关/线材弯折机）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按循环次数、负载、时间连续运行并定期检查"
    ],
    "acceptance": [
      "功能正常，绝缘/接地复测通过"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "temperature-operation",
    "code": "EN-014",
    "title": "高低温工作",
    "category": "environment",
    "categoryName": "环境",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行高低温工作，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行高低温工作的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "按产品上下限温度",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "高低温试验箱 + 负载/测量装置",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "样品在目标温度稳定后带载运行"
    ],
    "acceptance": [
      "功能正常，保护动作正确，温升不超限"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "post-env-safety",
    "code": "EN-015",
    "title": "振动/冲击后安规复测",
    "category": "environment",
    "categoryName": "环境",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行振动/冲击后安规复测，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行振动/冲击后安规复测的产品或样品。",
    "safety": [
      "设备运行有机械/温度风险，注意防护",
      "样品固定可靠，防止飞溅"
    ],
    "environment": "环境试验后进行",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "耐压测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "泄漏电流测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "接地电阻测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "环境试验结束后按顺序做外观、功能、绝缘、接地复测"
    ],
    "acceptance": [
      "所有安全指标仍满足标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "conducted-emission",
    "code": "EMC-003",
    "title": "传导发射",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "CISPR 32 / EN 55032、CISPR 14-1",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行传导发射，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行传导发射的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "屏蔽室；150kHz–30MHz",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "EMI 接收机",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "LISN 人工电源网络",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "屏蔽室",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "通过",
      "LISN",
      "给",
      "EUT",
      "供电",
      "接收机测骚扰电压",
      "峰值/准峰值/平均值"
    ],
    "acceptance": [
      "低于标准限值并留余量"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "radiated-emission",
    "code": "EMC-004",
    "title": "辐射发射",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "CISPR 32 / EN 55032",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行辐射发射，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行辐射发射的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "30MHz–1GHz 以上",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "电波暗室/开阔场",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "天线",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "EMI 接收机",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "转台",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "天线在",
      "1–4m",
      "扫描",
      "EUT",
      "转台",
      "360°",
      "记录最大发射"
    ],
    "acceptance": [
      "低于标准限值并留余量"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "harmonic-flicker",
    "code": "EMC-005",
    "title": "谐波 / 闪烁",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-3-2 / -3-3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行谐波 / 闪烁，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行谐波 / 闪烁的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "按产品额定条件",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "谐波/闪烁分析仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "纯净电源",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "在额定条件下测谐波电流与闪烁参数"
    ],
    "acceptance": [
      "符合对应设备类别限值"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "eft",
    "code": "EMC-006",
    "title": "EFT / 电快速瞬变",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-4",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行EFT / 电快速瞬变，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行EFT / 电快速瞬变的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "±0.5kV–±4kV 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "EFT/B 发生器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "耦合夹",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "CDN",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "对电源/信号口施加快速瞬变脉冲群",
      "正负极性"
    ],
    "acceptance": [
      "性能判据 A/B/C 按产品标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "power-frequency-field",
    "code": "EMC-007",
    "title": "工频磁场",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-8",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行工频磁场，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行工频磁场的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "50Hz 工频",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "磁场线圈",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "电流源",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "线圈产生规定场强并施加于",
      "EUT",
      "三轴"
    ],
    "acceptance": [
      "性能判据 A/B/C 按产品标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "dips",
    "code": "EMC-008",
    "title": "电压暂降 / 短时中断",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-11",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行电压暂降 / 短时中断，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行电压暂降 / 短时中断的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "按标准百分比和时间",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "电压暂降发生器",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按标准组合施加暂降/中断并观察功能"
    ],
    "acceptance": [
      "性能判据 A/B/C 按产品标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "radiated-immunity",
    "code": "EMC-009",
    "title": "射频辐射抗扰",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行射频辐射抗扰，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行射频辐射抗扰的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "80MHz–6GHz 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "电波暗室",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "信号源",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "功率放大器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "天线",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "场强探头",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按等级场强（如",
      "3/10V/m）对",
      "EUT",
      "扫频施加"
    ],
    "acceptance": [
      "性能判据 A/B/C 按产品标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "conducted-immunity",
    "code": "EMC-010",
    "title": "射频传导抗扰",
    "category": "emc",
    "categoryName": "EMC",
    "standard": "IEC 61000-4-6",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行射频传导抗扰，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行射频传导抗扰的产品或样品。",
    "safety": [
      "高能量脉冲风险，注意人身与设备安全",
      "接地与等电位连接可靠"
    ],
    "environment": "150kHz–230MHz 量级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "信号源",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "功率放大器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "CDN",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "注入探头",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "通过",
      "CDN",
      "向线缆注入射频干扰并扫频"
    ],
    "acceptance": [
      "性能判据 A/B/C 按产品标准"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "charge-discharge",
    "code": "BT-002",
    "title": "过充 / 过放",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、GB 31241",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行过充 / 过放，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行过充 / 过放的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准倍率与温度",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "电池充放电测试仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "恒温箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按标准倍率充电至保护或截止",
      "记录电压/温度"
    ],
    "acceptance": [
      "不起火、不爆炸、不泄漏",
      "保护动作正常"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "high-temp-battery",
    "code": "BT-003",
    "title": "过温",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、GB 31241",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行过温，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行过温的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准温度点",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "恒温箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "热电偶",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "将电池置于标准高温并保持",
      "观察是否热失控"
    ],
    "acceptance": [
      "不起火、不爆炸"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "battery-drop",
    "code": "BT-004",
    "title": "电池跌落",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、GB 31241",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行电池跌落，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行电池跌落的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准高度",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "跌落台",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "按标准高度和方向跌落"
    ],
    "acceptance": [
      "不起火、不爆炸、不泄漏"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "crush",
    "code": "BT-005",
    "title": "挤压",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、GB 31241",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行挤压，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行挤压的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准力与速度",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "挤压试验机（液压/伺服",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "力控）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "以标准力/速度挤压电池",
      "保持规定时间"
    ],
    "acceptance": [
      "不起火、不爆炸"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "thermal-shock-battery",
    "code": "BT-006",
    "title": "热冲击",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、UN 38.3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行热冲击，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行热冲击的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准温度循环",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "温度冲击箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "高低温度快速循环多次"
    ],
    "acceptance": [
      "不起火、不爆炸、不泄漏"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "impact-puncture",
    "code": "BT-007",
    "title": "撞击 / 针刺",
    "category": "battery",
    "categoryName": "电池",
    "standard": "IEC 62133、UN 38.3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行撞击 / 针刺，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行撞击 / 针刺的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "重锤冲击装置 / 针刺机（钢针",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "速度控制）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "重锤冲击或钢针刺穿电池",
      "观察热失控"
    ],
    "acceptance": [
      "不起火、不爆炸"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "forced-discharge",
    "code": "BT-008",
    "title": "强制放电",
    "category": "battery",
    "categoryName": "电池",
    "standard": "UN 38.3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行强制放电，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行强制放电的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "按标准",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "强制放电测试装置（可调负载）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "串联电源强制放电规定时间"
    ],
    "acceptance": [
      "不起火、不爆炸"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "thermal-runaway",
    "code": "BT-009",
    "title": "热失控扩散",
    "category": "battery",
    "categoryName": "电池",
    "standard": "UL 9540A、GB/T 36276",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行热失控扩散，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行热失控扩散的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "整包/整柜级",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "加热片/针刺触发",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "热电偶阵列",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "气体分析",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "高速摄像",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "触发单颗电芯热失控",
      "记录温度传播与气体"
    ],
    "acceptance": [
      "不扩散到相邻模组/柜体，泄压正常"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "battery"
    ],
  },
  {
    "id": "un383",
    "code": "BT-010",
    "title": "UN 38.3 全套",
    "category": "battery",
    "categoryName": "电池",
    "standard": "UN 38.3",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行UN 38.3 全套，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行UN 38.3 全套的产品或样品。",
    "safety": [
      "电池试验可能起火爆炸，必须在防爆箱内进行",
      "佩戴防护面罩和耐热手套，旁边备灭火器"
    ],
    "environment": "8 项试验",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "低气压箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "温度冲击箱",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "振动台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "冲击台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "短路装置",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "撞击机",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "充放电设备",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "依次执行高度模拟、热冲击、振动、冲击、外部短路、撞击、过充、强制放电"
    ],
    "acceptance": [
      "每项质量损失与电压满足 UN 38.3 判据"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ],
  },
  {
    "id": "photobiological",
    "code": "OT-001",
    "title": "光生物安全",
    "category": "other",
    "categoryName": "其它",
    "standard": "IEC 62471 / GB/T 20145",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行光生物安全，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行光生物安全的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "暗室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "光谱辐射计",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "积分球",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "测角台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "辐照度探头",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "测量辐亮度/辐照度并按波长加权评估"
    ],
    "acceptance": [
      "分为 RG0–RG3，按产品适用等级"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "sar",
    "code": "OT-002",
    "title": "SAR 射频暴露",
    "category": "other",
    "categoryName": "其它",
    "standard": "IEC 62209 / EN 50566",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行SAR 射频暴露，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行SAR 射频暴露的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "按频段与距离",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "SAR 测量系统（人体模型",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "机械臂",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "电场探头）",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "在人体模型中测量电场并按",
      "1g/10g",
      "平均计算",
      "SAR"
    ],
    "acceptance": [
      "常见限值：10g 平均 ≤2.0 W/kg，1g 平均 ≤1.6 W/kg（按市场）"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "mechanical-strength",
    "code": "OT-003",
    "title": "机械强度（推力/拉力）",
    "category": "other",
    "categoryName": "其它",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行机械强度（推力/拉力），验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行机械强度（推力/拉力）的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "标准实验室",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "推拉力计",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "压力试验机",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "对可触及面板/部件施加标准力值"
    ],
    "acceptance": [
      "无危险变形、无带电外露"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "stability",
    "code": "OT-004",
    "title": "稳定性 / 倾倒",
    "category": "other",
    "categoryName": "其它",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行稳定性 / 倾倒，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行稳定性 / 倾倒的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "按标准使用状态",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "倾斜台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "砝码",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "倾斜或施加水平力",
      "观察是否倾倒"
    ],
    "acceptance": [
      "在规定角度/力下不倾倒"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "noise",
    "code": "OT-005",
    "title": "噪声",
    "category": "other",
    "categoryName": "其它",
    "standard": "产品标准规定",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行噪声，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行噪声的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "按标准距离",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "声级计",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "消声室",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "在标准距离和负载下测声压级"
    ],
    "acceptance": [
      "不超产品限值"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "functional-safety",
    "code": "OT-006",
    "title": "功能安全验证",
    "category": "other",
    "categoryName": "其它",
    "standard": "ISO 13849、IEC 62061",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行功能安全验证，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行功能安全验证的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "按安全功能",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "安全继电器/PLC 测试台",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "故障注入装置",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "逻辑分析仪",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "注入断线、短路、传感器失效等故障",
      "验证安全回路"
    ],
    "acceptance": [
      "PL/SIL 达到设计等级，复位逻辑安全"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  },
  {
    "id": "cybersecurity",
    "code": "OT-007",
    "title": "网络安全",
    "category": "other",
    "categoryName": "其它",
    "standard": "RED 附件、ETSI EN 303 645",
    "version": "1.0",
    "date": "2026-08-11",
    "purpose": "按标准执行网络安全，验证产品在对应条件下满足安全/性能要求。",
    "scope": "适用于需要执行网络安全的产品或样品。",
    "safety": [
      "按设备安全规程操作",
      "注意样品与人员防护"
    ],
    "environment": "实验室网络",
    "sample": [
      "完整成品或标准规定样品",
      "数量按标准"
    ],
    "equipment": [
      {
        "name": "网络抓包工具",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "漏洞扫描器",
        "spec": "按标准",
        "cal": "校准有效期内"
      },
      {
        "name": "固件分析环境",
        "spec": "按标准",
        "cal": "校准有效期内"
      }
    ],
    "steps": [
      "对设备网络接口做抓包、漏洞扫描与固件分析"
    ],
    "acceptance": [
      "无高危漏洞，默认口令与更新机制符合要求"
    ],
    "records": {
      "fields": [
        "样品编号",
        "试验条件",
        "测量数据",
        "判定结果",
        "试验员",
        "日期"
      ]
    },
    "checklist": [
      "设备校准有效",
      "试验条件符合标准",
      "样品状态正确",
      "数据已记录",
      "结果已判定"
    ],
    "notes": [
      "正式测试以标准原文为准",
      "设备需在校准有效期内",
      "记录表与检查表需归档"
    ],
    "industries": [
      "appliance",
      "lighting",
      "power",
      "battery",
      "automotive",
      "medical",
      "machinery",
      "tools",
      "consumer",
      "outdoor",
      "telecom"
    ]
  }
];
