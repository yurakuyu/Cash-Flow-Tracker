// Menyuntikkan konfigurasi signing release + versionCode/versionName ke android/app/build.gradle
const fs = require("fs");
const p = process.argv[2] || "android/app/build.gradle";
let g = fs.readFileSync(p, "utf8");
const code = process.env.VERSION_CODE || "1";
const name = process.env.VERSION_NAME || "1.0.0";

g = g.replace(/versionCode\s+\d+/, "versionCode " + code)
     .replace(/versionName\s+"[^"]*"/, 'versionName "' + name + '"');

if (!g.includes("signingConfigs")) {
  g = g.replace(/buildTypes\s*\{/,
`signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_PATH"))
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {`);
  g = g.replace(/(buildTypes\s*\{\s*release\s*\{)/, "$1\n            signingConfig signingConfigs.release");
}
if (!g.includes("signingConfig signingConfigs.release")) {
  console.error("GAGAL: signingConfig tidak tersuntik. Struktur build.gradle berubah?");
  process.exit(1);
}
fs.writeFileSync(p, g);
console.log("build.gradle dipatch: versionCode=" + code + ", versionName=" + name);
