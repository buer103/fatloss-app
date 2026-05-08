const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "Hermes Agent";
pres.title = "减脂健身App · 界面设计";

// ── Helper: draw a phone mockup ──
function addPhone(slide, theme, x, y) {
  const PW = 3.0, PH = 6.2; // phone dimensions
  const rx = 0.25; // corner radius for phone

  // Phone body shadow
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + 0.06, y: y + 0.06, w: PW, h: PH,
    fill: { color: "000000", transparency: 80 },
    rectRadius: rx,
  });

  // Phone body
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w: PW, h: PH,
    fill: { color: theme.bg },
    rectRadius: rx,
    line: { color: theme.border, width: 1.5 },
  });

  // Notch
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + PW / 2 - 0.5, y: y + 0.08, w: 1.0, h: 0.18,
    fill: { color: theme.fg, transparency: 80 },
    rectRadius: 0.09,
  });

  // Status bar
  slide.addText("9:41                              📶 🔋", {
    x: x + 0.2, y: y + 0.32, w: PW - 0.4, h: 0.2,
    fontSize: 6, fontFace: "Arial",
    color: theme.textMuted, align: "left",
  });

  // Title
  slide.addText("今日概览", {
    x: x + 0.25, y: y + 0.58, w: PW - 0.5, h: 0.25,
    fontSize: 13, fontFace: "Arial", bold: true,
    color: theme.text, margin: 0,
  });
  slide.addText("5月7日 周三 · 连续达标 7天 🔥", {
    x: x + 0.25, y: y + 0.82, w: PW - 0.5, h: 0.18,
    fontSize: 7, fontFace: "Arial",
    color: theme.textMuted, margin: 0,
  });

  // ── Ring progress ──
  const cx = x + PW / 2, cy = y + 1.55, rr = 0.55;

  // Background ring
  slide.addShape(pres.shapes.OVAL, {
    x: cx - rr, y: cy - rr, w: rr * 2, h: rr * 2,
    fill: { type: "solid", color: theme.ringBg },
    line: { color: theme.ringBg, width: 4 },
  });

  // Progress arc — simulate with a filled partial circle or just a thick ring
  // Use a smaller filled oval to fake the ring progress
  slide.addShape(pres.shapes.OVAL, {
    x: cx - rr + 0.08, y: cy - rr + 0.08, w: (rr - 0.08) * 2, h: (rr - 0.08) * 2,
    fill: { color: theme.bg },
  });

  // Progress bar fake — arc pie slice
  // We'll use a half circle rotate trick
  // Simpler: just show the center numbers clearly
  slide.addText("780", {
    x: cx - 0.5, y: cy - 0.22, w: 1.0, h: 0.3,
    fontSize: 22, fontFace: "Arial", bold: true,
    color: theme.text, align: "center", valign: "middle", margin: 0,
  });
  slide.addText("剩余 kcal", {
    x: cx - 0.5, y: cy + 0.08, w: 1.0, h: 0.18,
    fontSize: 7, fontFace: "Arial",
    color: theme.textMuted, align: "center", margin: 0,
  });

  // Stats row
  const statsY = y + 2.2;
  const statColors = [
    { label: "已摄入", val: "1,100" },
    { label: "预算", val: "1,900" },
    { label: "运动", val: "+280" },
  ];
  const statW = (PW - 0.5) / 3;
  statColors.forEach((s, i) => {
    slide.addText(s.val, {
      x: x + 0.25 + i * statW, y: statsY, w: statW, h: 0.22,
      fontSize: 13, fontFace: "Arial", bold: true,
      color: i === 2 ? "44AA99" : theme.text,
      align: "center", margin: 0,
    });
    slide.addText(s.label, {
      x: x + 0.25 + i * statW, y: statsY + 0.22, w: statW, h: 0.15,
      fontSize: 6, fontFace: "Arial",
      color: theme.textMuted, align: "center", margin: 0,
    });
  });

  // ── Meal cards ──
  const meals = [
    { icon: "🥣", name: "燕麦牛奶 + 鸡蛋", detail: "早餐 · 推荐", cal: "420", done: true },
    { icon: "🍗", name: "鸡胸沙拉 + 杂粮饭", detail: "午餐 · 拍照识别", cal: "530", done: true },
    { icon: "🐟", name: "清蒸鱼 + 西兰花", detail: "晚餐 · 推荐 440 kcal", cal: "—", done: false },
  ];

  let my = y + 2.75;
  const CH = 0.42; // card height

  // Section title
  slide.addText("🍽️ 今日饮食", {
    x: x + 0.25, y: my - 0.05, w: PW - 0.5, h: 0.2,
    fontSize: 8, fontFace: "Arial", bold: true,
    color: theme.text, margin: 0,
  });
  my += 0.18;

  meals.forEach((m) => {
    // Card background
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x + 0.2, y: my, w: PW - 0.4, h: CH,
      fill: { color: theme.cardBg },
      rectRadius: 0.06,
    });

    // Icon
    slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: x + 0.28, y: my + 0.06, w: 0.3, h: 0.3,
      fill: { color: theme.iconBg },
      rectRadius: 0.05,
    });
    slide.addText(m.icon, {
      x: x + 0.28, y: my + 0.06, w: 0.3, h: 0.3,
      fontSize: 10, align: "center", valign: "middle", margin: 0,
    });

    // Name + detail
    slide.addText(m.name, {
      x: x + 0.65, y: my + 0.04, w: 1.4, h: 0.16,
      fontSize: 8, fontFace: "Arial", bold: true,
      color: m.done ? theme.text : theme.textMuted, margin: 0,
    });
    slide.addText(m.detail, {
      x: x + 0.65, y: my + 0.2, w: 1.4, h: 0.14,
      fontSize: 6, fontFace: "Arial",
      color: theme.textMuted, margin: 0,
    });

    // Calories
    slide.addText(m.cal, {
      x: x + PW - 0.7, y: my + 0.04, w: 0.4, h: 0.16,
      fontSize: 9, fontFace: "Arial", bold: true,
      color: m.done ? theme.text : theme.textMuted,
      align: "right", margin: 0,
    });

    // Checkmark
    if (m.done) {
      slide.addShape(pres.shapes.OVAL, {
        x: x + PW - 0.35, y: my + 0.22, w: 0.16, h: 0.16,
        fill: { color: theme.accent },
      });
      slide.addText("✓", {
        x: x + PW - 0.35, y: my + 0.22, w: 0.16, h: 0.16,
        fontSize: 7, color: "FFFFFF", align: "center", valign: "middle", margin: 0,
      });
    } else {
      slide.addShape(pres.shapes.OVAL, {
        x: x + PW - 0.35, y: my + 0.22, w: 0.16, h: 0.16,
        fill: { color: theme.bg },
        line: { color: theme.textMuted, width: 1 },
      });
    }

    my += CH + 0.07;
  });

  // Emotion bar
  const ey = my + 0.02;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + 0.25, y: ey, w: PW - 0.5, h: 0.28,
    fill: { color: theme.emotionBg },
    rectRadius: 0.06,
  });
  slide.addText("节奏很好，继续保持 ✨ · 比计划快 3 天", {
    x: x + 0.35, y: ey, w: PW - 0.7, h: 0.28,
    fontSize: 7, fontFace: "Arial",
    color: theme.emotionText, align: "center", valign: "middle", margin: 0,
  });

  // Action buttons
  const by = ey + 0.38;
  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + 0.2, y: by, w: (PW - 0.5) / 2, h: 0.32,
    fill: { color: theme.btnPrimary },
    rectRadius: 0.06,
  });
  slide.addText("📸 拍照记录", {
    x: x + 0.2, y: by, w: (PW - 0.5) / 2, h: 0.32,
    fontSize: 8, fontFace: "Arial", bold: true,
    color: theme.btnText, align: "center", valign: "middle", margin: 0,
  });

  slide.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: x + PW / 2 + 0.05, y: by, w: (PW - 0.5) / 2, h: 0.32,
    fill: { color: theme.btnSecondary },
    rectRadius: 0.06,
  });
  slide.addText("🏃 记录运动", {
    x: x + PW / 2 + 0.05, y: by, w: (PW - 0.5) / 2, h: 0.32,
    fontSize: 8, fontFace: "Arial", bold: true,
    color: theme.btnTextSecondary,
    align: "center", valign: "middle", margin: 0,
  });

  // Tab bar
  const ty = PH - 0.5;
  slide.addShape(pres.shapes.LINE, {
    x: x + 0.2, y: ty - 0.02, w: PW - 0.4, h: 0,
    line: { color: theme.border, width: 0.5 },
  });
  const tabs = ["◉ 首页", "📋 记录", "📊 分析", "👤 我的"];
  const tw = (PW - 0.4) / 4;
  tabs.forEach((t, i) => {
    slide.addText(t, {
      x: x + 0.2 + i * tw, y: ty, w: tw, h: 0.35,
      fontSize: 6, fontFace: "Arial",
      color: i === 0 ? theme.accent : theme.textMuted,
      align: "center", valign: "top", margin: 0,
    });
  });
}

// ── Theme definitions ──
const themes = {
  a: {
    name: "冷静克制",
    bg: "F8F9FB",
    fg: "1A1A2E",
    border: "E8ECF1",
    text: "1A1A2E",
    textMuted: "999999",
    ringBg: "E8ECF1",
    accent: "4A90D9",
    cardBg: "FFFFFF",
    iconBg: "F0F4F8",
    emotionBg: "EEF3F9",
    emotionText: "4A6D8C",
    btnPrimary: "1A1A2E",
    btnText: "FFFFFF",
    btnSecondary: "E8ECF1",
    btnTextSecondary: "1A1A2E",
  },
  b: {
    name: "温暖陪伴",
    bg: "FDFAF5",
    fg: "3D3226",
    border: "E8DDD0",
    text: "3D3226",
    textMuted: "B0A590",
    ringBg: "E8DDD0",
    accent: "C4956A",
    cardBg: "FAF5ED",
    iconBg: "F0E8D8",
    emotionBg: "FAF3E8",
    emotionText: "8B7355",
    btnPrimary: "3D3226",
    btnText: "FDFAF5",
    btnSecondary: "F0E8D8",
    btnTextSecondary: "3D3226",
  },
  c: {
    name: "清爽活力",
    bg: "1A1A2E",
    fg: "F0F0F5",
    border: "333355",
    text: "F0F0F5",
    textMuted: "8888AA",
    ringBg: "333355",
    accent: "FF6B35",
    cardBg: "252540",
    iconBg: "333355",
    emotionBg: "332222",
    emotionText: "FFAA7A",
    btnPrimary: "FF6B35",
    btnText: "FFFFFF",
    btnSecondary: "333355",
    btnTextSecondary: "F0F0F5",
  },
};

// ═══════════════════════════════════════════
// Slide 0: Cover
// ═══════════════════════════════════════════
const s0 = pres.addSlide();
s0.background = { color: "1A1A2E" };

s0.addText("减脂健身App", {
  x: 0.8, y: 1.0, w: 8, h: 0.8,
  fontSize: 40, fontFace: "Arial", bold: true,
  color: "FFFFFF", margin: 0,
});
s0.addText("FitFuel", {
  x: 0.8, y: 1.7, w: 8, h: 0.5,
  fontSize: 20, fontFace: "Arial",
  color: "FF8F5E", margin: 0,
});
s0.addText("界面设计方案 · 三主题可切换", {
  x: 0.8, y: 2.3, w: 8, h: 0.4,
  fontSize: 16, fontFace: "Arial",
  color: "8888AA", margin: 0,
});

// Mini phone previews
const miniW = 1.8, miniH = 3.8;
const miniY = 1.0;
["a", "b", "c"].forEach((t, i) => {
  const mx = 6.0 + i * 0.4 + i * miniW;
  addPhone(s0, themes[t], mx, miniY);
  s0.addText(themes[t].name, {
    x: mx, y: miniY + miniH + 0.1, w: miniW, h: 0.3,
    fontSize: 10, fontFace: "Arial", bold: true,
    color: "FFFFFF", align: "center", margin: 0,
  });
});

s0.addText("AI-powered calorie tracking · Dynamic budget engine · Multi-theme UX", {
  x: 0.8, y: 4.2, w: 4.5, h: 0.3,
  fontSize: 10, fontFace: "Arial",
  color: "666688", margin: 0,
});

// Divider
s0.addShape(pres.shapes.LINE, {
  x: 0.8, y: 4.6, w: 4.0, h: 0,
  line: { color: "FF8F5E", width: 2 },
});

// ═══════════════════════════════════════════
// Slides 1-3: Three themes side by side
// ═══════════════════════════════════════════

const slideConfigs = [
  { theme: "a", bg: "F0F4F8", accent: "4A90D9" },
  { theme: "b", bg: "F5EFE6", accent: "C4956A" },
  { theme: "c", bg: "0F0F1A", accent: "FF6B35" },
];

slideConfigs.forEach((cfg) => {
  const s = pres.addSlide();
  s.background = { color: cfg.bg };

  // Theme label
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 0.3, w: 1.5, h: 0.35,
    fill: { color: cfg.accent },
    rectRadius: 0.15,
  });
  s.addText(themes[cfg.theme].name, {
    x: 0.5, y: 0.3, w: 1.5, h: 0.35,
    fontSize: 11, fontFace: "Arial", bold: true,
    color: "FFFFFF", align: "center", valign: "middle", margin: 0,
  });

  // Description
  const descs = {
    a: "灰白底 · 蓝环 · SF字体 — 白天数据感，冷静可信赖",
    b: "暖米色 · 金棕环 · 衬线体 — 柔和治愈，像写日记",
    c: "深黑 · 橙红渐变 · 发光环 — 运动后打开，燃起来",
  };
  s.addText(descs[cfg.theme], {
    x: 2.3, y: 0.3, w: 6.5, h: 0.35,
    fontSize: 11, fontFace: "Arial",
    color: cfg.theme === "c" ? "AAAAAA" : "555555",
    valign: "middle", margin: 0,
  });

  // Main phone
  addPhone(s, themes[cfg.theme], 3.5, 1.0);

  // Side notes
  const notesX = 0.5, notesY = 1.2;
  const noteItems = [
    { icon: "🎯", text: "环形进度一目了然" },
    { icon: "📊", text: "三栏统计摄入/预算/运动" },
    { icon: "🍽️", text: "今日饮食卡片式列表" },
    { icon: "💬", text: "情绪反馈实时鼓励" },
    { icon: "📸", text: "拍照记录一键入口" },
  ];

  noteItems.forEach((item, i) => {
    const ny = notesY + i * 0.6;
    s.addText(item.icon + "  " + item.text, {
      x: notesX, y: ny, w: 2.6, h: 0.5,
      fontSize: 11, fontFace: "Arial",
      color: cfg.theme === "c" ? "CCCCCC" : "444444",
      margin: 0,
    });
  });

  // Feature highlight at bottom
  const highlights = {
    a: "适合：工作间隙查看 · 数据驱动型用户 · 追求效率感",
    b: "适合：晚上复盘 · 希望被温柔对待 · 日记型用户",
    c: "适合：运动后打开 · 追求动感 · 夜猫子型用户",
  };
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: 4.6, w: 8.5, h: 0.55,
    fill: { color: cfg.theme === "c" ? "1A1A2E" : "FFFFFF" },
    rectRadius: 0.08,
    shadow: { type: "outer", blur: 8, offset: 2, color: "000000", opacity: 0.08, angle: 135 },
  });
  s.addText(highlights[cfg.theme], {
    x: 0.7, y: 4.6, w: 8.1, h: 0.55,
    fontSize: 9, fontFace: "Arial",
    color: cfg.theme === "c" ? "AAAAAA" : "777777",
    valign: "middle", margin: 0,
  });
});

// ═══════════════════════════════════════════
// Slide 4: 其他页面预览
// ═══════════════════════════════════════════
const s4 = pres.addSlide();
s4.background = { color: "F8F9FB" };
s4.addText("其他关键页面", {
  x: 0.5, y: 0.3, w: 9, h: 0.5,
  fontSize: 24, fontFace: "Arial", bold: true,
  color: "1A1A2E", margin: 0,
});

// Page thumbnails
const pages = [
  { title: "饮食记录", desc: "拍照识别 · 手动搜索\n食物数据库 · 一键确认", color: "4A90D9" },
  { title: "体重追踪", desc: "7日均线 · 趋势图\n预期vs实际 · 里程碑", color: "5BA0B9" },
  { title: "运动记录", desc: "运动类型 · MET估算\n消耗联动预算", color: "6BBF8A" },
  { title: "个人中心", desc: "档案编辑 · 目标设定\n弹性日管理 · 主题切换", color: "9B7EC4" },
];

pages.forEach((p, i) => {
  const px = 0.5 + i * 2.2;
  const py = 1.2;

  // Card
  s4.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: px, y: py, w: 2.0, h: 3.5,
    fill: { color: "FFFFFF" },
    rectRadius: 0.1,
    shadow: { type: "outer", blur: 6, offset: 1, color: "000000", opacity: 0.06, angle: 135 },
  });

  // Header bar
  s4.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x: px, y: py, w: 2.0, h: 0.55,
    fill: { color: p.color },
    rectRadius: 0.1,
  });
  // cover bottom corners to keep only top rounded
  s4.addShape(pres.shapes.RECTANGLE, {
    x: px, y: py + 0.35, w: 2.0, h: 0.2,
    fill: { color: p.color },
  });

  s4.addText(p.title, {
    x: px, y: py, w: 2.0, h: 0.55,
    fontSize: 13, fontFace: "Arial", bold: true,
    color: "FFFFFF", align: "center", valign: "middle", margin: 0,
  });

  // Description
  s4.addText(p.desc, {
    x: px + 0.15, y: py + 0.8, w: 1.7, h: 1.8,
    fontSize: 10, fontFace: "Arial",
    color: "666666", align: "center", valign: "top",
    lineSpacingMultiple: 1.6, margin: 0,
  });

  // Bottom indicator
  s4.addShape(pres.shapes.LINE, {
    x: px + 0.4, y: py + 3.0, w: 1.2, h: 0,
    line: { color: p.color, width: 2 },
  });
});

// ═══════════════════════════════════════════
// Slide 5: 设计系统
// ═══════════════════════════════════════════
const s5 = pres.addSlide();
s5.background = { color: "1A1A2E" };
s5.addText("设计系统 · Design System", {
  x: 0.5, y: 0.4, w: 9, h: 0.5,
  fontSize: 24, fontFace: "Arial", bold: true,
  color: "FFFFFF", margin: 0,
});

// Color palette rows
const paletteRows = [
  {
    label: "主题A · 冷静克制",
    colors: [
      { hex: "F8F9FB", name: "背景" },
      { hex: "1A1A2E", name: "主文字" },
      { hex: "4A90D9", name: "强调色" },
      { hex: "E8ECF1", name: "边框" },
    ],
  },
  {
    label: "主题B · 温暖陪伴",
    colors: [
      { hex: "FDFAF5", name: "背景" },
      { hex: "3D3226", name: "主文字" },
      { hex: "C4956A", name: "强调色" },
      { hex: "E8DDD0", name: "边框" },
    ],
  },
  {
    label: "主题C · 清爽活力",
    colors: [
      { hex: "1A1A2E", name: "背景" },
      { hex: "F0F0F5", name: "主文字" },
      { hex: "FF6B35", name: "强调色" },
      { hex: "333355", name: "边框" },
    ],
  },
];

paletteRows.forEach((row, ri) => {
  const ry = 1.2 + ri * 1.3;

  s5.addText(row.label, {
    x: 0.5, y: ry, w: 3.0, h: 0.3,
    fontSize: 11, fontFace: "Arial", bold: true,
    color: "AAAAAA", margin: 0,
  });

  row.colors.forEach((c, ci) => {
    const cx = 3.8 + ci * 1.5;

    s5.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x: cx, y: ry, w: 1.2, h: 0.7,
      fill: { color: c.hex },
      rectRadius: 0.06,
      line: { color: "444466", width: 0.5 },
    });
    s5.addText("#" + c.hex, {
      x: cx, y: ry + 0.75, w: 1.2, h: 0.2,
      fontSize: 7, fontFace: "Consolas",
      color: "888888", align: "center", margin: 0,
    });
    s5.addText(c.name, {
      x: cx, y: ry + 0.92, w: 1.2, h: 0.15,
      fontSize: 7, fontFace: "Arial",
      color: "666688", align: "center", margin: 0,
    });
  });
});

// Typography
s5.addText("Typography", {
  x: 0.5, y: 5.0, w: 3, h: 0.3,
  fontSize: 14, fontFace: "Arial", bold: true,
  color: "AAAAAA", margin: 0,
});
s5.addText("标题: 26px Bold · 正文: 15px · 辅助: 13px\n数字: 36px Extra Bold · 标签: 11px\nSF Pro Display (A/C) / Georgia (B)", {
  x: 0.5, y: 5.3, w: 8, h: 0.5,
  fontSize: 9, fontFace: "Arial",
  color: "666688", margin: 0,
});

// ── Save ──
pres.writeFile({ fileName: "/home/buer/fatloss-app/sketches/001-dashboard-themes/界面设计.pptx" })
  .then(() => console.log("PPT saved: 界面设计.pptx"))
  .catch((err) => console.error("Error:", err));
