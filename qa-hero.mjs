import puppeteer from "puppeteer-core";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none"],
});

const out = {};
for (const [w, h] of [[1440, 900], [1280, 800], [1024, 768], [768, 900], [390, 844]]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: h });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(2200);
  out[`${w}x${h}`] = await page.evaluate(() => {
    const h1 = document.querySelector("h1");
    const spans = [...h1.querySelectorAll(":scope > span")];
    return {
      fontSize: getComputedStyle(h1).fontSize,
      lines: spans.map((s) => {
        // count line boxes via range measurement
        const range = document.createRange();
        range.selectNodeContents(s);
        return range.getClientRects().length;
      }),
      texts: spans.map((s) => s.textContent.trim()),
      h1Height: Math.round(h1.getBoundingClientRect().height),
      columnWidth: Math.round(h1.parentElement.getBoundingClientRect().width),
    };
  });
  if (w === 1440) await page.screenshot({ path: "/tmp/opencode/qa/hero-fixed-1440.png" });
  if (w === 390) await page.screenshot({ path: "/tmp/opencode/qa/hero-fixed-390.png" });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(out, null, 2));
