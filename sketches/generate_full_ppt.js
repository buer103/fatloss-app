const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Hermes Agent";
pres.title = "减脂健身App · 完整界面设计";

// ══════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════

function phoneFrame(slide, x, y, pw, ph, bg, border) {
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + 0.04, y: y + 0.04, w: pw, h: ph,
    fill: { color: "000000", transparency: 85 },
    rectRadius: 0.2,
  });
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: pw, h: ph,
    fill: { color: bg },
    rectRadius: 0.2,
    line: { color: border, width: 1 },
  });
}

function phoneStatus(slide, x, y, w, textColor) {
  slide.addText("9:41", {
    x: x + 0.2, y: y + 0.06, w: 1, h: 0.18,
    fontSize: 6, fontFace: "Arial", bold: true,
    color: textColor, margin: 0,
  });
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + w / 2 - 0.35, y: y + 0.08, w: 0.7, h: 0.12,
    fill: { color: textColor, transparency: 85 },
    rectRadius: 0.06,
  });
}

function phoneTabBar(slide, x, y, w, ph, tabs, activeIdx, accent, textColor, mutedColor, borderColor) {
  const ty = y + ph - 0.42;
  slide.addShape(pres.shapes.LINE, {
    x: x + 0.15, y: ty - 0.02, w: w - 0.3, h: 0,
    line: { color: borderColor, width: 0.5 },
  });
  const tw = (w - 0.3) / tabs.length;
  tabs.forEach((t, i) => {
    slide.addText(t, {
      x: x + 0.15 + i * tw, y: ty, w: tw, h: 0.3,
      fontSize: 5.5, fontFace: "Arial",
      color: i === activeIdx ? accent : mutedColor,
      align: "center", valign: "top", margin: 0,
    });
  });
}

// ══════════════════════════════════════════════
// THEME COLORS
// ══════════════════════════════════════════════
const T = {
  bg: "F8F9FB", cardBg: "FFFFFF", text: "1A1A2E",
  textMuted: "999999", accent: "4A90D9", border: "E8ECF1",
  iconBg: "F0F4F8", btnPrimary: "1A1A2E", btnSecondary: "E8ECF1",
  emotionBg: "EEF3F9", emotionText: "4A6D8C",
};

// ══════════════════════════════════════════════
// SLIDE 1: 封面
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "0F0F1A" };
  s.addText("FitFuel 减脂健身", {
    x: 0.5, y: 0.6, w: 9, h: 0.8,
    fontSize: 38, fontFace: "Arial", bold: true,
    color: "FFFFFF", margin: 0,
  });
  s.addText("完整界面设计方案", {
    x: 0.5, y: 1.3, w: 9, h: 0.5,
    fontSize: 20, fontFace: "Arial",
    color: "FF8F5E", margin: 0,
  });
  const screens = ["仪表盘", "饮食记录", "拍照识别", "体重追踪", "运动记录", "个人中心"];
  screens.forEach((sc, i) => {
    s.addText((i + 1) + ". " + sc, {
      x: 0.5, y: 2.2 + i * 0.35, w: 4, h: 0.3,
      fontSize: 11, fontFace: "Arial",
      color: "8888AA", margin: 0,
    });
  });
  s.addShape(pres.shapes.LINE, {
    x: 0.5, y: 4.5, w: 3, h: 0,
    line: { color: "FF8F5E", width: 2 },
  });
  s.addText("2026.05 · 初版 · 三主题可切换", {
    x: 0.5, y: 4.7, w: 5, h: 0.3,
    fontSize: 9, fontFace: "Arial", color: "555577", margin: 0,
  });
}

// ══════════════════════════════════════════════
// SLIDE 2: 仪表盘页面 (主题A)
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "F0F4F8" };
  s.addText("仪表盘 · 首页", { x: 0.5, y: 0.2, w: 5, h: 0.4, fontSize: 22, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
  s.addText("打开App第一屏：环形进度 + 今日饮食 + 情绪反馈 + 快速操作", { x: 0.5, y: 0.6, w: 6, h: 0.25, fontSize: 10, fontFace: "Arial", color: "777777", margin: 0 });

  const px = 5.5, py = 1.1, pw = 2.6, ph = 4.9;
  phoneFrame(s, px, py, pw, ph, T.bg, T.border);
  phoneStatus(s, px, py, pw, T.textMuted);

  // Title
  s.addText("今日概览", { x: px + 0.18, y: py + 0.4, w: pw - 0.36, h: 0.2, fontSize: 11, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addText("5月7日 周三 · 连续7天 🔥", { x: px + 0.18, y: py + 0.58, w: pw - 0.36, h: 0.14, fontSize: 6, fontFace: "Arial", color: T.textMuted, margin: 0 });

  // Ring
  const cx = px + pw / 2, cy = py + 1.2, rr = 0.42;
  s.addShape(pres.shapes.OVAL, { x: cx - rr, y: cy - rr, w: rr * 2, h: rr * 2, fill: { color: T.bg }, line: { color: T.border, width: 3 } });

  // Progress arc (partial filled oval hack)
  s.addShape(pres.shapes.OVAL, { x: cx - rr + 0.06, y: cy - rr + 0.06, w: (rr - 0.06) * 2, h: (rr - 0.06) * 2, fill: { color: T.bg } });

  s.addText("780", { x: cx - 0.4, y: cy - 0.18, w: 0.8, h: 0.25, fontSize: 18, fontFace: "Arial", bold: true, color: T.text, align: "center", margin: 0 });
  s.addText("剩余 kcal", { x: cx - 0.4, y: cy + 0.07, w: 0.8, h: 0.12, fontSize: 6, fontFace: "Arial", color: T.textMuted, align: "center", margin: 0 });

  // Stats
  const stats = [{ v: "1,100", l: "已摄入" }, { v: "1,900", l: "预算" }, { v: "+280", l: "运动" }];
  const sw = (pw - 0.4) / 3;
  stats.forEach((st, i) => {
    s.addText(st.v, { x: px + 0.2 + i * sw, y: py + 1.75, w: sw, h: 0.18, fontSize: 10, fontFace: "Arial", bold: true, color: i === 2 ? "44AA99" : T.text, align: "center", margin: 0 });
    s.addText(st.l, { x: px + 0.2 + i * sw, y: py + 1.92, w: sw, h: 0.1, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, align: "center", margin: 0 });
  });

  // Meals
  const meals = [
    { icon: "🥣", n: "燕麦牛奶 + 鸡蛋", d: "早餐 · 推荐", cal: "420", done: true },
    { icon: "🍗", n: "鸡胸沙拉", d: "午餐 · 拍照", cal: "530", done: true },
    { icon: "🐟", n: "清蒸鱼西兰花", d: "晚餐 · 推荐", cal: "—", done: false },
    { icon: "🍎", n: "苹果", d: "加餐 · 推荐", cal: "—", done: false },
  ];
  let my = py + 2.25;
  s.addText("🍽️ 今日饮食", { x: px + 0.18, y: my, w: pw - 0.36, h: 0.13, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  my += 0.15;

  meals.forEach((m) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: my, w: pw - 0.26, h: 0.32, fill: { color: T.cardBg }, rectRadius: 0.04 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.2, y: my + 0.04, w: 0.24, h: 0.24, fill: { color: T.iconBg }, rectRadius: 0.04 });
    s.addText(m.icon, { x: px + 0.2, y: my + 0.04, w: 0.24, h: 0.24, fontSize: 8, align: "center", valign: "middle", margin: 0 });
    s.addText(m.n, { x: px + 0.5, y: my + 0.02, w: 1.2, h: 0.14, fontSize: 6.5, fontFace: "Arial", bold: true, color: m.done ? T.text : T.textMuted, margin: 0 });
    s.addText(m.d, { x: px + 0.5, y: my + 0.17, w: 1.2, h: 0.1, fontSize: 5, fontFace: "Arial", color: T.textMuted, margin: 0 });
    s.addText(m.cal, { x: px + pw - 0.55, y: my + 0.02, w: 0.35, h: 0.14, fontSize: 7, fontFace: "Arial", bold: true, color: m.done ? T.text : T.textMuted, align: "right", margin: 0 });
    if (m.done) {
      s.addShape(pres.shapes.OVAL, { x: px + pw - 0.22, y: my + 0.17, w: 0.12, h: 0.12, fill: { color: T.accent } });
      s.addText("✓", { x: px + pw - 0.22, y: my + 0.17, w: 0.12, h: 0.12, fontSize: 5, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
    } else {
      s.addShape(pres.shapes.OVAL, { x: px + pw - 0.22, y: my + 0.17, w: 0.12, h: 0.12, fill: { color: T.bg }, line: { color: T.textMuted, width: 0.5 } });
    }
    my += 0.35;
  });

  // Emotion
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: my + 0.02, w: pw - 0.26, h: 0.2, fill: { color: T.emotionBg }, rectRadius: 0.04 });
  s.addText("节奏很好 ✨ 比计划快3天", { x: px + 0.2, y: my + 0.02, w: pw - 0.4, h: 0.2, fontSize: 6, fontFace: "Arial", color: T.emotionText, align: "center", valign: "middle", margin: 0 });

  // Buttons
  const by = my + 0.3;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: by, w: (pw - 0.32) / 2, h: 0.26, fill: { color: T.btnPrimary }, rectRadius: 0.04 });
  s.addText("📸 拍照", { x: px + 0.13, y: by, w: (pw - 0.32) / 2, h: 0.26, fontSize: 7, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw / 2 + 0.03, y: by, w: (pw - 0.32) / 2, h: 0.26, fill: { color: T.btnSecondary }, rectRadius: 0.04 });
  s.addText("🏃 运动", { x: px + pw / 2 + 0.03, y: by, w: (pw - 0.32) / 2, h: 0.26, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, align: "center", valign: "middle", margin: 0 });

  phoneTabBar(s, px, py, pw, ph, ["首页", "记录", "分析", "我的"], 0, T.accent, T.text, T.textMuted, T.border);

  // Side notes
  const notes = [
    "📊 环形进度：一眼看清剩余热量",
    "🍽️ 饮食卡片：早/午/晚/加餐清晰展示",
    "✅ 一键确认按推荐吃的餐",
    "💬 底部情绪文案实时鼓励",
    "📸 拍照按钮在拇指热区",
  ];
  notes.forEach((n, i) => {
    s.addText(n, { x: 0.5, y: 1.3 + i * 0.48, w: 4.5, h: 0.4, fontSize: 11, fontFace: "Arial", color: "444444", valign: "middle", margin: 0 });
  });

  s.addShape(pres.shapes.LINE, { x: 0.5, y: 3.9, w: 4.5, h: 0, line: { color: T.accent, width: 1, dashType: "dash" } });
  s.addText("主题A · 冷静克制 · Apple Health风格", { x: 0.5, y: 4.0, w: 4.5, h: 0.3, fontSize: 9, fontFace: "Arial", color: "888888", margin: 0 });
}

// ══════════════════════════════════════════════
// SLIDE 3: 饮食记录页
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "F0F4F8" };
  s.addText("饮食记录页面", { x: 0.5, y: 0.2, w: 5, h: 0.4, fontSize: 22, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
  s.addText("三种录入方式：拍照识别 · 手动搜索 · 从推荐选择", { x: 0.5, y: 0.6, w: 6, h: 0.25, fontSize: 10, fontFace: "Arial", color: "777777", margin: 0 });

  const px = 5.5, py = 1.1, pw = 2.6, ph = 4.9;
  phoneFrame(s, px, py, pw, ph, T.bg, T.border);
  phoneStatus(s, px, py, pw, T.textMuted);

  s.addText("饮食记录", { x: px + 0.18, y: py + 0.4, w: pw - 0.36, h: 0.2, fontSize: 11, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addText("今天 · 5月7日", { x: px + 0.18, y: py + 0.58, w: pw - 0.36, h: 0.14, fontSize: 6, fontFace: "Arial", color: T.textMuted, margin: 0 });

  // Quick add bar
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: py + 0.85, w: pw - 0.26, h: 0.4, fill: { color: T.cardBg }, rectRadius: 0.06 });
  s.addText("🔍 搜索食物或拍照识别...", { x: px + 0.25, y: py + 0.85, w: pw - 0.5, h: 0.4, fontSize: 7, fontFace: "Arial", color: T.textMuted, valign: "middle", margin: 0 });

  // Camera quick button
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: py + 1.35, w: pw - 0.26, h: 0.55, fill: { color: T.accent, transparency: 10 }, rectRadius: 0.06, line: { color: T.accent, width: 1 } });
  s.addText("📸  拍照识别食物热量", { x: px + 0.13, y: py + 1.35, w: pw - 0.26, h: 0.35, fontSize: 8, fontFace: "Arial", bold: true, color: T.accent, align: "center", valign: "middle", margin: 0 });
  s.addText("AI自动识别菜品 → 估算热量 → 一键记录", { x: px + 0.13, y: py + 1.65, w: pw - 0.26, h: 0.18, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, align: "center", margin: 0 });

  // Meal timeline
  s.addText("今日记录", { x: px + 0.18, y: py + 2.1, w: pw - 0.36, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: T.text, margin: 0 });

  const records = [
    { time: "08:15", meal: "早餐", name: "燕麦牛奶 + 水煮蛋", cal: "420", src: "推荐" },
    { time: "12:30", meal: "午餐", name: "鸡胸沙拉 + 杂粮饭", cal: "530", src: "拍照" },
    { time: "15:00", meal: "加餐", name: "苹果", cal: "90", src: "搜索" },
  ];
  let ry = py + 2.35;
  records.forEach((r, i) => {
    // Time dot + line
    s.addShape(pres.shapes.OVAL, { x: px + 0.2, y: ry + 0.05, w: 0.08, h: 0.08, fill: { color: T.accent } });
    if (i < records.length - 1) {
      s.addShape(pres.shapes.LINE, { x: px + 0.238, y: ry + 0.14, w: 0, h: 0.16, line: { color: "DDDDDD", width: 1 } });
    }
    s.addText(r.time, { x: px + 0.35, y: ry, w: 0.35, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.13, y: ry + 0.2, w: pw - 0.26, h: 0.32, fill: { color: T.cardBg }, rectRadius: 0.04 });
    s.addText(r.name, { x: px + 0.22, y: ry + 0.22, w: 1.4, h: 0.12, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
    s.addText(r.meal + " · " + r.src, { x: px + 0.22, y: ry + 0.35, w: 1.2, h: 0.1, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, margin: 0 });
    s.addText(r.cal, { x: px + pw - 0.5, y: ry + 0.22, w: 0.32, h: 0.12, fontSize: 8, fontFace: "Arial", bold: true, color: T.text, align: "right", margin: 0 });
    s.addText("kcal", { x: px + pw - 0.5, y: ry + 0.35, w: 0.32, h: 0.1, fontSize: 5, fontFace: "Arial", color: T.textMuted, align: "right", margin: 0 });
    ry += 0.58;
  });

  // Total
  s.addShape(pres.shapes.LINE, { x: px + 0.13, y: ry + 0.05, w: pw - 0.26, h: 0, line: { color: T.border, width: 0.5 } });
  s.addText("今日合计", { x: px + 0.2, y: ry + 0.12, w: 1, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addText("1,040 kcal", { x: px + pw - 0.55, y: ry + 0.12, w: 0.4, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: T.accent, align: "right", margin: 0 });

  phoneTabBar(s, px, py, pw, ph, ["首页", "记录", "分析", "我的"], 1, T.accent, T.text, T.textMuted, T.border);

  // Side notes
  const notes = [
    "📸 核心功能：拍照AI识别食物",
    "🔍 搜索框：找食物数据库",
    "⏱️ 时间线：按餐次展示今日记录",
    "📋 每项标注来源：推荐/拍照/搜索",
    "📊 底部合计今日总摄入",
  ];
  notes.forEach((n, i) => {
    s.addText(n, { x: 0.5, y: 1.3 + i * 0.48, w: 4.5, h: 0.4, fontSize: 11, fontFace: "Arial", color: "444444", valign: "middle", margin: 0 });
  });
}

// ══════════════════════════════════════════════
// SLIDE 4: 拍照识别详细流程
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "FFFFFF" };
  s.addText("拍照识别流程 · Photo Recognition Flow", { x: 0.5, y: 0.2, w: 9, h: 0.4, fontSize: 20, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });

  // 3-step flow
  const steps = [
    {
      step: "1", title: "拍照", desc: "用户点击拍照按钮\n调用手机相机\n拍摄食物照片",
      color: "4A90D9",
    },
    {
      step: "2", title: "AI识别", desc: "上传到Claude Vision\n识别菜品+估份量\n返回热量数据",
      color: "FF8F5E",
    },
    {
      step: "3", title: "确认记录", desc: "展示识别结果\n用户可修改/确认\n一键记录到日记",
      color: "44AA99",
    },
  ];

  steps.forEach((st, i) => {
    const sx = 0.8 + i * 3.0;
    const sy = 0.9;

    // Step number circle
    s.addShape(pres.shapes.OVAL, { x: sx + 0.6, y: sy, w: 0.5, h: 0.5, fill: { color: st.color } });
    s.addText(st.step, { x: sx + 0.6, y: sy, w: 0.5, h: 0.5, fontSize: 18, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

    // Arrow between steps
    if (i < 2) {
      s.addShape(pres.shapes.LINE, { x: sx + 1.2, y: sy + 0.25, w: 0.5, h: 0, line: { color: "CCCCCC", width: 2 } });
      s.addShape(pres.shapes.LINE, { x: sx + 1.65, y: sy + 0.15, w: 0.1, h: 0.1, line: { color: "CCCCCC", width: 2 } });
    }

    // Title
    s.addText(st.title, { x: sx, y: sy + 0.65, w: 1.7, h: 0.3, fontSize: 14, fontFace: "Arial", bold: true, color: st.color, align: "center", margin: 0 });

    // Description
    s.addText(st.desc, { x: sx, y: sy + 1.0, w: 1.7, h: 0.7, fontSize: 9, fontFace: "Arial", color: "666666", align: "center", lineSpacingMultiple: 1.5, margin: 0 });
  });

  // Phone mockup showing recognition result
  const px = 1.8, py = 2.5, pw = 2.2, ph = 2.8;
  phoneFrame(s, px, py, pw, ph, "FFFFFF", "E8ECF1");
  s.addText("📸 识别结果", { x: px + 0.12, y: py + 0.1, w: pw - 0.24, h: 0.2, fontSize: 9, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });

  const items = [
    { n: "米饭", g: "~200g", cal: "260" },
    { n: "红烧肉", g: "~150g", cal: "350" },
    { n: "炒青菜", g: "~100g", cal: "40" },
  ];
  let iy = py + 0.38;
  items.forEach((it) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: iy, w: pw - 0.2, h: 0.28, fill: { color: "F8F9FB" }, rectRadius: 0.03 });
    s.addText(it.n, { x: px + 0.18, y: iy + 0.02, w: 0.7, h: 0.12, fontSize: 7, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
    s.addText(it.g, { x: px + 0.18, y: iy + 0.15, w: 0.7, h: 0.1, fontSize: 5, fontFace: "Arial", color: "999999", margin: 0 });
    s.addText(it.cal, { x: px + pw - 0.4, y: iy + 0.02, w: 0.28, h: 0.24, fontSize: 9, fontFace: "Arial", bold: true, color: "1A1A2E", align: "right", valign: "middle", margin: 0 });
    iy += 0.32;
  });

  // Total
  s.addShape(pres.shapes.LINE, { x: px + 0.1, y: iy + 0.04, w: pw - 0.2, h: 0, line: { color: "EEEEEE", width: 0.5 } });
  s.addText("合计  650 kcal", { x: px + 0.1, y: iy + 0.08, w: pw - 0.2, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: "4A90D9", align: "right", margin: 0 });

  // Buttons
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.1, y: py + ph - 0.5, w: (pw - 0.24) / 2, h: 0.26, fill: { color: "4A90D9" }, rectRadius: 0.04 });
  s.addText("✓ 确认", { x: px + 0.1, y: py + ph - 0.5, w: (pw - 0.24) / 2, h: 0.26, fontSize: 7, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw / 2 + 0.02, y: py + ph - 0.5, w: (pw - 0.24) / 2, h: 0.26, fill: { color: "F0F4F8" }, rectRadius: 0.04 });
  s.addText("✏️ 修改", { x: px + pw / 2 + 0.02, y: py + ph - 0.5, w: (pw - 0.24) / 2, h: 0.26, fontSize: 7, fontFace: "Arial", bold: true, color: "1A1A2E", align: "center", valign: "middle", margin: 0 });

  // Right side: key design points
  const dps = [
    { title: "📸 拍照即所得", desc: "用户只需拍一张照，\nAI自动完成剩余工作" },
    { title: "✏️ 用户可修改", desc: "AI识别非100%准确，\n用户可调整份量和热量" },
    { title: "⚡ 3秒出结果", desc: "拍照→AI→结果展示\n整个流程控制在3秒内" },
    { title: "🔄 低置信度标注", desc: "AI不确定时标注低置信度\n用户可手动修正" },
  ];
  dps.forEach((dp, i) => {
    const dx = 4.5, dy = 2.6 + i * 0.65;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: dx, y: dy, w: 4.8, h: 0.55, fill: { color: "F8F9FB" }, rectRadius: 0.05 });
    s.addText(dp.title, { x: dx + 0.15, y: dy + 0.05, w: 1.8, h: 0.2, fontSize: 10, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
    s.addText(dp.desc, { x: dx + 0.15, y: dy + 0.25, w: 4.5, h: 0.25, fontSize: 8, fontFace: "Arial", color: "666666", margin: 0 });
  });
}

// ══════════════════════════════════════════════
// SLIDE 5: 体重追踪页面
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "F0F4F8" };
  s.addText("体重追踪页面", { x: 0.5, y: 0.2, w: 5, h: 0.4, fontSize: 22, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
  s.addText("7日均线 · 趋势预测 · 体重日历 · 里程碑", { x: 0.5, y: 0.6, w: 6, h: 0.25, fontSize: 10, fontFace: "Arial", color: "777777", margin: 0 });

  const px = 5.5, py = 1.1, pw = 2.6, ph = 4.9;
  phoneFrame(s, px, py, pw, ph, T.bg, T.border);
  phoneStatus(s, px, py, pw, T.textMuted);

  s.addText("体重追踪", { x: px + 0.18, y: py + 0.4, w: pw - 0.36, h: 0.2, fontSize: 11, fontFace: "Arial", bold: true, color: T.text, margin: 0 });

  // Current weight card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 0.7, w: pw - 0.16, h: 0.8, fill: { color: "1A1A2E" }, rectRadius: 0.08 });
  s.addText("68.3", { x: px + 0.2, y: py + 0.72, w: 1.0, h: 0.4, fontSize: 28, fontFace: "Arial", bold: true, color: "FFFFFF", margin: 0 });
  s.addText("kg", { x: px + 1.15, y: py + 0.85, w: 0.3, h: 0.2, fontSize: 10, fontFace: "Arial", color: "8888AA", margin: 0 });
  s.addText("↓ 0.3kg  本周", { x: px + 0.2, y: py + 1.15, w: 1.0, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: "44AA99", margin: 0 });

  // Stats row
  const wstats = [
    { v: "82.0", l: "起始", c: "999999" },
    { v: "70.0", l: "目标", c: "FF8F5E" },
    { v: "13.7", l: "已减", c: "44AA99" },
    { v: "48天", l: "预计", c: "4A90D9" },
  ];
  const wsw = (pw - 0.2) / 4;
  wstats.forEach((ws, i) => {
    s.addText(ws.v, { x: px + 0.1 + i * wsw, y: py + 1.7, w: wsw, h: 0.16, fontSize: 10, fontFace: "Arial", bold: true, color: ws.c, align: "center", margin: 0 });
    s.addText(ws.l, { x: px + 0.1 + i * wsw, y: py + 1.85, w: wsw, h: 0.1, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, align: "center", margin: 0 });
  });

  // Chart area (simplified)
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 2.1, w: pw - 0.16, h: 1.2, fill: { color: T.cardBg }, rectRadius: 0.06 });

  // Fake chart lines
  s.addShape(pres.shapes.LINE, { x: px + 0.25, y: py + 2.45, w: pw - 0.5, h: 0, line: { color: "EEEEEE", width: 0.5 } });
  s.addShape(pres.shapes.LINE, { x: px + 0.25, y: py + 2.75, w: pw - 0.5, h: 0, line: { color: "EEEEEE", width: 0.5 } });
  s.addShape(pres.shapes.LINE, { x: px + 0.25, y: py + 3.05, w: pw - 0.5, h: 0, line: { color: "EEEEEE", width: 0.5 } });

  // Trend line (simulated as polyline with small dots)
  const dots = [0.72, 0.68, 0.65, 0.62, 0.64, 0.60, 0.58, 0.55, 0.56, 0.52, 0.50, 0.48];
  dots.forEach((dy, i) => {
    s.addShape(pres.shapes.OVAL, {
      x: px + 0.3 + i * 0.18, y: py + 2.3 + dy,
      w: 0.04, h: 0.04, fill: { color: T.accent },
    });
  });

  s.addText("─ 7日均线  ┈ 目标线", { x: px + 0.2, y: py + 3.0, w: pw - 0.4, h: 0.1, fontSize: 5, fontFace: "Arial", color: T.textMuted, margin: 0 });

  // Weight record input
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 3.5, w: pw - 0.16, h: 0.45, fill: { color: T.cardBg }, rectRadius: 0.06 });
  s.addText("记录今日体重", { x: px + 0.2, y: py + 3.5, w: 1.2, h: 0.45, fontSize: 8, fontFace: "Arial", bold: true, color: T.text, valign: "middle", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw - 0.55, y: py + 3.58, w: 0.45, h: 0.28, fill: { color: T.accent }, rectRadius: 0.04 });
  s.addText("保存", { x: px + pw - 0.55, y: py + 3.58, w: 0.45, h: 0.28, fontSize: 6, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

  // Milestone
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 4.1, w: pw - 0.16, h: 0.3, fill: { color: "FFF8E1" }, rectRadius: 0.04, line: { color: "FFD54F", width: 0.5 } });
  s.addText("🏆 里程碑！已减 5 斤 = 一桶金龙鱼油消失", { x: px + 0.18, y: py + 4.1, w: pw - 0.36, h: 0.3, fontSize: 6, fontFace: "Arial", color: "B8860B", valign: "middle", margin: 0 });

  phoneTabBar(s, px, py, pw, ph, ["首页", "记录", "分析", "我的"], 2, T.accent, T.text, T.textMuted, T.border);

  // Side notes
  const notes = [
    "⚖️ 顶部大数字：当前体重+周变化",
    "📊 四栏统计：起始/目标/已减/预计",
    "📉 趋势图：12点连线展示7日均线",
    "✏️ 快速输入框记录今日体重",
    "🏆 里程碑卡片：实物类比庆祝",
  ];
  notes.forEach((n, i) => {
    s.addText(n, { x: 0.5, y: 1.3 + i * 0.48, w: 4.5, h: 0.4, fontSize: 11, fontFace: "Arial", color: "444444", valign: "middle", margin: 0 });
  });
}

// ══════════════════════════════════════════════
// SLIDE 6: 运动记录 + 个人中心
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "F0F4F8" };
  s.addText("运动记录 + 个人中心", { x: 0.5, y: 0.2, w: 6, h: 0.4, fontSize: 20, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });

  // ── Left phone: 运动记录 ──
  const pl = 0.5, pyl = 0.9, pwl = 2.4, phl = 4.5;
  phoneFrame(s, pl, pyl, pwl, phl, T.bg, T.border);
  phoneStatus(s, pl, pyl, pwl, T.textMuted);
  s.addText("运动记录", { x: pl + 0.15, y: pyl + 0.35, w: pwl - 0.3, h: 0.18, fontSize: 10, fontFace: "Arial", bold: true, color: T.text, margin: 0 });

  // Add exercise card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pl + 0.1, y: pyl + 0.65, w: pwl - 0.2, h: 0.8, fill: { color: T.cardBg }, rectRadius: 0.06 });
  s.addText("添加运动", { x: pl + 0.2, y: pyl + 0.67, w: pwl - 0.4, h: 0.2, fontSize: 8, fontFace: "Arial", bold: true, color: T.text, margin: 0 });

  // Exercise type buttons
  const exTypes = ["🏃 跑步", "🏊 游泳", "🚴 骑行", "🏋️ 力量", "🧘 瑜伽", "🎯 其他"];
  exTypes.forEach((et, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: pl + 0.18 + col * 0.7, y: pyl + 0.92 + row * 0.22,
      w: 0.62, h: 0.18, fill: { color: T.iconBg }, rectRadius: 0.03,
    });
    s.addText(et, { x: pl + 0.18 + col * 0.7, y: pyl + 0.92 + row * 0.22, w: 0.62, h: 0.18, fontSize: 5.5, fontFace: "Arial", color: T.text, align: "center", valign: "middle", margin: 0 });
  });

  // Duration
  s.addText("时长", { x: pl + 0.2, y: pyl + 1.4, w: 0.4, h: 0.15, fontSize: 7, fontFace: "Arial", color: T.textMuted, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pl + 0.55, y: pyl + 1.38, w: 1.0, h: 0.2, fill: { color: T.cardBg }, rectRadius: 0.03, line: { color: T.border, width: 0.5 } });
  s.addText("30 分钟", { x: pl + 0.55, y: pyl + 1.38, w: 1.0, h: 0.2, fontSize: 7, fontFace: "Arial", color: T.text, align: "center", valign: "middle", margin: 0 });

  // Estimated calories
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pl + 0.1, y: pyl + 1.68, w: pwl - 0.2, h: 0.3, fill: { color: "E8F5E9" }, rectRadius: 0.04 });
  s.addText("预计消耗  ~280 kcal", { x: pl + 0.15, y: pyl + 1.68, w: pwl - 0.3, h: 0.3, fontSize: 8, fontFace: "Arial", bold: true, color: "388E3C", valign: "middle", margin: 0 });

  // Save button
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pl + 0.1, y: pyl + 2.08, w: pwl - 0.2, h: 0.28, fill: { color: T.btnPrimary }, rectRadius: 0.04 });
  s.addText("✓ 记录运动", { x: pl + 0.1, y: pyl + 2.08, w: pwl - 0.2, h: 0.28, fontSize: 7, fontFace: "Arial", bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });

  // Today's exercises
  s.addText("今日运动", { x: pl + 0.15, y: pyl + 2.55, w: pwl - 0.3, h: 0.15, fontSize: 8, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pl + 0.1, y: pyl + 2.75, w: pwl - 0.2, h: 0.4, fill: { color: T.cardBg }, rectRadius: 0.04 });
  s.addText("🏃 跑步 30分钟", { x: pl + 0.2, y: pyl + 2.77, w: 1.2, h: 0.15, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addText("消耗 280 kcal · 今日预算 +280", { x: pl + 0.2, y: pyl + 2.94, w: 1.6, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, margin: 0 });
  s.addText("280", { x: pl + pwl - 0.45, y: pyl + 2.77, w: 0.3, h: 0.3, fontSize: 9, fontFace: "Arial", bold: true, color: "44AA99", align: "right", valign: "middle", margin: 0 });

  phoneTabBar(s, pl, pyl, pwl, phl, ["首页", "记录", "分析", "我的"], 1, T.accent, T.text, T.textMuted, T.border);

  // ── Right phone: 个人中心 ──
  const pr = 3.4, pyr = 0.9, pwr = 2.4, phr = 4.5;
  phoneFrame(s, pr, pyr, pwr, phr, T.bg, T.border);
  phoneStatus(s, pr, pyr, pwr, T.textMuted);

  s.addText("我的", { x: pr + 0.15, y: pyr + 0.35, w: pwr - 0.3, h: 0.18, fontSize: 10, fontFace: "Arial", bold: true, color: T.text, margin: 0 });

  // Avatar + name
  s.addShape(pres.shapes.OVAL, { x: pr + 0.15, y: pyr + 0.65, w: 0.5, h: 0.5, fill: { color: T.iconBg } });
  s.addText("👤", { x: pr + 0.15, y: pyr + 0.65, w: 0.5, h: 0.5, fontSize: 16, align: "center", valign: "middle", margin: 0 });
  s.addText("小明", { x: pr + 0.75, y: pyr + 0.68, w: 1.2, h: 0.2, fontSize: 11, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
  s.addText("已坚持 37 天", { x: pr + 0.75, y: pyr + 0.88, w: 1.2, h: 0.14, fontSize: 6, fontFace: "Arial", color: T.textMuted, margin: 0 });

  // Menu items
  const menus = [
    { icon: "🎯", label: "减脂目标", sub: "82kg → 70kg · 预计48天", color: "FF8F5E" },
    { icon: "👤", label: "个人资料", sub: "身高/体重/年龄/性别", color: "4A90D9" },
    { icon: "🎨", label: "主题切换", sub: "冷静克制 · 温暖陪伴 · 清爽活力", color: "9B7EC4" },
    { icon: "🌟", label: "弹性日管理", sub: "本月剩余 3 天", color: "44AA99" },
    { icon: "🥗", label: "饮食偏好", sub: "忌口: 无 · 喜好: 中式", color: "66BB6A" },
    { icon: "⚙️", label: "设置", sub: "通知 · 隐私 · 关于", color: "999999" },
  ];

  let my = pyr + 1.35;
  menus.forEach((mu) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pr + 0.08, y: my, w: pwr - 0.16, h: 0.42, fill: { color: T.cardBg }, rectRadius: 0.04 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: pr + 0.16, y: my + 0.08, w: 0.26, h: 0.26, fill: { color: mu.color, transparency: 80 }, rectRadius: 0.04 });
    s.addText(mu.icon, { x: pr + 0.16, y: my + 0.08, w: 0.26, h: 0.26, fontSize: 8, align: "center", valign: "middle", margin: 0 });
    s.addText(mu.label, { x: pr + 0.5, y: my + 0.04, w: 1.5, h: 0.16, fontSize: 7, fontFace: "Arial", bold: true, color: T.text, margin: 0 });
    s.addText(mu.sub, { x: pr + 0.5, y: my + 0.22, w: 1.5, h: 0.12, fontSize: 5.5, fontFace: "Arial", color: T.textMuted, margin: 0 });
    s.addText("›", { x: pr + pwr - 0.35, y: my + 0.04, w: 0.2, h: 0.3, fontSize: 12, fontFace: "Arial", color: T.textMuted, align: "right", valign: "middle", margin: 0 });
    my += 0.47;
  });

  phoneTabBar(s, pr, pyr, pwr, phr, ["首页", "记录", "分析", "我的"], 3, T.accent, T.text, T.textMuted, T.border);

  // ── Labels ──
  s.addText("运动记录", { x: 0.5, y: 5.5, w: 2.4, h: 0.2, fontSize: 10, fontFace: "Arial", bold: true, color: "888888", align: "center", margin: 0 });
  s.addText("个人中心", { x: 3.4, y: 5.5, w: 2.4, h: 0.2, fontSize: 10, fontFace: "Arial", bold: true, color: "888888", align: "center", margin: 0 });
}

// ══════════════════════════════════════════════
// SLIDE 7: 三主题对比
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "1A1A2E" };
  s.addText("三主题可视化对比", { x: 0.5, y: 0.2, w: 9, h: 0.5, fontSize: 22, fontFace: "Arial", bold: true, color: "FFFFFF", margin: 0 });
  s.addText("用户可在「我的 → 主题切换」中自由选择", { x: 0.5, y: 0.65, w: 9, h: 0.25, fontSize: 10, fontFace: "Arial", color: "8888AA", margin: 0 });

  const themeDefs = [
    {
      name: "冷静克制", bg: "F8F9FB", fg: "1A1A2E", accent: "4A90D9", mood: "白天 · 数据感",
      tags: "Apple Health风格 / 干净 / 可信赖",
    },
    {
      name: "温暖陪伴", bg: "FDFAF5", fg: "3D3226", accent: "C4956A", mood: "晚上 · 治愈",
      tags: "Day One风格 / 柔和 / 日记感",
    },
    {
      name: "清爽活力", bg: "1A1A2E", fg: "F0F0F5", accent: "FF6B35", mood: "运动后 · 燃",
      tags: "Nike Run Club风格 / 动感 / 夜猫子",
    },
  ];

  themeDefs.forEach((td, i) => {
    const tx = 0.5 + i * 3.1;
    const ty = 1.2;

    // Card
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: tx, y: ty, w: 2.8, h: 3.8, fill: { color: td.bg }, rectRadius: 0.1, line: { color: "333355" } });

    // Accent bar
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: tx, y: ty, w: 2.8, h: 0.6, fill: { color: td.accent }, rectRadius: 0.1 });
    s.addShape(pres.shapes.RECTANGLE, { x: tx, y: ty + 0.3, w: 2.8, h: 0.3, fill: { color: td.accent } });

    s.addText(td.name, { x: tx + 0.2, y: ty + 0.05, w: 2.4, h: 0.5, fontSize: 16, fontFace: "Arial", bold: true, color: "FFFFFF", margin: 0 });

    // Mini phone preview (simplified)
    const mpx = tx + 0.55, mpy = ty + 0.85, mpw = 1.7, mph = 1.2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: mpx, y: mpy, w: mpw, h: mph, fill: { color: td.bg === "1A1A2E" ? "252540" : "FFFFFF" }, rectRadius: 0.08, line: { color: td.accent, width: 1 } });

    // Mini ring
    const mcx = mpx + mpw / 2, mcy = mpy + mph / 2, mrr = 0.25;
    s.addShape(pres.shapes.OVAL, { x: mcx - mrr, y: mcy - mrr, w: mrr * 2, h: mrr * 2, fill: { color: td.bg === "1A1A2E" ? "333355" : "E8ECF1" }, line: { color: td.accent, width: 2 } });
    s.addShape(pres.shapes.OVAL, { x: mcx - mrr + 0.04, y: mcy - mrr + 0.04, w: (mrr - 0.04) * 2, h: (mrr - 0.04) * 2, fill: { color: td.bg === "1A1A2E" ? "252540" : "FFFFFF" } });
    s.addText("780", { x: mcx - 0.25, y: mcy - 0.08, w: 0.5, h: 0.16, fontSize: 9, fontFace: "Arial", bold: true, color: td.fg, align: "center", margin: 0 });

    // Mood & tags
    s.addText(td.mood, { x: tx + 0.2, y: ty + 2.3, w: 2.4, h: 0.2, fontSize: 9, fontFace: "Arial", bold: true, color: td.fg, margin: 0 });
    s.addText(td.tags, { x: tx + 0.2, y: ty + 2.55, w: 2.4, h: 0.5, fontSize: 8, fontFace: "Arial", color: td.fg, opacity: 70, margin: 0 });

    // Swatch colors
    const swatches = [td.accent, td.fg, td.bg];
    swatches.forEach((sw, si) => {
      s.addShape(pres.shapes.RECTANGLE, { x: tx + 0.2 + si * 0.5, y: ty + 3.2, w: 0.4, h: 0.4, fill: { color: sw }, rectRadius: 0.04, line: { color: "DDDDDD", width: 0.5 } });
    });
  });
}

// ══════════════════════════════════════════════
// SLIDE 8: 用户旅程总览
// ══════════════════════════════════════════════
{
  const s = pres.addSlide();
  s.background = { color: "FFFFFF" };
  s.addText("用户核心旅程", { x: 0.5, y: 0.2, w: 9, h: 0.4, fontSize: 22, fontFace: "Arial", bold: true, color: "1A1A2E", margin: 0 });
  s.addText("从打开App到完成一日记录的标准流程", { x: 0.5, y: 0.6, w: 6, h: 0.25, fontSize: 10, fontFace: "Arial", color: "777777", margin: 0 });

  const journey = [
    { time: "07:30", title: "打开App", desc: "看到今日预算\n环形进度一目了然\n「还剩1620 kcal」", icon: "📱", color: "4A90D9" },
    { time: "08:00", title: "按推荐吃早餐", desc: "查看AI推荐\n一键确认「吃了」\n420 kcal 记录完毕", icon: "🥣", color: "44AA99" },
    { time: "12:00", title: "拍照记录午餐", desc: "拍照→AI识别\n识别结果确认\n530 kcal 自动记录", icon: "📸", color: "FF8F5E" },
    { time: "18:00", title: "看剩余预算", desc: "还剩多少可吃？\n按预算选晚餐\n不超标也有得吃", icon: "📊", color: "9B7EC4" },
    { time: "20:00", title: "记录运动", desc: "跑步30分钟\n消耗 280 kcal\n今日预算+280", icon: "🏃", color: "66BB6A" },
    { time: "21:30", title: "睡前复盘", desc: "今日达标 🎉\n连续第7天\n「节奏很好，继续保持」", icon: "✨", color: "F5A623" },
  ];

  journey.forEach((j, i) => {
    const jx = 0.3 + i * 1.55;
    const jy = 1.2;

    // Card
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: jx, y: jy, w: 1.38, h: 3.2, fill: { color: "F8F9FB" }, rectRadius: 0.08 });

    // Time badge
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: jx + 0.15, y: jy + 0.15, w: 1.08, h: 0.25, fill: { color: j.color, transparency: 85 }, rectRadius: 0.12 });
    s.addText(j.time, { x: jx + 0.15, y: jy + 0.15, w: 1.08, h: 0.25, fontSize: 8, fontFace: "Arial", bold: true, color: j.color, align: "center", valign: "middle", margin: 0 });

    // Icon
    s.addText(j.icon, { x: jx, y: jy + 0.5, w: 1.38, h: 0.3, fontSize: 20, align: "center", valign: "middle", margin: 0 });

    // Title
    s.addText(j.title, { x: jx + 0.1, y: jy + 0.85, w: 1.18, h: 0.25, fontSize: 9, fontFace: "Arial", bold: true, color: "1A1A2E", align: "center", margin: 0 });

    // Description
    s.addText(j.desc, { x: jx + 0.1, y: jy + 1.15, w: 1.18, h: 0.85, fontSize: 7, fontFace: "Arial", color: "666666", align: "center", lineSpacingMultiple: 1.5, margin: 0 });

    // Arrow between steps
    if (i < 5) {
      s.addText("→", { x: jx + 1.32, y: jy + 1.6, w: 0.2, h: 0.2, fontSize: 12, fontFace: "Arial", color: "CCCCCC", align: "center", margin: 0 });
    }
  });

  // Bottom insight
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.5, y: 4.7, w: 8.5, h: 0.55, fill: { color: "1A1A2E" }, rectRadius: 0.06 });
  s.addText("核心设计原则：每一步 ≤ 3次点击  ·  拍照到记录 ≤ 5秒  ·  超标不批评  ·  动态预算滚动调整", { x: 0.7, y: 4.7, w: 8.1, h: 0.55, fontSize: 9, fontFace: "Arial", color: "AAAAAA", valign: "middle", margin: 0 });
}

// ══════════════════════════════════════════════
// DONE
// ══════════════════════════════════════════════
pres.writeFile({ fileName: "/home/buer/fatloss-app/sketches/002-all-screens/完整界面设计.pptx" })
  .then(() => console.log("✅ PPT saved: 完整界面设计.pptx"))
  .catch((err) => console.error("Error:", err));
