import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";

const root = process.cwd();
const input = path.join(root, "index.html");
const output = path.join(root, "assets", "docs", "CV_Jean-Marie_Cardoso.pdf");

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1100 },
  colorScheme: "light"
});

await page.goto(pathToFileURL(input).href, { waitUntil: "networkidle" });
await page.emulateMedia({ media: "print", colorScheme: "light" });

await page.pdf({
  path: output,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  displayHeaderFooter: false,
  margin: { top: "0", right: "0", bottom: "0", left: "0" }
});

await browser.close();
console.log(`PDF généré : ${output}`);
