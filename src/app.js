(function () {
  "use strict";
  var KEY = "cashflow_v1", tx = [], editId = null;
  var $ = function (id) { return document.getElementById(id); };
  var BULAN_ID = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"], BULAN = BULAN_ID;
  var BULAN_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var EN = {"Dashboard":"Dashboard","Riwayat":"History","Aset":"Assets","Menu":"More","Kekayaan Bersih":"Net Worth","Pengeluaran bulan ini":"Expenses this month","Bulan ini":"this month","6B":"6M","1T":"1Y","2T":"2Y","Aset per kelas":"Assets by class","Untung/Rugi":"Gain/Loss","Total nilai":"Total value","Total modal":"Total cost","Tambah aset":"Add asset","Edit aset":"Edit asset","Properti":"Property","Saham":"Stocks","Emas":"Gold","Reksa Dana":"Mutual Funds","Nama aset":"Asset name","Nama (rumah, BBCA, Antam, dll)":"Name (house, BBCA, Antam, etc.)","Kelas aset":"Asset class","Modal":"Cost basis","Nilai sekarang":"Current value","Tanggal beli":"Purchase date","Belum ada aset.":"No assets yet.","Hapus aset ini?":"Delete this asset?","Berulang":"Recurring","Pengaturan":"Settings","Modal (Rp)":"Cost basis (Rp)","Nilai sekarang (Rp)":"Current value (Rp)","Data hanya tersimpan di perangkat ini.":"Data is stored only on this device.","Cash Flow Tracker":"Cash Flow Tracker","Transaksi berulang":"Recurring transactions","Ulangi":"Repeat","Harian":"Daily","Mingguan":"Weekly","Bulanan":"Monthly","Tahunan":"Yearly","Mulai":"Start","Berakhir (opsional)":"End (optional)","Gaji, Sewa, dll":"Salary, Rent, etc.","Berikutnya: ":"Next: ","Selesai":"Ended","Belum ada transaksi berulang.":"No recurring transactions yet.","Hapus aturan berulang ini? Transaksi yang sudah tercatat tidak ikut dihapus.":"Delete this recurring rule? Transactions already recorded are kept."," transaksi berulang ditambahkan.":" recurring transactions added.","Laporan":"Report","Jenis laporan":"Report type","Periode":"Period","Unduh PDF":"Download PDF","Simpan Foto":"Save Image","Laporan Cash Flow":"Cash Flow Report","Tahun ":"Year ","Dibuat ":"Generated ","Saldo akhir":"Ending balance","Ringkasan per bulan":"Monthly summary","Hal. ":"Page ","Bersih":"Net","Mata uang":"Currency","Simpan atau kirim file":"Save or share the file","Saldo awal (Bank / E-wallet)":"Opening balance (Bank / E-wallet)","Saldo awal":"Opening balance","Nama akun":"Account name","Nama (BCA, GoPay, dll)":"Name (BCA, GoPay, etc.)","Saldo (Rp)":"Balance (Rp)","Tunai":"Cash","Belum ada saldo awal.":"No opening balance yet.","Hapus saldo awal ini?":"Delete this opening balance?","Termasuk saldo awal ":"Includes opening balance ","Saldo Awal":"Opening Balances","Nama":"Name","Semua bulan": "All months", "Belum ada data.": "No data yet.", "saldo akhir ": "ending balance ", "Grafik saldo kumulatif": "Cumulative balance chart", "Belum ada pengeluaran.": "No expenses yet.", "Lainnya": "Others", "Total ": "Total ", "Donut pengeluaran per kategori": "Expenses by category donut chart", "Pengeluaran": "Expenses", "Grafik muncul setelah ada transaksi.": "The chart appears once you add transactions.", " · bersih ": " · net ", "Grafik pemasukan dan pengeluaran per bulan": "Monthly income and expense chart", "Pemasukan": "Income", "Edit": "Edit", "Hapus": "Delete", "Hapus transaksi ini?": "Delete this transaction?", "Edit transaksi": "Edit transaction", "Simpan": "Save", "Tambah transaksi": "Add transaction", "Tambah": "Add", "Hapus SEMUA transaksi? Pastikan sudah di-export dulu.": "Delete ALL transactions? Make sure you exported first.", "Tanggal": "Date", "Jenis": "Type", "Kategori": "Category", "Keterangan": "Note", "Saldo": "Balance", "Total": "Total", "Bulan": "Month", "Arus kas bersih": "Net cash flow", "Transaksi": "Transactions", "Ringkasan Bulanan": "Monthly Summary", "Per Kategori": "By Category", "Belum ada transaksi untuk diekspor.": "No transactions to export.", "Laporan cash flow": "Cash flow report", "Simpan atau kirim file Excel": "Save or share the Excel file", "File ": "File ", " siap. Pilih tujuan simpan di menu yang muncul.": " is ready. Choose where to save it in the menu.", " diunduh.": " downloaded.", "Dibatalkan.": "Cancelled.", "Gagal export: ": "Export failed: ", "Import selesai: ": "Import finished: ", " ditambahkan, ": " added, ", " duplikat dilewati, ": " duplicates skipped, ", " baris tidak valid.": " invalid rows.", "File tidak bisa dibaca: ": "Could not read file: ", "Hapus transaksi": "Delete transaction", "Library Excel belum termuat. Coba muat ulang halaman.": "Excel library not loaded. Try reloading the page.", "Fitur unduh file tidak tersedia di tampilan ini.": "File download is not available in this view.", " berhasil disimpan.": " saved successfully.", "Unduhan dibatalkan.": "Download cancelled.", "Gagal menyimpan file": "Failed to save file", "Unduhan tidak tersedia di tampilan ini": "Download is not available in this view", "Ringkasan arus kas": "Cash flow summary", "Saldo kumulatif": "Cumulative balance", "Pengeluaran per kategori": "Expenses by category", "Total pemasukan": "Total income", "Total pengeluaran": "Total expenses", "Jumlah (Rp)": "Amount (Rp)", "Keterangan (opsional)": "Note (optional)", "Batal": "Cancel", "Semua": "All", "Cari": "Search", "Export Excel": "Export Excel", "Import Excel": "Import Excel", "Hapus semua": "Delete all", "Jumlah": "Amount", "Belum ada transaksi.": "No transactions yet.", "Filter bulan": "Filter by month", "Export ke Excel": "Export to Excel", "Gaji, Makan, dll": "Salary, Food, etc.", "Kategori / keterangan": "Category / note"};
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

  function renderDonut() {
    var box = $("donut"), lg = $("donutLegend"); if (!box) return;
    box.textContent = ""; lg.textContent = ""; $("donutSub").textContent = "";
    document.querySelectorAll("[data-dm]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-dm") === DMODE); });
    $("donutTitle").textContent = _t(DMODE === "assets" ? "Aset per kelas" : "Pengeluaran per kategori");
    var cm = {}, total = 0, colr = {};
    if (DMODE === "assets") assets.forEach(function (a) { var k = _t(ASSET[a.cls]); cm[k] = (cm[k] || 0) + a.value; colr[k] = ACOL[a.cls]; total += a.value; });
    else dashExp().forEach(function (t) { cm[t.cat] = (cm[t.cat] || 0) + t.amt; total += t.amt; });
    var keys = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; });
    if (!keys.length) { emptyMsg(box, _t(DMODE === "assets" ? "Belum ada aset." : "Belum ada pengeluaran.")); return; }
    var rows = keys.slice(0, 5).map(function (k) { return [k, cm[k]]; });
    var rest = keys.slice(5).reduce(function (s, k) { return s + cm[k]; }, 0);
    if (rest > 0) rows.push([_t("Lainnya"), rest]);
    $("donutSub").textContent = (DMODE === "assets" ? "" : mLabel(dashMonth()) + " · ") + _t("Total ") + rp(total);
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
      var v = document.createElement("span"); v.className = "dv"; v.textContent = rp(rw[1]) + " · " + pct + "%";
      row.appendChild(sq); row.appendChild(n); row.appendChild(v); lg.appendChild(row);
    });
    var t1 = S(svg, "text", { x: c, y: c - 3, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "11px" }); t1.textContent = _t(DMODE === "assets" ? "Aset" : "Pengeluaran");
    var t2 = S(svg, "text", { x: c, y: c + 15, "text-anchor": "middle" }, { fill: "var(--text)", fontSize: "15px", fontWeight: "600" }); t2.textContent = sym() + fmtAx(total);
    box.appendChild(svg);
  }

  function fmtAx(n) {
    function t(x) { return String(Math.round(x * 10) / 10).replace(".", LANG === "en" ? "." : ","); }
    var U = LANG === "en" ? [" B", " M", " K"] : [" M", " jt", " rb"];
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
  window.addEventListener("resize", function () { renderChart(); renderLine(); renderDonut(); });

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
    var pages = [], cv, g, y, C = { "in": "#059669", out: "#e11d48", ac: "#2563eb", mu: "#64748b", ln: "#e8edf4", tx: "#0f172a", bg: "#f4f7fb" };
    function np() { cv = document.createElement("canvas"); cv.width = PW; cv.height = PH; g = cv.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, PW, PH); pages.push(cv); y = 64; }
    function T(s, x, yy, sz, col, bold, al) { g.font = (bold ? "600 " : "400 ") + sz + "px system-ui,-apple-system,'Segoe UI',Roboto,sans-serif"; g.fillStyle = col || C.tx; g.textAlign = al || "left"; g.fillText(s, x, yy); }
    function fit(s, w, sz) { g.font = "400 " + sz + "px system-ui,sans-serif"; s = String(s); if (g.measureText(s).width <= w) return s; while (s.length > 1 && g.measureText(s + "\u2026").width > w) s = s.slice(0, -1); return s + "\u2026"; }
    function need(h) { if (y + h > PH - 70) np(); }
    var isY = kind === "year", start = isY ? p + "-01-01" : p + "-01";
    var list = tx.filter(function (t) { return t.date.slice(0, isY ? 4 : 7) === p; }).sort(cmpDate), inn = 0, out = 0, cm = {}, mm = {};
    list.forEach(function (t) { var k = t.date.slice(0, 7), o = mm[k] || (mm[k] = { i: 0, o: 0 }); if (t.type === "in") { inn += t.amt; o.i += t.amt; } else { out += t.amt; o.o += t.amt; cm[t.cat] = (cm[t.cat] || 0) + t.amt; } });
    var open = openTotal(); tx.forEach(function (t) { if (t.date < start) open += t.type === "in" ? t.amt : -t.amt; });
    np();
    T(_t("Laporan Cash Flow"), MX, y + 30, 40, C.ac, true); y += 50;
    T(isY ? _t("Tahun ") + p : mLabel(p), MX, y + 26, 28, C.tx, true);
    T(_t("Dibuat ") + todayStr(), PW - MX, y + 26, 20, C.mu, false, "right"); y += 54;
    g.fillStyle = C.ln; g.fillRect(MX, y, PW - 2 * MX, 2); y += 28;
    var bw4 = (PW - 2 * MX - 48) / 4, sum = [[_t("Saldo awal"), open, C.tx], [_t("Pemasukan"), inn, C["in"]], [_t("Pengeluaran"), out, C.out], [_t("Saldo akhir"), open + inn - out, C.ac]];
    sum.forEach(function (s, i) { var x = MX + i * (bw4 + 16); g.fillStyle = C.bg; g.fillRect(x, y, bw4, 110); T(s[0], x + 16, y + 36, 20, C.mu); T(fit(rp(s[1]), bw4 - 24, 24), x + 16, y + 78, 24, s[2], true); });
    y += 140;
    if (isY) {
      need(340); T(_t("Ringkasan per bulan"), MX, y + 24, 26, C.tx, true); y += 48;
      var cw = PW - 2 * MX, ch = 220, mx = 0, slot = cw / 12;
      Object.keys(mm).forEach(function (k) { mx = Math.max(mx, mm[k].i, mm[k].o); });
      for (var mi = 0; mi < 12; mi++) {
        var v = mm[p + "-" + String(mi + 1).padStart(2, "0")] || { i: 0, o: 0 }, gx = MX + mi * slot, bwd = slot * 0.3, hi = mx ? v.i / mx * ch : 0, ho = mx ? v.o / mx * ch : 0;
        g.fillStyle = C["in"]; g.fillRect(gx + slot / 2 - bwd - 2, y + ch - hi, bwd, hi); g.fillStyle = C.out; g.fillRect(gx + slot / 2 + 2, y + ch - ho, bwd, ho);
        T(BULAN[mi].slice(0, 3), gx + slot / 2, y + ch + 28, 18, C.mu, false, "center");
      }
      g.fillStyle = C.ln; g.fillRect(MX, y + ch, cw, 2); y += ch + 56;
      need(60 + 13 * 40); g.fillStyle = C.bg; g.fillRect(MX, y, cw, 40);
      T(_t("Bulan"), MX + 12, y + 27, 19, C.mu, true); T(_t("Pemasukan"), MX + 520, y + 27, 19, C.mu, true, "right"); T(_t("Pengeluaran"), MX + 760, y + 27, 19, C.mu, true, "right"); T(_t("Bersih"), PW - MX - 12, y + 27, 19, C.mu, true, "right"); y += 40;
      for (var q = 0; q < 12; q++) {
        var w = mm[p + "-" + String(q + 1).padStart(2, "0")] || { i: 0, o: 0 };
        T(BULAN[q], MX + 12, y + 27, 20, C.tx); T(rp(w.i), MX + 520, y + 27, 20, C["in"], false, "right"); T(rp(w.o), MX + 760, y + 27, 20, C.out, false, "right"); T(rp(w.i - w.o), PW - MX - 12, y + 27, 20, C.tx, true, "right");
        g.fillStyle = C.ln; g.fillRect(MX, y + 39, cw, 1); y += 40;
      }
      y += 24;
    }
    var ck = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; }).slice(0, 8);
    if (ck.length) {
      need(60 + ck.length * 46); T(_t("Pengeluaran per kategori"), MX, y + 24, 26, C.tx, true); y += 48;
      ck.forEach(function (k) {
        T(fit(k, 230, 22), MX, y + 24, 22, C.tx);
        var bwd = (PW - 2 * MX - 250 - 220) * cm[k] / cm[ck[0]]; g.fillStyle = C.out; g.fillRect(MX + 250, y + 8, Math.max(bwd, 3), 20);
        T(rp(cm[k]), PW - MX, y + 26, 22, C.mu, false, "right"); y += 46;
      });
      y += 14;
    }
    if (!isY) {
      need(100); T(_t("Transaksi"), MX, y + 24, 26, C.tx, true); y += 46;
      var head = function () { g.fillStyle = C.bg; g.fillRect(MX, y, PW - 2 * MX, 40); T(_t("Tanggal"), MX + 12, y + 27, 19, C.mu, true); T(_t("Kategori"), MX + 170, y + 27, 19, C.mu, true); T(_t("Keterangan"), MX + 400, y + 27, 19, C.mu, true); T(_t("Jumlah"), PW - MX - 12, y + 27, 19, C.mu, true, "right"); y += 40; };
      head();
      list.forEach(function (t) {
        if (y + 38 > PH - 70) { np(); head(); }
        T(t.date, MX + 12, y + 26, 20, C.mu); T(fit(t.cat, 210, 20), MX + 170, y + 26, 20, C.tx); T(fit(t.note || "", 290, 20), MX + 400, y + 26, 20, C.mu);
        T((t.type === "in" ? "+" : "-") + rp(t.amt), PW - MX - 12, y + 26, 20, t.type === "in" ? C["in"] : C.out, true, "right");
        g.fillStyle = C.ln; g.fillRect(MX, y + 37, PW - 2 * MX, 1); y += 38;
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
    var a = Math.abs(n), s = n < 0 ? "-" : "", u = LANG === "en" ? [" B", " M", " K"] : [" M", " jt", " rb"];
    function f(x) { return String(Math.round(x * 100) / 100).replace(".", LANG === "en" ? "." : ","); }
    if (a >= 1e9) return s + sym() + f(a / 1e9) + u[0]; if (a >= 1e6) return s + sym() + f(a / 1e6) + u[1]; if (a >= 1e4) return s + sym() + f(a / 1e3) + u[2];
    return rp(n);
  }
  function astTotals() { var v = 0, c = 0; assets.forEach(function (a) { v += a.value; c += a.cost; }); return { v: v, c: c, g: v - c }; }
  function pctTxt(g, c) { return c > 0 ? " (" + (g >= 0 ? "+" : "") + (Math.round(g / c * 1000) / 10) + "%)" : ""; }
  function arrow(n) { return (n > 0 ? "\u25B2 " : n < 0 ? "\u25BC " : "") + cmp(Math.abs(n)); }
  function renderTiles() {
    var d = new Date(), dd = d.getDate(), mn = BULAN[d.getMonth()], yy = d.getFullYear();
    $("dashDate").textContent = LANG === "en" ? mn + " " + dd + ", " + yy : dd + " " + mn + " " + yy;
    var cash = openTotal(); tx.forEach(function (t) { cash += t.type === "in" ? t.amt : -t.amt; });
    var at = astTotals(), m = dashMonth(), pm = (function () { var p = m.split("-"); return ymd(new Date(+p[0], +p[1] - 2, 1)).slice(0, 7); })(), net = 0, ex = 0, pex = 0;
    tx.forEach(function (t) { var k = t.date.slice(0, 7), s = t.type === "in" ? t.amt : -t.amt; if (k === m) { net += s; if (t.type === "out") ex += t.amt; } else if (k === pm && t.type === "out") pex += t.amt; });
    $("tNW").textContent = cmp(cash + at.v); $("tNWd").textContent = arrow(net) + " " + _t("Bulan ini");
    $("tAs").textContent = cmp(at.v); $("tAsd").textContent = assets.length ? arrow(at.g) : "\u00A0";
    $("tEx").textContent = cmp(ex); $("tExd").textContent = arrow(ex - pex);
  }
  function nwSeries() {
    var ev = {}, cs = openTotal(), as = 0, pts = [], tdy = todayStr();
    function add(d, k, v) { var e = ev[d] || (ev[d] = { c: 0, a: 0 }); e[k] += v; }
    tx.forEach(function (t) { add(t.date, "c", t.type === "in" ? t.amt : -t.amt); });
    assets.forEach(function (a) { add(a.date || tdy, "a", a.cost); });
    Object.keys(ev).sort().forEach(function (d) { cs += ev[d].c; as += ev[d].a; pts.push({ d: d, v: cs + as }); });
    if (!pts.length) return pts;
    var cur = astTotals().v, lastD = pts[pts.length - 1].d, nd = lastD > tdy ? lastD : tdy;
    if (nd === lastD) pts[pts.length - 1].v = cs + cur; else pts.push({ d: nd, v: cs + cur });
    if (NWR) {
      var c = new Date(); c.setMonth(c.getMonth() - NWR); var cut = ymd(c), prev = null, keep = [];
      pts.forEach(function (p) { if (p.d < cut) prev = p; else keep.push(p); });
      if (prev && (!keep.length || keep[0].d > cut)) keep.unshift({ d: cut, v: prev.v });
      pts = keep;
    }
    return pts;
  }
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

  function render() {
    if (TAB === "dash") { renderTiles(); renderNW(); renderDonut(); renderChart(); }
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
