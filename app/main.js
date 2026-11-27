// RumahTangaa router: hash routes, one page per section. Controls do real
// work in the page: the month picker re-renders with that month's numbers,
// budget +/- buttons move money between the plan and the remainder, the
// add-transaction form appends a row and re-totals, and goal buttons top a
// goal up. Family-added data lives in localStorage, so it survives a reload.
//
//   #/                dashboard
//   #/anggaran        budget planner
//   #/transaksi       transactions + add form
//   #/tujuan          savings goals
//   #/laporan         6-month report
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { dashboard, budget, transactions, goals, reports } from "./views.js";

const app = document.getElementById("app");

function load(key, fallback) {
  try {
    const raw = localStorage.getItem("rumahtangaa:" + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try { localStorage.setItem("rumahtangaa:" + key, JSON.stringify(value)); } catch { /* private mode */ }
}

let month = "nov";
let extraTx = load("extraTx", []);
let tweaks = load("tweaks", {});
let extraSaved = load("extraSaved", {});
let query = "";
let filter = "all";

function setNav(route) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === route);
  });
}

function render() {
  window.__shotReady = false;
  const hash = location.hash || "#/";
  const [route] = hash.replace(/^#\//, "").split("?");
  let title = "RumahTangaa";
  if (route === "" || route === "dashboard") {
    app.innerHTML = dashboard(month, extraTx);
    setNav("dashboard");
    title = "Beranda | RumahTangaa";
  } else if (route === "anggaran") {
    app.innerHTML = budget(month, tweaks);
    setNav("anggaran");
    title = "Anggaran | RumahTangaa";
  } else if (route === "transaksi") {
    app.innerHTML = transactions(month, extraTx, query, filter);
    setNav("transaksi");
    title = "Transaksi | RumahTangaa";
  } else if (route === "tujuan") {
    app.innerHTML = goals(extraSaved);
    setNav("tujuan");
    title = "Tujuan Menabung | RumahTangaa";
  } else if (route === "laporan") {
    app.innerHTML = reports();
    setNav("laporan");
    title = "Laporan | RumahTangaa";
  } else {
    app.innerHTML = `<h1>Halaman tidak ditemukan</h1><p class="sub">Coba kembali ke <a href="#/">Beranda</a>.</p>`;
    setNav("");
    title = "Tidak ditemukan | RumahTangaa";
  }
  document.title = title;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

app.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "month") {
    month = t.value;
    render();
  }
  if (t.id === "filter") {
    filter = t.value;
    render();
  }
});

app.addEventListener("input", (e) => {
  if (e.target.id === "q") {
    query = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const box = document.getElementById("q");
    if (box) {
      box.focus();
      box.setSelectionRange(pos, pos);
    }
  }
});

app.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.budget) {
    const cat = b.dataset.budget;
    const delta = Number(b.dataset.delta);
    tweaks[month] = tweaks[month] || {};
    const base = { dapur: 3500000, makan: 1200000, transport: 1800000, tagihan: 1500000, pendidikan: 2200000, kesehatan: 800000, hiburan: 900000, pakaian: 600000, lain: 500000 }[cat];
    const next = Math.max(100000, (tweaks[month][cat] ?? base) + delta);
    tweaks[month][cat] = next;
    save("tweaks", tweaks);
    render();
  }
  if (b.dataset.goal) {
    const id = b.dataset.goal;
    extraSaved[id] = (extraSaved[id] || 0) + Number(b.dataset.amount);
    save("extraSaved", extraSaved);
    render();
  }
  if (b.id === "add-tx") {
    const desc = document.getElementById("new-desc").value.trim();
    const amount = Number(document.getElementById("new-amount").value);
    const cat = document.getElementById("new-cat").value;
    const msg = document.getElementById("add-msg");
    if (!desc || !amount || amount < 1000) {
      msg.textContent = "Isi keterangan dan jumlah minimal Rp 1.000.";
      return;
    }
    extraTx.push({ date: "27 Nov", desc, cat, amount, month });
    save("extraTx", extraTx);
    render();
    const ok = document.getElementById("add-msg");
    if (ok) ok.textContent = `✓ “${desc}” sebesar Rp ${amount.toLocaleString("id-ID")} sudah dicatat.`;
  }
});

window.addEventListener("hashchange", render);
render();
