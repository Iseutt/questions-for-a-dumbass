QFD.course({
  id: "data-vis",
  name: "Data Visualisation",
  icon: "📊",
  blurb: "Perception and preattentive attributes, colour, chart choice, Tableau basics, UX methodology, visual hierarchy, Gestalt and UX laws, accessibility, usability testing.",
  exam: "Final exam: 1 h 30, 60% of the grade. 40 MCQs, 4 open questions, 4 chart analyses, 1 dashboard analysis, 1 case study. No going back.",
  legend: "Sources shown after each answer: “Intro · slides 26-27” = the Introduction deck, “UX · slides 98-99” = the UX Design & Best Practices deck, slide numbers printed on each deck. “Exam brief” = the professor's exam and project-feedback emails.",
  sessions: [
    {
      id: "dv1", short: "Introduction", name: "Deck 1 · Introduction to data visualisation",
      themes: [
        { id: "dv-why", name: "Why visualise & perception" },
        { id: "dv-pre", name: "Preattentive attributes, data types & encoding" },
        { id: "dv-col", name: "Use of colour" },
        { id: "dv-chart", name: "Chart types & choosing a chart" },
        { id: "dv-tab", name: "Tableau basics" },
      ],
    },
    {
      id: "dv2", short: "UX Design", name: "Deck 2 · UX design & best practices",
      themes: [
        { id: "dv-ux", name: "UX goals, cognitive overload & methodology" },
        { id: "dv-dar", name: "Dashboard / Analysis / Reporting" },
        { id: "dv-hier", name: "Visual hierarchy & good representation" },
        { id: "dv-gestalt", name: "Gestalt laws" },
        { id: "dv-laws", name: "UX laws" },
        { id: "dv-acc", name: "Colour & accessibility" },
        { id: "dv-dos", name: "Less is more, dos & don'ts" },
        { id: "dv-sus", name: "Usability testing & SUS" },
      ],
    },
    {
      id: "dv3", short: "Exam practice", name: "Exam practice · open, chart and dashboard analysis",
      themes: [
        { id: "dv-open", name: "Open-ended questions" },
        { id: "dv-chartx", name: "Chart analysis" },
        { id: "dv-dashx", name: "Dashboard analysis" },
      ],
    },
  ],
});

/* Figures for the chart and dashboard analyses: invented charts drawn on a white canvas.
   Text colour and size are inline styles because .fig text in the page CSS overrides attributes. */
QFD.dvFig = (() => {
  const svg = (label, w, h, body) =>
    `<svg viewBox="0 0 ${w} ${h}" style="max-width:${w > 450 ? 760 : 520}px" role="img" aria-label="${label}"><rect width="${w}" height="${h}" rx="6" fill="#ffffff"/>${body}</svg>`;
  const T = (x, y, s, o = {}) =>
    `<text x="${x}" y="${y}" style="fill:${o.c || "#333"};font-size:${o.s || 11}px;font-weight:${o.b ? 700 : 400}"${o.a ? ` text-anchor="${o.a}"` : ""}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ""}>${s}</text>`;
  const R = (x, y, w, h, f, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
  const L = (x1, y1, x2, y2, c = "#bbb", w = 1, extra = "") =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const P = (pts, c, w = 2, extra = "") =>
    `<polyline points="${pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`;
  const panel = (x, y, w, h) => R(x, y, w, h, "#ffffff", 'stroke="#d9d9d9"');
  const pie = (cx, cy, r, vals, cols, hole = 0) => {
    const tot = vals.reduce((s, v) => s + v, 0);
    let a = -Math.PI / 2;
    const out = vals.map((v, i) => {
      const b = a + (v / tot) * 2 * Math.PI;
      const d = `M${cx} ${cy}L${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${(cx + r * Math.cos(b)).toFixed(1)} ${(cy + r * Math.sin(b)).toFixed(1)}Z`;
      a = b;
      return `<path d="${d}" fill="${cols[i]}" stroke="#fff" stroke-width="1"/>`;
    });
    return out.join("") + (hole ? `<circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fff"/>` : "");
  };
  const RAINBOW = ["#e41a1c", "#ff7f00", "#ffd92f", "#4daf4a", "#00bcd4", "#377eb8", "#984ea3", "#f781bf", "#a65628", "#999999"];

  /* ---------- Chart 1: pie with many slices ---------- */
  const chartPie = (() => {
    const names = ["Accessories", "Laptops", "Cables", "Monitors", "Bags", "Phones", "Printers", "Tablets", "Software"];
    const vals = [9, 22, 6, 14, 5, 18, 8, 11, 7];
    let b = T(14, 22, "Market share by product line (2026)", { s: 14, b: 1 }) + pie(125, 135, 88, vals, RAINBOW);
    [...names].sort().forEach((n, i) => {
      b += R(290, 46 + i * 20, 11, 11, RAINBOW[names.indexOf(n)]) + T(307, 56 + i * 20, n);
    });
    return svg("Pie chart of market share by product line with nine slices in rainbow colours, no value labels, and an alphabetical legend on the right.", 420, 240, b);
  })();

  /* ---------- Chart 2: truncated bar chart ---------- */
  const chartBar = (() => {
    const wh = ["Lyon", "Paris-Nord", "Lille", "Marseille", "Nantes", "Bordeaux"];
    const v = [4.912, 5.087, 4.731, 5.148, 4.806, 4.995];
    const y = (x) => 200 - ((x - 4.6) / 0.6) * 160;
    let b = T(14, 22, "AVG(Delivery Time) by Warehouse", { s: 14, b: 1 });
    [4.6, 4.8, 5.0, 5.2].forEach((g) => (b += L(60, y(g), 405, y(g), "#e3e3e3") + T(54, y(g) + 4, g.toFixed(1), { a: "end", c: "#666" })));
    b += T(16, 120, "AVG(Delivery Time)", { r: -90, a: "middle", c: "#666" });
    wh.forEach((n, i) => {
      const x = 72 + i * 55;
      b += R(x, y(v[i]), 38, 200 - y(v[i]), RAINBOW[(i * 2) % 9]);
      b += T(x + 19, y(v[i]) - 4, v[i].toFixed(4), { a: "middle", s: 10 });
      b += T(x + 22, 208, n, { r: -90, a: "end", c: "#555" });
    });
    b += L(60, 200, 405, 200, "#888");
    return svg("Bar chart of average delivery time by warehouse. The vertical axis starts at 4.6 days, each bar has a different colour, values have four decimals and the warehouse names are written vertically.", 420, 285, b);
  })();

  /* ---------- Chart 3: spaghetti line chart ---------- */
  const chartLine = (() => {
    const M = "JFMAMJJASOND".split("");
    const x = (i) => 50 + i * 26, y = (v) => 210 - ((v - 0.7) / 0.3) * 170;
    let b = T(14, 22, "On-time rate by line, January to December", { s: 14, b: 1 });
    [0.7, 0.8, 0.9, 1.0].forEach((g) => (b += L(45, y(g), 340, y(g), "#e3e3e3") + T(40, y(g) + 4, g.toFixed(1), { a: "end", c: "#666" })));
    M.forEach((m, i) => (b += T(x(i), 226, m, { a: "middle", c: "#666" })));
    for (let k = 0; k < 8; k++) {
      const pts = M.map((_, i) => {
        let v = 0.86 + 0.06 * Math.sin(i * 0.9 + k * 1.7) + 0.012 * ((k * 7 + i * 3) % 5) - 0.01 * k * 0.3;
        if (k === 5 && i >= 8) v = 0.86 - (i - 7) * 0.035; // Line 6 drops in autumn: the story nobody sees
        return [x(i), y(Math.min(0.99, v))];
      });
      b += P(pts, RAINBOW[k], 1.8);
      b += R(355, 50 + k * 18, 10, 10, RAINBOW[k]) + T(370, 59 + k * 18, "Line " + (k + 1));
    }
    return svg("Line chart with eight lines in rainbow colours showing monthly on-time rate. The axis shows 0.7 to 1.0 instead of percentages. One line drops sharply from September but is not highlighted.", 420, 240, b);
  })();

  /* ---------- Dashboard 1: sales overview, many weaknesses ---------- */
  const dash1 = (() => {
    let b = R(0, 0, 760, 470, "#f2f2f2", 'rx="6"') + T(12, 24, "Sheet 1", { s: 15, b: 1 });
    // Filters
    b += panel(10, 36, 140, 424) + T(18, 54, "Filters", { b: 1 });
    ["Year", "Quarter", "Month", "Region", "Country", "State", "City", "Segment", "Category", "Sub-Category", "Ship Mode"].forEach((f, i) => {
      b += T(18, 76 + i * 34, f, { s: 10, c: "#666" }) + R(18, 80 + i * 34, 124, 16, "#fafafa", 'stroke="#ccc"') + T(22, 92 + i * 34, "(All) ▾", { s: 10 });
    });
    // Map: one country, one colour
    b += panel(160, 36, 290, 204) + T(168, 54, "SUM(Sales) by Country", { b: 1 }) + R(166, 62, 278, 172, "#dfe9f2");
    b += `<path d="M260 80 L330 72 L380 98 L392 150 L360 205 L300 222 L250 196 L232 140 Z" fill="#4e79a7" stroke="#fff"/>`;
    b += T(312, 150, "France", { a: "middle", c: "#fff" });
    // Pie of sub-categories
    const sub = [14, 12, 11, 9, 8, 8, 7, 6, 5, 4];
    const tab = ["#4e79a7", "#f28e2b", "#e15759", "#76b7b2", "#59a14f", "#edc948", "#b07aa1", "#ff9da7", "#9c755f", "#bab0ac"];
    b += panel(460, 36, 290, 204) + T(468, 54, "SUM(Sales) by Sub-Category", { b: 1 }) + pie(545, 145, 75, sub, tab);
    ["Phones", "Chairs", "Storage", "Tables", "Binders", "Machines", "Copiers", "Bookcases", "Appliances", "Other"].forEach((n, i) => {
      b += R(640, 66 + i * 16, 9, 9, tab[i]) + T(654, 74 + i * 16, n, { s: 10 });
    });
    // Region bars, unsorted, colours reused with another meaning
    const reg = [["Central", 501239], ["East", 678781], ["South", 391722], ["West", 725458]];
    b += panel(160, 250, 290, 210) + T(168, 268, "SUM(Sales) by Region", { b: 1 });
    reg.forEach(([n, v], i) => {
      const h = (v / 900000) * 120;
      b += R(190 + i * 62, 430 - h, 40, h, tab[i]) + T(210 + i * 62, 425 - h, v.toLocaleString("en-US"), { a: "middle", s: 9 });
      b += T(210 + i * 62, 445, n, { a: "middle", s: 10 });
      b += R(385, 272 + i * 12, 8, 8, tab[i]) + T(397, 280 + i * 12, n, { s: 9 });
    });
    b += L(180, 430, 440, 430, "#888");
    // Crosstab
    b += panel(460, 250, 290, 140) + T(468, 268, "Sales by Region and Month", { b: 1 });
    ["", "Jan", "Feb", "Mar", "Apr"].forEach((h, j) => (b += T(470 + j * 56, 288, h, { s: 9, b: 1 })));
    reg.forEach(([n], i) => {
      b += T(470, 306 + i * 20, n, { s: 9 });
      for (let j = 1; j < 5; j++) b += T(470 + j * 56, 306 + i * 20, (31000 + ((i * 7919 + j * 104729) % 9000) + 0.4417).toFixed(4), { s: 9 });
    });
    // KPIs at the bottom right
    b += panel(460, 400, 290, 60);
    [["SUM(Sales)", "2297200.8603"], ["SUM(Profit)", "286397.0217"], ["Profit Ratio", "0.1247"]].forEach(([k, v], i) => {
      b += T(470 + i * 95, 420, k, { s: 9, c: "#666" }) + T(470 + i * 95, 444, v, { s: 12, b: 1 });
    });
    return svg("Dashboard titled Sheet 1. Left: eleven filters. Top: a map of one country in one colour and a ten-slice pie of sales by sub-category. Bottom: an unsorted, multi-coloured bar chart of sales by region with a legend, a crosstab with four-decimal numbers, and the KPI tiles in the bottom-right corner.", 760, 470, b);
  })();

  /* ---------- Dashboard 2: emergency department, mixed ---------- */
  const dash2 = (() => {
    let b = R(0, 0, 760, 500, "#f2f2f2", 'rx="6"') + T(12, 26, "Emergency Department · Monthly Performance · November 2026", { s: 15, b: 1 });
    [["Patients seen", "12.4K"], ["Average wait", "47 min"], ["Left without being seen", "3.1%"], ["Satisfaction", "4.1 / 5"]].forEach(([k, v], i) => {
      b += panel(10 + i * 187, 38, 177, 62) + T(20 + i * 187, 58, k, { s: 10, c: "#666" }) + T(20 + i * 187, 88, v, { s: 22, b: 1 });
    });
    // Heatmap with red-yellow-green
    b += panel(10, 110, 360, 200) + T(18, 128, "Average wait by day and hour", { b: 1 });
    const ryg = ["#1a9850", "#91cf60", "#d9ef8b", "#fee08b", "#fc8d59", "#d73027"];
    "Mon Tue Wed Thu Fri Sat Sun".split(" ").forEach((d, r) => {
      b += T(20, 152 + r * 21, d, { s: 9, c: "#555" });
      for (let c = 0; c < 12; c++) {
        const lvl = Math.max(0, Math.min(5, Math.round(1.5 + 2.2 * Math.sin((c - 2) / 3) + (r >= 5 ? 1 : 0) + ((r * 3 + c) % 3) * 0.4)));
        b += R(48 + c * 26, 142 + r * 21, 25, 20, ryg[lvl]);
      }
    });
    for (let c = 0; c < 12; c += 2) b += T(48 + c * 26, 302, c * 2 + "h", { s: 9, c: "#555" });
    // Bar chart unsorted with duplicated labels and rotated truncated names
    b += panel(380, 110, 370, 200) + T(388, 128, "Number of Records by Service", { b: 1 });
    const sv = [["Paediatr…", 2210], ["General m…", 4120], ["Orthopae…", 1630], ["Cardiolo…", 980], ["Surgery", 1850], ["Psychiat…", 640], ["Gynaecol…", 970]];
    [0, 1000, 2000, 3000, 4000].forEach((g) => (b += L(420, 260 - g / 40, 745, 260 - g / 40, "#e3e3e3") + T(415, 264 - g / 40, g.toLocaleString("en-US"), { a: "end", s: 9, c: "#666" })));
    sv.forEach(([n, v], i) => {
      b += R(430 + i * 45, 260 - v / 40, 30, v / 40, "#4e79a7") + T(445 + i * 45, 256 - v / 40, v.toLocaleString("en-US"), { a: "middle", s: 9 });
      b += T(450 + i * 45, 270, n, { r: -40, a: "end", s: 9, c: "#555" });
    });
    // Dual-axis line chart
    b += panel(10, 320, 470, 170) + T(18, 338, "Patients and average wait per week", { b: 1 });
    const wk = [3020, 3110, 2980, 3290]; const wt = [41, 44, 52, 50];
    b += P(wk.map((v, i) => [70 + i * 120, 470 - (v - 2900) / 4]), "#4e79a7", 2.5) + P(wt.map((v, i) => [70 + i * 120, 470 - (v - 38) * 6]), "#f28e2b", 2.5);
    [2900, 3100, 3300].forEach((g) => (b += T(52, 474 - (g - 2900) / 4, g, { a: "end", s: 9, c: "#4e79a7" })));
    [40, 45, 50, 55].forEach((g) => (b += T(440, 474 - (g - 38) * 6, g, { s: 9, c: "#f28e2b" })));
    ["W45", "W46", "W47", "W48"].forEach((w, i) => (b += T(70 + i * 120, 484, w, { a: "middle", s: 9, c: "#555" })));
    // Text-heavy notes
    b += panel(490, 320, 260, 170) + T(498, 338, "Notes", { b: 1 });
    ["This dashboard presents the monthly performance", "of the emergency department. The average wait is", "calculated from the triage time to the first", "medical contact. Data come from the patient", "administration system and the triage software,", "merged weekly. Some records were removed. The", "satisfaction score comes from a voluntary survey", "sent by SMS. Please contact the BI team for any", "question about this dashboard or its indicators."].forEach((s, i) => (b += T(498, 356 + i * 14, s, { s: 9, c: "#555" })));
    return svg("Hospital emergency dashboard. Top: four KPI tiles with no target or comparison. Middle: a red-yellow-green heatmap of waiting time by day and hour without a legend, and an unsorted bar chart of records by service with values on the bars, gridlines, and truncated slanted names. Bottom: a line chart with two different vertical axes and a block of small text notes.", 760, 500, b);
  })();

  /* ---------- Dashboard 3: customer support, mostly good ---------- */
  const dash3 = (() => {
    let b = R(0, 0, 760, 440, "#f2f2f2", 'rx="6"') + T(12, 26, "Customer support: are we resolving tickets faster?  Week 48, 2026", { s: 15, b: 1 });
    b += R(560, 10, 90, 20, "#fff", 'stroke="#ccc"') + T(566, 24, "Team: All ▾", { s: 10 }) + R(656, 10, 94, 20, "#fff", 'stroke="#ccc"') + T(662, 24, "Channel: All ▾", { s: 10 });
    [["Tickets", "1,284", "▲ 6% vs last week", "#2e7d32"], ["Avg resolution", "18.2 h", "▼ 9% vs last week", "#2e7d32"], ["Satisfaction", "87%", "▼ 2 pts vs last week", "#c62828"], ["Backlog", "312", "▲ 14% vs last week", "#c62828"]].forEach(([k, v, d, c], i) => {
      b += panel(10 + i * 187, 40, 177, 66) + T(20 + i * 187, 58, k, { s: 10, c: "#666" }) + T(20 + i * 187, 84, v, { s: 20, b: 1 }) + T(20 + i * 187, 100, d, { s: 9, c });
    });
    // Sorted horizontal bars with one highlight
    b += panel(10, 116, 360, 314) + T(18, 134, "Tickets by issue type", { b: 1 });
    [["Billing", 342], ["Login problems", 251], ["Delivery delay", 198], ["Refund request", 164], ["Product defect", 131], ["Account change", 102], ["Other", 96]].forEach(([n, v], i) => {
      const yy = 150 + i * 38;
      b += T(18, yy + 16, n, { s: 10 }) + R(115, yy + 4, v * 0.65, 18, i === 0 ? "#f28e2b" : "#bab0ac") + T(120 + v * 0.65, yy + 17, v, { s: 10 });
    });
    // Line with target reference line and annotation
    b += panel(380, 116, 370, 184) + T(388, 134, "Average resolution time (hours), last 12 weeks", { b: 1 });
    const rt = [24.1, 23.5, 24.8, 23.9, 22.7, 23.2, 22.1, 21.4, 20.3, 19.6, 20.1, 18.2];
    const x = (i) => 410 + i * 29, y = (v) => 285 - (v - 16) * 14;
    b += L(400, y(20), 740, y(20), "#f28e2b", 1.5, 'stroke-dasharray="5 4"') + T(738, y(20) - 4, "Target 20 h", { a: "end", s: 9, c: "#f28e2b" });
    b += P(rt.map((v, i) => [x(i), y(v)]), "#4e79a7", 2.5);
    b += L(x(7), y(21.4) - 6, x(7), 160, "#888") + T(x(7) - 4, 156, "New triage process", { s: 9, c: "#555", a: "middle" });
    b += T(x(11) + 4, y(18.2) + 14, "18.2", { s: 10, b: 1, a: "middle" });
    // Donut with shades of blue for categories
    b += panel(380, 308, 370, 122) + T(388, 326, "Tickets by channel", { b: 1 });
    const blues = ["#08306b", "#2171b5", "#6baed6", "#c6dbef", "#deebf7"];
    b += pie(450, 375, 42, [31, 27, 22, 12, 8], blues, 24);
    ["Email", "Chat", "Phone", "Web form", "Social"].forEach((n, i) => (b += R(520, 336 + i * 17, 9, 9, blues[i]) + T(534, 344 + i * 17, n, { s: 10 })));
    return svg("Customer support dashboard with a question as title and two filters top right. KPI row with weekly changes coloured green or red. Left: sorted horizontal bars of tickets by issue type, Billing highlighted in orange. Right: resolution-time line with an orange dashed target line and an annotation, and a donut of tickets by channel in five shades of blue.", 760, 440, b);
  })();

  return { chartPie, chartBar, chartLine, dash1, dash2, dash3 };
})();
