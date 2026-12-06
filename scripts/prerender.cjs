const { readFileSync } = require("node:fs");
const path = require("node:path");
const { run } = require("react-snap");
const { reactSnap } = require("../package.json");

async function main() {
  // Le sitemap est la source des routes publiques pré-rendues.
  const xml = readFileSync("public/sitemap.xml", "utf8");
  const routes = [...xml.matchAll(/<loc>https:\/\/serrurier-urgence-lille\.fr(\/[^<]*)<\/loc>/g)]
    .map(([, route]) => route === "/" ? route : route.replace(/\/$/, ""));
  if (!routes.includes("/") || new Set(routes).size !== routes.length) {
    throw new Error("Routes du sitemap absentes ou en double.");
  }
  await run({
    ...reactSnap,
    include: routes,
    ...(process.env.PUPPETEER_EXECUTABLE_PATH ? { puppeteerExecutablePath: process.env.PUPPETEER_EXECUTABLE_PATH } : {}),
  });
  for (const route of routes) {
    const source = readFileSync(path.join("dist", route, "index.html"), "utf8");
    const canonical = "https://serrurier-urgence-lille.fr" + (route === "/" ? "/" : route + "/");
    const canonicalTag = source.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/i)?.[0];
    if ((source.match(/<h1(?:\s|>)/gi) || []).length !== 1 || !canonicalTag?.includes('"' + canonical + '"')) {
      throw new Error("Vérifier le pré-rendu et la canonique de " + route);
    }
  }
  console.log(routes.length + " pages du sitemap pré-rendues et contrôlées.");
}
main().catch((error) => { console.error(error); process.exitCode = 1; });
