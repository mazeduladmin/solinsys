import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu"] });
for (const w of [1024, 1060, 1100, 1152, 1200, 1280]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 900 });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(1200);
  const m = await page.evaluate(() => {
    const row = document.querySelector("header .flex.h-16, header .md\\:h-\\[4\\.75rem\\]");
    const kids = [...row.children].map(k => { const r = k.getBoundingClientRect(); return { t: k.tagName, l: Math.round(r.left), r: Math.round(r.right), w: Math.round(r.width) }; });
    return { vw: window.innerWidth, kids, scrollW: document.documentElement.scrollWidth };
  });
  console.log(JSON.stringify(m));
  await page.close();
}
await browser.close();
