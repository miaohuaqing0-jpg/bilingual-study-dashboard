let currentLang = "zh";

const $ = (id) => document.getElementById(id);

/* ---------- 柱状图：每日学习时长 ---------- */
function renderBarChart() {
  const wrap = $("bar-chart");
  const max = Math.max(...BAR_DATA);
  const W = 300, H = 180, pad = 24;
  const innerW = W - pad * 2;
  const innerH = H - pad * 2;
  const barW = innerW / BAR_DATA.length * 0.55;
  const gap = innerW / BAR_DATA.length;

  let bars = "";
  BAR_DATA.forEach((v, i) => {
    const h = (v / max) * innerH;
    const x = pad + i * gap + (gap - barW) / 2;
    const y = pad + innerH - h;
    const label = WEEK_DAYS[currentLang][i];
    bars += `
      <rect x="${x}" y="${y}" width="${barW}" height="${h}" rx="5" fill="#2563eb"/>
      <text x="${x + barW / 2}" y="${y - 6}" text-anchor="middle" font-size="11" fill="#6b7785">${v}</text>
      <text x="${x + barW / 2}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#6b7785">${label}</text>`;
  });

  wrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="bar chart">${bars}</svg>`;
}

/* ---------- 折线图：任务完成趋势 ---------- */
function renderLineChart() {
  const wrap = $("line-chart");
  const max = Math.max(...LINE_DATA);
  const W = 300, H = 180, pad = 24;
  const innerW = W - pad * 2;
  const innerH = H - pad * 2;
  const stepX = innerW / (LINE_DATA.length - 1);

  const points = LINE_DATA.map((v, i) => {
    const x = pad + i * stepX;
    const y = pad + innerH - (v / max) * innerH;
    return [x, y];
  });
  const polyline = points.map(([x, y]) => `${x},${y}`).join(" ");

  let dots = "";
  points.forEach(([x, y], i) => {
    const label = WEEK_DAYS[currentLang][i];
    dots += `
      <circle cx="${x}" cy="${y}" r="4" fill="#0ea5a4"/>
      <text x="${x}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#6b7785">${label}</text>`;
  });

  wrap.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="line chart">
      <polyline points="${polyline}" fill="none" stroke="#0ea5a4" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
      ${dots}
    </svg>`;
}

/* ---------- 环形图：时间分配 ---------- */
function renderPieChart() {
  const wrap = $("pie-chart");
  const legend = $("pie-legend");
  const r = 52;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  let segments = "";
  PIE_DATA.forEach((item) => {
    const len = (item.value / 100) * circumference;
    segments += `
      <circle cx="65" cy="65" r="${r}" fill="none" stroke="${item.color}"
        stroke-width="18" stroke-dasharray="${len} ${circumference - len}"
        stroke-dashoffset="${-offset}" transform="rotate(-90 65 65)"/>`;
    offset += len;
  });

  wrap.innerHTML = `<svg viewBox="0 0 130 130" width="100%" role="img" aria-label="pie chart">${segments}</svg>`;

  legend.innerHTML = PIE_DATA.map((item) => `
    <li>
      <span class="swatch" style="background:${item.color}"></span>
      <span>${item.label[currentLang]}</span>
      <strong style="margin-left:auto">${item.value}%</strong>
    </li>`).join("");
}

/* ---------- 最近活动表 ---------- */
function renderTable() {
  const tbody = $("activity-table");
  tbody.innerHTML = ACTIVITIES.map((a) => {
    const statusText = a.status === "done" ? I18N.status_done[currentLang] : I18N.status_doing[currentLang];
    const statusClass = a.status === "done" ? "done" : "doing";
    return `
      <tr>
        <td>${a.date}</td>
        <td>${a.activity[currentLang]}</td>
        <td>${a.category[currentLang]}</td>
        <td>${a.duration}</td>
        <td><span class="status ${statusClass}">${statusText}</span></td>
      </tr>`;
  }).join("");
}

/* ---------- 语言切换 ---------- */
function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "ko" ? "ko" : "zh-CN";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (I18N[key]) node.textContent = I18N[key][lang];
  });

  $("lang-zh").classList.toggle("active", lang === "zh");
  $("lang-ko").classList.toggle("active", lang === "ko");

  renderBarChart();
  renderLineChart();
  renderPieChart();
  renderTable();
}

$("lang-zh").addEventListener("click", () => applyLang("zh"));
$("lang-ko").addEventListener("click", () => applyLang("ko"));

applyLang("zh");
