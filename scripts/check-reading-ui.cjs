const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", headless: true });
  let failures = 0, checks = 0;
  const files = fs.readdirSync("pages").filter(f => f.endsWith(".html") && fs.readFileSync(path.join("pages", f), "utf8").includes("topic-reading.js"));
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    let errors = [];
    page.on("pageerror", e => errors.push(e.message));
    for (const file of files) {
      errors = [];
      try {
        await page.goto(pathToFileURL(path.resolve("pages", file)).href);
        const nav = page.locator(".topic-toc");
        if (await nav.count()) {
          const links = nav.locator("a");
          for (let i = 0; i < await links.count(); i++) {
            const hash = await links.nth(i).getAttribute("href");
            if (!await page.evaluate(h => !!document.getElementById(h.slice(1)), hash)) throw Error("missing " + hash);
          }
          const disclosure = page.locator(".topic-disclosure").first();
          if (await disclosure.count()) {
            if (await disclosure.getAttribute("open") !== null) throw Error("expanded by default");
            await disclosure.locator("summary").click();
            if (await disclosure.getAttribute("open") === null) throw Error("did not open");
          }
        }
        if (errors.length) throw Error(errors.join("; "));
        checks++;
      } catch (e) { failures++; console.error(width, file, e.message); }
    }
    await page.close();
  }
  await browser.close();
  console.log("Pages:", files.length, "Passed:", checks, "Failed:", failures);
  if (failures) process.exitCode = 1;
})();
