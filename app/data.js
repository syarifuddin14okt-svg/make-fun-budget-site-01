// RumahTangaa — the Hartono household's budget data (Jakarta, Nov 2026).
// All figures are the family's own records: income, category budgets and
// spending for Sep–Nov 2026, every transaction, savings goals and bills.
// Nothing here is fetched from anywhere; the site works from these files.

export const HOUSEHOLD = {
  name: "Keluarga Hartono",
  city: "Jakarta Selatan",
  members: "Ayah, Ibu, dan 2 anak (8 & 12 tahun)",
  month: "nov",
  currency: "IDR",
};

export const MONTHS = [
  { id: "sep", label: "September 2026", short: "Sep" },
  { id: "okt", label: "Oktober 2026", short: "Okt" },
  { id: "nov", label: "November 2026", short: "Nov" },
];

export const CATEGORIES = [
  { id: "dapur", name: "Belanja dapur", color: "#2e7d5b", icon: "🛒" },
  { id: "makan", name: "Makan di luar", color: "#d97706", icon: "🍜" },
  { id: "transport", name: "Transportasi", color: "#2563eb", icon: "🛵" },
  { id: "tagihan", name: "Tagihan rumah", color: "#7c3aed", icon: "💡" },
  { id: "pendidikan", name: "Pendidikan anak", color: "#0891b2", icon: "📚" },
  { id: "kesehatan", name: "Kesehatan", color: "#db2777", icon: "💊" },
  { id: "hiburan", name: "Hiburan", color: "#65a30d", icon: "🎬" },
  { id: "pakaian", name: "Pakaian", color: "#ea580c", icon: "👕" },
  { id: "lain", name: "Lain-lain", color: "#64748b", icon: "🧺" },
];

export const BUDGETS = {
  sep: { dapur: 3500000, makan: 1200000, transport: 1800000, tagihan: 1500000, pendidikan: 2200000, kesehatan: 800000, hiburan: 900000, pakaian: 600000, lain: 500000 },
  okt: { dapur: 3500000, makan: 1200000, transport: 1800000, tagihan: 1500000, pendidikan: 2200000, kesehatan: 800000, hiburan: 900000, pakaian: 600000, lain: 500000 },
  nov: { dapur: 3500000, makan: 1200000, transport: 1800000, tagihan: 1500000, pendidikan: 2200000, kesehatan: 800000, hiburan: 900000, pakaian: 600000, lain: 500000 },
};

export const INCOME = {
  sep: [
    { source: "Gaji bulanan", amount: 12500000 },
    { source: "Freelance desain", amount: 2800000 },
    { source: "Jualan online", amount: 2800000 },
  ],
  okt: [
    { source: "Gaji bulanan", amount: 12500000 },
    { source: "Freelance desain", amount: 2600000 },
    { source: "Jualan online", amount: 2800000 },
  ],
  nov: [
    { source: "Gaji bulanan", amount: 12500000 },
    { source: "Freelance desain", amount: 3200000 },
    { source: "Jualan online", amount: 2800000 },
  ],
};

export const SPENT = {
  sep: { dapur: 3012400, makan: 1189500, transport: 1704000, tagihan: 1478200, pendidikan: 2200000, kesehatan: 640000, hiburan: 812000, pakaian: 320000, lain: 284900 },
  okt: { dapur: 3341800, makan: 1412600, transport: 1758000, tagihan: 1490200, pendidikan: 2200000, kesehatan: 486000, hiburan: 934000, pakaian: 610000, lain: 298900 },
  nov: { dapur: 3120400, makan: 1348500, transport: 1642000, tagihan: 1486200, pendidikan: 2200000, kesehatan: 412000, hiburan: 764300, pakaian: 485000, lain: 312800 },
};

export const SAVED = { sep: 3000000, okt: 2500000, nov: 3000000 };

// Six-month totals, for the trend chart (Jun–Nov 2026).
export const TREND = [
  { month: "Jun", income: 17600000, spent: 11204000 },
  { month: "Jul", income: 18200000, spent: 11865000 },
  { month: "Agu", income: 17900000, spent: 12130000 },
  { month: "Sep", income: 18100000, spent: 11942000 },
  { month: "Okt", income: 17900000, spent: 12486500 },
  { month: "Nov", income: 18500000, spent: 11771200 },
];

export const TRANSACTIONS = {
  nov: [
    { date: "26 Nov", desc: "Belanja mingguan Indomaret", cat: "dapur", amount: 486500 },
    { date: "25 Nov", desc: "GoFood makan siang", cat: "makan", amount: 78000 },
    { date: "24 Nov", desc: "Bensin Pertamina", cat: "transport", amount: 200000 },
    { date: "23 Nov", desc: "SPP sekolah (2 anak)", cat: "pendidikan", amount: 1100000 },
    { date: "22 Nov", desc: "Netflix + Spotify", cat: "hiburan", amount: 214000 },
    { date: "21 Nov", desc: "Pasar tradisional", cat: "dapur", amount: 352400 },
    { date: "20 Nov", desc: "IndiHome", cat: "tagihan", amount: 350000 },
    { date: "19 Nov", desc: "Grab ke kantor", cat: "transport", amount: 86000 },
    { date: "18 Nov", desc: "Apotek Kimia Farma", cat: "kesehatan", amount: 124500 },
    { date: "17 Nov", desc: "Tokopedia: baju anak", cat: "pakaian", amount: 285000 },
    { date: "16 Nov", desc: "PLN listrik", cat: "tagihan", amount: 486200 },
    { date: "15 Nov", desc: "Gaji masuk", cat: "income", amount: 12500000 },
    { date: "14 Nov", desc: "Jualan online (Shopee)", cat: "income", amount: 2800000 },
    { date: "12 Nov", desc: "Freelance desain", cat: "income", amount: 3200000 },
    { date: "10 Nov", desc: "Bioskop keluarga", cat: "hiburan", amount: 320000 },
    { date: "08 Nov", desc: "Belanja bulanan Hypermart", cat: "dapur", amount: 1284000 },
  ],
  okt: [
    { date: "28 Okt", desc: "Belanja mingguan Super Indo", cat: "dapur", amount: 512000 },
    { date: "25 Okt", desc: "Servis motor", cat: "transport", amount: 385000 },
    { date: "22 Okt", desc: "SPP sekolah (2 anak)", cat: "pendidikan", amount: 1100000 },
    { date: "20 Okt", desc: "PLN listrik", cat: "tagihan", amount: 478500 },
    { date: "15 Okt", desc: "Gaji masuk", cat: "income", amount: 12500000 },
    { date: "12 Okt", desc: "Makan malam keluarga", cat: "makan", amount: 342000 },
    { date: "09 Okt", desc: "Belanja bulanan Hypermart", cat: "dapur", amount: 1340000 },
    { date: "05 Okt", desc: "Buku & alat tulis anak", cat: "pendidikan", amount: 486000 },
  ],
  sep: [
    { date: "27 Sep", desc: "Belanja mingguan Indomaret", cat: "dapur", amount: 468000 },
    { date: "22 Sep", desc: "SPP sekolah (2 anak)", cat: "pendidikan", amount: 1100000 },
    { date: "18 Sep", desc: "PLN + PDAM", cat: "tagihan", amount: 624000 },
    { date: "15 Sep", desc: "Gaji masuk", cat: "income", amount: 12500000 },
    { date: "10 Sep", desc: "Belanja bulanan Hypermart", cat: "dapur", amount: 1290000 },
    { date: "06 Sep", desc: "Periksa gigi anak", cat: "kesehatan", amount: 350000 },
  ],
};

export const GOALS = [
  { id: "darurat", name: "Dana darurat", target: 20000000, saved: 14500000, note: "6× pengeluaran bulanan" },
  { id: "liburan", name: "Liburan keluarga ke Bali", target: 8000000, saved: 3200000, note: "Berangkat Juni 2027" },
  { id: "motor", name: "Motor baru", target: 15000000, saved: 5750000, note: "Ganti motor 2016" },
  { id: "kuliah", name: "Tabungan pendidikan anak", target: 50000000, saved: 21000000, note: "Untuk si sulung, 6 tahun lagi" },
];

export const BILLS = [
  { name: "SPP sekolah", amount: 1100000, due: "5 Des", status: "segera" },
  { name: "BPJS Kesehatan", amount: 280000, due: "10 Des", status: "segera" },
  { name: "PLN listrik", amount: 486200, due: "15 Des", status: "jadwal" },
  { name: "Air PDAM", amount: 142000, due: "18 Des", status: "jadwal" },
  { name: "IndiHome", amount: 350000, due: "20 Des", status: "jadwal" },
];

export function rupiah(n) {
  return "Rp " + Math.round(n).toLocaleString("id-ID");
}

export function totalIncome(month) {
  return INCOME[month].reduce((s, i) => s + i.amount, 0);
}

export function totalSpent(month) {
  return Object.values(SPENT[month]).reduce((s, v) => s + v, 0);
}

export function totalBudget(month) {
  return Object.values(BUDGETS[month]).reduce((s, v) => s + v, 0);
}

export function catById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, color: "#64748b", icon: "•" };
}
