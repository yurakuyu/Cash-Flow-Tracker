(function () {
  "use strict";
  var KEY = "cashflow_v1", tx = [], editId = null;
  var $ = function (id) { return document.getElementById(id); };
  var BULAN_ID = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"], BULAN = BULAN_ID;
  var BULAN_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var EN = {"Semua bulan": "All months", "Belum ada data.": "No data yet.", "saldo akhir ": "ending balance ", "Grafik saldo kumulatif": "Cumulative balance chart", "Belum ada pengeluaran.": "No expenses yet.", "Lainnya": "Others", "Total ": "Total ", "Donut pengeluaran per kategori": "Expenses by category donut chart", "Pengeluaran": "Expenses", "Grafik muncul setelah ada transaksi.": "The chart appears once you add transactions.", " · bersih ": " · net ", "Grafik pemasukan dan pengeluaran per bulan": "Monthly income and expense chart", "Pemasukan": "Income", "Edit": "Edit", "Hapus": "Delete", "Hapus transaksi ini?": "Delete this transaction?", "Edit transaksi": "Edit transaction", "Simpan": "Save", "Tambah transaksi": "Add transaction", "Tambah": "Add", "Hapus SEMUA transaksi? Pastikan sudah di-export dulu.": "Delete ALL transactions? Make sure you exported first.", "Tanggal": "Date", "Jenis": "Type", "Kategori": "Category", "Keterangan": "Note", "Saldo": "Balance", "Total": "Total", "Bulan": "Month", "Arus kas bersih": "Net cash flow", "Transaksi": "Transactions", "Ringkasan Bulanan": "Monthly Summary", "Per Kategori": "By Category", "Belum ada transaksi untuk diekspor.": "No transactions to export.", "Laporan cash flow": "Cash flow report", "Simpan atau kirim file Excel": "Save or share the Excel file", "File ": "File ", " siap. Pilih tujuan simpan di menu yang muncul.": " is ready. Choose where to save it in the menu.", " diunduh.": " downloaded.", "Dibatalkan.": "Cancelled.", "Gagal export: ": "Export failed: ", "Import selesai: ": "Import finished: ", " ditambahkan, ": " added, ", " duplikat dilewati, ": " duplicates skipped, ", " baris tidak valid.": " invalid rows.", "File tidak bisa dibaca: ": "Could not read file: ", "Hapus transaksi": "Delete transaction", "Library Excel belum termuat. Coba muat ulang halaman.": "Excel library not loaded. Try reloading the page.", "Fitur unduh file tidak tersedia di tampilan ini.": "File download is not available in this view.", " berhasil disimpan.": " saved successfully.", "Unduhan dibatalkan.": "Download cancelled.", "Gagal menyimpan file": "Failed to save file", "Unduhan tidak tersedia di tampilan ini": "Download is not available in this view", "Ringkasan arus kas": "Cash flow summary", "Saldo kumulatif": "Cumulative balance", "Pengeluaran per kategori": "Expenses by category", "Total pemasukan": "Total income", "Total pengeluaran": "Total expenses", "Jumlah (Rp)": "Amount (Rp)", "Keterangan (opsional)": "Note (optional)", "Batal": "Cancel", "Semua": "All", "Cari": "Search", "Export Excel": "Export Excel", "Import Excel": "Import Excel", "Hapus semua": "Delete all", "Jumlah": "Amount", "Belum ada transaksi.": "No transactions yet.", "Filter bulan": "Filter by month", "Export ke Excel": "Export to Excel", "Gaji, Makan, dll": "Salary, Food, etc.", "Kategori / keterangan": "Category / note"};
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
    applyStatic();
    document.querySelectorAll("[data-lang]").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === LANG); });
    renderMonths(); renderCats(); render();
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); }); });

  var native = !!(window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform());

  function rp(n) { return (n < 0 ? "-" : "") + "Rp" + Math.abs(Math.round(n)).toLocaleString("id-ID"); }
  function load() { try { var r = localStorage.getItem(KEY); tx = r ? (JSON.parse(r) || []) : []; } catch (e) { tx = []; } }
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

  function renderLine() {
    var box = $("lineChart"); if (!box) return;
    box.textContent = ""; $("lineSub").textContent = "";
    var m = $("month").value, bal = 0, opening = 0, days = [], idx = {};
    tx.slice().sort(cmpDate).forEach(function (t) {
      var mo = t.date.slice(0, 7), d = t.type === "in" ? t.amt : -t.amt;
      if (m && mo > m) return;
      bal += d;
      if (m && mo < m) { opening = bal; return; }
      if (idx[t.date] === undefined) { idx[t.date] = days.length; days.push({ d: t.date, v: bal }); } else days[idx[t.date]].v = bal;
    });
    if (m && days.length && days[0].d !== m + "-01") days.unshift({ d: m + "-01", v: opening });
    days = days.slice(-60);
    if (!days.length) { emptyMsg(box, _t("Belum ada data.")); return; }
    var last = days[days.length - 1];
    $("lineSub").textContent = (m ? mLabel(m) + " · " : "") + _t("saldo akhir ") + rp(last.v);
    var W = Math.max(box.clientWidth, 240), H = 170, L = 46, R = 10, T = 10, B = 22, pw = W - L - R, ph = H - T - B, lo = 0, hi = 0;
    days.forEach(function (p) { lo = Math.min(lo, p.v); hi = Math.max(hi, p.v); });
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
      S(svg, "path", { d: "M" + pts.join(" L") + " L" + X(last.d).toFixed(1) + " " + Y(0).toFixed(1) + " L" + X(days[0].d).toFixed(1) + " " + Y(0).toFixed(1) + " Z" }, { fill: "var(--accent)", opacity: "0.12" });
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
    var cm = {}, total = 0;
    filtered().forEach(function (t) { if (t.type === "out") { cm[t.cat] = (cm[t.cat] || 0) + t.amt; total += t.amt; } });
    var keys = Object.keys(cm).sort(function (a, z) { return cm[z] - cm[a]; });
    if (!keys.length) { emptyMsg(box, _t("Belum ada pengeluaran.")); return; }
    var rows = keys.slice(0, 5).map(function (k) { return [k, cm[k]]; });
    var rest = keys.slice(5).reduce(function (s, k) { return s + cm[k]; }, 0);
    if (rest > 0) rows.push([_t("Lainnya"), rest]);
    $("donutSub").textContent = _t("Total ") + rp(total);
    var size = Math.min(Math.max(box.clientWidth, 150), 190), c = size / 2, sw = size * 0.17, r = c - sw / 2 - 2, C = 2 * Math.PI * r, off = 0;
    var svg = document.createElementNS(SVGNS, "svg");
    svg.setAttribute("viewBox", "0 0 " + size + " " + size); svg.setAttribute("width", size); svg.setAttribute("height", size);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", _t("Donut pengeluaran per kategori"));
    S(svg, "circle", { cx: c, cy: c, r: r, fill: "none" }, { stroke: "var(--line)", strokeWidth: sw });
    rows.forEach(function (rw, i) {
      var len = rw[1] / total * C, gap = rows.length > 1 ? Math.min(2, len * 0.3) : 0;
      var ci = S(svg, "circle", { cx: c, cy: c, r: r, fill: "none", transform: "rotate(-90 " + c + " " + c + ")", "stroke-dasharray": Math.max(len - gap, 0.01) + " " + C, "stroke-dashoffset": -off }, { stroke: PAL[i], strokeWidth: sw });
      var pct = Math.round(rw[1] / total * 100);
      tip(ci, rw[0] + ": " + rp(rw[1]) + " (" + pct + "%)"); off += len;
      var row = document.createElement("div"); row.className = "dl";
      var sq = document.createElement("i"); sq.style.background = PAL[i];
      var n = document.createElement("span"); n.className = "dn"; n.textContent = rw[0];
      var v = document.createElement("span"); v.className = "dv"; v.textContent = rp(rw[1]) + " · " + pct + "%";
      row.appendChild(sq); row.appendChild(n); row.appendChild(v); lg.appendChild(row);
    });
    var t1 = S(svg, "text", { x: c, y: c - 3, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "11px" }); t1.textContent = _t("Pengeluaran");
    var t2 = S(svg, "text", { x: c, y: c + 15, "text-anchor": "middle" }, { fill: "var(--text)", fontSize: "15px", fontWeight: "600" }); t2.textContent = "Rp" + fmtAx(total);
    box.appendChild(svg);
  }

  function fmtAx(n) {
    function t(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }
    if (n >= 1e9) return t(n / 1e9) + " M";
    if (n >= 1e6) return t(n / 1e6) + " jt";
    if (n >= 1e3) return t(n / 1e3) + " rb";
    return String(n);
  }
  function renderChart() {
    var box = $("chart"); if (!box) return;
    box.textContent = ""; $("chartSub").textContent = "";
    var mm = {};
    tx.forEach(function (t) { var k = t.date.slice(0, 7), o = mm[k] || (mm[k] = { i: 0, o: 0 }); if (t.type === "in") o.i += t.amt; else o.o += t.amt; });
    var ks = Object.keys(mm).sort().slice(-6);
    if (!ks.length) { var e = document.createElement("div"); e.className = "empty"; e.textContent = _t("Grafik muncul setelah ada transaksi."); box.appendChild(e); return; }
    var last = mm[ks[ks.length - 1]], net = last.i - last.o;
    $("chartSub").textContent = mLabel(ks[ks.length - 1]) + _t(" · bersih ") + (net > 0 ? "+" : "") + rp(net);
    var max = 0; ks.forEach(function (k) { max = Math.max(max, mm[k].i, mm[k].o); });
    var pow = Math.pow(10, Math.floor(Math.log10(max / 4))), n = (max / 4) / pow;
    var step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10) * pow, top = step * Math.ceil(max / step - 1e-9);
    var W = Math.max(box.clientWidth, 280), H = 200, L = 46, R = 6, T = 10, B = 24, pw = W - L - R, ph = H - T - B, NS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("width", W); svg.setAttribute("height", H);
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", _t("Grafik pemasukan dan pengeluaran per bulan"));
    function el(tag, attrs, style) {
      var x = document.createElementNS(NS, tag);
      for (var a in attrs) x.setAttribute(a, attrs[a]);
      for (var s in style) x.style[s] = style[s];
      svg.appendChild(x); return x;
    }
    for (var v = 0; v <= top + 1e-9; v += step) {
      var y = T + ph - v / top * ph;
      el("line", { x1: L, x2: W - R, y1: y, y2: y }, { stroke: "var(--line)", strokeWidth: "1" });
      var lb = el("text", { x: L - 6, y: y + 3, "text-anchor": "end" }, { fill: "var(--muted)", fontSize: "10px" }); lb.textContent = fmtAx(v);
    }
    var sel = $("month").value, gw = pw / ks.length, bw = Math.min(22, gw * 0.3);
    ks.forEach(function (k, idx) {
      var cx = L + gw * (idx + 0.5), op = sel && sel !== k ? "0.35" : "1", p = k.split("-");
      [["i", "--in", _t("Pemasukan"), -bw - 1.5], ["o", "--out", _t("Pengeluaran"), 1.5]].forEach(function (d) {
        var val = mm[k][d[0]], h = val / top * ph;
        var r = el("rect", { x: cx + d[3], y: T + ph - h, width: bw, height: Math.max(h, val > 0 ? 1 : 0), rx: 3 }, { fill: "var(" + d[1] + ")", opacity: op });
        var ti = document.createElementNS(NS, "title"); ti.textContent = mLabel(k) + " · " + d[2] + ": " + rp(val); r.appendChild(ti);
      });
      var tl = el("text", { x: cx, y: H - 7, "text-anchor": "middle" }, { fill: "var(--muted)", fontSize: "10px" });
      tl.textContent = BULAN[+p[1] - 1].slice(0, 3) + " " + p[0].slice(2);
    });
    box.appendChild(svg);
  }
  window.addEventListener("resize", function () { renderChart(); renderLine(); renderDonut(); });

  function render() {
    renderChart(); renderLine(); renderDonut();
    var list = filtered(), i = 0, o = 0, cm = {};
    list.forEach(function (t) {
      if (t.type === "in") i += t.amt; else { o += t.amt; cm[t.cat] = (cm[t.cat] || 0) + t.amt; }
    });
    $("sIn").textContent = rp(i); $("sOut").textContent = rp(o);
    var b = $("sBal"); b.textContent = rp(i - o); b.className = (i - o) >= 0 ? "in" : "out";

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
    $("f").scrollIntoView({ behavior: "smooth" });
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
    save(); resetForm(); renderMonths(); renderCats(); render();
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
    list.forEach(function (t) {
      var inn = t.type === "in" ? t.amt : 0, out = t.type === "out" ? t.amt : 0;
      bal += inn - out; ti += inn; to += out;
      rows.push([t.date, t.type === "in" ? _t("Pemasukan") : _t("Pengeluaran"), t.cat, t.note || "", inn, out, bal]);
    });
    rows.push([]); rows.push(["", "", "", _t("Total"), ti, to, ti - to]);
    var ws1 = XLSX.utils.aoa_to_sheet(rows);
    ws1["!cols"] = [{ wch: 12 }, { wch: 12 }, { wch: 18 }, { wch: 28 }, { wch: 16 }, { wch: 16 }, { wch: 16 }];
    for (var r = 1; r < rows.length; r++) ["E", "F", "G"].forEach(function (c) { var cell = ws1[c + (r + 1)]; if (cell && typeof cell.v === "number") cell.z = '"Rp"#,##0'; });

    var mm = {};
    list.forEach(function (t) { var k = t.date.slice(0, 7); mm[k] = mm[k] || { i: 0, o: 0 }; if (t.type === "in") mm[k].i += t.amt; else mm[k].o += t.amt; });
    var sr = [[_t("Bulan"), _t("Pemasukan"), _t("Pengeluaran"), _t("Arus kas bersih")]];
    Object.keys(mm).sort().forEach(function (k) { sr.push([mLabel(k), mm[k].i, mm[k].o, mm[k].i - mm[k].o]); });
    var ws2 = XLSX.utils.aoa_to_sheet(sr);
    ws2["!cols"] = [{ wch: 18 }, { wch: 16 }, { wch: 16 }, { wch: 16 }];
    for (var q = 1; q < sr.length; q++) ["B", "C", "D"].forEach(function (c) { var cell = ws2[c + (q + 1)]; if (cell) cell.z = '"Rp"#,##0'; });

    var cm = {};
    list.forEach(function (t) { var k = t.type + "|" + t.cat; cm[k] = (cm[k] || 0) + t.amt; });
    var cr = [[_t("Jenis"), _t("Kategori"), _t("Total")]];
    Object.keys(cm).sort().forEach(function (k) { var p = k.split("|"); cr.push([p[0] === "in" ? _t("Pemasukan") : _t("Pengeluaran"), p.slice(1).join("|"), cm[k]]); });
    var ws3 = XLSX.utils.aoa_to_sheet(cr);
    ws3["!cols"] = [{ wch: 14 }, { wch: 22 }, { wch: 16 }];
    for (var z = 1; z < cr.length; z++) { var cc = ws3["C" + (z + 1)]; if (cc) cc.z = '"Rp"#,##0'; }

    var wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws1, _t("Transaksi"));
    XLSX.utils.book_append_sheet(wb, ws2, _t("Ringkasan Bulanan"));
    XLSX.utils.book_append_sheet(wb, ws3, _t("Per Kategori"));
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
        var ws = wb.Sheets[_t("Transaksi")] || wb.Sheets[wb.SheetNames[0]];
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
        save(); renderMonths(); renderCats(); render();
        toast(_t("Import selesai: ") + added + _t(" ditambahkan, ") + dup + _t(" duplikat dilewati, ") + bad + _t(" baris tidak valid."));
      } catch (err) { toast(_t("File tidak bisa dibaca: ") + (err && err.message ? err.message : err)); }
      $("file").value = "";
    };
    rd.readAsArrayBuffer(f);
  });

  $("date").value = todayStr();
  load(); setLang(LANG, true);
})();
