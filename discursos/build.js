// Prepara la carpeta dist/ que publica Vercel: copia los archivos y minifica el código propio.
const fs = require("fs"), path = require("path");
const esbuild = require("esbuild");
const SRC = __dirname, OUT = path.join(__dirname, "dist");
const FUERA = new Set(["node_modules", "dist", "api", "build.js", "package.json", "package-lock.json", "vercel.json", ".vercel"]);
const MINIFICAR = new Set(["app.js", "cong.js", "titulos.js", "inicio.js", "tour.js"]);
fs.rmSync(OUT, { recursive: true, force: true });
function copiar(dir, rel = "") {
  for (const n of fs.readdirSync(dir)) {
    if (!rel && FUERA.has(n)) continue;
    if (n.startsWith(".")) continue;
    const a = path.join(dir, n), r = path.join(rel, n), b = path.join(OUT, r);
    if (fs.statSync(a).isDirectory()) { fs.mkdirSync(b, { recursive: true }); copiar(a, r); continue; }
    fs.mkdirSync(path.dirname(b), { recursive: true });
    if (!rel && MINIFICAR.has(n)) {
      const code = fs.readFileSync(a, "utf8");
      // Script clásico (no módulo): se conservan los nombres globales que comparten los archivos.
      const res = esbuild.transformSync(code, { loader: "js", minify: true, target: "es2019", legalComments: "none", charset: "utf8" });
      fs.writeFileSync(b, res.code);
      console.log(`minificado ${n}: ${(code.length / 1024).toFixed(0)} KB → ${(res.code.length / 1024).toFixed(0)} KB`);
    } else fs.copyFileSync(a, b);
  }
}
copiar(SRC);
// Verificación: ningún script en línea (la política de seguridad CSP los bloquea)
const html = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
if (/<script>(?!\s*<\/script>)/.test(html) || /\son[a-z]+="/i.test(html)) { console.error("ERROR: hay scripts o eventos en línea en index.html"); process.exit(1); }
console.log("Listo: dist/");
