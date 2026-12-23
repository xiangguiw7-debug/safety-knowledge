const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.EDGE_PATH || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
  const files = ["index.html", ...["pages", "en"].flatMap(dir => fs.readdirSync(dir).filter(f => f.endsWith(".html")).map(f => dir + "/" + f))];
  let passed = 0, failed = 0;
  for (const width of [390, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 850 } });
    let errors = [];
    page.on("pageerror", e => errors.push(e.message));
    for (const file of files) {
      errors = [];
      try {
        await page.goto(pathToFileURL(path.resolve(file)).href, { waitUntil: "load", timeout: 15000 });
        const state = await page.evaluate(() => ({
          title: document.title,
          width: document.documentElement.scrollWidth,
          viewport: document.documentElement.clientWidth
        }));
        if (!state.title || errors.length) throw Error(errors.join("; ") || "missing title");
        if (state.width > state.viewport + 5) throw Error("horizontal overflow " + state.width);
        passed++;
      } catch (e) { failed++; console.error(width, file, e.message); }
    }
    await page.close();
  }
  await browser.close();
  console.log({ passed, failed });
  if (failed) process.exitCode = 1;
})();
