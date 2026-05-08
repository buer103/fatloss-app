const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Hermes Agent";
pres.title = "减脂健身App · 补充界面设计";

// ═══════ HELPERS ═══════
function phoneFrame(s, x, y, pw, ph, bg, border) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.03, y: y + 0.03, w: pw, h: ph, fill: { color: "000000", transparency: 88 }, rectRadius: 0.18 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: pw, h: ph, fill: { color: bg }, rectRadius: 0.18, line: { color: border, width: 1 } });
}
function phoneStatus(s, x, y, w, c) {
  s.addText("9:41", { x: x + 0.16, y: y + 0.05, w: 0.8, h: 0.15, fontSize: 5.5, fontFace: "Arial", bold: true, color: c, margin: 0 });
}
function phoneTab(s, x, y, w, ph, tabs, active, accent, tc, mc, bc) {
  const ty = y + ph - 0.38;
  s.addShape(pres.shapes.LINE, { x: x + 0.12, y: ty, w: w - 0.24, h: 0, line: { color: bc, width: 0.5 } });
  const tw = (w - 0.24) / tabs.length;
  tabs.forEach((t, i) => {
    s.addText(t, { x: x + 0.12 + i * tw, y: ty + 0.02, w: tw, h: 0.28, fontSize: 5, fontFace: "Arial", color: i === active ? accent : mc, align: "center", valign: "top", margin: 0 });
  });
}

const C = { bg: "F8F9FB", card: "FFFFFF", text: "1A1A2E", mute: "999999", accent: "4A90D9", border: "E8ECF1", icon: "F0F4F8", btn1: "1A1A2E", btn2: "E8ECF1" };

// ═══════════════════════════════════════════
// SLIDE 1: Onboarding Step 1 — 身体数据
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: "F0F4F8" };
  s.addText("Onboarding · Step 1/3", { x: 0.4, y: 0.15, w: 5, h: 0.3, fontSize: 14, fontFace: "Arial", bold: true, color: C.accent, margin: 0 });
  s.addText("身体数据录入 — 这是所有计算的基础", { x: 0.4, y: 0.45, w: 5, h: 0.2, fontSize: 9, fontFace: "Arial", color: "777777", margin: 0 });

  // Phone 1: step 1
  const px = 0.6, py = 0.9, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);
  s.addText("帮你定一个现实的目标 ✨", { x: px + 0.14, y: py + 0.32, w: pw - 0.28, h: 0.22, fontSize: 9, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("先了解一些基本信息", { x: px + 0.14, y: py + 0.55, w: pw - 0.28, h: 0.14, fontSize: 6, fontFace: "Arial", color: C.mute, margin: 0 });

  // Progress dots
  [0, 1, 2].forEach(i => {
    s.addShape(pres.shapes.OVAL, { x: px + pw / 2 - 0.22 + i * 0.22, y: py + 0.78, w: 0.06, h: 0.06, fill: { color: i === 0 ? C.accent : "DDDDDD" } });
  });

  // Form fields
  const fields = [
    { label: "身高", val: "172", unit: "cm" },
    { label: "体重", val: "82", unit: "kg" },
    { label: "年龄", val: "28", unit: "岁" },
  ];
  let fy = py + 1.05;
  fields.forEach(f => {
    s.addText(f.label, { x: px + 0.14, y: fy, w: 0.6, h: 0.3, fontSize: 8, fontFace: "Arial", bold: true, color: C.text, valign: "middle", margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.7, y: fy + 0.02, w: pw - 1.2, h: 0.26, fill: { color: "FFFFFF" }, rectRadius: 0.04, line: { color: C.border, width: 0.5 } });
    s.addText(f.val, { x: px + 0.8, y: fy + 0.02, w: pw - 1.6, h: 0.26, fontSize: 10, fontFace: "Arial", bold: true, color: C.text, valign: "middle", margin: 0 });
    s.addText(f.unit, { x: px + pw - 0.48, y: fy + 0.02, w: 0.3, h: 0.26, fontSize: 6, fontFace: "Arial", color: C.mute, align: "right", valign: "middle", margin: 0 });
    fy += 0.38;
  });

  // Gender
  s.addText("性别", { x: px + 0.14, y: fy, w: 0.6, h: 0.25, fontSize: 8, fontFace: "Arial", bold: true, color: C.text, valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.7, y: fy + 0.02, w: 0.7, h: 0.22, fill: { color: C.btn1 }, rectRadius: 0.11 });
  s.addText("男", { x: px + 0.7, y: fy + 0.02, w: 0.7, h: 0.22, fontSize: 7, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 1.5, y: fy + 0.02, w: 0.7, h: 0.22, fill: { color: C.btn2 }, rectRadius: 0.11 });
  s.addText("女", { x: px + 1.5, y: fy + 0.02, w: 0.7, h: 0.22, fontSize: 7, fontFace: "Arial", color: C.text, align: "center", valign: "middle", margin: 0 });

  // BMI preview
  fy += 0.5;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: fy, w: pw - 0.2, h: 0.4, fill: { color: "EEF3F9" }, rectRadius: 0.05 });
  s.addText("BMI  27.7", { x: px + 0.2, y: fy + 0.02, w: pw - 0.4, h: 0.2, fontSize: 8, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("属于超重范围。减到70kg，BMI会回到23.5（正常）", { x: px + 0.2, y: fy + 0.2, w: pw - 0.4, h: 0.15, fontSize: 5.5, fontFace: "Arial", color: "4A6D8C", margin: 0 });

  // Next button
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fill: { color: C.btn1 }, rectRadius: 0.06 });
  s.addText("下一步 →", { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fontSize: 9, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

  // Side notes
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.5, y: 1.0, w: 5.8, h: 4.3, fill: { color: "FFFFFF" }, rectRadius: 0.06, shadow: { type: "outer", blur: 6, offset: 1, color: "000000", opacity: 0.05, angle: 135 } });
  s.addText("设计要点：Onboarding Step 1", { x: 3.7, y: 1.15, w: 5.4, h: 0.25, fontSize: 12, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  const tips = [
    "📏 每个数字输入框带单位后缀（cm/kg/岁），减少困惑",
    "⚖️ 性别用大按钮二选一，不用下拉框",
    "📊 实时计算BMI，轻描淡写告知（不评判）",
    "「帮你定一个现实的目标」—— 埋下'现实'的伏笔",
    "🔄 每步一屏，不吓跑人；顶部进度点显示位置",
  ];
  tips.forEach((t, i) => {
    s.addText(t, { x: 3.7, y: 1.6 + i * 0.55, w: 5.4, h: 0.45, fontSize: 9, fontFace: "Arial", color: "555555", valign: "top", margin: 0 });
  });
}

// ═══════════════════════════════════════════
// SLIDE 2: Onboarding Step 2 — 目标设定
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: "F0F4F8" };
  s.addText("Onboarding · Step 2/3", { x: 0.4, y: 0.15, w: 5, h: 0.3, fontSize: 14, fontFace: "Arial", bold: true, color: C.accent, margin: 0 });
  s.addText("目标设定 + 可行性实时校验 — 核心差异化体验", { x: 0.4, y: 0.45, w: 6, h: 0.2, fontSize: 9, fontFace: "Arial", color: "777777", margin: 0 });

  // ── Phone: 目标设定（可行状态）──
  const px = 0.5, py = 0.9, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);
  s.addText("你想到达什么体重？", { x: px + 0.14, y: py + 0.32, w: pw - 0.28, h: 0.2, fontSize: 9, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  [0, 1, 2].forEach(i => {
    s.addShape(pres.shapes.OVAL, { x: px + pw / 2 - 0.22 + i * 0.22, y: py + 0.6, w: 0.06, h: 0.06, fill: { color: i === 1 ? C.accent : "DDDDDD" } });
  });

  // From → To
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 0.8, w: pw - 0.2, h: 0.55, fill: { color: "FFFFFF" }, rectRadius: 0.06 });
  s.addText("当前 82 kg  ──→  目标", { x: px + 0.2, y: py + 0.82, w: pw - 0.7, h: 0.25, fontSize: 7, fontFace: "Arial", color: C.mute, margin: 0 });
  s.addText("70", { x: px + pw - 0.55, y: py + 0.84, w: 0.4, h: 0.3, fontSize: 18, fontFace: "Arial", bold: true, color: C.accent, align: "center", margin: 0 });
  s.addText("kg", { x: px + pw - 0.22, y: py + 0.92, w: 0.15, h: 0.15, fontSize: 6, fontFace: "Arial", color: C.mute, margin: 0 });

  // Feasibility check
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 1.5, w: pw - 0.2, h: 0.6, fill: { color: "E8F5E9" }, rectRadius: 0.05, line: { color: "A5D6A7", width: 0.5 } });
  s.addText("✅ 目标可行", { x: px + 0.2, y: py + 1.52, w: pw - 0.4, h: 0.2, fontSize: 8, fontFace: "Arial", bold: true, color: "388E3C", margin: 0 });
  s.addText("最快 48 天可达 · 建议 60 天（更稳）", { x: px + 0.2, y: py + 1.74, w: pw - 0.4, h: 0.2, fontSize: 6, fontFace: "Arial", color: "66BB6A", margin: 0 });
  s.addText("每日预算约 1650 kcal", { x: px + 0.2, y: py + 1.92, w: pw - 0.4, h: 0.15, fontSize: 6, fontFace: "Arial", color: "66BB6A", margin: 0 });

  // Time slider
  s.addText("你希望多久达成？", { x: px + 0.14, y: py + 2.3, w: pw - 0.28, h: 0.18, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  // Slider track
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.14, y: py + 2.55, w: pw - 0.28, h: 0.08, fill: { color: C.border }, rectRadius: 0.04 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.14, y: py + 2.55, w: (pw - 0.28) * 0.55, h: 0.08, fill: { color: C.accent }, rectRadius: 0.04 });
  s.addShape(pres.shapes.OVAL, { x: px + 0.14 + (pw - 0.28) * 0.55 - 0.08, y: py + 2.51, w: 0.16, h: 0.16, fill: { color: C.accent }, line: { color: "FFFFFF", width: 2 } });

  // Labels
  s.addText("保守", { x: px + 0.14, y: py + 2.68, w: 0.5, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "66BB6A", margin: 0 });
  s.addText("激进", { x: px + pw - 0.55, y: py + 2.68, w: 0.5, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "FF9800", align: "right", margin: 0 });
  s.addText("60 天", { x: px + 0.14 + (pw - 0.28) * 0.55 - 0.2, y: py + 2.8, w: 0.4, h: 0.12, fontSize: 7, fontFace: "Arial", bold: true, color: C.accent, align: "center", margin: 0 });

  // Plan preview
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 3.05, w: pw - 0.2, h: 0.55, fill: { color: "FFFFFF" }, rectRadius: 0.05 });
  s.addText("📊 每日预算  ~1650 kcal", { x: px + 0.2, y: py + 3.07, w: pw - 0.4, h: 0.18, fontSize: 8, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("预计 2026年7月5日 达到目标 🎯", { x: px + 0.2, y: py + 3.27, w: pw - 0.4, h: 0.15, fontSize: 6, fontFace: "Arial", color: C.mute, margin: 0 });
  s.addText("每天亏 ~640 kcal，安全且可持续", { x: px + 0.2, y: py + 3.42, w: pw - 0.4, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: C.mute, margin: 0 });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fill: { color: C.btn1 }, rectRadius: 0.06 });
  s.addText("确认计划 →", { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fontSize: 9, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

  // ── Phone 2: 可行 vs 不可行对比 ──
  const p2x = 3.3, p2y = 0.9, p2w = 2.4, p2h = 4.6;
  phoneFrame(s, p2x, p2y, p2w, p2h, C.bg, C.border);
  phoneStatus(s, p2x, p2y, p2w, C.mute);
  s.addText("⚠️ 目标不可行", { x: p2x + 0.14, y: p2y + 0.32, w: p2w - 0.28, h: 0.2, fontSize: 9, fontFace: "Arial", bold: true, color: "E07050", margin: 0 });
  [0, 1, 2].forEach(i => {
    s.addShape(pres.shapes.OVAL, { x: p2x + p2w / 2 - 0.22 + i * 0.22, y: p2y + 0.6, w: 0.06, h: 0.06, fill: { color: i === 1 ? "E07050" : "DDDDDD" } });
  });

  // Current → Goal
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.1, y: p2y + 0.8, w: p2w - 0.2, h: 0.5, fill: { color: "FFFFFF" }, rectRadius: 0.06 });
  s.addText("当前 82kg → 目标", { x: p2x + 0.2, y: p2y + 0.82, w: p2w - 0.7, h: 0.2, fontSize: 7, fontFace: "Arial", color: C.mute, margin: 0 });
  s.addText("100\n斤", { x: p2x + p2w - 0.5, y: p2y + 0.8, w: 0.35, h: 0.45, fontSize: 10, fontFace: "Arial", bold: true, color: "E07050", align: "center", valign: "middle", margin: 0 });

  s.addText("期望 7 天 →", { x: p2x + 0.14, y: p2y + 1.45, w: p2w - 0.28, h: 0.15, fontSize: 7, fontFace: "Arial", color: C.mute, margin: 0 });

  // Red rejection
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.1, y: p2y + 1.7, w: p2w - 0.2, h: 0.55, fill: { color: "FFEBEE" }, rectRadius: 0.05, line: { color: "EF9A9A", width: 0.5 } });
  s.addText("🚫 这个目标无法安全达成", { x: p2x + 0.18, y: p2y + 1.72, w: p2w - 0.36, h: 0.18, fontSize: 7, fontFace: "Arial", bold: true, color: "C62828", margin: 0 });
  s.addText("最短需要 275 天 (约9个月)", { x: p2x + 0.18, y: p2y + 1.92, w: p2w - 0.36, h: 0.15, fontSize: 6, fontFace: "Arial", color: "E57373", margin: 0 });
  s.addText("每天摄入将低于安全下限 1500 kcal", { x: p2x + 0.18, y: p2y + 2.08, w: p2w - 0.36, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "E57373", margin: 0 });

  // Three options
  const options = [
    { letter: "A", title: "延长时间", desc: "建议 9个月", color: "4A90D9" },
    { letter: "B", title: "降低目标", desc: "降到 140斤", color: "44AA99" },
    { letter: "C", title: "自定义", desc: "自己定", color: "9B7EC4" },
  ];
  let oy = p2y + 2.45;
  options.forEach((op) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.1, y: oy, w: p2w - 0.2, h: 0.4, fill: { color: "FFFFFF" }, rectRadius: 0.04, line: { color: op.color, width: 0.5 } });
    s.addShape(pres.shapes.OVAL, { x: p2x + 0.18, y: oy + 0.08, w: 0.24, h: 0.24, fill: { color: op.color } });
    s.addText(op.letter, { x: p2x + 0.18, y: oy + 0.08, w: 0.24, h: 0.24, fontSize: 8, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    s.addText(op.title, { x: p2x + 0.5, y: oy + 0.04, w: 1.2, h: 0.18, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
    s.addText(op.desc, { x: p2x + 0.5, y: oy + 0.22, w: 1.2, h: 0.12, fontSize: 6, fontFace: "Arial", color: C.mute, margin: 0 });
    oy += 0.46;
  });

  // Side: design notes
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.1, y: 1.0, w: 3.6, h: 4.3, fill: { color: "FFFFFF" }, rectRadius: 0.06, shadow: { type: "outer", blur: 6, offset: 1, color: "000000", opacity: 0.05, angle: 135 } });
  s.addText("核心设计：可行性校验", { x: 6.3, y: 1.15, w: 3.2, h: 0.22, fontSize: 11, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  const notes = [
    "✅ 可行 → 绿色卡片，展示预算和日期",
    "🚫 不可行 → 红色卡片 + 三个选项",
    "🎚️ 滑块：保守 ↔ 激进，实时反馈风险",
    "🛡️ 安全下限MIN永不被突破",
    "💡 不是拒绝用户，是给更好的方案",
  ];
  notes.forEach((n, i) => {
    s.addText(n, { x: 6.3, y: 1.6 + i * 0.55, w: 3.2, h: 0.45, fontSize: 8.5, fontFace: "Arial", color: "555555", valign: "top", margin: 0 });
  });
}

// ═══════════════════════════════════════════
// SLIDE 3: Onboarding Step 3 — 确认计划
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: "F0F4F8" };
  s.addText("Onboarding · Step 3/3", { x: 0.4, y: 0.15, w: 5, h: 0.3, fontSize: 14, fontFace: "Arial", bold: true, color: C.accent, margin: 0 });
  s.addText("确认计划 — 让用户看到'我能做到'的画面", { x: 0.4, y: 0.45, w: 6, h: 0.2, fontSize: 9, fontFace: "Arial", color: "777777", margin: 0 });

  const px = 0.5, py = 0.9, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);

  [0, 1, 2].forEach(i => {
    s.addShape(pres.shapes.OVAL, { x: px + pw / 2 - 0.22 + i * 0.22, y: py + 0.32, w: 0.06, h: 0.06, fill: { color: C.accent } });
  });

  s.addText("你的减脂计划 ✓", { x: px + 0.14, y: py + 0.5, w: pw - 0.28, h: 0.22, fontSize: 10, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  // Summary card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 0.85, w: pw - 0.2, h: 0.7, fill: { color: "1A1A2E" }, rectRadius: 0.08 });
  s.addText("每日预算", { x: px + 0.2, y: py + 0.9, w: pw - 0.4, h: 0.15, fontSize: 6, fontFace: "Arial", color: "8888AA", margin: 0 });
  s.addText("1,650", { x: px + 0.2, y: py + 1.05, w: 1.5, h: 0.35, fontSize: 28, fontFace: "Arial", bold: true, color: "FFFFFF", margin: 0 });
  s.addText("kcal / 天", { x: px + 1.7, y: py + 1.18, w: 0.6, h: 0.15, fontSize: 7, fontFace: "Arial", color: "8888AA", margin: 0 });

  // Target info
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + 1.7, w: pw - 0.2, h: 0.55, fill: { color: "FFFFFF" }, rectRadius: 0.05 });
  s.addText("82kg  ──→  70kg", { x: px + 0.2, y: py + 1.73, w: pw - 0.4, h: 0.18, fontSize: 8, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("预计 60天 · 2026年7月5日达成 🎯", { x: px + 0.2, y: py + 1.95, w: pw - 0.4, h: 0.13, fontSize: 6, fontFace: "Arial", color: C.mute, margin: 0 });
  s.addText("每天亏 640 kcal — 安全且可持续", { x: px + 0.2, y: py + 2.1, w: pw - 0.4, h: 0.1, fontSize: 5.5, fontFace: "Arial", color: "66BB6A", margin: 0 });

  // Sample meal plate
  s.addText("参考饮食（一天的样子）", { x: px + 0.14, y: py + 2.45, w: pw - 0.28, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  const meals = [
    { icon: "🥣", name: "燕麦+蛋+牛奶", cal: "~420", meal: "早餐" },
    { icon: "🍗", name: "鸡胸沙拉+杂粮饭", cal: "~550", meal: "午餐" },
    { icon: "🐟", name: "清蒸鱼+西兰花", cal: "~440", meal: "晚餐" },
    { icon: "🍎", name: "苹果/酸奶", cal: "~90", meal: "加餐" },
  ];
  let my = py + 2.68;
  meals.forEach((m) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: my, w: pw - 0.2, h: 0.28, fill: { color: "FFFFFF" }, rectRadius: 0.04 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.16, y: my + 0.04, w: 0.2, h: 0.2, fill: { color: C.icon }, rectRadius: 0.03 });
    s.addText(m.icon, { x: px + 0.16, y: my + 0.04, w: 0.2, h: 0.2, fontSize: 7, align: "center", valign: "middle", margin: 0 });
    s.addText(m.meal + " · " + m.name, { x: px + 0.42, y: my + 0.02, w: 1.2, h: 0.13, fontSize: 5.5, fontFace: "Arial", color: C.text, margin: 0 });
    s.addText(m.cal, { x: px + 0.42, y: my + 0.14, w: 1.2, h: 0.1, fontSize: 5, fontFace: "Arial", color: C.mute, margin: 0 });
    my += 0.31;
  });

  // Buffer note
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: my + 0.02, w: pw - 0.2, h: 0.22, fill: { color: "EEF3F9" }, rectRadius: 0.04 });
  s.addText("💡 留了 150 kcal 缓冲，可以喝杯牛奶", { x: px + 0.2, y: my + 0.02, w: pw - 0.4, h: 0.22, fontSize: 5.5, fontFace: "Arial", color: "4A6D8C", valign: "middle", margin: 0 });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fill: { color: C.btn1 }, rectRadius: 0.06 });
  s.addText("开始减脂之旅 🚀", { x: px + 0.1, y: py + ph - 0.82, w: pw - 0.2, h: 0.35, fontSize: 9, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

  // Side
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 3.3, y: 1.0, w: 6.0, h: 4.3, fill: { color: "FFFFFF" }, rectRadius: 0.06, shadow: { type: "outer", blur: 6, offset: 1, color: "000000", opacity: 0.05, angle: 135 } });
  s.addText("设计要点：确认计划页", { x: 3.5, y: 1.15, w: 5.6, h: 0.22, fontSize: 12, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  const tips = [
    "🔢 预算数字要大！这是用户未来每天看的核心数字",
    "🍽️ 展示「一天的样子」：让用户看到这并不可怕",
    "📅 明确日期：'7月5日达成'比'60天后'更有画面",
    "💡 缓冲说明：不是每卡都必须精打细算",
    "🚀 CTA用'开始旅程'而非'确认'——有仪式感",
  ];
  tips.forEach((t, i) => {
    s.addText(t, { x: 3.5, y: 1.6 + i * 0.55, w: 5.6, h: 0.45, fontSize: 9, fontFace: "Arial", color: "555555", valign: "top", margin: 0 });
  });
}

// ═══════════════════════════════════════════
// SLIDE 4: 分析洞察页 (Tab 3)
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: "F0F4F8" };
  s.addText("分析洞察页 · Tab 3", { x: 0.4, y: 0.15, w: 6, h: 0.3, fontSize: 16, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("体重趋势图 + 摄入热力图 + 模式洞察 + 里程碑回顾", { x: 0.4, y: 0.45, w: 6, h: 0.2, fontSize: 9, fontFace: "Arial", color: "777777", margin: 0 });

  const px = 0.5, py = 0.9, pw = 2.5, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);

  // Scrollable content — we show top portion
  s.addText("分析", { x: px + 0.14, y: py + 0.3, w: pw - 0.28, h: 0.22, fontSize: 11, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  // Segment tabs
  const segs = ["体重", "摄入", "洞察"];
  segs.forEach((sg, i) => {
    const sw = (pw - 0.28) / 3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: px + 0.14 + i * sw, y: py + 0.65, w: sw - 0.04, h: 0.22,
      fill: { color: i === 0 ? C.btn1 : C.btn2 }, rectRadius: 0.04,
    });
    s.addText(sg, { x: px + 0.14 + i * sw, y: py + 0.65, w: sw - 0.04, h: 0.22, fontSize: 6, fontFace: "Arial", bold: i === 0, color: i === 0 ? "FFFFFF" : C.text, align: "center", valign: "middle", margin: 0 });
  });

  // Weight trend chart area
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 1.0, w: pw - 0.16, h: 1.6, fill: { color: C.card }, rectRadius: 0.06 });
  s.addText("体重趋势", { x: px + 0.18, y: py + 1.03, w: pw - 0.36, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("7日均线 ↓  ·  目标线 ┈  ·  预测 ┅", { x: px + 0.18, y: py + 1.18, w: pw - 0.36, h: 0.1, fontSize: 5, fontFace: "Arial", color: C.mute, margin: 0 });

  // Chart grid lines
  [0.3, 0.6, 0.9, 1.2].forEach(dy => {
    s.addShape(pres.shapes.LINE, { x: px + 0.2, y: py + 1.4 + dy, w: pw - 0.48, h: 0, line: { color: "EEEEEE", width: 0.3 } });
  });

  // Y-axis labels
  ["82", "78", "74", "70"].forEach((l, i) => {
    s.addText(l, { x: px + 0.08, y: py + 1.33 + i * 0.3, w: 0.2, h: 0.1, fontSize: 4.5, fontFace: "Arial", color: C.mute, align: "right", margin: 0 });
  });

  // Trend dots (simulated)
  const trendDots = [
    { x: 0.2, y: 0.05 }, { x: 0.35, y: 0.08 }, { x: 0.5, y: 0.15 }, { x: 0.65, y: 0.22 },
    { x: 0.8, y: 0.30 }, { x: 0.95, y: 0.35 }, { x: 1.1, y: 0.42 }, { x: 1.25, y: 0.50 },
    { x: 1.4, y: 0.58 }, { x: 1.55, y: 0.62 }, { x: 1.7, y: 0.70 }, { x: 1.85, y: 0.76 },
  ];
  trendDots.forEach(d => {
    s.addShape(pres.shapes.OVAL, { x: px + 0.3 + d.x, y: py + 1.42 + d.y, w: 0.03, h: 0.03, fill: { color: C.accent } });
  });

  // Target line (dashed simulated)
  s.addShape(pres.shapes.LINE, { x: px + 0.3, y: py + 1.42, w: 1.9, h: 0.8, line: { color: "FF8F5E", width: 0.5, dashType: "dash" } });

  // Prediction
  s.addShape(pres.shapes.LINE, { x: px + 1.65, y: py + 2.1, w: 0.55, h: 0.3, line: { color: "44AA99", width: 0.5, dashType: "dash" } });

  // Stats row under chart
  const wstats = [
    { v: "68.3", l: "当前", c: C.text, s: 11 },
    { v: "↓13.7", l: "已减", c: "44AA99", s: 10 },
    { v: "1.6", l: "周均kg", c: C.text, s: 10 },
    { v: "48天", l: "预计", c: C.accent, s: 10 },
  ];
  const wsw2 = (pw - 0.2) / 4;
  wstats.forEach((ws, i) => {
    s.addText(ws.v, { x: px + 0.1 + i * wsw2, y: py + 2.7, w: wsw2, h: 0.16, fontSize: ws.s, fontFace: "Arial", bold: true, color: ws.c, align: "center", margin: 0 });
    s.addText(ws.l, { x: px + 0.1 + i * wsw2, y: py + 2.85, w: wsw2, h: 0.1, fontSize: 5, fontFace: "Arial", color: C.mute, align: "center", margin: 0 });
  });

  // ── Intake heatmap ──
  s.addText("摄入热力图", { x: px + 0.14, y: py + 3.15, w: pw - 0.28, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  // Heatmap grid (simplified: 7 cols x 4 rows = ~4 weeks)
  const heatData = [3, 2, 2, 3, 1, 4, 5, 2, 1, 3, 2, 4, 3, 2, 2, 1, 1, 3, 2, 2, 4, 2, 1, 3, 5, 3, 2, 1];
  const hotColors = ["F0F4F8", "D6EAF8", "A9CCE3", "7FB3D8", "5499C7", "2980B9"];
  heatData.forEach((h, i) => {
    const col = i % 7, row = Math.floor(i / 7);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: px + 0.14 + col * 0.3, y: py + 3.38 + row * 0.22,
      w: 0.24, h: 0.18, fill: { color: hotColors[h - 1] }, rectRadius: 0.02,
    });
  });
  s.addText("一  二  三  四  五  六  日", { x: px + 0.14, y: py + 3.32, w: pw - 0.28, h: 0.1, fontSize: 4, fontFace: "Arial", color: C.mute, margin: 0 });
  s.addText("越深=摄入越高  达标=浅蓝色", { x: px + 0.14, y: py + 4.28, w: pw - 0.28, h: 0.1, fontSize: 5, fontFace: "Arial", color: C.mute, margin: 0 });

  phoneTab(s, px, py, pw, ph, ["首页", "记录", "分析", "我的"], 2, C.accent, C.text, C.mute, C.border);

  // ── Right side: 洞察 & Milestones (on a second phone-like panel) ──
  const rpx = 3.4, rpy = 0.9, rpw = 2.5, rph = 4.6;
  phoneFrame(s, rpx, rpy, rpw, rph, C.bg, C.border);
  phoneStatus(s, rpx, rpy, rpw, C.mute);
  s.addText("分析", { x: rpx + 0.14, y: rpy + 0.3, w: rpw - 0.28, h: 0.22, fontSize: 11, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  // Segment tabs — "洞察" selected
  const segs2 = ["体重", "摄入", "洞察"];
  segs2.forEach((sg, i) => {
    const sw2 = (rpw - 0.28) / 3;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: rpx + 0.14 + i * sw2, y: rpy + 0.65, w: sw2 - 0.04, h: 0.22,
      fill: { color: i === 2 ? C.btn1 : C.btn2 }, rectRadius: 0.04,
    });
    s.addText(sg, { x: rpx + 0.14 + i * sw2, y: rpy + 0.65, w: sw2 - 0.04, h: 0.22, fontSize: 6, fontFace: "Arial", bold: i === 2, color: i === 2 ? "FFFFFF" : C.text, align: "center", valign: "middle", margin: 0 });
  });

  // Pattern insight card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rpx + 0.08, y: rpy + 1.0, w: rpw - 0.16, h: 0.7, fill: { color: "EEF3F9" }, rectRadius: 0.05 });
  s.addText("📊 你的模式", { x: rpx + 0.18, y: rpy + 1.03, w: rpw - 0.36, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
  s.addText("🔹 周一摄入最高（周末余韵）", { x: rpx + 0.18, y: rpy + 1.2, w: rpw - 0.36, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "4A6D8C", margin: 0 });
  s.addText("🔹 跑步后的晚餐更健康", { x: rpx + 0.18, y: rpy + 1.35, w: rpw - 0.36, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "4A6D8C", margin: 0 });
  s.addText("🔹 摄入波动在缩小！越来越稳 👏", { x: rpx + 0.18, y: rpy + 1.5, w: rpw - 0.36, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: "4A6D8C", margin: 0 });

  // Milestone timeline
  s.addText("🏆 里程碑", { x: rpx + 0.14, y: rpy + 1.85, w: rpw - 0.28, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: C.text, margin: 0 });

  const milestones = [
    { date: "Day 0", text: "设定目标 82→70kg", color: C.accent },
    { date: "Day 7", text: "减1.2kg · 初见成效", color: C.accent },
    { date: "Day 21", text: "跌破80kg✨", color: "F5A623" },
    { date: "Day 32", text: "平台期突破！", color: "FF8F5E" },
    { date: "Day 37", text: "已减5斤 = 一桶油💪", color: "F5A623" },
  ];

  let mly = rpy + 2.1;
  milestones.forEach((ml, i) => {
    // Dot + line
    s.addShape(pres.shapes.OVAL, { x: rpx + 0.16, y: mly + 0.04, w: 0.06, h: 0.06, fill: { color: ml.color } });
    if (i < milestones.length - 1) {
      s.addShape(pres.shapes.LINE, { x: rpx + 0.188, y: mly + 0.12, w: 0, h: 0.22, line: { color: "DDDDDD", width: 0.5 } });
    }
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rpx + 0.3, y: mly, w: rpw - 0.4, h: 0.28, fill: { color: "FFFFFF" }, rectRadius: 0.04 });
    s.addText(ml.text, { x: rpx + 0.38, y: mly + 0.02, w: rpw - 0.56, h: 0.14, fontSize: 6.5, fontFace: "Arial", bold: true, color: C.text, margin: 0 });
    s.addText(ml.date, { x: rpx + 0.38, y: mly + 0.16, w: rpw - 0.56, h: 0.08, fontSize: 5, fontFace: "Arial", color: C.mute, margin: 0 });
    mly += 0.35;
  });

  // Prediction card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: rpx + 0.08, y: mly + 0.1, w: rpw - 0.16, h: 0.35, fill: { color: "FFF8E1" }, rectRadius: 0.04, line: { color: "FFD54F", width: 0.5 } });
  s.addText("📅 按当前速度，7月5日达成目标 🎯", { x: rpx + 0.18, y: mly + 0.1, w: rpw - 0.36, h: 0.35, fontSize: 6, fontFace: "Arial", color: "B8860B", valign: "middle", margin: 0 });

  phoneTab(s, rpx, rpy, rpw, rph, ["首页", "记录", "分析", "我的"], 2, C.accent, C.text, C.mute, C.border);

  // Labels
  s.addText("体重趋势 + 热力图", { x: 0.5, y: 5.6, w: 2.5, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: "888888", align: "center", margin: 0 });
  s.addText("模式洞察 + 里程碑", { x: 3.4, y: 5.6, w: 2.5, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: "888888", align: "center", margin: 0 });
}

// ═══════════════════════════════════════════
// DONE
// ═══════════════════════════════════════════
pres.writeFile({ fileName: "/home/buer/fatloss-app/sketches/003-onboarding-insights/补充界面设计.pptx" })
  .then(() => console.log("✅ PPT saved: 补充界面设计.pptx"))
  .catch((err) => console.error("Error:", err));
