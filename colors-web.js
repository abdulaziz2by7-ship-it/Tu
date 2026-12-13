/* ألوان الموقع فقط — ما لها علاقة ببوت ديسكورد (src/colors.js ما تغيّر).
   كل لون = { key, name, dark, mid, light }  (نفس صيغة ألوان المولّد).
   تقدر تضيف لون جديد بسطر واحد داخل FAMILIES: ['اسم اللون', '#اللون_الأساسي'] */
window.WebColors = (function () {
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const toRgb = (h) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const toHex = (r, g, b) => '#' + [r, g, b].map((v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = toRgb(a), y = toRgb(b); return toHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); };
  function toHsl(hex) {
    let [r, g, b] = toRgb(hex).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; let h = 0, s = 0;
    if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return [h, s * 100, l * 100];
  }
  function fromHsl(h, s, l) {
    s /= 100; l /= 100; const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2; let r = 0, g = 0, b = 0;
    if (h < 60) [r, g, b] = [c, x, 0]; else if (h < 120) [r, g, b] = [x, c, 0]; else if (h < 180) [r, g, b] = [0, c, x];
    else if (h < 240) [r, g, b] = [0, x, c]; else if (h < 300) [r, g, b] = [x, 0, c]; else [r, g, b] = [c, 0, x];
    return toHex((r + m) * 255, (g + m) * 255, (b + m) * 255);
  }
  // من لون أساسي واحد نطلع الغامق (للخلفية) والفاتح (للمعة)
  function derive(mid) {
    const [h, s, l] = toHsl(mid);
    return { dark: fromHsl(h, clamp(s * 0.6, 0, 55), clamp(l * 0.1, 2.5, 6)), mid, light: fromHsl(h, clamp(s * 0.9, s < 12 ? 0 : 30, 100), clamp(l + 24, 78, 94)) };
  }
  // درجة اللون: t من -1 (أغمق) إلى +1 (أفتح)
  function shade(c, t) {
    if (!t) return c;
    if (t > 0) return { ...c, mid: mix(c.mid, '#ffffff', t * 0.5), light: mix(c.light, '#ffffff', t * 0.55) };
    const k = -t; return { ...c, dark: mix(c.dark, '#000000', k * 0.5), mid: mix(c.mid, '#000000', k * 0.6), light: mix(c.light, '#000000', k * 0.35) };
  }

  // ألوان المولّد الأصلية تنحط حسب عائلتها (بدون تغيير قيمها)
  const ORIGINAL = {};
  (window.DesignGen ? window.DesignGen.COLORS : []).forEach((c) => { ORIGINAL[c.key] = c; });
  const O = (...keys) => keys.map((k) => ORIGINAL[k]).filter(Boolean);
  const N = (list, fam) => list.map(([name, mid]) => ({ key: `${fam}:${name}`, name, ...derive(mid) }));

  const FAMILIES = [
    ['أحمر', [...O('red', 'wine'), ...N([
      ['أحمر فاتح', '#e5484d'], ['أحمر مرجاني', '#ef6a5e'], ['أحمر ناري', '#d92b1c'], ['أحمر ياقوتي', '#b0103a'], ['كرزي', '#a3123a'],
      ['طماطمي', '#d8432a'], ['أحمر غامق', '#6e0b12'], ['أحمر دموي', '#4a0508'], ['بوردو', '#4d0f1c'], ['خمري غامق', '#3a0a14'],
    ], 'red')]],
    ['وردي', [...O('rose', 'pink'), ...N([
      ['وردي فاتح', '#f7aac4'], ['بيبي بينك', '#f9c6d5'], ['فوشي', '#d81b79'], ['بنكي', '#ff4fa0'], ['خوخي', '#f6a58a'],
      ['سلمون', '#ee8070'], ['وردي غامق', '#a8305f'], ['وردي بودرة', '#e8b4b8'],
    ], 'pink')]],
    ['برتقالي وأصفر', [...O('orange', 'gold'), ...N([
      ['برتقالي فاتح', '#ff9d4d'], ['برتقالي غامق', '#b04a06'], ['مشمشي', '#f5a56e'], ['عنبري', '#d98a1f'], ['أصفر', '#e0b400'],
      ['أصفر فاتح', '#f5dc5a'], ['ليموني', '#c4d830'], ['خردلي', '#a88411'], ['زبدة', '#e6d28c'], ['زبدة فاتح', '#f3e6b0'],
      ['ذهبي غامق', '#8a6414'], ['شمبانيا', '#e3cfa4'],
    ], 'oy')]],
    ['أخضر', [...O('green', 'mint', 'olive', 'emerald'), ...N([
      ['أخضر فاتح', '#4ccf78'], ['أخضر غامق', '#0d4a1f'], ['فستقي', '#8dbf6a'], ['عشبي', '#4f9a2f'], ['أخضر ليموني', '#8fd03a'],
      ['مريمية', '#7f9c85'], ['أخضر غابة', '#0f3a26'], ['أخضر عسكري', '#4b5a34'],
    ], 'green')]],
    ['أزرق', [...O('blue', 'sky', 'navy', 'cyan', 'turq', 'teal', 'icy'), ...N([
      ['أزرق فاتح', '#5aa9f0'], ['بيبي بلو', '#9fcdf2'], ['ملكي', '#2a3fc0'], ['أزرق غامق', '#0b2a6b'], ['نيلي', '#3a2d94'], ['جينز', '#3c6a9e'],
    ], 'blue')]],
    ['بنفسجي', [...O('purple', 'violet', 'maroon'), ...N([
      ['بنفسجي فاتح', '#a98af0'], ['لافندر', '#b8a5e8'], ['ليلكي', '#c9a8e8'], ['أرجواني', '#8a1fa8'], ['بنفسجي غامق', '#2e1065'], ['عنبي', '#5a2a6e'],
    ], 'purple')]],
    ['بني وبيج', [...O('brown', 'beige', 'ivory', 'copper', 'rosegold'), ...N([
      ['بني فاتح', '#a67147'], ['كراميل', '#c68642'], ['رملي', '#d2b48c'], ['قشطي', '#e6d6b4'], ['قهوة', '#4a2c1a'], ['شوكولاتة', '#3b1f10'],
    ], 'brown')]],
    ['رمادي وأسود', [...O('black', 'lead', 'night', 'silver', 'white'), ...N([
      ['رمادي فاتح', '#b8bcc4'], ['رمادي غامق', '#4a4d55'], ['فحمي', '#2a2b30'], ['ستيل', '#6b7a8f'],
    ], 'gray')]],
  ].map(([name, colors]) => ({ name, colors }));

  const ALL = FAMILIES.flatMap((f) => f.colors);
  const fromHex = (hex, name) => ({ key: 'custom:' + hex, name: name || 'لون مخصص', ...derive(hex) });
  const sig = (c) => c.dark + c.mid + c.light;
  return { FAMILIES, ALL, derive, shade, fromHex, sig, toHsl };
})();
