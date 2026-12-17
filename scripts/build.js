// Menyalin source web + library Excel (SheetJS) ke folder www/ untuk dibungkus Capacitor
const fs = require("fs"), path = require("path");
fs.rmSync("www", { recursive: true, force: true });
fs.mkdirSync("www");
["index.html", "app.js"].forEach(f => fs.copyFileSync(path.join("src", f), path.join("www", f)));
fs.copyFileSync("node_modules/xlsx/dist/xlsx.full.min.js", "www/xlsx.full.min.js");
console.log("www/ siap.");
