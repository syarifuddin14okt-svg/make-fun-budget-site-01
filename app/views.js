// RumahTangaa views: every page is a function of the month's data plus the
// family's own state (added transactions, budget tweaks, goal top-ups).
// Charts are hand-drawn SVG from the same numbers — no chart library, no
// network. window.__shotReady flips true once a page is on screen.

import {
  BILLS, BUDGETS, CATEGORIES, GOALS, HOUSEHOLD, MONTHS, SPENT, TRANSACTIONS,
  TREND, catById, rupiah, totalBudget, totalIncome, totalSpent,
} from "./data.js";

function monthLabel(id) {
  return MONTHS.find((m) => m.id === id)?.label ?? id;
}

function monthPicker(current) {
  return `<select id="month" aria-label="Pilih bulan">${MONTHS.map(
    (m) => `<option value="${m.id}"${m.id === current ? " selected" : ""}>${m.label}</option>`,
  ).join("")}</select>`;
}

function donut(month) {
  const spent = SPENT[month];
  const total = totalSpent(month);
  const R = 62;
  const C = 2 * Math.PI * R;
  let offset = 0;
  const arcs = CATEGORIES.map((c) => {
    const frac = spent[c.id] / total;
    const len = frac * C;
    const s = `<circle cx="80" cy="80" r="${R}" fill="none" stroke="${c.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" />`;
    offset += len;
    return s;
  }).join("");
  const top = [...CATEGORIES].sort((a, b) => spent[b.id] - spent[a.id]).slice(0, 5);
  return `<div class="donut-wrap">
    <svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Pembagian pengeluaran">
      <circle cx="80" cy="80" r="${R}" fill="none" stroke="#eef0ea" stroke-width="26" />
      ${arcs}
      <text x="80" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#1f2937">${rupiah(total)}</text>
      <text x="80" y="94" text-anchor="middle" font-size="11.5" fill="#6b7280">total belanja</text>
    </svg>
    <div class="donut-legend">${top.map((c) => {
      const pct = Math.round((spent[c.id] / total) * 100);
      return `<span><span class="dot" style="background:${c.color}"></span>${c.name} — ${pct}% · ${rupiah(spent[c.id])}</span>`;
    }).join("")}</div>
  </div>`;
}

function topBars(month) {
  const spent = SPENT[month];
  const max = Math.max(...CATEGORIES.map((c) => spent[c.id]));
  return CATEGORIES.map((c) => {
    const pct = Math.round((spent[c.id] / max) * 100);
    return `<div class="bar-row"><span class="name">${c.icon} ${c.name}</span>
      <span class="bar-track"><span class="bar-fill" style="display:block;width:${pct}%;background:${c.color}"></span></span>
      <span class="amt">${rupiah(spent[c.id])}</span></div>`;
  }).join("");
}

function txRow(t) {
  const isIn = t.cat === "income";
  const cat = isIn ? { name: "Pemasukan", color: "#1b5e4b", icon: "💰" } : catById(t.cat);
  return `<div class="tx"><span class="ico">${cat.icon}</span>
    <span class="grow"><span class="desc">${t.desc}</span><br><span class="date">${t.date} · ${cat.name}</span></span>
    <span class="amt ${isIn ? "in" : "out"}">${isIn ? "+" : "−"}${rupiah(t.amount)}</span></div>`;
}

export function dashboard(month, extraTx) {
  const income = totalIncome(month);
  const spent = totalSpent(month);
  const saved = { sep: 3000000, okt: 2500000, nov: 3000000 }[month];
  const left = income - spent - saved;
  const rate = Math.round((saved / income) * 100);
  const recent = [...(TRANSACTIONS[month] || []), ...extraTx.filter((t) => t.month === month)]
    .sort((a, b) => 0)
    .slice(0, 6);
  const over = CATEGORIES.filter((c) => SPENT[month][c.id] > BUDGETS[month][c.id]);
  return `<h1>Beranda — ${monthLabel(month)}</h1>
  <p class="sub">${HOUSEHOLD.name} · ${HOUSEHOLD.city} · ${HOUSEHOLD.members}</p>
  <div class="grid kpis">
    <div class="card kpi good"><div class="label">Pemasukan</div><div class="value">${rupiah(income)}</div><div class="note">3 sumber: gaji, freelance, jualan</div></div>
    <div class="card kpi"><div class="label">Pengeluaran</div><div class="value">${rupiah(spent)}</div><div class="note">${Math.round((spent / income) * 100)}% dari pemasukan</div></div>
    <div class="card kpi good"><div class="label">Ditabung</div><div class="value">${rupiah(saved)}</div><div class="note">tingkat tabung ${rate}%</div></div>
    <div class="card kpi ${left < 0 ? "warn" : "good"}"><div class="label">Sisa</div><div class="value">${rupiah(left)}</div><div class="note">${left < 0 ? "melebihi rencana — cek anggaran" : "masih longgar bulan ini"}</div></div>
  </div>
  <div class="grid cols-2">
    <div class="card"><h2>Ke mana uang pergi?</h2>${donut(month)}</div>
    <div class="card"><h2>Tagihan yang akan datang</h2>
      ${BILLS.map((b) => `<div class="bill"><span>${b.name} · jatuh tempo ${b.due}</span><span><span class="pill ${b.status === "segera" ? "soon" : "plan"}">${b.status === "segera" ? "Segera" : "Terjadwal"}</span> <strong>${rupiah(b.amount)}</strong></span></div>`).join("")}
      <p class="small muted" style="margin:12px 0 0">Total tagihan Desember: <strong>${rupiah(BILLS.reduce((s, b) => s + b.amount, 0))}</strong> — sudah disisihkan dari sisa bulan ini.</p>
    </div>
  </div>
  <div class="grid cols-2">
    <div class="card"><h2>Kategori terbesar</h2>${topBars(month)}
      ${over.length ? `<p class="small" style="margin:12px 0 0">⚠️ <strong>${over.map((c) => c.name).join(", ")}</strong> melewati anggaran bulan ini.</p>` : `<p class="small muted" style="margin:12px 0 0">Semua kategori masih dalam anggaran. 👏</p>`}
    </div>
    <div class="card"><h2>Transaksi terakhir</h2>${recent.map(txRow).join("")}
      <p style="margin:12px 0 0"><a href="#/transaksi">Lihat semua transaksi →</a></p>
    </div>
  </div>`;
}

export function budget(month, tweaks) {
  const budget = { ...BUDGETS[month], ...(tweaks[month] || {}) };
  const spent = SPENT[month];
  const rows = CATEGORIES.map((c) => {
    const b = budget[c.id];
    const s = spent[c.id];
    const pct = Math.round((s / b) * 100);
    const over = s > b;
    const bar = Math.min(pct, 100);
    return `<div class="budget-row">
      <span class="cat">${c.icon} ${c.name}</span>
      <span><span class="bar-track" style="display:block"><span class="bar-fill" style="display:block;width:${bar}%;background:${over ? "#b91c1c" : c.color}"></span></span>
      <span class="pct">${pct}% dari anggaran · ${rupiah(s)} dari ${rupiah(b)}</span></span>
      <span class="amt"><span class="pill ${over ? "over" : "ok"}">${over ? `Lewat ${rupiah(s - b)}` : `Sisa ${rupiah(b - s)}`}</span></span>
      <span class="adjust">
        <button class="btn small" data-budget="${c.id}" data-delta="-100000" aria-label="Kurangi anggaran ${c.name}">−100rb</button>
        <button class="btn small" data-budget="${c.id}" data-delta="100000" aria-label="Tambah anggaran ${c.name}">+100rb</button>
      </span>
    </div>`;
  }).join("");
  const totB = Object.values(budget).reduce((s, v) => s + v, 0);
  const totS = totalSpent(month);
  return `<h1>Anggaran — ${monthLabel(month)}</h1>
  <p class="sub">Atur anggaran tiap kategori. Tombol ±100rb langsung mengubah rencana dan sisa anggaran — total diperbarui di bawah.</p>
  <div class="toolbar"><label for="month">Bulan:</label>${monthPicker(month)}
    <span class="spacer"></span>
    <span class="small">Total anggaran <strong>${rupiah(totB)}</strong> · terpakai <strong>${rupiah(totS)}</strong> (${Math.round((totS / totB) * 100)}%)</span>
  </div>
  <div class="card">${rows}</div>
  <p class="chart-note">Anggaran dibuat di awal bulan dari gaji dan target tabungan. Kategori yang lewat ditandai merah — pindahkan dari kategori yang masih longgar, jangan dari tabungan.</p>`;
}

export function transactions(month, extraTx, query, filter) {
  const all = [...(TRANSACTIONS[month] || []), ...extraTx.filter((t) => t.month === month)];
  const q = (query || "").toLowerCase();
  const shown = all.filter((t) => {
    const okQ = !q || t.desc.toLowerCase().includes(q);
    const okF = !filter || filter === "all" || (filter === "income" ? t.cat === "income" : t.cat === filter);
    return okQ && okF;
  });
  const out = shown.filter((t) => t.cat !== "income").reduce((s, t) => s + t.amount, 0);
  const inn = shown.filter((t) => t.cat === "income").reduce((s, t) => s + t.amount, 0);
  return `<h1>Transaksi — ${monthLabel(month)}</h1>
  <p class="sub">Semua pemasukan dan pengeluaran tercatat. Cari, saring per kategori, atau tambah transaksi baru di bawah.</p>
  <div class="toolbar"><label for="month">Bulan:</label>${monthPicker(month)}
    <input type="text" id="q" placeholder="Cari transaksi…" value="${(query || "").replace(/"/g, "&quot;")}" style="width:220px">
    <select id="filter" aria-label="Saring kategori">
      <option value="all"${!filter || filter === "all" ? " selected" : ""}>Semua kategori</option>
      <option value="income"${filter === "income" ? " selected" : ""}>Pemasukan</option>
      ${CATEGORIES.map((c) => `<option value="${c.id}"${filter === c.id ? " selected" : ""}>${c.name}</option>`).join("")}
    </select>
    <span class="spacer"></span>
    <span class="small">Menampilkan <strong>${shown.length}</strong> dari ${all.length} · masuk ${rupiah(inn)} · keluar ${rupiah(out)}</span>
  </div>
  <div class="card"><h2>Tambah transaksi</h2>
    <div class="form-grid">
      <div><label for="new-desc">Keterangan</label><input type="text" id="new-desc" placeholder="cth: Belanja sayur di pasar"></div>
      <div><label for="new-amount">Jumlah (Rp)</label><input type="number" id="new-amount" min="1000" step="500" placeholder="50000"></div>
      <div><label for="new-cat">Kategori</label><select id="new-cat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></div>
      <button class="btn primary" id="add-tx">+ Tambah</button>
    </div>
    <p class="small muted" id="add-msg" style="margin:10px 0 0"></p>
  </div>
  <div class="card" style="margin-top:16px">
    <table class="tx-table"><thead><tr><th>Tanggal</th><th>Keterangan</th><th class="hide-m">Kategori</th><th class="num">Jumlah</th></tr></thead>
    <tbody>${shown.map((t) => {
      const isIn = t.cat === "income";
      const cat = isIn ? { name: "Pemasukan" } : catById(t.cat);
      return `<tr><td>${t.date}</td><td>${t.desc}</td><td class="hide-m">${cat.name}</td><td class="num" style="color:${isIn ? "#1b5e4b" : "#1f2937"}">${isIn ? "+" : "−"}${rupiah(t.amount)}</td></tr>`;
    }).join("") || `<tr><td colspan="4" class="muted">Tidak ada transaksi yang cocok.</td></tr>`}</tbody></table>
  </div>`;
}

export function goals(extraSaved) {
  const cards = GOALS.map((g) => {
    const saved = g.saved + (extraSaved[g.id] || 0);
    const pct = Math.min(100, Math.round((saved / g.target) * 100));
    const left = Math.max(0, g.target - saved);
    return `<div class="card goal">
      <div class="head"><h2 style="margin:0">${g.name}</h2><span class="target">target ${rupiah(g.target)}</span></div>
      <div class="progress"><div class="fill" style="width:${pct}%"></div></div>
      <div class="foot-line"><span><strong>${rupiah(saved)}</strong> terkumpul (${pct}%) · ${g.note}</span>
      <span>${left > 0 ? `kurang ${rupiah(left)}` : "🎉 Tercapai!"}</span></div>
      ${left > 0 ? `<div style="margin-top:10px"><button class="btn small" data-goal="${g.id}" data-amount="100000">+ Tambah Rp 100rb</button> <button class="btn small" data-goal="${g.id}" data-amount="500000">+ Tambah Rp 500rb</button></div>` : ""}
    </div>`;
  }).join("");
  const totalSaved = GOALS.reduce((s, g) => s + g.saved + (extraSaved[g.id] || 0), 0);
  const totalTarget = GOALS.reduce((s, g) => s + g.target, 0);
  return `<h1>Tujuan menabung</h1>
  <p class="sub">Empat tujuan keluarga. Total terkumpul <strong>${rupiah(totalSaved)}</strong> dari target <strong>${rupiah(totalTarget)}</strong> (${Math.round((totalSaved / totalTarget) * 100)}%). Tombol tambah langsung memasukkan uang ke tujuan itu.</p>
  ${cards}`;
}

export function reports() {
  const max = Math.max(...TREND.map((t) => t.income));
  const W = 640, H = 260, padL = 64, padB = 30, padT = 14;
  const bw = (W - padL - 24) / TREND.length;
  const bars = TREND.map((t, i) => {
    const x = padL + i * bw + 6;
    const w = bw / 2 - 10;
    const hI = ((t.income / max) * (H - padT - padB));
    const hS = ((t.spent / max) * (H - padT - padB));
    return `<rect x="${x.toFixed(1)}" y="${(H - padB - hI).toFixed(1)}" width="${w.toFixed(1)}" height="${hI.toFixed(1)}" rx="3" fill="#1b5e4b" />
      <rect x="${(x + w + 4).toFixed(1)}" y="${(H - padB - hS).toFixed(1)}" width="${w.toFixed(1)}" height="${hS.toFixed(1)}" rx="3" fill="#d97706" />
      <text x="${(x + w).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#6b7280">${t.month}</text>`;
  }).join("");
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = H - padB - f * (H - padT - padB);
    return `<line x1="${padL}" y1="${y}" x2="${W - 10}" y2="${y}" stroke="#e5e0d5" /><text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="11" fill="#6b7280">Rp ${(max * f / 1000000).toFixed(0)} jt</text>`;
  }).join("");
  const nov = TREND[TREND.length - 1];
  const okt = TREND[TREND.length - 2];
  const diff = nov.spent - okt.spent;
  const best = [...CATEGORIES].sort((a, b) => (SPENT.nov[a.id] / BUDGETS.nov[a.id]) - (SPENT.nov[b.id] / BUDGETS.nov[b.id]))[0];
  const worst = [...CATEGORIES].sort((a, b) => (SPENT.nov[b.id] / BUDGETS.nov[b.id]) - (SPENT.nov[a.id] / BUDGETS.nov[a.id]))[0];
  return `<h1>Laporan — 6 bulan terakhir</h1>
  <p class="sub">Pemasukan lawan pengeluaran, Juni–November 2026. Hijau pemasukan, kuning pengeluaran.</p>
  <div class="card"><h2>Pemasukan vs pengeluaran</h2>
    <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto" role="img" aria-label="Grafik pemasukan dan pengeluaran 6 bulan">
      ${grid}${bars}
    </svg>
    <p class="chart-note">Rata-rata pemasukan 6 bulan: <strong>${rupiah(TREND.reduce((s, t) => s + t.income, 0) / 6)}</strong> · rata-rata pengeluaran: <strong>${rupiah(TREND.reduce((s, t) => s + t.spent, 0) / 6)}</strong>.</p>
  </div>
  <div class="card" style="margin-top:16px"><h2>Yang kami pelajari bulan ini</h2>
    <div class="insight"><span class="mark">📉</span><span>Pengeluaran November <strong>${diff < 0 ? "turun" : "naik"} ${rupiah(Math.abs(diff))}</strong> dibanding Oktober (${rupiah(okt.spent)} → ${rupiah(nov.spent)}).</span></div>
    <div class="insight"><span class="mark">✅</span><span>Kategori paling hemat: <strong>${best.name}</strong> — hanya ${Math.round((SPENT.nov[best.id] / BUDGETS.nov[best.id]) * 100)}% dari anggarannya.</span></div>
    <div class="insight"><span class="mark">⚠️</span><span>Kategori paling boros: <strong>${worst.name}</strong> — ${Math.round((SPENT.nov[worst.id] / BUDGETS.nov[worst.id]) * 100)}% dari anggaran, melewati batas ${rupiah(SPENT.nov[worst.id] - BUDGETS.nov[worst.id])}.</span></div>
    <div class="insight"><span class="mark">💰</span><span>Tingkat tabung 6 bulan terakhir stabil di 14–16% pemasukan — cukup untuk dana darurat penuh pada Maret 2027.</span></div>
  </div>`;
}
