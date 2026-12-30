#!/usr/bin/env node
// teste_rede_federal.mjs — falha se alguma página HTML de portal/rede-federal/ estiver fora do
// sitemap gerado (portal/sitemap.xml). Enquanto a pasta não existir (antes da movimentação da #421),
// o teste não se aplica e termina com sucesso.
import fs from "node:fs";
import path from "node:path";

const OUT = process.argv[2] || "portal";
const SITE = "https://projetoindustrial.github.io/industriaedu/";
const pasta = path.join(OUT, "rede-federal");

if (!fs.existsSync(pasta)) {
  console.log("PULADO: portal/rede-federal ainda não existe (aguarda a movimentação da #421).");
  process.exit(0);
}

const sitemap = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const listados = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));

const paginas = [];
const varre = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) varre(p);
    else if (e.name.endsWith(".html")) paginas.push(p);
  }
};
varre(pasta);

const faltando = paginas
  .map((p) => SITE + path.relative(OUT, p).split(path.sep).join("/"))
  .map((u) => u.replace(/index\.html$/, ""))
  .filter((u) => !listados.has(u));

if (faltando.length) {
  console.error(`FALHA: ${faltando.length} página(s) da Rede Federal fora do sitemap:`);
  faltando.forEach((u) => console.error("  " + u));
  process.exit(1);
}
console.log(`OK: ${paginas.length} página(s) da Rede Federal presentes no sitemap.`);
