const pptxgen = require('pptxgenjs');
const pres = new pptxgen();
pres.layout = 'LAYOUT_16x9';
pres.author = 'Hermes Agent';
pres.title = '减脂健身App · 第2批补充界面';

// ────── HELPERS ──────
function phoneFrame(s, x, y, pw, ph, bg, border) {
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x + 0.03, y: y + 0.03, w: pw, h: ph, fill: { color: '000000', transparency: 88 }, rectRadius: 0.18 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w: pw, h: ph, fill: { color: bg }, rectRadius: 0.18, line: { color: border, width: 1 } });
}
function phoneStatus(s, x, y, w, c) {
  s.addText('9:41', { x: x + 0.16, y: y + 0.05, w: 0.8, h: 0.15, fontSize: 5.5, fontFace: 'Arial', bold: true, color: c, margin: 0 });
}
function phoneTab(s, x, y, w, ph, tabs, active, accent, tc, mc, bc) {
  const ty = y + ph - 0.38;
  s.addShape(pres.shapes.LINE, { x: x + 0.12, y: ty, w: w - 0.24, h: 0, line: { color: bc, width: 0.5 } });
  const tw = (w - 0.24) / tabs.length;
  tabs.forEach((t, i) => {
    s.addText(t, { x: x + 0.12 + i * tw, y: ty + 0.02, w: tw, h: 0.28, fontSize: 5, fontFace: 'Arial', color: i === active ? accent : mc, align: 'center', valign: 'top', margin: 0 });
  });
}

const C = { bg: 'F8F9FB', card: 'FFFFFF', text: '1A1A2E', mute: '999999', accent: '4A90D9', border: 'E8ECF1', icon: 'F0F4F8', btn1: '1A1A2E', btn2: 'E8ECF1' };

// ═══════════════════════════════════════════
// SLIDE 1: AI食谱推荐详细交互
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: 'F0F4F8' };
  s.addText('AI食谱推荐 · 详细交互', { x: 0.3, y: 0.1, w: 5, h: 0.3, fontSize: 16, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('基于动态预算生成三餐 · 可换菜 · 可全部换一批', { x: 0.3, y: 0.4, w: 6, h: 0.18, fontSize: 8, fontFace: 'Arial', color: '777777', margin: 0 });

  // ── Phone 1: 食谱卡片展开 ──
  const px = 0.4, py = 0.8, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);
  s.addText('今日食谱', { x: px + 0.14, y: py + 0.3, w: pw - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('预算 1620 kcal · 为你搭配了 1500', { x: px + 0.14, y: py + 0.5, w: pw - 0.28, h: 0.12, fontSize: 6, fontFace: 'Arial', color: C.mute, margin: 0 });

  // All refresh
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw - 1.0, y: py + 0.3, w: 0.85, h: 0.22, fill: { color: C.icon }, rectRadius: 0.11 });
  s.addText('🔄 全部换批', { x: px + pw - 1.0, y: py + 0.3, w: 0.85, h: 0.22, fontSize: 5, fontFace: 'Arial', color: C.accent, align: 'center', valign: 'middle', margin: 0 });

  // Meal cards with swap
  const recipeMeals = [
    { icon: '🥣', name: '燕麦+鸡蛋+牛奶', cal: '420', pct: 28, meal: '早餐', opts: ['全麦面包+蛋', '小米粥+蛋'] },
    { icon: '🍗', name: '鸡胸沙拉+杂粮饭', cal: '550', pct: 37, meal: '午餐', opts: ['牛肉沙拉', '三文鱼饭'] },
    { icon: '🐟', name: '清蒸鱼+西兰花', cal: '440', pct: 29, meal: '晚餐', opts: ['鸡胸+青菜', '豆腐煲'] },
    { icon: '🍎', name: '苹果', cal: '90', pct: 6, meal: '加餐', opts: ['酸奶', '坚果'] },
  ];
  const ch = 0.68;
  let my = py + 0.75;
  recipeMeals.forEach((m) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: my, w: pw - 0.16, h: ch, fill: { color: C.card }, rectRadius: 0.06 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.16, y: my + 0.1, w: 0.3, h: 0.3, fill: { color: C.icon }, rectRadius: 0.06 });
    s.addText(m.icon, { x: px + 0.16, y: my + 0.1, w: 0.3, h: 0.3, fontSize: 10, align: 'center', valign: 'middle', margin: 0 });
    s.addText(m.meal, { x: px + 0.52, y: my + 0.06, w: 0.6, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: C.mute, margin: 0 });
    s.addText(m.name, { x: px + 0.52, y: my + 0.2, w: 1.2, h: 0.16, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
    s.addText(m.cal + ' kcal', { x: px + 0.52, y: my + 0.38, w: 0.8, h: 0.1, fontSize: 5.5, fontFace: 'Arial', color: C.accent, margin: 0 });

    // Swap button
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw - 0.6, y: my + 0.15, w: 0.48, h: 0.22, fill: { color: C.btn2 }, rectRadius: 0.11 });
    s.addText('换一个', { x: px + pw - 0.6, y: my + 0.15, w: 0.48, h: 0.22, fontSize: 5, fontFace: 'Arial', color: C.text, align: 'center', valign: 'middle', margin: 0 });

    // Confirm
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw - 0.6, y: my + 0.4, w: 0.48, h: 0.22, fill: { color: C.accent }, rectRadius: 0.11 });
    s.addText('✓ 吃了', { x: px + pw - 0.6, y: my + 0.4, w: 0.48, h: 0.22, fontSize: 5, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

    // Alternate options (tiny)
    s.addText(m.opts.join(' | '), { x: px + 0.52, y: my + 0.52, w: pw - 1.3, h: 0.1, fontSize: 4.5, fontFace: 'Arial', color: 'CCCCCC', margin: 0 });

    my += ch + 0.06;
  });

  // Buffer note
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: my + 0.02, w: pw - 0.16, h: 0.18, fill: { color: 'EEF3F9' }, rectRadius: 0.04 });
  s.addText('💡 留了 120 kcal 缓冲，可以喝杯牛奶', { x: px + 0.16, y: my + 0.02, w: pw - 0.32, h: 0.18, fontSize: 5, fontFace: 'Arial', color: '4A6D8C', valign: 'middle', margin: 0 });

  phoneTab(s, px, py, pw, ph, ['首页', '记录', '分析', '我的'], 0, C.accent, C.text, C.mute, C.border);

  // ── Phone 2: 换菜弹窗 ──
  const p2x = 3.2, p2y = 0.8, p2w = 2.4, p2h = 4.6;
  phoneFrame(s, p2x, p2y, p2w, p2h, C.bg, C.border);
  phoneStatus(s, p2x, p2y, p2w, C.mute);
  s.addText('今日食谱', { x: p2x + 0.14, y: p2y + 0.3, w: p2w - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Overlay background
  s.addShape(pres.shapes.RECTANGLE, { x: p2x, y: p2y, w: p2w, h: p2h, fill: { color: '000000', transparency: 60 } });

  // Bottom sheet
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.04, y: p2y + 1.6, w: p2w - 0.08, h: 2.9, fill: { color: 'FFFFFF' }, rectRadius: 0.12 });
  s.addText('换午餐', { x: p2x + 0.18, y: p2y + 1.75, w: p2w - 0.36, h: 0.2, fontSize: 9, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('热量相同 ~550 kcal', { x: p2x + 0.18, y: p2y + 1.95, w: p2w - 0.36, h: 0.12, fontSize: 6, fontFace: 'Arial', color: C.mute, margin: 0 });

  const swaps = [
    { name: '牛肉沙拉 + 全麦面包', cal: '540', selected: true },
    { name: '三文鱼饭 + 蔬菜', cal: '560', selected: false },
    { name: '鸡胸意面 + 沙拉', cal: '545', selected: false },
    { name: '豆腐蔬菜煲 + 米饭', cal: '535', selected: false },
  ];
  let sy = p2y + 2.2;
  swaps.forEach((sw) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.12, y: sy, w: p2w - 0.24, h: 0.38, fill: { color: sw.selected ? 'EEF3F9' : 'F8F9FB' }, rectRadius: 0.04, line: { color: sw.selected ? C.accent : 'EEEEEE', width: sw.selected ? 1 : 0.5 } });
    s.addText(sw.name, { x: p2x + 0.22, y: sy + 0.02, w: p2w - 0.7, h: 0.16, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
    s.addText(sw.cal + ' kcal', { x: p2x + 0.22, y: sy + 0.2, w: 0.8, h: 0.1, fontSize: 5, fontFace: 'Arial', color: C.mute, margin: 0 });
    if (sw.selected) {
      s.addText('✓', { x: p2x + p2w - 0.35, y: sy + 0.06, w: 0.2, h: 0.2, fontSize: 10, fontFace: 'Arial', bold: true, color: C.accent, align: 'center', valign: 'middle', margin: 0 });
    }
    sy += 0.42;
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.12, y: sy + 0.06, w: p2w - 0.24, h: 0.32, fill: { color: C.btn1 }, rectRadius: 0.06 });
  s.addText('确认更换', { x: p2x + 0.12, y: sy + 0.06, w: p2w - 0.24, h: 0.32, fontSize: 8, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

  // Side notes
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 0.9, w: 3.7, h: 4.3, fill: { color: 'FFFFFF' }, rectRadius: 0.06, shadow: { type: 'outer', blur: 6, offset: 1, color: '000000', opacity: 0.05, angle: 135 } });
  s.addText('食谱推荐交互设计', { x: 6.2, y: 1.05, w: 3.3, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  const notes = [
    '每餐展示 1 个推荐 + 替代选项预览',
    '[换一个] → 底部弹窗，同热量档选菜',
    '[全部换批] → 一键刷新整日食谱',
    '[✓ 吃了] → 一键确认，自动记录到日记',
    '替代菜从同一热量档菜库随机抽取',
    '避免与前2天重复 + 排除用户忌口',
    '缓冲说明让用户知道还有余量',
  ];
  notes.forEach((n, i) => {
    s.addText(n, { x: 6.2, y: 1.5 + i * 0.4, w: 3.3, h: 0.35, fontSize: 7.5, fontFace: 'Arial', color: '555555', valign: 'top', margin: 0 });
  });
}

// ═══════════════════════════════════════════
// SLIDE 2: 弹性日
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: 'F0F4F8' };
  s.addText('弹性日机制 · Cheat Day', { x: 0.3, y: 0.1, w: 5, h: 0.3, fontSize: 16, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('每月4天弹性日 · 当天不减肥 · 消除负罪感 · 目标自动顺延', { x: 0.3, y: 0.4, w: 6, h: 0.18, fontSize: 8, fontFace: 'Arial', color: '777777', margin: 0 });

  // ── Phone 1: 弹性日设置 ──
  const px = 0.4, py = 0.8, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);
  s.addText('弹性日管理', { x: px + 0.14, y: py + 0.3, w: pw - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Quota card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 0.65, w: pw - 0.16, h: 0.5, fill: { color: 'EDE7F6' }, rectRadius: 0.06 });
  s.addText('本月剩余  3 天', { x: px + 0.18, y: py + 0.68, w: pw - 0.36, h: 0.18, fontSize: 10, fontFace: 'Arial', bold: true, color: '7B5EA7', margin: 0 });
  s.addText('每月配额4天 · 不累积到下月', { x: px + 0.18, y: py + 0.88, w: pw - 0.36, h: 0.14, fontSize: 5.5, fontFace: 'Arial', color: '9B7EC4', margin: 0 });

  // Mini calendar
  s.addText('5月', { x: px + 0.14, y: py + 1.35, w: pw - 0.28, h: 0.15, fontSize: 8, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  const calDays = ['一','二','三','四','五','六','日'];
  calDays.forEach((d, i) => {
    s.addText(d, { x: px + 0.1 + i * 0.32, y: py + 1.55, w: 0.3, h: 0.12, fontSize: 5, fontFace: 'Arial', color: C.mute, align: 'center', margin: 0 });
  });

  // Calendar days 1-31
  for (let d = 1; d <= 31; d++) {
    const col = (d + 0) % 7;
    const row = Math.floor((d + 0) / 7);
    const cx = px + 0.1 + col * 0.32, cy = py + 1.7 + row * 0.25;

    // Mark some as cheat days
    const isCheat = d === 3 || d === 10 || d === 17;
    const isToday = d === 7;
    const isPast = d < 7;

    if (isCheat) {
      s.addShape(pres.shapes.OVAL, { x: cx + 0.02, y: cy + 0.02, w: 0.22, h: 0.22, fill: { color: 'C4956A' } });
      s.addText(String(d), { x: cx + 0.02, y: cy + 0.02, w: 0.22, h: 0.22, fontSize: 5.5, fontFace: 'Arial', color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
    } else if (isToday) {
      s.addShape(pres.shapes.OVAL, { x: cx + 0.02, y: cy + 0.02, w: 0.22, h: 0.22, fill: { color: C.accent } });
      s.addText(String(d), { x: cx + 0.02, y: cy + 0.02, w: 0.22, h: 0.22, fontSize: 5.5, fontFace: 'Arial', color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
    } else if (isPast) {
      s.addText(String(d), { x: cx + 0.02, y: cy + 0.02, w: 0.22, h: 0.22, fontSize: 5.5, fontFace: 'Arial', color: 'DDDDDD', align: 'center', valign: 'middle', margin: 0 });
    }
  }

  // Rule card
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 3.0, w: pw - 0.16, h: 0.45, fill: { color: 'FFFFFF' }, rectRadius: 0.05 });
  s.addText('弹性日规则', { x: px + 0.18, y: py + 3.02, w: pw - 0.36, h: 0.15, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('预算=TDEE · 不扣缺口 · 目标延1天', { x: px + 0.18, y: py + 3.2, w: pw - 0.36, h: 0.1, fontSize: 5, fontFace: 'Arial', color: C.mute, margin: 0 });
  s.addText('今天不减肥，享受吧 🥂', { x: px + 0.18, y: py + 3.32, w: pw - 0.36, h: 0.1, fontSize: 5.5, fontFace: 'Arial', color: 'C4956A', italic: true, margin: 0 });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 3.6, w: pw - 0.16, h: 0.32, fill: { color: 'C4956A' }, rectRadius: 0.06 });
  s.addText('🎉 将今天设为弹性日', { x: px + 0.08, y: py + 3.6, w: pw - 0.16, h: 0.32, fontSize: 7, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

  phoneTab(s, px, py, pw, ph, ['首页', '记录', '分析', '我的'], 3, C.accent, C.text, C.mute, C.border);

  // ── Phone 2: 弹性日当天仪表盘 ──
  const p2x = 3.2, p2y = 0.8, p2w = 2.4, p2h = 4.6;
  phoneFrame(s, p2x, p2y, p2w, p2h, 'FDFAF5', 'E8DDD0');
  phoneStatus(s, p2x, p2y, p2w, 'B0A590');
  s.addText('🌟 弹性日', { x: p2x + 0.14, y: p2y + 0.3, w: p2w - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: '3D3226', margin: 0 });
  s.addText('今天不减肥，享受吧 🥂', { x: p2x + 0.14, y: p2y + 0.5, w: p2w - 0.28, h: 0.12, fontSize: 6, fontFace: 'Arial', color: 'C4956A', italic: true, margin: 0 });

  // Purple ring
  const cx = p2x + p2w / 2, cy = p2y + 1.1, rr = 0.4;
  s.addShape(pres.shapes.OVAL, { x: cx - rr, y: cy - rr, w: rr * 2, h: rr * 2, fill: { color: 'FDFAF5' }, line: { color: 'C4956A', width: 3 } });
  s.addShape(pres.shapes.OVAL, { x: cx - rr + 0.05, y: cy - rr + 0.05, w: (rr - 0.05) * 2, h: (rr - 0.05) * 2, fill: { color: 'FDFAF5' } });
  s.addText('TDEE', { x: cx - 0.35, y: cy - 0.14, w: 0.7, h: 0.2, fontSize: 14, fontFace: 'Arial', bold: true, color: 'C4956A', align: 'center', margin: 0 });
  s.addText('今日上限', { x: cx - 0.35, y: cy + 0.06, w: 0.7, h: 0.1, fontSize: 5, fontFace: 'Arial', color: 'B0A590', align: 'center', margin: 0 });

  // Stats
  const stats = [{ v: '1,200', l: '已摄入' }, { v: '2,200', l: '预算(TDEE)' }, { v: '1,000', l: '剩余' }];
  const sw = (p2w - 0.4) / 3;
  stats.forEach((st, i) => {
    s.addText(st.v, { x: p2x + 0.2 + i * sw, y: p2y + 1.65, w: sw, h: 0.16, fontSize: 9, fontFace: 'Arial', bold: true, color: '3D3226', align: 'center', margin: 0 });
    s.addText(st.l, { x: p2x + 0.2 + i * sw, y: p2y + 1.8, w: sw, h: 0.1, fontSize: 5, fontFace: 'Arial', color: 'B0A590', align: 'center', margin: 0 });
  });

  // Meals with cheat vibe
  let my = p2y + 2.1;
  s.addText('🍽️ 今天吃什么？', { x: p2x + 0.14, y: my, w: p2w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: '3D3226', margin: 0 });
  my += 0.16;
  const meals = [
    { icon: '🥐', name: '可颂+拿铁', cal: '380', meal: '早餐' },
    { icon: '🍕', name: '披萨+沙拉', cal: '680', meal: '午餐' },
    { icon: '🍜', name: '豚骨拉面', cal: '550', meal: '晚餐' },
    { icon: '🍰', name: '提拉米苏', cal: '320', meal: '甜点' },
  ];
  meals.forEach((m) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.08, y: my, w: p2w - 0.16, h: 0.34, fill: { color: 'FFFFFF' }, rectRadius: 0.04, line: { color: 'E8DDD0', width: 0.5 } });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.15, y: my + 0.04, w: 0.26, h: 0.26, fill: { color: 'F0E8D8' }, rectRadius: 0.05 });
    s.addText(m.icon, { x: p2x + 0.15, y: my + 0.04, w: 0.26, h: 0.26, fontSize: 8, align: 'center', valign: 'middle', margin: 0 });
    s.addText(m.meal + ' · ' + m.name, { x: p2x + 0.48, y: my + 0.04, w: 1.2, h: 0.14, fontSize: 6.5, fontFace: 'Arial', bold: true, color: '3D3226', margin: 0 });
    s.addText(m.cal + ' kcal', { x: p2x + 0.48, y: my + 0.2, w: 0.6, h: 0.1, fontSize: 5.5, fontFace: 'Arial', color: 'C4956A', margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + p2w - 0.52, y: my + 0.06, w: 0.4, h: 0.22, fill: { color: 'C4956A' }, rectRadius: 0.11 });
    s.addText('吃了', { x: p2x + p2w - 0.52, y: my + 0.06, w: 0.4, h: 0.22, fontSize: 5, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
    my += 0.38;
  });

  // Emotion
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.08, y: my + 0.04, w: p2w - 0.16, h: 0.18, fill: { color: 'FAF3E8' }, rectRadius: 0.04 });
  s.addText('🌟 目标日期顺延至 7月6日 · 一切尽在掌控', { x: p2x + 0.16, y: my + 0.04, w: p2w - 0.32, h: 0.18, fontSize: 5, fontFace: 'Arial', color: '8B7355', valign: 'middle', margin: 0 });

  phoneTab(s, p2x, p2y, p2w, p2h, ['首页', '记录', '分析', '我的'], 0, 'C4956A', '3D3226', 'B0A590', 'E8DDD0');

  // Side notes
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 6.0, y: 0.9, w: 3.7, h: 4.3, fill: { color: 'FFFFFF' }, rectRadius: 0.06, shadow: { type: 'outer', blur: 6, offset: 1, color: '000000', opacity: 0.05, angle: 135 } });
  s.addText('弹性日设计', { x: 6.2, y: 1.05, w: 3.3, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  const dnotes = [
    '日历视图：已用/剩余弹性日一目了然',
    '当月配额4天，过期不累积',
    '弹性日当天仪表盘切换紫色主题',
    '预算 = TDEE，不要求缺口也不增重',
    '摄入不计入累计缺口，目标延1天',
    '文案从"管住嘴"→"享受吧"',
    '通知：弹性日用完后温柔提醒',
  ];
  dnotes.forEach((n, i) => {
    s.addText(n, { x: 6.2, y: 1.5 + i * 0.4, w: 3.3, h: 0.35, fontSize: 7.5, fontFace: 'Arial', color: '555555', valign: 'top', margin: 0 });
  });
}

// ═══════════════════════════════════════════
// SLIDE 3: 预算触底 + 空状态
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: 'F0F4F8' };
  s.addText('预算触底干预 · 空状态设计', { x: 0.3, y: 0.1, w: 5, h: 0.3, fontSize: 16, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('系统不会让人饿着 — 触底时温柔给出路', { x: 0.3, y: 0.4, w: 6, h: 0.18, fontSize: 8, fontFace: 'Arial', color: '777777', margin: 0 });

  // ── Phone 1: 预算触底弹窗 ──
  const px = 0.4, py = 0.8, pw = 2.4, ph = 4.6;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);
  s.addText('今日概览', { x: px + 0.14, y: py + 0.3, w: pw - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Dashboard content (dimmed behind overlay)
  const cx2 = px + pw / 2, cy2 = py + 1.1, rr2 = 0.4;
  s.addShape(pres.shapes.OVAL, { x: cx2 - rr2, y: cy2 - rr2, w: rr2 * 2, h: rr2 * 2, fill: { color: C.bg }, line: { color: 'FF9800', width: 3 } });
  s.addShape(pres.shapes.OVAL, { x: cx2 - rr2 + 0.05, y: cy2 - rr2 + 0.05, w: (rr2 - 0.05) * 2, h: (rr2 - 0.05) * 2, fill: { color: C.bg } });
  s.addText('1500', { x: cx2 - 0.35, y: cy2 - 0.14, w: 0.7, h: 0.2, fontSize: 14, fontFace: 'Arial', bold: true, color: 'FF9800', align: 'center', margin: 0 });
  s.addText('已达下限', { x: cx2 - 0.35, y: cy2 + 0.06, w: 0.7, h: 0.1, fontSize: 5, fontFace: 'Arial', color: 'FF9800', align: 'center', margin: 0 });

  // Overlay
  s.addShape(pres.shapes.RECTANGLE, { x: px, y: py, w: pw, h: ph, fill: { color: '000000', transparency: 55 } });

  // Modal dialog
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.12, y: py + 1.4, w: pw - 0.24, h: 2.5, fill: { color: 'FFFFFF' }, rectRadius: 0.1 });
  s.addText('📐', { x: px + 0.12, y: py + 1.5, w: pw - 0.24, h: 0.3, fontSize: 16, align: 'center', margin: 0 });
  s.addText('预算已连续7天\n在安全下限', { x: px + 0.24, y: py + 1.85, w: pw - 0.48, h: 0.35, fontSize: 8, fontFace: 'Arial', bold: true, color: C.text, align: 'center', lineSpacingMultiple: 1.4, margin: 0 });
  s.addText('说实话，现在的节奏有点紧。\n继续下去可能不健康。', { x: px + 0.24, y: py + 2.25, w: pw - 0.48, h: 0.3, fontSize: 6, fontFace: 'Arial', color: '888888', align: 'center', lineSpacingMultiple: 1.4, margin: 0 });

  const opts = [
    { t: '📅 延长目标时间', d: '建议 90 天（原 60 天）', c: '4A90D9' },
    { t: '🎯 调整目标体重', d: '目标改为 73kg', c: '44AA99' },
    { t: '💪 继续坚持', d: '预算保持 1500 kcal', c: '999999' },
  ];
  let oy = py + 2.7;
  opts.forEach((op) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.2, y: oy, w: pw - 0.4, h: 0.38, fill: { color: 'F8F9FB' }, rectRadius: 0.04, line: { color: op.c, width: 0.5 } });
    s.addText(op.t, { x: px + 0.3, y: oy + 0.02, w: pw - 0.6, h: 0.16, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
    s.addText(op.d, { x: px + 0.3, y: oy + 0.2, w: pw - 0.6, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: C.mute, margin: 0 });
    oy += 0.42;
  });

  s.addText('可以稍后再说，我会继续陪你 🌿', { x: px + 0.24, y: oy + 0.05, w: pw - 0.48, h: 0.15, fontSize: 5.5, fontFace: 'Arial', color: 'BBBBBB', align: 'center', margin: 0 });

  // ── Phone 2: 空状态 ──
  const p2x = 3.2, p2y = 0.8, p2w = 2.4, p2h = 4.6;
  phoneFrame(s, p2x, p2y, p2w, p2h, C.bg, C.border);
  phoneStatus(s, p2x, p2y, p2w, C.mute);

  // Empty dashboard
  s.addText('今日概览', { x: p2x + 0.14, y: p2y + 0.3, w: p2w - 0.28, h: 0.2, fontSize: 11, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Empty ring
  const ecx = p2x + p2w / 2, ecy = p2y + 0.95, err = 0.38;
  s.addShape(pres.shapes.OVAL, { x: ecx - err, y: ecy - err, w: err * 2, h: err * 2, fill: { color: C.bg }, line: { color: 'EEEEEE', width: 2, dashType: 'dash' } });
  s.addText('0', { x: ecx - 0.3, y: ecy - 0.1, w: 0.6, h: 0.2, fontSize: 18, fontFace: 'Arial', bold: true, color: 'DDDDDD', align: 'center', margin: 0 });

  // Empty meal list
  s.addText('🍽️ 今日饮食', { x: p2x + 0.14, y: p2y + 1.45, w: p2w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.08, y: p2y + 1.65, w: p2w - 0.16, h: 0.7, fill: { color: C.card }, rectRadius: 0.06, line: { color: 'EEEEEE', width: 0.5, dashType: 'dash' } });
  s.addText('还没有记录', { x: p2x + 0.2, y: p2y + 1.72, w: p2w - 0.4, h: 0.18, fontSize: 8, fontFace: 'Arial', bold: true, color: 'CCCCCC', align: 'center', margin: 0 });
  s.addText('拍一张午餐照片开始吧 📸', { x: p2x + 0.2, y: p2y + 1.95, w: p2w - 0.4, h: 0.14, fontSize: 6, fontFace: 'Arial', color: 'DDDDDD', align: 'center', margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.4, y: p2y + 2.15, w: p2w - 0.8, h: 0.16, fill: { color: C.accent }, rectRadius: 0.08 });
  s.addText('📸 拍照记录', { x: p2x + 0.4, y: p2y + 2.15, w: p2w - 0.8, h: 0.16, fontSize: 5.5, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

  // Empty weight
  s.addText('⚖️ 体重记录', { x: p2x + 0.14, y: p2y + 2.6, w: p2w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.08, y: p2y + 2.78, w: p2w - 0.16, h: 0.55, fill: { color: C.card }, rectRadius: 0.06, line: { color: 'EEEEEE', width: 0.5, dashType: 'dash' } });
  s.addText('记录你的第一次称重', { x: p2x + 0.2, y: p2y + 2.84, w: p2w - 0.4, h: 0.15, fontSize: 7, fontFace: 'Arial', color: 'CCCCCC', align: 'center', margin: 0 });
  s.addText('趋势图从这里开始 📈', { x: p2x + 0.2, y: p2y + 3.02, w: p2w - 0.4, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: 'DDDDDD', align: 'center', margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.4, y: p2y + 3.18, w: p2w - 0.8, h: 0.12, fill: { color: C.border }, rectRadius: 0.06 });
  s.addText('+ 记录体重', { x: p2x + 0.4, y: p2y + 3.18, w: p2w - 0.8, h: 0.12, fontSize: 5, fontFace: 'Arial', color: C.mute, align: 'center', valign: 'middle', margin: 0 });

  phoneTab(s, p2x, p2y, p2w, p2h, ['首页', '记录', '分析', '我的'], 0, C.accent, C.text, C.mute, C.border);

  // Labels
  s.addText('预算触底干预弹窗', { x: 0.4, y: 5.5, w: 2.4, h: 0.15, fontSize: 8, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
  s.addText('空状态引导', { x: 3.2, y: 5.5, w: 2.4, h: 0.15, fontSize: 8, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
}

// ═══════════════════════════════════════════
// SLIDE 4: 食物搜索 + 情绪多形态 + 状态
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: 'F0F4F8' };
  s.addText('食物搜索 · 情绪多形态 · 状态设计', { x: 0.3, y: 0.1, w: 7, h: 0.3, fontSize: 14, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // ── Phone 1: 食物搜索结果 ──
  const px = 0.3, py = 0.6, pw = 2.2, ph = 4.4;
  phoneFrame(s, px, py, pw, ph, C.bg, C.border);
  phoneStatus(s, px, py, pw, C.mute);

  // Search bar
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: py + 0.28, w: pw - 0.16, h: 0.25, fill: { color: 'F0F4F8' }, rectRadius: 0.06 });
  s.addText('🔍 鸡胸', { x: px + 0.16, y: py + 0.28, w: pw - 0.32, h: 0.25, fontSize: 7, fontFace: 'Arial', color: C.text, valign: 'middle', margin: 0 });

  // Results
  const results = [
    { name: '鸡胸肉', sub: '每100g · 165 kcal', type: '肉类' },
    { name: '鸡胸沙拉', sub: '每份 · 320 kcal', type: '沙拉' },
    { name: '煎鸡胸', sub: '每100g · 195 kcal', type: '烹饪' },
    { name: '鸡胸三明治', sub: '每份 · 380 kcal', type: '快餐' },
    { name: '水煮鸡胸', sub: '每100g · 150 kcal', type: '烹饪' },
  ];
  let ry = py + 0.65;
  results.forEach((r) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + 0.08, y: ry, w: pw - 0.16, h: 0.38, fill: { color: C.card }, rectRadius: 0.04 });
    s.addText(r.name, { x: px + 0.16, y: ry + 0.02, w: 1.0, h: 0.16, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
    s.addText(r.sub, { x: px + 0.16, y: ry + 0.2, w: 1.0, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: C.mute, margin: 0 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px + pw - 0.45, y: ry + 0.06, w: 0.33, h: 0.14, fill: { color: C.icon }, rectRadius: 0.07 });
    s.addText(r.type, { x: px + pw - 0.45, y: ry + 0.06, w: 0.33, h: 0.14, fontSize: 4, fontFace: 'Arial', color: C.mute, align: 'center', valign: 'middle', margin: 0 });
    s.addText('+', { x: px + pw - 0.1, y: ry + 0.06, w: 0.06, h: 0.22, fontSize: 10, fontFace: 'Arial', bold: true, color: C.accent, align: 'center', valign: 'middle', margin: 0 });
    ry += 0.42;
  });

  // ── Phone 2: 情绪多形态 ──
  const p2x = 2.8, p2y = 0.6, p2w = 2.2, p2h = 4.4;
  phoneFrame(s, p2x, p2y, p2w, p2h, C.bg, C.border);
  phoneStatus(s, p2x, p2y, p2w, C.mute);
  s.addText('仪表盘', { x: p2x + 0.14, y: p2y + 0.28, w: p2w - 0.28, h: 0.2, fontSize: 10, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Small ring
  const scx = p2x + p2w / 2, scy = p2y + 0.8, srr = 0.3;
  s.addShape(pres.shapes.OVAL, { x: scx - srr, y: scy - srr, w: srr * 2, h: srr * 2, fill: { color: C.bg }, line: { color: C.accent, width: 2 } });
  s.addText('780', { x: scx - 0.25, y: scy - 0.08, w: 0.5, h: 0.16, fontSize: 12, fontFace: 'Arial', bold: true, color: C.text, align: 'center', margin: 0 });

  // Toast (top) — achievement
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.1, y: p2y + 0.45, w: p2w - 0.2, h: 0.22, fill: { color: '1A1A2E' }, rectRadius: 0.06 });
  s.addText('🔥 连续达标 7 天！节奏很稳', { x: p2x + 0.2, y: p2y + 0.45, w: p2w - 0.4, h: 0.22, fontSize: 5, fontFace: 'Arial', color: 'FFFFFF', valign: 'middle', margin: 0 });

  // Meals
  let emy = p2y + 1.2;
  [1,2].forEach((i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.06, y: emy, w: p2w - 0.12, h: 0.26, fill: { color: C.card }, rectRadius: 0.04 });
    s.addText('✓', { x: p2x + 0.12, y: emy + 0.02, w: 0.2, h: 0.22, fontSize: 8, fontFace: 'Arial', color: C.accent, valign: 'middle', margin: 0 });
    emy += 0.3;
  });

  // Over-eat card (in-place emotion)
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.06, y: emy + 0.1, w: p2w - 0.12, h: 0.3, fill: { color: 'FFF8E1' }, rectRadius: 0.04, line: { color: 'FFD54F', width: 0.5 } });
  s.addText('😊 多了一点，不碍事', { x: p2x + 0.16, y: emy + 0.12, w: p2w - 0.32, h: 0.15, fontSize: 6.5, fontFace: 'Arial', bold: true, color: 'B8860B', margin: 0 });
  s.addText('明天预算少了50，很快就追回来', { x: p2x + 0.16, y: emy + 0.26, w: p2w - 0.32, h: 0.1, fontSize: 5, fontFace: 'Arial', color: 'B8860B', margin: 0 });

  // Celebration card at bottom
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p2x + 0.06, y: p2y + 2.4, w: p2w - 0.12, h: 0.6, fill: { color: 'E8F5E9' }, rectRadius: 0.06, line: { color: 'A5D6A7', width: 0.5 } });
  s.addText('🎉', { x: p2x + 0.06, y: p2y + 2.42, w: p2w - 0.12, h: 0.25, fontSize: 14, align: 'center', margin: 0 });
  s.addText('里程碑！已减 5 斤', { x: p2x + 0.16, y: p2y + 2.65, w: p2w - 0.32, h: 0.15, fontSize: 7, fontFace: 'Arial', bold: true, color: '388E3C', align: 'center', margin: 0 });
  s.addText('等于一桶金龙鱼油消失了 💪', { x: p2x + 0.16, y: p2y + 2.82, w: p2w - 0.32, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: '66BB6A', align: 'center', margin: 0 });

  phoneTab(s, p2x, p2y, p2w, p2h, ['首页', '记录', '分析', '我的'], 0, C.accent, C.text, C.mute, C.border);

  // ── Phone 3: 加载/错误状态 ──
  const p3x = 5.3, p3y = 0.6, p3w = 2.2, p3h = 4.4;
  phoneFrame(s, p3x, p3y, p3w, p3h, C.bg, C.border);
  phoneStatus(s, p3x, p3y, p3w, C.mute);

  // Skeleton loading
  s.addText('AI 识别中...', { x: p3x + 0.14, y: p3y + 0.28, w: p3w - 0.28, h: 0.2, fontSize: 10, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });

  // Skeleton blocks
  [0, 1, 2].forEach((i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.08, y: p3y + 0.6 + i * 0.55, w: p3w - 0.16, h: 0.42, fill: { color: 'E8ECF1' }, rectRadius: 0.05 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.16, y: p3y + 0.66 + i * 0.55, w: 0.3, h: 0.3, fill: { color: 'DDE2E8' }, rectRadius: 0.05 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.55, y: p3y + 0.68 + i * 0.55, w: 1.0, h: 0.1, fill: { color: 'DDE2E8' }, rectRadius: 0.02 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.55, y: p3y + 0.82 + i * 0.55, w: 0.6, h: 0.08, fill: { color: 'E8ECF1' }, rectRadius: 0.02 });
  });

  // Loading indicator
  s.addText('⏳', { x: p3x, y: p3y + 2.3, w: p3w, h: 0.3, fontSize: 16, align: 'center', margin: 0 });
  s.addText('正在识别食物...', { x: p3x + 0.2, y: p3y + 2.6, w: p3w - 0.4, h: 0.15, fontSize: 6, fontFace: 'Arial', color: C.mute, align: 'center', margin: 0 });

  // Error state below
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.08, y: p3y + 2.95, w: p3w - 0.16, h: 0.65, fill: { color: 'FFF5F5' }, rectRadius: 0.06, line: { color: 'FFCDD2', width: 0.5 } });
  s.addText('😕', { x: p3x, y: p3y + 2.98, w: p3w, h: 0.2, fontSize: 14, align: 'center', margin: 0 });
  s.addText('网络好像不太好', { x: p3x + 0.2, y: p3y + 3.2, w: p3w - 0.4, h: 0.15, fontSize: 6.5, fontFace: 'Arial', bold: true, color: 'C62828', align: 'center', margin: 0 });
  s.addText('检查一下网络再试试', { x: p3x + 0.2, y: p3y + 3.36, w: p3w - 0.4, h: 0.12, fontSize: 5.5, fontFace: 'Arial', color: 'E57373', align: 'center', margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p3x + 0.3, y: p3y + 3.48, w: p3w - 0.6, h: 0.1, fill: { color: 'C62828' }, rectRadius: 0.05 });
  s.addText('重新连接', { x: p3x + 0.3, y: p3y + 3.48, w: p3w - 0.6, h: 0.1, fontSize: 5, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

  phoneTab(s, p3x, p3y, p3w, p3h, ['首页', '记录', '分析', '我的'], 0, C.accent, C.text, C.mute, C.border);

  // ── Phone 4: 饮食偏好 ──
  const p4x = 7.8, p4y = 0.6, p4w = 2.2, p4h = 4.4;
  phoneFrame(s, p4x, p4y, p4w, p4h, C.bg, C.border);
  phoneStatus(s, p4x, p4y, p4w, C.mute);
  s.addText('饮食偏好', { x: p4x + 0.14, y: p4y + 0.28, w: p4w - 0.28, h: 0.2, fontSize: 10, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('AI会避开你不吃的食物', { x: p4x + 0.14, y: p4y + 0.5, w: p4w - 0.28, h: 0.1, fontSize: 5.5, fontFace: 'Arial', color: C.mute, margin: 0 });

  // Dislike section
  s.addText('忌口', { x: p4x + 0.14, y: p4y + 0.75, w: p4w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: 'E07050', margin: 0 });
  const dislikes = ['香菜 ❌', '羊肉 ❌', '内脏 ❌', '+ 添加'];
  let dx = p4x + 0.1;
  dislikes.forEach((d, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: dx, y: p4y + 0.92, w: 0.48, h: 0.22, fill: { color: i < 3 ? 'FFF5F5' : 'FFFFFF' }, rectRadius: 0.11, line: { color: i < 3 ? 'FFCDD2' : 'EEEEEE', width: 0.5 } });
    s.addText(d, { x: dx, y: p4y + 0.92, w: 0.48, h: 0.22, fontSize: 5, fontFace: 'Arial', color: i < 3 ? 'E07050' : 'CCCCCC', align: 'center', valign: 'middle', margin: 0 });
    dx += 0.53;
  });

  // Preference
  s.addText('口味偏好', { x: p4x + 0.14, y: p4y + 1.35, w: p4w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: C.accent, margin: 0 });
  const prefs = ['中式', '日式', '西式', '清淡', '辣味', '+'];
  let px2 = p4x + 0.1;
  prefs.forEach((p, i) => {
    const selected = i < 2;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: px2, y: p4y + 1.52, w: 0.48, h: 0.22, fill: { color: selected ? 'EEF3F9' : 'FFFFFF' }, rectRadius: 0.11, line: { color: selected ? C.accent : 'EEEEEE', width: 0.5 } });
    s.addText(p, { x: px2, y: p4y + 1.52, w: 0.48, h: 0.22, fontSize: 5, fontFace: 'Arial', color: selected ? C.accent : 'CCCCCC', align: 'center', valign: 'middle', margin: 0 });
    px2 += 0.53;
    if ((i + 1) % 4 === 0) { px2 = p4x + 0.1; }
  });

  // Meal structure
  s.addText('餐次结构', { x: p4x + 0.14, y: p4y + 2.0, w: p4w - 0.28, h: 0.12, fontSize: 7, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  const structures = ['三餐', '三餐+加餐', '少食多餐'];
  let sy2 = p4y + 2.2;
  structures.forEach((st, i) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p4x + 0.08, y: sy2, w: p4w - 0.16, h: 0.3, fill: { color: i === 1 ? 'EEF3F9' : 'FFFFFF' }, rectRadius: 0.04, line: { color: i === 1 ? C.accent : 'EEEEEE', width: 0.5 } });
    s.addText(st, { x: p4x + 0.18, y: sy2, w: p4w - 0.36, h: 0.3, fontSize: 7, fontFace: 'Arial', color: C.text, valign: 'middle', margin: 0 });
    if (i === 1) s.addText('✓', { x: p4x + p4w - 0.3, y: sy2, w: 0.2, h: 0.3, fontSize: 8, fontFace: 'Arial', bold: true, color: C.accent, valign: 'middle', margin: 0 });
    sy2 += 0.34;
  });

  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p4x + 0.08, y: p4y + 3.4, w: p4w - 0.16, h: 0.3, fill: { color: C.btn1 }, rectRadius: 0.06 });
  s.addText('保存偏好', { x: p4x + 0.08, y: p4y + 3.4, w: p4w - 0.16, h: 0.3, fontSize: 7, fontFace: 'Arial', bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });

  phoneTab(s, p4x, p4y, p4w, p4h, ['首页', '记录', '分析', '我的'], 3, C.accent, C.text, C.mute, C.border);

  // Labels
  s.addText('食物搜索', { x: 0.3, y: 5.1, w: 2.2, h: 0.1, fontSize: 7, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
  s.addText('情绪多形态', { x: 2.8, y: 5.1, w: 2.2, h: 0.1, fontSize: 7, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
  s.addText('加载+错误状态', { x: 5.3, y: 5.1, w: 2.2, h: 0.1, fontSize: 7, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
  s.addText('饮食偏好设置', { x: 7.8, y: 5.1, w: 2.2, h: 0.1, fontSize: 7, fontFace: 'Arial', bold: true, color: '888888', align: 'center', margin: 0 });
}

// ═══════════════════════════════════════════
// SLIDE 5: 通知推送 + 全局总览
// ═══════════════════════════════════════════
{
  const s = pres.addSlide(); s.background = { color: 'FFFFFF' };
  s.addText('通知推送设计', { x: 0.4, y: 0.2, w: 5, h: 0.35, fontSize: 18, fontFace: 'Arial', bold: true, color: C.text, margin: 0 });
  s.addText('温柔提醒，不骚扰 — 各场景推送文案与样式', { x: 0.4, y: 0.55, w: 6, h: 0.18, fontSize: 8, fontFace: 'Arial', color: '777777', margin: 0 });

  const notifs = [
    { title: '⏰ 上午提醒', body: '早上好！今日预算 1650 kcal\n燕麦牛奶+鸡蛋是不错的早餐选择', time: '每天 8:00', color: '4A90D9' },
    { title: '📸 午餐提醒', body: '该吃午饭了！拍照记录你的午餐\nAI帮你算热量', time: '每天 12:00', color: 'FF8F5E' },
    { title: '⚖️ 称重提醒', body: '又到称重日了！\n今天的数字帮你校准进度', time: '每周一 8:00', color: '44AA99' },
    { title: '💤 连续未记录', body: '3天没看到你了，还好吗？\n回来记录一下，不着急 🌿', time: '连续3天空白', color: '9B7EC4' },
    { title: '🎯 里程碑' , body: '恭喜！你已经减了 5 斤！\n等于一桶金龙鱼油消失了 💪', time: '达成时', color: 'F5A623' },
    { title: '🛡️ 预算预警', body: '预算已到安全下限\n要不要看看调整方案？', time: '进入触底时', color: 'E07050' },
  ];

  notifs.forEach((n, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const nx = 0.4 + col * 3.2, ny = 1.0 + row * 2.1;

    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: nx, y: ny, w: 3.0, h: 1.85, fill: { color: 'F8F9FB' }, rectRadius: 0.08 });
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: nx, y: ny, w: 3.0, h: 0.45, fill: { color: n.color }, rectRadius: 0.08 });
    s.addShape(pres.shapes.RECTANGLE, { x: nx, y: ny + 0.25, w: 3.0, h: 0.2, fill: { color: n.color } });
    s.addText(n.title, { x: nx + 0.15, y: ny + 0.05, w: 1.5, h: 0.35, fontSize: 9, fontFace: 'Arial', bold: true, color: 'FFFFFF', valign: 'middle', margin: 0 });
    s.addText(n.time, { x: nx + 1.7, y: ny + 0.05, w: 1.1, h: 0.35, fontSize: 6, fontFace: 'Arial', color: 'FFFFFF', align: 'right', valign: 'middle', margin: 0 });

    s.addText(n.body, { x: nx + 0.15, y: ny + 0.6, w: 2.7, h: 1.1, fontSize: 7.5, fontFace: 'Arial', color: '555555', lineSpacingMultiple: 1.5, margin: 0 });
  });

  // Bottom summary
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: 0.4, y: 5.1, w: 9.2, h: 0.4, fill: { color: '1A1A2E' }, rectRadius: 0.06 });
  s.addText('所有通知可关闭 · 默认开启核心提醒 · 推送文案始终温柔不施压', { x: 0.6, y: 5.1, w: 8.8, h: 0.4, fontSize: 8, fontFace: 'Arial', color: '8888AA', valign: 'middle', margin: 0 });
}

// ═══════════════════════════════════════════
pres.writeFile({ fileName: '/home/buer/fatloss-app/sketches/004-remaining/第2批补充界面.pptx' })
  .then(() => console.log('OK'))
  .catch((err) => console.error(err));
