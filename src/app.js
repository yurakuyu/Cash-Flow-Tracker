(function () {
  "use strict";
  var KEY = "cashflow_v1", tx = [], editId = null;
  var $ = function (id) { return document.getElementById(id); };
  var BULAN_ID = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"], BULAN = BULAN_ID;
  var BULAN_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var EN = {"Pemasukan bulan ini":"Income this month","Ringkasan":"Summary","Dashboard":"Dashboard","Riwayat":"History","Aset":"Assets","Menu":"More","Kekayaan Bersih":"Net Worth","Pengeluaran bulan ini":"Expenses this month","Bulan ini":"this month","6B":"6M","1T":"1Y","2T":"2Y","Aset per kelas":"Assets by class","Untung/Rugi":"Gain/Loss","Total nilai":"Total value","Total modal":"Total cost","Tambah aset":"Add asset","Edit aset":"Edit asset","Properti":"Property","Saham":"Stocks","Emas":"Gold","Reksa Dana":"Mutual Funds","Nama aset":"Asset name","Nama (rumah, BBCA, Antam, dll)":"Name (house, BBCA, Antam, etc.)","Kelas aset":"Asset class","Modal":"Cost basis","Nilai sekarang":"Current value","Tanggal beli":"Purchase date","Belum ada aset.":"No assets yet.","Hapus aset ini?":"Delete this asset?","Berulang":"Recurring","Pengaturan":"Settings","Modal (Rp)":"Cost basis (Rp)","Nilai sekarang (Rp)":"Current value (Rp)","Data hanya tersimpan di perangkat ini.":"Data is stored only on this device.","Cash Flow Tracker":"Cash Flow Tracker","Transaksi berulang":"Recurring transactions","Ulangi":"Repeat","Harian":"Daily","Mingguan":"Weekly","Bulanan":"Monthly","Tahunan":"Yearly","Mulai":"Start","Berakhir (opsional)":"End (optional)","Gaji, Sewa, dll":"Salary, Rent, etc.","Berikutnya: ":"Next: ","Selesai":"Ended","Belum ada transaksi berulang.":"No recurring transactions yet.","Hapus aturan berulang ini? Transaksi yang sudah tercatat tidak ikut dihapus.":"Delete this recurring rule? Transactions already recorded are kept."," transaksi berulang ditambahkan.":" recurring transactions added.","Laporan":"Report","Jenis laporan":"Report type","Periode":"Period","Unduh PDF":"Download PDF","Simpan Foto":"Save Image","Laporan Cash Flow":"Cash Flow Report","Tahun ":"Year ","Dibuat ":"Generated ","Saldo akhir":"Ending balance","Ringkasan per bulan":"Monthly summary","Hal. ":"Page ","Bersih":"Net","Mata uang":"Currency","Simpan atau kirim file":"Save or share the file","Saldo awal (Bank / E-wallet)":"Opening balance (Bank / E-wallet)","Saldo awal":"Opening balance","Nama akun":"Account name","Nama (BCA, GoPay, dll)":"Name (BCA, GoPay, etc.)","Saldo (Rp)":"Balance (Rp)","Tunai":"Cash","Belum ada saldo awal.":"No opening balance yet.","Hapus saldo awal ini?":"Delete this opening balance?","Termasuk saldo awal ":"Includes opening balance ","Saldo Awal":"Opening Balances","Nama":"Name","Semua bulan": "All months", "Belum ada data.": "No data yet.", "saldo akhir ": "ending balance ", "Grafik saldo kumulatif": "Cumulative balance chart", "Belum ada pengeluaran.": "No expenses yet.", "Lainnya": "Others", "Total ": "Total ", "Donut pengeluaran per kategori": "Expenses by category donut chart", "Pengeluaran": "Expenses", "Grafik muncul setelah ada transaksi.": "The chart appears once you add transactions.", " · bersih ": " · net ", "Grafik pemasukan dan pengeluaran per bulan": "Monthly income and expense chart", "Pemasukan": "Income", "Edit": "Edit", "Hapus": "Delete", "Hapus transaksi ini?": "Delete this transaction?", "Edit transaksi": "Edit transaction", "Simpan": "Save", "Tambah transaksi": "Add transaction", "Tambah": "Add", "Hapus SEMUA transaksi? Pastikan sudah di-export dulu.": "Delete ALL transactions? Make sure you exported first.", "Tanggal": "Date", "Jenis": "Type", "Kategori": "Category", "Keterangan": "Note", "Saldo": "Balance", "Total": "Total", "Bulan": "Month", "Arus kas bersih": "Net cash flow", "Transaksi": "Transactions", "Ringkasan Bulanan": "Monthly Summary", "Per Kategori": "By Category", "Belum ada transaksi untuk diekspor.": "No transactions to export.", "Laporan cash flow": "Cash flow report", "Simpan atau kirim file Excel": "Save or share the Excel file", "File ": "File ", " siap. Pilih tujuan simpan di menu yang muncul.": " is ready. Choose where to save it in the menu.", " diunduh.": " downloaded.", "Dibatalkan.": "Cancelled.", "Gagal export: ": "Export failed: ", "Import selesai: ": "Import finished: ", " ditambahkan, ": " added, ", " duplikat dilewati, ": " duplicates skipped, ", " baris tidak valid.": " invalid rows.", "File tidak bisa dibaca: ": "Could not read file: ", "Hapus transaksi": "Delete transaction", "Library Excel belum termuat. Coba muat ulang halaman.": "Excel library not loaded. Try reloading the page.", "Fitur unduh file tidak tersedia di tampilan ini.": "File download is not available in this view.", " berhasil disimpan.": " saved successfully.", "Unduhan dibatalkan.": "Download cancelled.", "Gagal menyimpan file": "Failed to save file", "Unduhan tidak tersedia di tampilan ini": "Download is not available in this view", "Ringkasan arus kas": "Cash flow summary", "Saldo kumulatif": "Cumulative balance", "Pengeluaran per kategori": "Expenses by category", "Total pemasukan": "Total income", "Total pengeluaran": "Total expenses", "Jumlah (Rp)": "Amount (Rp)", "Keterangan (opsional)": "Note (optional)", "Batal": "Cancel", "Semua": "All", "Cari": "Search", "Export Excel": "Export Excel", "Import Excel": "Import Excel", "Hapus semua": "Delete all", "Jumlah": "Amount", "Belum ada transaksi.": "No transactions yet.", "Filter bulan": "Filter by month", "Export ke Excel": "Export to Excel", "Gaji, Makan, dll": "Salary, Food, etc.", "Kategori / keterangan": "Category / note"};
  var LANG = "id";
  try { LANG = localStorage.getItem("cashflow_lang") || (/^(id|in)/i.test(navigator.language || "id") ? "id" : "en"); } catch (e) {}
  function _t(s) { return LANG === "en" && EN.hasOwnProperty(s) ? EN[s] : s; }
  function col(r, k) { var v = r[k]; if (v === undefined && EN[k]) v = r[EN[k]]; return v === undefined ? "" : v; }
  function applyStatic() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null), n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (n) {
      var p = n.parentNode && n.parentNode.nodeName;
      if (p === "SCRIPT" || p === "STYLE") return;
      if (n.__o === undefined) { var k = n.nodeValue.trim(); if (!k || !EN.hasOwnProperty(k)) return; n.__o = k; }
      n.nodeValue = _t(n.__o);
    });
    document.querySelectorAll("[placeholder]").forEach(function (e) {
      if (e.__ph === undefined) e.__ph = e.getAttribute("placeholder");
      e.setAttribute("placeholder", _t(e.__ph));
    });
  }
  function setLang(l, init) {
    LANG = l === "en" ? "en" : "id";
    if (!init) { try { localStorage.setItem("cashflow_lang", LANG); } catch (e) {} }
    BULAN = LANG === "en" ? BULAN_EN : BULAN_ID;
    document.documentElement.lang = LANG;
    applyStatic(); applyCur();
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === LANG); });
    renderMonths(); renderCats(); render();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });

  var native = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());

  function rp(n) { var c = CURS[CUR], d = c[2]; return (n < 0 ? "-" : "") + c[0] + Math.abs(n).toLocaleString(c[1], { minimumFractionDigits: d, maximumFractionDigits: d }); }
  function load() { try { var r = localStorage.getItem(KEY); tx = r ? (JSON.parse(r) || []) : []; } catch (e) { tx = []; } }
  function loadAcc() { try { var r = localStorage.getItem(ACC_KEY); accs = r ? (JSON.parse(r) || []) : []; } catch (e) { accs = []; } }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(tx)); } catch (e) {} }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function todayStr() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function mLabel(ym) { var p = ym.split("-"); return BULAN[+p[1] - 1] + " " + p[0]; }
  function toast(t) { var m = $("msg"); m.textContent = t; clearTimeout(toast.t); toast.t = setTimeout(function () { m.textContent = ""; }, 7000); }
  function byDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }

  function filtered() {
    var m = $("month").value, ft = $("ftype").value, q = $("q").value.trim().toLowerCase();
    return tx.filter(function (t) {
      if (m && t.date.slice(0, 7) !== m) return false;
      if (ft && t.type !== ft) return false;
      if (q && (t.cat + " " + (t.note || "")).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(byDate);
  }

  function renderMonths() {
    var sel = $("month"), cur = sel.value, set = {};
    tx.forEach(function (t) { set[t.date.slice(0, 7)] = 1; });
    var ms = Object.keys(set).sort().reverse();
    sel.textContent = "";
    var o = document.createElement("option"); o.value = ""; o.textContent = _t("Semua bulan"); sel.appendChild(o);
    ms.forEach(function (m) { var x = document.createElement("option"); x.value = m; x.textContent = mLabel(m); sel.appendChild(x); });
    sel.value = ms.indexOf(cur) >= 0 ? cur : "";
  }
  function renderCats() {
    var set = {}; tx.forEach(function (t) { set[t.cat] = 1; });
    var dl = $("cats"); dl.textContent = "";
    Object.keys(set).forEach(function (c) { var o = document.createElement("option"); o.value = c; dl.appendChild(o); });
  }

  var SVGNS = "http://www.w3.org/2000/svg", PAL = ["#2f5bea", "#12a37a", "#f2a33a", "#c75bd6", "#e5564f", "#8a94a6"];
  function S(parent, tag, attrs, style) {
    var x = document.createElementNS(SVGNS, tag);
    for (var a in attrs) x.setAttribute(a, attrs[a]);
    for (var s in style) x.style[s] = style[s];
    parent.appendChild(x); return x;
  }
  function tip(node, text) { var t = document.createElementNS(SVGNS, "title"); t.textContent = text; node.appendChild(t); }
  function niceStep(x) { var p = Math.pow(10, Math.floor(Math.log10(x))), n = x / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * p; }
  function fmtS(n) { return (n < 0 ? "-" : "") + fmtAx(Math.abs(n)); }
  function shortDate(ymd) { var p = ymd.split("-"); return +p[2] + " " + BULAN[+p[1] - 1].slice(0, 3); }
  function dayMs(ymd) { var p = ymd.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function cmpDate(a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; }
  function emptyMsg(box, t) { var e = document.createElement("div"); e.className = "empty"; e.textContent = t; box.appendChild(e); }

  function renderNW() {
    var box = $("lineChart"); if (!box) return;
    box.textContent = ""; $("lineSub").textContent = "";
    document.querySelectorAll("[data-r]").forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-r") === NWR); });
    var days = nwSeries();
    if (!days.length) { emptyMsg(box, _t("Belum ada data.")); return; }
    var last = days[days.length - 1];
    $("lineSub").textContent = _t("Total ") + rp(last.v);
    var W = Math.max(box.clientWidth, 240), H = 170, L = 46, R = 10, T = 10, B = 22, pw = W - L - R, ph = H - T - B, lo = Infinity, hi = -Infinity;
    days.forEach(function (p) { lo = Math.min(lo, p.v); hi = Math.max(hi, p.v); });
    if (lo > 0) lo = Math.max(0, lo - (hi - lo) * 0.3); if (hi < 0) hi = 0;
    var step = niceStep(((hi - lo) || 1) / 4), y0 = Math.floor(lo / step) * step, y1 = Math.ceil(hi / step) * step;
    if (y1 === y0) y1 = y0 + step;
    var t0 = dayMs(days[0].d), t1 = dayMs(last.d);
    function X(d) { return t1 === t0 ? L + pw / 2 : L + (dayMs(d) - t0) / (t1 - t0) * pw; }
    function Y(v) { return T + ph - (v - y0) / (y1 - y0) * ph; }
    var svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", _t("Grafik saldo kumulatif"));
    for (var v = y0; v <= y1 + 1e-9; v += step) {
      S(svg, "line", { x1: L, x2: W - R, y1: Y(v), y2: Y(v) }, { stroke: "var(--line)", strokeWidth: "1" });
      var lb = S(svg, "text", { x: L - 6, y: Y(v) + 3, "text-anchor": "end" }, { fill: "var(--muted)", fontSize: "10px" }); lb.textContent = fmtS(v);
    }
    if (y0 < 0 && y1 > 0) S(svg, "line", { x1: L, x2: W - R, y1: Y(0), y2: Y(0) }, { stroke: "var(--muted)", strokeWidth: "1", strokeDasharray: "3 3" });
    if (days.length > 1) {
      var pts = days.map(function (p) { return X(p.d).toFixed(1) + " " + Y(p.v).toFixed(1); });
      S(svg, "path", { d: "M" + pts.join(" L") + " L" + X(last.d).toFixed(1) + " " + Y(y0).toFixed(1) + " L" + X(days[0].d).toFixed(1) + " " + Y(y0).toFixed(1) + " Z" }, { fill: "var(--accent)", opacity: "0.12" });
      S(svg, "path", { d: "M" + pts.join(" L"), fill: "none", "stroke-linejoin": "round" }, { stroke: "var(--accent)", strokeWidth: "2" });
      var a = S(svg, "text", { x: L, y: H - 6, "text-anchor": "start" }, { fill: "var(--muted)", fontSize: "10px" }); a.textContent = shortDate(days[0].d);
      var z = S(svg, "text", { x: W - R, y: H - 6, "text-anchor": "end" }, { fill: "var(--muted)", fontSize: "10px" }); z.textContent = shortDate(last.d);
    }
    days.forEach(function (p, i) {
      var isLast = i === days.length - 1, c = S(svg, "circle", { cx: X(p.d), cy: Y(p.v), r: isLast ? 4 : (days.length > 31 ? 5 : 3) }, { fill: "var(--accent)", opacity: isLast || days.length <= 31 ? "1" : "0" });
      tip(c, shortDate(p.d) + ": " + rp(p.v));
    });
    box.appendChild(svg);
  }

  function renderDonut(mode) {
    var sfx = mode === "assets" ? "A" : "E";
    var box = $("donut" + sfx), lg = $("donut" + sfx + "Legend"); if (!box) return;
    box.textContent = ""; lg.textContent = ""; $("donut" + sfx + "Sub").textContent = "";
    var cm = {}, total = 0, colr = {};
    if (mode === "assets") assets.forEach(function (a) { var k = _t(ASSET[a.cls]); cm[k] = (cm[k] || 0) + a.value; colr[k] = ACOL[a.cls]; total += a.value; });
    else dashExp().forEach(function (t) { cm[t.cat] = (cm[t.cat] || 0) + t.amt; total += t.amt; });
    var keys = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; });
    if (!keys.length) { emptyMsg(box, _t(mode === "assets" ? "Belum ada aset." : "Belum ada pengeluaran.")); return; }
    var rows = keys.slice(0, 5).map(function (k) { return [k, cm[k]]; });
    var rest = keys.slice(5).reduce(function (s, k) { return s + cm[k]; }, 0);
    if (rest > 0) rows.push([_t("Lainnya"), rest]);
    $("donut" + sfx + "Sub").textContent = (mode === "assets" ? "" : mLabel(dashMonth()) + " · ") + _t("Total ") + rp(total);
    var size = Math.min(Math.max(box.clientWidth, 150), 190), c = size / 2, sw = size * 0.17, r = c - sw / 2 - 2, C = 2 * Math.PI * r, off = 0;
    var svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 " + size + " " + size); svg.setAttribute("width", size); svg.setAttribute("height", size);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", _t("Donut pengeluaran per kategori"));
    S(svg, "circle", { cx: c, cy: c, r: r, fill: "none" }, { stroke: "var(--line)", strokeWidth: sw });
    rows.forEach(function (rw, i) {
      var len = rw[1] / total * C, gap = rows.length > 1 ? Math.min(2, len * 0.3) : 0;
      var ci = S(svg, "circle", { cx: c, cy: c, r: r, fill: "none", transform: "rotate(-90 " + c + " " + c + ")", "stroke-dasharray": Math.max(len - gap, 0.01) + " " + C, "stroke-dashoffset": -off }, { stroke: (colr[rw[0]] || PAL[i]), strokeWidth: sw });
      var pct = Math.round(rw[1] / total * 100);
      tip(ci, rw[0] + ": " + rp(rw[1]) + " (" + pct + "%)"); off += len;
      var row = document.createElement("div"); row.className = "dl";
      var sq = document.createElement("i"); sq.style.background = (colr[rw[0]] || PAL[i]);
      var n = document.createElement("span"); n.className = "dn"; n.textContent = rw[0];
      var v = document.createElement("span"); v.className = "dv"; v.textContent = (box.clientWidth < 250 ? cmp(rw[1]) : rp(rw[1])) + " · " + pct + "%";
      row.appendChild(sq); row.appendChild(n); row.appendChild(v); lg.appendChild(row);
    });
    var t1 = S(svg, "text", { x: c, y: c - 3, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "11px" }); t1.textContent = _t(mode === "assets" ? "Aset" : "Pengeluaran");
    var t2 = S(svg, "text", { x: c, y: c + 15, "text-anchor": "middle" }, { fill: "var(--text)", fontSize: (size < 170 ? "13px" : "15px"), fontWeight: "600" }); t2.textContent = sym() + fmtAx(total);
    box.appendChild(svg);
  }

  function fmtAx(n) {
    function t(x) { return String(Math.round(x * 10) / 10).replace(".", LANG === "en" ? "." : ","); }
    var U = LANG === "en" ? [" Bn", " Mn", " K"] : [" M", " jt", " rb"];
    if (n >= 1e9) return t(n / 1e9) + U[0];
    if (n >= 1e6) return t(n / 1e6) + U[1];
    if (n >= 1e3) return t(n / 1e3) + U[2];
    return String(n);
  }
  function renderChart() {
    var box = $("chart"); if (!box) return;
    box.textContent = ""; $("chartSub").textContent = "";
    var mm = {};
    tx.forEach(function (t) { var k = t.date.slice(0, 7), o = mm[k] || (mm[k] = { i: 0, o: 0 }); if (t.type === "in") o.i += t.amt; else o.o += t.amt; });
    var ks = Object.keys(mm).sort();
    if (!ks.length) { emptyMsg(box, _t("Grafik muncul setelah ada transaksi.")); return; }
    var last = mm[ks[ks.length - 1]], net = last.i - last.o;
    $("chartSub").textContent = mLabel(ks[ks.length - 1]) + _t(" · bersih ") + (net > 0 ? "+" : "") + rp(net);
    var max = 0; ks.forEach(function (k) { max = Math.max(max, mm[k].i, mm[k].o); });
    var step = niceStep(max / 4), top = step * Math.ceil(max / step - 1e-9);
    // semua bulan ditampilkan: dirapatkan otomatis; jika terlalu banyak, bisa digeser ke samping
    var avail = Math.max(box.clientWidth, 280), H = 200, L = 40, R = 6, T = 10, MING = 26;
    var gw = Math.max((avail - L - R) / ks.length, MING), compact = gw < 42, B = compact ? 38 : 24;
    var ph = H - T - B, pw = gw * ks.length, bw = Math.min(22, gw * 0.3);
    var wrap = document.createElement("div"); wrap.style.display = "flex";
    var ax = document.createElementNS(SVGNS, "svg"); ax.setAttribute("width", L); ax.setAttribute("height", H); ax.setAttribute("aria-hidden", "true");
    var scr = document.createElement("div"); scr.style.flex = "1"; scr.style.minWidth = "0"; scr.style.overflowX = "auto";
    var sv = document.createElementNS(SVGNS, "svg");
    sv.setAttribute("viewBox", "0 0 " + (pw + R) + " " + H); sv.setAttribute("width", pw + R); sv.setAttribute("height", H);
    sv.setAttribute("role", "img"); sv.setAttribute("aria-label", _t("Grafik pemasukan dan pengeluaran per bulan"));
    for (var v = 0; v <= top + 1e-9; v += step) {
      var y = T + ph - v / top * ph;
      S(sv, "line", { x1: 0, x2: pw + R, y1: y, y2: y }, { stroke: "var(--line)", strokeWidth: "1" });
      var lb = S(ax, "text", { x: L - 6, y: y + 3, "text-anchor": "end" }, { fill: "var(--muted)", fontSize: "10px" }); lb.textContent = fmtAx(v);
    }
    var sel = dashMonth();
    ks.forEach(function (k, idx) {
      var cx = gw * (idx + 0.5), op = sel && sel !== k ? "0.35" : "1", p = k.split("-");
      [["i", "--in", _t("Pemasukan"), -bw - 1.5], ["o", "--out", _t("Pengeluaran"), 1.5]].forEach(function (d) {
        var val = mm[k][d[0]], h = val / top * ph;
        var r = S(sv, "rect", { x: cx + d[3], y: T + ph - h, width: bw, height: Math.max(h, val > 0 ? 1 : 0), rx: Math.min(3, bw / 2) }, { fill: "var(" + d[1] + ")", opacity: op });
        tip(r, mLabel(k) + " · " + d[2] + ": " + rp(val));
      });
      var mn = BULAN[+p[1] - 1].slice(0, 3);
      if (compact) {
        var t1 = S(sv, "text", { x: cx, y: H - B + 14, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "10px" }); t1.textContent = mn;
        if (idx === 0 || p[1] === "01") { var t2 = S(sv, "text", { x: cx, y: H - B + 27, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "10px", fontWeight: "600" }); t2.textContent = p[0]; }
      } else {
        var tl = S(sv, "text", { x: cx, y: H - 7, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "10px" }); tl.textContent = mn + " " + p[0].slice(2);
      }
    });
    scr.appendChild(sv); wrap.appendChild(ax); wrap.appendChild(scr); box.appendChild(wrap);
    var si = ks.indexOf(sel);
    scr.scrollLeft = si >= 0 ? gw * (si + 0.5) - scr.clientWidth / 2 : scr.scrollWidth;
  }
  window.addEventListener("resize", function () { render(); });

  var ACC_KEY = "cashflow_accounts_v1", accs = [], editAcc = null, THEME = "light";
  var KINDS = { bank: "Bank", ewallet: "E-wallet", cash: "Tunai" };
  try { THEME = localStorage.getItem("cashflow_theme") === "dark" ? "dark" : "light"; } catch (e) {}
  function applyTheme() { document.documentElement.setAttribute("data-theme", THEME); var b = $("themeBtn"); if (b) b.textContent = THEME === "dark" ? "\u2600" : "\u263E"; }
  $("themeBtn").addEventListener("click", function () { THEME = THEME === "dark" ? "light" : "dark"; try { localStorage.setItem("cashflow_theme", THEME); } catch (e) {} applyTheme(); render(); });
  function saveAcc() { try { localStorage.setItem(ACC_KEY, JSON.stringify(accs)); } catch (e) {} }
  function openTotal() { return accs.reduce(function (s, a) { return s + a.amt; }, 0); }
  function kindFrom(v) { v = String(v || "").toLowerCase(); return /wallet/.test(v) ? "ewallet" : /tunai|cash/.test(v) ? "cash" : "bank"; }
  function resetAcc() { editAcc = null; $("accName").value = ""; $("accAmt").value = ""; $("accKind").value = "bank"; $("accBtn").textContent = _t("Tambah"); $("accCancel").hidden = true; }
  function renderAccounts() {
    var box = $("accList"); if (!box) return;
    box.textContent = ""; $("accSub").textContent = accs.length ? _t("Total ") + rp(openTotal()) : "";
    if (!accs.length) { emptyMsg(box, _t("Belum ada saldo awal.")); return; }
    accs.forEach(function (a) {
      var row = document.createElement("div"); row.className = "acc";
      function sp(cls, txt) { var s = document.createElement("span"); s.className = cls; s.textContent = txt; row.appendChild(s); }
      sp("chip", _t(KINDS[a.kind] || "Bank")); sp("an", a.name); sp("av", rp(a.amt));
      var be = document.createElement("button"); be.type = "button"; be.textContent = _t("Edit");
      be.onclick = function () { editAcc = a.id; $("accName").value = a.name; $("accKind").value = a.kind; $("accAmt").value = a.amt; $("accBtn").textContent = _t("Simpan"); $("accCancel").hidden = false; $("accName").focus(); };
      var bd = document.createElement("button"); bd.type = "button"; bd.textContent = _t("Hapus"); bd.style.color = "var(--out)";
      bd.onclick = function () { if (!confirm(_t("Hapus saldo awal ini?"))) return; accs = accs.filter(function (x) { return x.id !== a.id; }); saveAcc(); render(); };
      row.appendChild(be); row.appendChild(bd); box.appendChild(row);
    });
  }
  $("accF").addEventListener("submit", function (e) {
    e.preventDefault();
    var amt = parseFloat($("accAmt").value), name = $("accName").value.trim(); if (!name || isNaN(amt)) return;
    var rec = { name: name, kind: $("accKind").value, amt: amt };
    if (editAcc) accs = accs.map(function (x) { return x.id === editAcc ? Object.assign({ id: editAcc }, rec) : x; });
    else { rec.id = uid(); accs.push(rec); }
    saveAcc(); resetAcc(); render();
  });
  $("accCancel").addEventListener("click", resetAcc);

  // ---------- MATA UANG ----------
  var CURS = { IDR: ["Rp", "id-ID", 0], USD: ["$", "en-US", 2], EUR: ["\u20AC", "de-DE", 2], SGD: ["S$", "en-SG", 2], JPY: ["\u00A5", "ja-JP", 0], AUD: ["A$", "en-AU", 2], GBP: ["\u00A3", "en-GB", 2], MYR: ["RM", "ms-MY", 2] }, CUR = "IDR";
  try { var sc = localStorage.getItem("cashflow_cur"); if (CURS[sc]) CUR = sc; } catch (e) {}
  function sym() { return CURS[CUR][0]; }
  function XF() { var d = CURS[CUR][2]; return '"' + CURS[CUR][0] + '"#,##0' + (d ? "." + "0".repeat(d) : ""); }
  function applyCur() {
    [["amt", "Jumlah"], ["accAmt", "Saldo"], ["recAmt", "Jumlah"], ["afCost", "Modal"], ["afVal", "Nilai sekarang"]].forEach(function (p) { var l = document.querySelector('label[for="' + p[0] + '"]'); if (l) l.textContent = _t(p[1]) + " (" + CUR + ")"; });
  }
  $("curSel").value = CUR;
  $("curSel").addEventListener("change", function () { CUR = this.value; try { localStorage.setItem("cashflow_cur", CUR); } catch (e) {} applyCur(); render(); });

  // ---------- TRANSAKSI BERULANG ----------
  var REC_KEY = "cashflow_rec_v1", recs = [], FREQ = { daily: "Harian", weekly: "Mingguan", monthly: "Bulanan", yearly: "Tahunan" };
  function loadRec() { try { var r = localStorage.getItem(REC_KEY); recs = r ? (JSON.parse(r) || []) : []; } catch (e) { recs = []; } }
  function saveRec() { try { localStorage.setItem(REC_KEY, JSON.stringify(recs)); } catch (e) {} }
  function ymd(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function occ(r, n) {
    var p = r.start.split("-"), y = +p[0], m = +p[1] - 1, d = +p[2];
    if (r.freq === "daily") return ymd(new Date(y, m, d + n));
    if (r.freq === "weekly") return ymd(new Date(y, m, d + 7 * n));
    var yy = r.freq === "yearly" ? y + n : y, mo = r.freq === "yearly" ? m : m + n;
    return ymd(new Date(yy, mo, Math.min(d, new Date(yy, mo + 1, 0).getDate())));
  }
  function genRec() {
    var today = todayStr(), add = 0;
    recs.forEach(function (r) {
      for (var g = 0; g < 3000; g++) {
        var d = occ(r, r.n);
        if (d > today || (r.end && d > r.end)) break;
        tx.push({ id: uid(), date: d, type: r.type, cat: r.cat, note: r.note, amt: r.amt, rid: r.id }); r.n++; add++;
      }
    });
    if (add) { save(); saveRec(); renderMonths(); renderCats(); }
    return add;
  }
  function renderRec() {
    var box = $("recList"); if (!box) return;
    box.textContent = ""; $("recSub").textContent = "";
    if (!recs.length) { emptyMsg(box, _t("Belum ada transaksi berulang.")); return; }
    recs.forEach(function (r) {
      var row = document.createElement("div"); row.className = "acc";
      function sp(cls, txt, col) { var s = document.createElement("span"); s.className = cls; s.textContent = txt; if (col) s.style.color = col; row.appendChild(s); }
      var nx = occ(r, r.n), ended = r.end && nx > r.end;
      sp("chip", _t(FREQ[r.freq])); sp("an", r.cat + " · " + (ended ? _t("Selesai") : _t("Berikutnya: ") + nx));
      sp("av", (r.type === "in" ? "+" : "-") + rp(r.amt), r.type === "in" ? "var(--in)" : "var(--out)");
      var bd = document.createElement("button"); bd.type = "button"; bd.textContent = _t("Hapus"); bd.style.color = "var(--out)";
      bd.onclick = function () { if (!confirm(_t("Hapus aturan berulang ini? Transaksi yang sudah tercatat tidak ikut dihapus."))) return; recs = recs.filter(function (x) { return x.id !== r.id; }); saveRec(); render(); };
      row.appendChild(bd); box.appendChild(row);
    });
  }
  $("recStart").value = todayStr();
  $("recF").addEventListener("submit", function (e) {
    e.preventDefault();
    var amt = parseFloat($("recAmt").value), cat = $("recCat").value.trim(); if (!(amt > 0) || !cat || !$("recStart").value) return;
    recs.push({ id: uid(), type: $("recType").value, cat: cat, note: $("recNote").value.trim(), amt: amt, freq: $("recFreq").value, start: $("recStart").value, end: $("recEnd").value || "", n: 0 });
    var g = genRec(); saveRec();
    $("recCat").value = ""; $("recAmt").value = ""; $("recNote").value = ""; $("recEnd").value = "";
    render(); if (g) toast(g + _t(" transaksi berulang ditambahkan."));
  });

  // ---------- LAPORAN (PDF / FOTO) ----------
  var PW = 1080, PH = 1527, MX = 56;
  function b64ToBytes(b) { var s = atob(b), u = new Uint8Array(s.length); for (var i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
  function bytesToB64(u) { var s = "", i, n = u.length; for (i = 0; i < n; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); }
  function fillPeriods() {
    var kind = $("repKind").value, sel = $("repPeriod"), cur = sel.value, set = {};
    tx.forEach(function (t) { set[t.date.slice(0, kind === "year" ? 4 : 7)] = 1; });
    var ps = Object.keys(set).sort().reverse(); sel.textContent = "";
    ps.forEach(function (p) { var o = document.createElement("option"); o.value = p; o.textContent = kind === "year" ? p : mLabel(p); sel.appendChild(o); });
    if (ps.indexOf(cur) >= 0) sel.value = cur;
  }
  $("repKind").addEventListener("change", fillPeriods);
  function buildReport(kind, p) {
    var pages = [], cv, g, y, cw = PW - 2 * MX, C = { "in": "#059669", out: "#e11d48", ac: "#2563eb", mu: "#64748b", ln: "#e8edf4", tx: "#0f172a", bg: "#f4f7fb" };
    function np() { cv = document.createElement("canvas"); cv.width = PW; cv.height = PH; g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, PW, PH); pages.push(cv); y = 64; }
    function T(s, x, yy, sz, col, bold, al) { g.font = (bold ? "600 " : "400 ") + sz + "px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"; g.fillStyle = col || C.tx; g.textAlign = al || "left"; g.fillText(s, x, yy); }
    function fit(s, w, sz) { g.font = "400 " + sz + "px system-ui,sans-serif"; s = String(s); if (g.measureText(s).width <= w) return s; while (s.length > 1 && g.measureText(s + "\u2026").width > w) s = s.slice(0, -1); return s + "\u2026"; }
    function need(h) { if (y + h > PH - 70) np(); }
    function rr(x, yy, w, h, r, col) { g.beginPath(); g.moveTo(x + r, yy); g.arcTo(x + w, yy, x + w, yy + h, r); g.arcTo(x + w, yy + h, x, yy + h, r); g.arcTo(x, yy + h, x, yy, r); g.arcTo(x, yy, x + w, yy, r); g.closePath(); g.fillStyle = col; g.fill(); }
    function wrap(s, w, sz) { g.font = "400 " + sz + "px system-ui,sans-serif"; var lines = [], cur = ""; String(s).split(" ").forEach(function (wd) { var t = cur ? cur + " " + wd : wd; if (g.measureText(t).width > w && cur) { lines.push(cur); cur = wd; } else cur = t; }); if (cur) lines.push(cur); return lines; }
    function sec(title, h) { need(h + 50); T(title, MX, y + 26, 26, C.tx, true); y += 48; }
    function money(v, w, sz) { var s = rp(v); g.font = "600 " + sz + "px system-ui,sans-serif"; return g.measureText(s).width > w ? cmp(v) : s; }
    // ---- data periode ----
    var isY = kind === "year", len = isY ? 4 : 7, start = isY ? p + "-01-01" : p + "-01", end = isY ? p + "-12-31" : p + "-31", tdy = todayStr(), live = end >= tdy;
    var q = p.split("-"), prevKey = isY ? String(+p - 1) : ymd(new Date(+q[0], +q[1] - 2, 1)).slice(0, 7), prevEnd = isY ? (+p - 1) + "-12-31" : ymd(new Date(+q[0], +q[1] - 1, 0));
    var list = [], inn = 0, out = 0, pin = 0, pout = 0, cm = {}, mm = {}, mAll = {};
    tx.forEach(function (t) {
      var k = t.date.slice(0, len), k7 = t.date.slice(0, 7), o = mAll[k7] || (mAll[k7] = { i: 0, o: 0 });
      if (t.type === "in") o.i += t.amt; else o.o += t.amt;
      if (k === p) { list.push(t); if (t.type === "in") inn += t.amt; else { out += t.amt; cm[t.cat] = (cm[t.cat] || 0) + t.amt; } }
      else if (k === prevKey) { if (t.type === "in") pin += t.amt; else pout += t.amt; }
    });
    list.sort(cmpDate);
    var pe = nwPoints(end), nwEnd = pe.length ? pe[pe.length - 1].v : openTotal(), pp = nwPoints(prevEnd), nwPrev = pp.length ? pp[pp.length - 1].v : openTotal();
    var at = astTotals(), astEnd = live ? at.v : assets.filter(function (a) { return (a.date || tdy) <= end; }).reduce(function (s, a) { return s + a.cost; }, 0);
    np();
    // ---- judul ----
    T(_t("Laporan Cash Flow"), MX, y + 30, 40, C.ac, true); y += 50;
    T(isY ? _t("Tahun ") + p : mLabel(p), MX, y + 26, 28, C.tx, true);
    T(_t("Dibuat ") + tdy, PW - MX, y + 26, 20, C.mu, false, "right"); y += 54;
    g.fillStyle = C.ln; g.fillRect(MX, y, cw, 2); y += 26;
    // ---- 4 kotak utama ----
    var tw = (cw - 36) / 4, tiles = [
      [_t("Kekayaan Bersih"), nwEnd, arrow(nwEnd - nwPrev), ["#4a9bff", "#cfe3ff", "#1d5fd0"]],
      [_t("Aset"), astEnd, live && assets.length ? arrow(at.g) : "\u2013", ["#9b7cf6", "#e4dcff", "#5b3fd0"]],
      [_t("Pemasukan"), inn, arrow(inn - pin), ["#3ecf6c", "#c9f1d6", "#15803d"]],
      [_t("Pengeluaran"), out, arrow(out - pout), ["#ff6b6b", "#ffd3d3", "#c62828"]]];
    tiles.forEach(function (t, i) {
      var x = MX + i * (tw + 12); rr(x, y, tw, 150, 18, t[3][1]); rr(x, y, tw, 112, 18, t[3][0]); g.fillStyle = t[3][0]; g.fillRect(x, y + 60, tw, 52);
      T(t[0], x + tw / 2, y + 34, 21, "#fff", false, "center"); T(money(t[1], tw - 16, 25), x + tw / 2, y + 82, 25, "#fff", true, "center");
      T(t[2], x + tw / 2, y + 138, 21, t[3][2], true, "center");
    });
    y += 168;
    wrap(L("\u25B2 naik, \u25BC turun. Kekayaan Bersih: perubahan selama periode. Aset: untung/rugi dibanding modal. Pemasukan & Pengeluaran: dibanding " + (isY ? "tahun lalu." : "bulan lalu."), "\u25B2 up, \u25BC down. Net Worth: change over the period. Assets: gain/loss vs cost. Income & Expenses: vs " + (isY ? "last year." : "last month.")), cw, 18).forEach(function (ln) { T(ln, MX, y + 16, 18, C.mu); y += 24; });
    y += 22;
    // ---- grafik kekayaan bersih ----
    sec(_t("Kekayaan Bersih"), 290);
    var pts = sliceFrom(pe, start);
    if (!pts.length) { T(L("Belum ada data.", "No data yet."), MX, y + 24, 20, C.mu); y += 50; }
    else {
      var h1 = 220, x0 = MX + 80, w1 = cw - 90, lo = Infinity, hi = -Infinity;
      pts.forEach(function (a) { lo = Math.min(lo, a.v); hi = Math.max(hi, a.v); });
      if (lo > 0) lo = Math.max(0, lo - (hi - lo) * 0.3); if (hi < 0) hi = 0;
      var st = niceStep(((hi - lo) || 1) / 4), y0 = Math.floor(lo / st) * st, y1 = Math.ceil(hi / st) * st; if (y1 === y0) y1 = y0 + st;
      var t0 = dayMs(pts[0].d), t1 = dayMs(pts[pts.length - 1].d), top0 = y;
      var X = function (d) { return t1 === t0 ? x0 + w1 / 2 : x0 + (dayMs(d) - t0) / (t1 - t0) * w1; }, Y = function (v) { return top0 + h1 - (v - y0) / (y1 - y0) * h1; };
      for (var v = y0; v <= y1 + 1e-9; v += st) { g.fillStyle = C.ln; g.fillRect(x0, Y(v), w1, 1); T(fmtS(v), x0 - 10, Y(v) + 6, 17, C.mu, false, "right"); }
      if (pts.length > 1) {
        g.beginPath(); g.moveTo(X(pts[0].d), Y(y0)); pts.forEach(function (a) { g.lineTo(X(a.d), Y(a.v)); }); g.lineTo(X(pts[pts.length - 1].d), Y(y0)); g.closePath(); g.fillStyle = "rgba(37,99,235,0.12)"; g.fill();
        g.beginPath(); pts.forEach(function (a, i) { if (i) g.lineTo(X(a.d), Y(a.v)); else g.moveTo(X(a.d), Y(a.v)); }); g.strokeStyle = C.ac; g.lineWidth = 4; g.lineJoin = "round"; g.stroke();
      }
      var lp = pts[pts.length - 1]; g.beginPath(); g.arc(X(lp.d), Y(lp.v), 7, 0, 6.2832); g.fillStyle = C.ac; g.fill();
      T(shortDate(pts[0].d), x0, top0 + h1 + 30, 17, C.mu); T(shortDate(lp.d), x0 + w1, top0 + h1 + 30, 17, C.mu, false, "right");
      y += h1 + 52;
    }
    // ---- donat: aset & pengeluaran ----
    need(310);
    var colW = (cw - 20) / 2;
    function donut(x, title, rows, total, cols) {
      T(title, x, y + 22, 21, C.mu, true);
      if (!rows.length) { T(L("Belum ada data.", "No data yet."), x, y + 70, 19, C.mu); return; }
      var cx = x + 92, cy = y + 150, r = 74, a0 = -Math.PI / 2;
      rows.forEach(function (rw, i) { var a1 = a0 + rw[1] / total * 2 * Math.PI; g.beginPath(); g.arc(cx, cy, r, a0, a1 - (rows.length > 1 ? 0.02 : 0)); g.strokeStyle = cols[i]; g.lineWidth = 30; g.stroke(); a0 = a1; });
      T(sym() + fmtAx(total), cx, cy + 7, 19, C.tx, true, "center");
      rows.forEach(function (rw, i) { var ly = y + 78 + i * 38; g.fillStyle = cols[i]; g.fillRect(x + 196, ly - 13, 14, 14); T(fit(rw[0], 130, 18), x + 218, ly, 18, C.tx); T(Math.round(rw[1] / total * 100) + "%", x + colW, ly, 18, C.mu, false, "right"); });
    }
    var ac = {}, aco = {}, atot = 0; assets.forEach(function (a) { var k = _t(ASSET[a.cls]); ac[k] = (ac[k] || 0) + a.value; aco[k] = ACOL[a.cls]; atot += a.value; });
    var ak = Object.keys(ac).sort(function (a, z) { return ac[z] - ac[a]; }), arows = ak.map(function (k) { return [k, ac[k]]; }), acols = ak.map(function (k) { return aco[k]; });
    var ek = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; }), erows = ek.slice(0, 5).map(function (k) { return [k, cm[k]]; }), er = ek.slice(5).reduce(function (s, k) { return s + cm[k]; }, 0);
    if (er > 0) erows.push([_t("Lainnya"), er]);
    donut(MX, _t("Aset per kelas"), arows, atot, acols); donut(MX + colW + 20, _t("Pengeluaran per kategori"), erows, out, PAL); y += 300;
    // ---- arus kas bulanan ----
    sec(_t("Ringkasan arus kas"), 280);
    var months = [], bk;
    if (isY) for (var mi = 1; mi <= 12; mi++) months.push(p + "-" + String(mi).padStart(2, "0"));
    else for (var b = 5; b >= 0; b--) months.push(ymd(new Date(+q[0], +q[1] - 1 - b, 1)).slice(0, 7));
    var mx = 0; months.forEach(function (k) { var o = mAll[k] || { i: 0, o: 0 }; mx = Math.max(mx, o.i, o.o); });
    var h2 = 190, bx0 = MX + 80, bw0 = cw - 90, slot = bw0 / months.length, bwd = Math.min(40, slot * 0.3), st2 = niceStep((mx || 1) / 4), top2 = st2 * Math.ceil((mx || 1) / st2 - 1e-9), by = y;
    for (var gv = 0; gv <= top2 + 1e-9; gv += st2) { var gy = by + h2 - gv / top2 * h2; g.fillStyle = C.ln; g.fillRect(bx0, gy, bw0, 1); T(fmtAx(gv), bx0 - 10, gy + 6, 17, C.mu, false, "right"); }
    months.forEach(function (k, i) {
      var o = mAll[k] || { i: 0, o: 0 }, cx = bx0 + slot * (i + 0.5), hi2 = o.i / top2 * h2, ho = o.o / top2 * h2;
      g.fillStyle = C["in"]; g.fillRect(cx - bwd - 2, by + h2 - hi2, bwd, hi2); g.fillStyle = C.out; g.fillRect(cx + 2, by + h2 - ho, bwd, ho);
      T(BULAN[+k.split("-")[1] - 1].slice(0, 3), cx, by + h2 + 28, 17, C.mu, false, "center");
    });
    y += h2 + 54;
    // ---- detail: transaksi (bulanan) / tabel bulan (tahunan) ----
    if (isY) {
      sec(_t("Ringkasan per bulan"), 60 + 13 * 40); g.fillStyle = C.bg; g.fillRect(MX, y, cw, 40);
      T(_t("Bulan"), MX + 12, y + 27, 19, C.mu, true); T(_t("Pemasukan"), MX + 520, y + 27, 19, C.mu, true, "right"); T(_t("Pengeluaran"), MX + 760, y + 27, 19, C.mu, true, "right"); T(_t("Bersih"), PW - MX - 12, y + 27, 19, C.mu, true, "right"); y += 40;
      months.forEach(function (k, i) {
        var w = mAll[k] || { i: 0, o: 0 };
        T(BULAN[i], MX + 12, y + 27, 20, C.tx); T(rp(w.i), MX + 520, y + 27, 20, C["in"], false, "right"); T(rp(w.o), MX + 760, y + 27, 20, C.out, false, "right"); T(rp(w.i - w.o), PW - MX - 12, y + 27, 20, C.tx, true, "right");
        g.fillStyle = C.ln; g.fillRect(MX, y + 39, cw, 1); y += 40;
      });
      y += 24;
    }
    // ---- ringkasan teks (di bagian bawah, seperti dashboard) ----
    sec(_t("Ringkasan"), 120);
    (isY ? yearItems(p) : summaryItems(p, p === tdy.slice(0, 7))).forEach(function (it) {
      var lines = wrap(it.text, cw - 34, it.cls ? 23 : 21); need(lines.length * 30 + 18);
      g.beginPath(); g.arc(MX + 8, y + 15, 7, 0, 6.2832); g.fillStyle = it.tone === "good" ? C["in"] : it.tone === "warn" ? C.out : C.ac; g.fill();
      lines.forEach(function (ln, i) { T(ln, MX + 30, y + 22 + i * 30, it.cls ? 23 : 21, C.tx, !!it.cls); }); y += lines.length * 30 + 16;
    });
    y += 10;
    if (!isY) {
      need(100); T(_t("Transaksi"), MX, y + 24, 26, C.tx, true); y += 46;
      var head = function () { g.fillStyle = C.bg; g.fillRect(MX, y, cw, 40); T(_t("Tanggal"), MX + 12, y + 27, 19, C.mu, true); T(_t("Kategori"), MX + 170, y + 27, 19, C.mu, true); T(_t("Keterangan"), MX + 400, y + 27, 19, C.mu, true); T(_t("Jumlah"), PW - MX - 12, y + 27, 19, C.mu, true, "right"); y += 40; };
      head();
      list.forEach(function (t) {
        if (y + 38 > PH - 70) { np(); head(); }
        T(t.date, MX + 12, y + 26, 20, C.mu); T(fit(t.cat, 210, 20), MX + 170, y + 26, 20, C.tx); T(fit(t.note || "", 290, 20), MX + 400, y + 26, 20, C.mu);
        T((t.type === "in" ? "+" : "-") + rp(t.amt), PW - MX - 12, y + 26, 20, t.type === "in" ? C["in"] : C.out, true, "right");
        g.fillStyle = C.ln; g.fillRect(MX, y + 37, cw, 1); y += 38;
      });
    }
    pages.forEach(function (pg, i) { var gg = pg.getContext("2d"); gg.font = "400 18px system-ui,sans-serif"; gg.fillStyle = C.mu; gg.textAlign = "center"; gg.fillText("Cash Flow Tracker  \u00B7  " + _t("Hal. ") + (i + 1) + "/" + pages.length, PW / 2, PH - 30); });
    return pages;
  }
  function stitch(pages) { var c = document.createElement("canvas"); c.width = PW; c.height = PH * pages.length; var g = c.getContext("2d"); pages.forEach(function (pg, i) { g.drawImage(pg, 0, i * PH); }); return c; }
  function makePdf(pages) {
    var chunks = [], offs = [], pos = 0, te = new TextEncoder(), N = pages.length, kids = [];
    function put(x) { var b = typeof x === "string" ? te.encode(x) : x; chunks.push(b); pos += b.length; }
    function obj(n, body) { offs[n] = pos; put(n + " 0 obj\n" + body + "\nendobj\n"); }
    put("%PDF-1.4\n");
    for (var i = 0; i < N; i++) kids.push((3 + i * 3) + " 0 R");
    obj(1, "<< /Type /Catalog /Pages 2 0 R >>"); obj(2, "<< /Type /Pages /Kids [" + kids.join(" ") + "] /Count " + N + " >>");
    pages.forEach(function (cv, i) {
      var b = 3 + i * 3, jpg = b64ToBytes(cv.toDataURL("image/jpeg", 0.92).split(",")[1]), cs = "q 595.28 0 0 841.89 0 0 cm /Im0 Do Q";
      obj(b, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 " + (b + 2) + " 0 R >> >> /Contents " + (b + 1) + " 0 R >>");
      obj(b + 1, "<< /Length " + cs.length + " >>\nstream\n" + cs + "\nendstream");
      offs[b + 2] = pos; put((b + 2) + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + cv.width + " /Height " + cv.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpg.length + " >>\nstream\n"); put(jpg); put("\nendstream\nendobj\n");
    });
    var total = 3 + N * 3, xr = pos, x = "xref\n0 " + total + "\n0000000000 65535 f \n";
    for (var k = 1; k < total; k++) x += String(offs[k]).padStart(10, "0") + " 00000 n \n";
    put(x + "trailer\n<< /Size " + total + " /Root 1 0 R >>\nstartxref\n" + xr + "\n%%EOF");
    var out = new Uint8Array(pos), o = 0; chunks.forEach(function (c) { out.set(c, o); o += c.length; }); return out;
  }
  async function deliver(name, b64) {
    if (native) {
      var P = Capacitor.Plugins, res = await P.Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
      await P.Share.share({ title: name, url: res.uri, dialogTitle: _t("Simpan atau kirim file") }); return;
    }
    var dl = window.claude && claude.use ? await claude.use("downloads") : null;
    if (dl) { await dl.save({ filename: name, data: b64ToBytes(b64) }); return; }
    var a = document.createElement("a"); a.href = "data:application/octet-stream;base64," + b64; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  }
  async function doReport(fmt) {
    var p = $("repPeriod").value, kind = $("repKind").value;
    if (!p) { toast(_t("Belum ada transaksi untuk diekspor.")); return; }
    try {
      var pages = buildReport(kind, p), name = "laporan-" + (kind === "year" ? "tahunan-" : "bulanan-") + p + (fmt === "pdf" ? ".pdf" : ".png");
      var b64 = fmt === "pdf" ? bytesToB64(makePdf(pages)) : stitch(pages).toDataURL("image/png").split(",")[1];
      await deliver(name, b64);
      toast(_t("File ") + name + (native ? _t(" siap. Pilih tujuan simpan di menu yang muncul.") : _t(" diunduh.")));
    } catch (err) {
      if (err && /cancel/i.test(String(err.message || err))) { toast(_t("Dibatalkan.")); return; }
      toast(_t("Gagal export: ") + (err && err.message ? err.message : err));
    }
  }
  $("repPdf").addEventListener("click", function () { doReport("pdf"); });
  $("repImg").addEventListener("click", function () { doReport("png"); });

  // ---------- NAVIGASI, DASHBOARD, ASET ----------
  var TAB = "dash", DMODE = "exp", NWR = 0, AST_KEY = "cashflow_assets_v1", assets = [], editAst = null;
  var ASSET = { property: "Properti", stock: "Saham", gold: "Emas", fund: "Reksa Dana", other: "Lainnya" };
  var ACOL = { property: "#2f5bea", stock: "#12a37a", gold: "#f2a33a", fund: "#c75bd6", other: "#8a94a6" };
  function loadAst() { try { var r = localStorage.getItem(AST_KEY); assets = r ? (JSON.parse(r) || []) : []; } catch (e) { assets = []; } }
  function saveAst() { try { localStorage.setItem(AST_KEY, JSON.stringify(assets)); } catch (e) {} }
  function clsFrom(v) { v = String(v || "").toLowerCase(); return /propert/.test(v) ? "property" : /saham|stock/.test(v) ? "stock" : /emas|gold/.test(v) ? "gold" : /reksa|fund/.test(v) ? "fund" : "other"; }
  function openSheet(id) { $(id).hidden = false; }
  function closeSheet(id) { $(id).hidden = true; }
  function showTab(t) {
    TAB = t;
    document.querySelectorAll(".view").forEach(function (v) { v.classList.toggle("on", v.id === "v-" + t); });
    document.querySelectorAll("[data-tab]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-tab") === t); });
    $("fab").hidden = !(t === "dash" || t === "hist");
    window.scrollTo(0, 0); render();
  }
  document.querySelectorAll("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { showTab(b.getAttribute("data-tab")); }); });
  document.querySelectorAll("[data-more]").forEach(function (b) { b.addEventListener("click", function () {
    var k = b.getAttribute("data-more");
    document.querySelectorAll("[data-more]").forEach(function (x) { x.classList.toggle("on", x === b); });
    ["acc", "rec", "set"].forEach(function (s) { $("m-" + s).hidden = s !== k; });
  }); });
  document.querySelectorAll("[data-r]").forEach(function (b) { b.addEventListener("click", function () { NWR = +b.getAttribute("data-r"); render(); }); });
  document.querySelectorAll("[data-dm]").forEach(function (b) { b.addEventListener("click", function () { DMODE = b.getAttribute("data-dm"); render(); }); });
  document.querySelectorAll("[data-close]").forEach(function (b) { b.addEventListener("click", function () { var id = b.getAttribute("data-close"); if (id === "sheetTx") resetForm(); else resetAst(); closeSheet(id); }); });
  ["sheetTx", "sheetAst"].forEach(function (id) { $(id).addEventListener("click", function (e) { if (e.target === $(id)) { if (id === "sheetTx") resetForm(); else resetAst(); closeSheet(id); } }); });
  function newTx() { resetForm(); openSheet("sheetTx"); }
  $("fab").addEventListener("click", newTx); $("addTxBtn").addEventListener("click", newTx);
  $("addAstBtn").addEventListener("click", function () { resetAst(); openSheet("sheetAst"); });

  function dashMonth() {
    var cur = todayStr().slice(0, 7), set = {}; tx.forEach(function (t) { set[t.date.slice(0, 7)] = 1; });
    if (set[cur]) return cur;
    var ks = Object.keys(set).sort(); return ks.length ? ks[ks.length - 1] : cur;
  }
  function dashExp() { var m = dashMonth(); return tx.filter(function (t) { return t.type === "out" && t.date.slice(0, 7) === m; }); }
  function cmp(n) {
    var a = Math.abs(n), s = n < 0 ? "-" : "", u = LANG === "en" ? [" Bn", " Mn", " K"] : [" M", " jt", " rb"];
    function f(x) { return String(Math.round(x * 100) / 100).replace(".", LANG === "en" ? "." : ","); }
    if (a >= 1e9) return s + sym() + f(a / 1e9) + u[0]; if (a >= 1e6) return s + sym() + f(a / 1e6) + u[1]; if (a >= 1e4) return s + sym() + f(a / 1e3) + u[2];
    return rp(n);
  }
  function astTotals() { var v = 0, c = 0; assets.forEach(function (a) { v += a.value; c += a.cost; }); return { v: v, c: c, g: v - c }; }
  function pctTxt(g, c) { return c > 0 ? " (" + (g >= 0 ? "+" : "") + dec(Math.round(g / c * 1000) / 10) + "%)" : ""; }
  function arrow(n) { return (n > 0 ? "\u25B2 " : n < 0 ? "\u25BC " : "") + cmp(Math.abs(n)); }
  function renderTiles() {
    var d = new Date(), dd = d.getDate(), mn = BULAN[d.getMonth()], yy = d.getFullYear();
    $("dashDate").textContent = LANG === "en" ? mn + " " + dd + ", " + yy : dd + " " + mn + " " + yy;
    var cash = openTotal(); tx.forEach(function (t) { cash += t.type === "in" ? t.amt : -t.amt; });
    var at = astTotals(), m = dashMonth(), pm = (function () { var p = m.split("-"); return ymd(new Date(+p[0], +p[1] - 2, 1)).slice(0, 7); })(), net = 0, ex = 0, pex = 0, inn = 0, pin = 0;
    tx.forEach(function (t) {
      var k = t.date.slice(0, 7), s = t.type === "in" ? t.amt : -t.amt;
      if (k === m) { net += s; if (t.type === "out") ex += t.amt; else inn += t.amt; }
      else if (k === pm) { if (t.type === "out") pex += t.amt; else pin += t.amt; }
    });
    $("tNW").textContent = cmp(cash + at.v); $("tNWd").textContent = arrow(net);
    $("tAs").textContent = cmp(at.v); $("tAsd").textContent = assets.length ? arrow(at.g) : "\u00A0";
    $("tIn").textContent = cmp(inn); $("tInd").textContent = arrow(inn - pin);
    $("tEx").textContent = cmp(ex); $("tExd").textContent = arrow(ex - pex);
    $("tileLegend").textContent = L("\u25B2 naik, \u25BC turun. Kekayaan Bersih: arus kas bersih bulan ini. Aset: untung/rugi dibanding modal. Pemasukan & Pengeluaran: dibanding bulan lalu.", "\u25B2 up, \u25BC down. Net Worth: net cash flow this month. Assets: gain/loss vs cost. Income & Expenses: vs last month.");
  }
  function nwPoints(end) {
    var ev = {}, cs = openTotal(), as = 0, pts = [], tdy = todayStr(), live = !end || end >= tdy;
    function add(d, k, v) { var e = ev[d] || (ev[d] = { c: 0, a: 0 }); e[k] += v; }
    tx.forEach(function (t) { if (!end || t.date <= end) add(t.date, "c", t.type === "in" ? t.amt : -t.amt); });
    assets.forEach(function (a) { var d = a.date || tdy; if (!end || d <= end) add(d, "a", a.cost); });
    Object.keys(ev).sort().forEach(function (d) { cs += ev[d].c; as += ev[d].a; pts.push({ d: d, v: cs + as }); });
    if (!pts.length) return pts;
    if (live) { var cur = astTotals().v, lastD = pts[pts.length - 1].d, nd = lastD > tdy ? lastD : tdy; if (nd === lastD) pts[pts.length - 1].v = cs + cur; else pts.push({ d: nd, v: cs + cur }); }
    return pts;
  }
  function sliceFrom(pts, cut) {
    var prev = null, keep = [];
    pts.forEach(function (p) { if (p.d < cut) prev = p; else keep.push(p); });
    if (prev && (!keep.length || keep[0].d > cut)) keep.unshift({ d: cut, v: prev.v });
    return keep;
  }
  function nwSeries() { var pts = nwPoints(null); if (NWR && pts.length) { var c = new Date(); c.setMonth(c.getMonth() - NWR); pts = sliceFrom(pts, ymd(c)); } return pts; }
  function renderAssets() {
    var t = astTotals();
    $("aV").textContent = cmp(t.v); $("aC").textContent = cmp(t.c);
    var g = $("aG"); g.textContent = (t.g >= 0 ? "+" : "") + cmp(t.g) + pctTxt(t.g, t.c); g.className = t.g >= 0 ? "in" : "out";
    var box = $("assetList"); box.textContent = "";
    if (!assets.length) { emptyMsg(box, _t("Belum ada aset.")); return; }
    Object.keys(ASSET).forEach(function (k) {
      var items = assets.filter(function (a) { return a.cls === k; }); if (!items.length) return;
      var card = document.createElement("div"); card.className = "panel";
      var hd = document.createElement("div"); hd.className = "ast-h";
      var dot = document.createElement("i"); dot.style.background = ACOL[k];
      var nm = document.createElement("span"); nm.textContent = _t(ASSET[k]);
      var sb = document.createElement("span"); sb.className = "s"; sb.textContent = rp(items.reduce(function (s, a) { return s + a.value; }, 0));
      hd.appendChild(dot); hd.appendChild(nm); hd.appendChild(sb); card.appendChild(hd);
      items.forEach(function (a) {
        var gn = a.value - a.cost, row = document.createElement("div"); row.className = "acc";
        function sp(cls, txt, col) { var s = document.createElement("span"); s.className = cls; s.textContent = txt; if (col) s.style.color = col; row.appendChild(s); }
        sp("an", a.name); sp("ag", (gn >= 0 ? "+" : "") + cmp(gn) + pctTxt(gn, a.cost), gn >= 0 ? "var(--in)" : "var(--out)"); sp("av", rp(a.value));
        var be = document.createElement("button"); be.type = "button"; be.textContent = _t("Edit");
        be.onclick = function () {
          editAst = a.id; $("afName").value = a.name; $("afCls").value = a.cls; $("afCost").value = a.cost; $("afVal").value = a.value; $("afDate").value = a.date || ""; $("afNote").value = a.note || "";
          $("afTitle").textContent = _t("Edit aset"); openSheet("sheetAst");
        };
        var bd = document.createElement("button"); bd.type = "button"; bd.textContent = _t("Hapus"); bd.style.color = "var(--out)";
        bd.onclick = function () { if (!confirm(_t("Hapus aset ini?"))) return; assets = assets.filter(function (x) { return x.id !== a.id; }); saveAst(); render(); };
        row.appendChild(be); row.appendChild(bd); card.appendChild(row);
      });
      box.appendChild(card);
    });
  }
  function resetAst() { editAst = null; ["afName", "afCost", "afVal", "afNote"].forEach(function (id) { $(id).value = ""; }); $("afCls").value = "property"; $("afDate").value = todayStr(); $("afTitle").textContent = _t("Tambah aset"); }
  $("af").addEventListener("submit", function (e) {
    e.preventDefault();
    var name = $("afName").value.trim(), cost = parseFloat($("afCost").value), val = parseFloat($("afVal").value); if (!name || isNaN(cost) || isNaN(val)) return;
    var rec = { name: name, cls: $("afCls").value, cost: cost, value: val, date: $("afDate").value || todayStr(), note: $("afNote").value.trim() };
    if (editAst) assets = assets.map(function (x) { return x.id === editAst ? Object.assign({ id: editAst }, rec) : x; }); else { rec.id = uid(); assets.push(rec); }
    saveAst(); resetAst(); closeSheet("sheetAst"); render();
  });

  // ---------- RINGKASAN OTOMATIS (dihitung lokal, tanpa internet / AI online) ----------
  function L(id, en) { return LANG === "en" ? en : id; }
  function dec(n) { return String(n).replace(".", LANG === "en" ? "." : ","); }
  function pc(x) { return dec(Math.round(x * 10) / 10) + "%"; }
  function summaryItems(m, live) {
    var items = [], p = m.split("-"), pm = ymd(new Date(+p[0], +p[1] - 2, 1)).slice(0, 7), now = new Date();
    var inM = 0, outM = 0, outP = 0, cm = {}, cp = {};
    tx.forEach(function (t) {
      var k = t.date.slice(0, 7);
      if (k === m) { if (t.type === "in") inM += t.amt; else { outM += t.amt; cm[t.cat] = (cm[t.cat] || 0) + t.amt; } }
      else if (k === pm && t.type === "out") { outP += t.amt; cp[t.cat] = (cp[t.cat] || 0) + t.amt; }
    });
    var net = inM - outM;
    function add(tone, text, cls) { items.push({ tone: tone, text: text, cls: cls || "" }); }
    // 1. kondisi arus kas bulan ini
    if (!inM && !outM) add("info", L("Belum ada transaksi di " + mLabel(m) + ".", "No transactions in " + mLabel(m) + " yet."), "head");
    else if (net >= 0) add("good", L("Surplus " + rp(net) + " bulan ini", "Surplus of " + rp(net) + " this month") + (inM > 0 ? L(" (tingkat tabungan ", " (savings rate ") + pc(net / inM * 100) + ")" : ""), "head");
    else add("warn", L("Defisit " + rp(-net) + " bulan ini: pengeluaran melebihi pemasukan.", "Deficit of " + rp(-net) + " this month: spending exceeds income."), "head");
    // 2. pengeluaran vs bulan lalu
    if (outM > 0 && outP > 0) {
      var ch = (outM - outP) / outP * 100;
      add(ch > 10 ? "warn" : "info", L("Pengeluaran " + (ch >= 0 ? "naik " : "turun ") + pc(Math.abs(ch)) + " dibanding bulan lalu (" + rp(outP) + " menjadi " + rp(outM) + ").", "Spending " + (ch >= 0 ? "up " : "down ") + pc(Math.abs(ch)) + " vs last month (" + rp(outP) + " to " + rp(outM) + ")."));
    }
    // 3. kategori terbesar & kenaikan terbesar
    var ks = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; });
    if (ks.length) add("info", L("Kategori terbesar: " + ks[0] + " (" + rp(cm[ks[0]]) + ", " + pc(cm[ks[0]] / outM * 100) + " dari pengeluaran).", "Top category: " + ks[0] + " (" + rp(cm[ks[0]]) + ", " + pc(cm[ks[0]] / outM * 100) + " of spending)."));
    var rise = null; ks.forEach(function (k) { var d = cm[k] - (cp[k] || 0); if (cp[k] > 0 && d > 0 && (!rise || d > rise.d)) rise = { k: k, d: d, r: d / cp[k] * 100 }; });
    if (rise && rise.r >= 20) add("warn", L("Kenaikan terbesar: " + rise.k + " naik " + pc(rise.r) + " (+" + rp(rise.d) + ").", "Biggest increase: " + rise.k + " up " + pc(rise.r) + " (+" + rp(rise.d) + ")."));
    // 4. rata-rata harian & proyeksi (bulan berjalan)
    if (m === ymd(now).slice(0, 7) && outM > 0) {
      var day = now.getDate(), dim = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate(), proj = outM / day * dim;
      add(inM > 0 && proj > inM ? "warn" : "info", L("Rata-rata pengeluaran " + rp(outM / day) + "/hari; proyeksi akhir bulan " + rp(proj) + (inM > 0 && proj > inM ? ", di atas pemasukan bulan ini." : "."), "Average spending " + rp(outM / day) + "/day; projected month-end " + rp(proj) + (inM > 0 && proj > inM ? ", above this month's income." : ".")));
    }
    // 5. daya tahan kas
    var cash = openTotal(); tx.forEach(function (t) { if (t.date.slice(0, 7) <= m) cash += t.type === "in" ? t.amt : -t.amt; });
    var mo = {}; tx.forEach(function (t) { var k = t.date.slice(0, 7); if (t.type === "out" && k <= m) mo[k] = (mo[k] || 0) + t.amt; });
    var last3 = Object.keys(mo).sort().slice(-3), avg = last3.length ? last3.reduce(function (s, k) { return s + mo[k]; }, 0) / last3.length : 0;
    if (avg > 0 && cash > 0) { var rn = cash / avg; add(rn < 3 ? "warn" : "good", L("Saldo kas " + rp(cash) + " cukup untuk sekitar " + dec(Math.round(rn * 10) / 10) + " bulan pengeluaran (rata-rata " + rp(avg) + "/bulan).", "Cash of " + rp(cash) + " covers about " + dec(Math.round(rn * 10) / 10) + " months of spending (avg " + rp(avg) + "/month).")); }
    else if (cash < 0) add("warn", L("Saldo kas negatif (" + rp(cash) + ").", "Cash balance is negative (" + rp(cash) + ")."));
    // 6. aset
    if (assets.length) {
      var at = astTotals(), bycls = {}; assets.forEach(function (a) { bycls[a.cls] = (bycls[a.cls] || 0) + a.value; });
      var tc = Object.keys(bycls).sort(function (a, z) { return bycls[z] - bycls[a]; })[0];
      add(at.g >= 0 ? "good" : "warn", L("Aset " + rp(at.v) + ", " + (at.g >= 0 ? "untung " : "rugi ") + rp(Math.abs(at.g)) + pctTxt(at.g, at.c) + ". Porsi terbesar: " + _t(ASSET[tc]) + " " + pc(at.v > 0 ? bycls[tc] / at.v * 100 : 0) + ".", "Assets " + rp(at.v) + ", " + (at.g >= 0 ? "gain " : "loss ") + rp(Math.abs(at.g)) + pctTxt(at.g, at.c) + ". Largest share: " + _t(ASSET[tc]) + " " + pc(at.v > 0 ? bycls[tc] / at.v * 100 : 0) + "."));
    }
    // 7. transaksi berulang 7 hari ke depan
    var lim = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7), ld = ymd(lim), td0 = ymd(now), ri = 0, ro = 0, rc = 0;
    recs.forEach(function (r) { var nx = occ(r, r.n); if (nx >= td0 && nx <= ld && (!r.end || nx <= r.end)) { rc++; if (r.type === "in") ri += r.amt; else ro += r.amt; } });
    if (rc && live) add("info", L(rc + " transaksi berulang dalam 7 hari ke depan (keluar " + rp(ro) + ", masuk " + rp(ri) + ").", rc + " recurring transaction(s) in the next 7 days (out " + rp(ro) + ", in " + rp(ri) + ")."));
    return items;
  }
  function yearItems(yr) {
    var items = [], inY = 0, outY = 0, mm = {}, cm = {};
    function add(tone, text, cls) { items.push({ tone: tone, text: text, cls: cls || "" }); }
    tx.forEach(function (t) { if (t.date.slice(0, 4) !== yr) return; var k = t.date.slice(0, 7), o = mm[k] || (mm[k] = { i: 0, o: 0 }); if (t.type === "in") { inY += t.amt; o.i += t.amt; } else { outY += t.amt; o.o += t.amt; cm[t.cat] = (cm[t.cat] || 0) + t.amt; } });
    var net = inY - outY, ks = Object.keys(mm).sort();
    if (!ks.length) add("info", L("Belum ada transaksi di tahun " + yr + ".", "No transactions in " + yr + " yet."), "head");
    else {
      add(net >= 0 ? "good" : "warn", net >= 0 ? L("Surplus " + rp(net) + " sepanjang " + yr + (inY > 0 ? " (tingkat tabungan " + pc(net / inY * 100) + ")" : ""), "Surplus of " + rp(net) + " in " + yr + (inY > 0 ? " (savings rate " + pc(net / inY * 100) + ")" : "")) : L("Defisit " + rp(-net) + " sepanjang " + yr + ".", "Deficit of " + rp(-net) + " in " + yr + "."), "head");
      var best = ks[0], worst = ks[0]; ks.forEach(function (k) { var n = mm[k].i - mm[k].o; if (n > mm[best].i - mm[best].o) best = k; if (n < mm[worst].i - mm[worst].o) worst = k; });
      add("info", L("Bulan terbaik: " + mLabel(best) + " (" + rp(mm[best].i - mm[best].o) + "); terlemah: " + mLabel(worst) + " (" + rp(mm[worst].i - mm[worst].o) + ").", "Best month: " + mLabel(best) + " (" + rp(mm[best].i - mm[best].o) + "); weakest: " + mLabel(worst) + " (" + rp(mm[worst].i - mm[worst].o) + ")."));
      add("info", L("Rata-rata pengeluaran " + rp(outY / ks.length) + "/bulan.", "Average spending " + rp(outY / ks.length) + "/month."));
      var tk = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; })[0];
      if (tk) add("info", L("Kategori terbesar: " + tk + " (" + rp(cm[tk]) + ", " + pc(cm[tk] / outY * 100) + " dari pengeluaran).", "Top category: " + tk + " (" + rp(cm[tk]) + ", " + pc(cm[tk] / outY * 100) + " of spending)."));
    }
    if (assets.length) { var at = astTotals(); add(at.g >= 0 ? "good" : "warn", L("Aset saat ini " + rp(at.v) + ", " + (at.g >= 0 ? "untung " : "rugi ") + rp(Math.abs(at.g)) + pctTxt(at.g, at.c) + ".", "Assets now " + rp(at.v) + ", " + (at.g >= 0 ? "gain " : "loss ") + rp(Math.abs(at.g)) + pctTxt(at.g, at.c) + ".")); }
    return items;
  }
  function renderSummary() {
    var box = $("sumList"); if (!box) return;
    box.textContent = ""; $("sumSub").textContent = "";
    if (!tx.length && !assets.length) { emptyMsg(box, L("Tambahkan transaksi atau aset untuk melihat ringkasan.", "Add transactions or assets to see your summary.")); return; }
    var m = dashMonth(); $("sumSub").textContent = mLabel(m) + " · " + L("dihitung di perangkat", "calculated on device");
    summaryItems(m, true).forEach(function (it) {
      var row = document.createElement("div"); row.className = "si " + it.tone + (it.cls ? " " + it.cls : "");
      var dot = document.createElement("i"), tx2 = document.createElement("span"); tx2.textContent = it.text;
      row.appendChild(dot); row.appendChild(tx2); box.appendChild(row);
    });
  }

  function render() {
    if (TAB === "dash") { renderTiles(); renderNW(); renderDonut("assets"); renderDonut("exp"); renderChart(); renderSummary(); }
    else if (TAB === "hist") renderHistory();
    else if (TAB === "assets") renderAssets();
    else if (TAB === "report") fillPeriods();
    else { renderAccounts(); renderRec(); }
  }
  function renderHistory() {
    var list = filtered(), i = 0, o = 0;
    list.forEach(function (t) { if (t.type === "in") i += t.amt; else o += t.amt; });
    $("histSum").textContent = _t("Pemasukan") + " " + rp(i) + "  ·  " + _t("Pengeluaran") + " " + rp(o);

    var tb = $("tb"); tb.textContent = "";
    list.slice().reverse().forEach(function (t) {
      var tr = document.createElement("tr");
      function td(txt, cls) { var c = document.createElement("td"); c.textContent = txt; if (cls) c.className = cls; tr.appendChild(c); return c; }
      td(t.date); td(t.type === "in" ? _t("Pemasukan") : _t("Pengeluaran"), t.type); td(t.cat); td(t.note || "");
      td((t.type === "in" ? "+" : "-") + rp(t.amt), "num " + t.type);
      var act = td("");
      var be = document.createElement("button"); be.type = "button"; be.textContent = _t("Edit"); be.onclick = function () { startEdit(t); };
      var bd = document.createElement("button"); bd.type = "button"; bd.textContent = _t("Hapus"); bd.style.marginLeft = "4px"; bd.style.color = "var(--out)";
      bd.onclick = function () {
        if (!confirm(_t("Hapus transaksi ini?"))) return;
        tx = tx.filter(function (x) { return x.id !== t.id; });
        save(); renderMonths(); renderCats(); render();
      };
      act.appendChild(be); act.appendChild(bd);
      tb.appendChild(tr);
    });
    $("empty").style.display = list.length ? "none" : "block";
  }

  function startEdit(t) {
    editId = t.id;
    $("date").value = t.date; $("type").value = t.type; $("cat").value = t.cat; $("amt").value = t.amt; $("note").value = t.note || "";
    $("formTitle").textContent = _t("Edit transaksi"); $("submitBtn").textContent = _t("Simpan"); $("cancelBtn").hidden = false;
    openSheet("sheetTx");
  }
  function resetForm() {
    editId = null; $("cat").value = ""; $("amt").value = ""; $("note").value = ""; $("date").value = todayStr();
    $("formTitle").textContent = _t("Tambah transaksi"); $("submitBtn").textContent = _t("Tambah"); $("cancelBtn").hidden = true;
  }

  $("f").addEventListener("submit", function (e) {
    e.preventDefault();
    var amt = parseFloat($("amt").value); if (!(amt > 0)) return;
    var rec = { date: $("date").value, type: $("type").value, cat: $("cat").value.trim(), note: $("note").value.trim(), amt: amt };
    if (editId) { tx = tx.map(function (x) { return x.id === editId ? Object.assign({ id: editId }, rec) : x; }); }
    else { rec.id = uid(); tx.push(rec); }
    save(); resetForm(); closeSheet("sheetTx"); renderMonths(); renderCats(); render();
  });
  $("cancelBtn").onclick = resetForm;
  ["month", "ftype"].forEach(function (id) { $(id).addEventListener("change", render); });
  $("q").addEventListener("input", render);

  $("clr").onclick = function () {
    if (!tx.length) return;
    if (!confirm(_t("Hapus SEMUA transaksi? Pastikan sudah di-export dulu."))) return;
    tx = []; save(); renderMonths(); renderCats(); render();
  };

  // ---------- EXPORT ----------
  function buildWorkbook(list) {
    var rows = [[_t("Tanggal"), _t("Jenis"), _t("Kategori"), _t("Keterangan"), _t("Pemasukan"), _t("Pengeluaran"), _t("Saldo")]], bal = 0, ti = 0, to = 0;
    if (list.length) { bal = openTotal(); tx.forEach(function (t) { if (t.date < list[0].date) bal += t.type === "in" ? t.amt : -t.amt; }); rows.push(["", "", "", _t("Saldo awal"), "", "", bal]); }
    list.forEach(function (t) {
      var inn = t.type === "in" ? t.amt : 0, out = t.type === "out" ? t.amt : 0;
      bal += inn - out; ti += inn; to += out;
      rows.push([t.date, t.type === "in" ? _t("Pemasukan") : _t("Pengeluaran"), t.cat, t.note || "", inn, out, bal]);
    });
    rows.push([]); rows.push(["", "", "", _t("Total"), ti, to, bal]);
    var ws1 = XLSX.utils.aoa_to_sheet(rows);
    ws1["!cols"] = [{ wch: 12 }, { wch: 12 }, { wch: 18 }, { wch: 28 }, { wch: 16 }, { wch: 16 }, { wch: 16 }];
    for (var r = 1; r < rows.length; r++) ["E", "F", "G"].forEach(function (c) { var cell = ws1[c + (r + 1)]; if (cell && typeof cell.v === "number") cell.z = XF(); });

    var mm = {};
    list.forEach(function (t) { var k = t.date.slice(0, 7); mm[k] = mm[k] || { i: 0, o: 0 }; if (t.type === "in") mm[k].i += t.amt; else mm[k].o += t.amt; });
    var sr = [[_t("Bulan"), _t("Pemasukan"), _t("Pengeluaran"), _t("Arus kas bersih")]];
    Object.keys(mm).sort().forEach(function (k) { sr.push([mLabel(k), mm[k].i, mm[k].o, mm[k].i - mm[k].o]); });
    var ws2 = XLSX.utils.aoa_to_sheet(sr);
    ws2["!cols"] = [{ wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 16 }];
    for (var q = 1; q < sr.length; q++) ["B", "C", "D"].forEach(function (c) { var cell = ws2[c + (q + 1)]; if (cell) cell.z = XF(); });

    var cm = {};
    list.forEach(function (t) { var k = t.type + "|" + t.cat; cm[k] = (cm[k] || 0) + t.amt; });
    var cr = [[_t("Jenis"), _t("Kategori"), _t("Total")]];
    Object.keys(cm).sort().forEach(function (k) { var p = k.split("|"); cr.push([p[0] === "in" ? _t("Pemasukan") : _t("Pengeluaran"), p.slice(1).join("|"), cm[k]]); });
    var ws3 = XLSX.utils.aoa_to_sheet(cr);
    ws3["!cols"] = [{ wch: 14 }, { wch: 22 }, { wch: 16 }];
    for (var z = 1; z < cr.length; z++) { var cc = ws3["C" + (z + 1)]; if (cc) cc.z = XF(); }

    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws1, _t("Transaksi"));
    XLSX.utils.book_append_sheet(wb, ws2, _t("Ringkasan Bulanan"));
    XLSX.utils.book_append_sheet(wb, ws3, _t("Per Kategori"));
    if (accs.length) {
      var ar = [[_t("Nama"), _t("Jenis"), _t("Jumlah")]];
      accs.forEach(function (a) { ar.push([a.name, _t(KINDS[a.kind] || "Bank"), a.amt]); });
      var ws4 = XLSX.utils.aoa_to_sheet(ar); ws4["!cols"] = [{ wch: 22 }, { wch: 14 }, { wch: 16 }];
      for (var q4 = 1; q4 < ar.length; q4++) { var c4 = ws4["C" + (q4 + 1)]; if (c4) c4.z = XF(); }
      XLSX.utils.book_append_sheet(wb, ws4, _t("Saldo Awal"));
    }
    if (assets.length) {
      var sa = [[_t("Nama"), _t("Kelas aset"), _t("Modal"), _t("Nilai sekarang"), _t("Tanggal"), _t("Keterangan")]];
      assets.forEach(function (a) { sa.push([a.name, _t(ASSET[a.cls] || "Lainnya"), a.cost, a.value, a.date || "", a.note || ""]); });
      var ws5 = XLSX.utils.aoa_to_sheet(sa); ws5["!cols"] = [{ wch: 22 }, { wch: 14 }, { wch: 16 }, { wch: 16 }, { wch: 12 }, { wch: 24 }];
      for (var q5 = 1; q5 < sa.length; q5++) ["C", "D"].forEach(function (c) { var c5 = ws5[c + (q5 + 1)]; if (c5) c5.z = XF(); });
      XLSX.utils.book_append_sheet(wb, ws5, _t("Aset"));
    }
    return wb;
  }

  $("exp").addEventListener("click", async function () {
    var list = filtered();
    if (!list.length) { toast(_t("Belum ada transaksi untuk diekspor.")); return; }
    var wb = buildWorkbook(list), name = "cashflow-" + ($("month").value || "semua") + ".xlsx";
    try {
      if (native) {
        var b64 = XLSX.write(wb, { type: "base64", bookType: "xlsx" });
        var P = Capacitor.Plugins;
        var res = await P.Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
        await P.Share.share({ title: name, text: _t("Laporan cash flow"), url: res.uri, dialogTitle: _t("Simpan atau kirim file Excel") });
        toast(_t("File ") + name + _t(" siap. Pilih tujuan simpan di menu yang muncul."));
      } else {
        XLSX.writeFile(wb, name);
        toast(_t("File ") + name + _t(" diunduh."));
      }
    } catch (err) {
      if (err && /cancel/i.test(String(err.message || err))) { toast(_t("Dibatalkan.")); return; }
      toast(_t("Gagal export: ") + (err && err.message ? err.message : err));
    }
  });

  // ---------- IMPORT ----------
  function normDate(v) {
    if (v instanceof Date && !isNaN(v)) { var d = new Date(v.getTime() + 12 * 3600e3); return d.getUTCFullYear() + "-" + String(d.getUTCMonth() + 1).padStart(2, "0") + "-" + String(d.getUTCDate()).padStart(2, "0"); }
    var s = String(v || "").trim(), m;
    if ((m = s.match(/^(\d{4})-(\d{2})-(\d{2})/))) return m[1] + "-" + m[2] + "-" + m[3];
    if ((m = s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) return m[3] + "-" + m[2].padStart(2, "0") + "-" + m[1].padStart(2, "0");
    return "";
  }
  $("impBtn").onclick = function () { $("file").click(); };
  $("file").addEventListener("change", function (e) {
    var f = e.target.files[0]; if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var wb = XLSX.read(new Uint8Array(rd.result), { type: "array", cellDates: true });
        var ws = wb.Sheets["Transaksi"] || wb.Sheets["Transactions"] || wb.Sheets[wb.SheetNames[0]];
        var rows = XLSX.utils.sheet_to_json(ws, { defval: "" }), added = 0, dup = 0, bad = 0;
        rows.forEach(function (r) {
          var d = normDate(col(r,"Tanggal")); if (!d && !col(r,"Kategori")) return;
          var inn = parseFloat(col(r,"Pemasukan")) || 0, out = parseFloat(col(r,"Pengeluaran")) || 0, cat = String(col(r,"Kategori") || "").trim();
          if (!d || !cat || (!inn && !out)) { bad++; return; }
          var type = inn > 0 ? "in" : "out", amt = inn > 0 ? inn : out, note = String(col(r,"Keterangan") || "").trim();
          var exists = tx.some(function (x) { return x.date === d && x.type === type && x.cat === cat && x.amt === amt && (x.note || "") === note; });
          if (exists) { dup++; return; }
          tx.push({ id: uid(), date: d, type: type, cat: cat, note: note, amt: amt }); added++;
        });
        var wsS = wb.Sheets["Aset"] || wb.Sheets["Assets"];
        if (wsS) { XLSX.utils.sheet_to_json(wsS, { defval: "" }).forEach(function (r) {
          var nm = String(col(r, "Nama")).trim(), cs = parseFloat(col(r, "Modal")), vl = parseFloat(col(r, "Nilai sekarang")), cl = clsFrom(col(r, "Kelas aset"));
          if (!nm || isNaN(vl)) return; if (isNaN(cs)) cs = vl;
          if (assets.some(function (a) { return a.name === nm && a.cost === cs && a.value === vl && a.cls === cl; })) return;
          assets.push({ id: uid(), name: nm, cls: cl, cost: cs, value: vl, date: String(col(r, "Tanggal") || "").slice(0, 10), note: String(col(r, "Keterangan") || "") });
        }); saveAst(); }
        var wsA = wb.Sheets["Saldo Awal"] || wb.Sheets["Opening Balances"];
        if (wsA) { XLSX.utils.sheet_to_json(wsA, { defval: "" }).forEach(function (r) {
          var nm = String(col(r, "Nama")).trim(), am = parseFloat(col(r, "Jumlah")), kd = kindFrom(col(r, "Jenis"));
          if (!nm || isNaN(am) || accs.some(function (a) { return a.name === nm && a.amt === am && a.kind === kd; })) return;
          accs.push({ id: uid(), name: nm, kind: kd, amt: am });
        }); saveAcc(); }
        save(); renderMonths(); renderCats(); render();
        toast(_t("Import selesai: ") + added + _t(" ditambahkan, ") + dup + _t(" duplikat dilewati, ") + bad + _t(" baris tidak valid."));
      } catch (err) { toast(_t("File tidak bisa dibaca: ") + (err && err.message ? err.message : err)); }
      $("file").value = "";
    };
    rd.readAsArrayBuffer(f);
  });

  $("date").value = todayStr();
  applyTheme(); load(); loadAcc(); loadRec(); loadAst(); if (assets.length) DMODE = "assets"; $("logoAbout").src = document.querySelector(".logo").src; setLang(LANG, true);
  var gn = genRec(); if (gn) { render(); toast(gn + _t(" transaksi berulang ditambahkan.")); }
})();
