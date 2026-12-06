import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars","--font-render-hinting=none"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
await sleep(2500);
const id = process.argv[2] || "why-choose";
await page.evaluate((sid) => {
  const el = document.getElementById(sid);
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "instant" });
}, id);
await sleep(1500);
const heading = await page.evaluate(() => {
  const secs = [...document.querySelectorAll("section")];
  const vis = secs.find(s => { const r = s.getBoundingClientRect(); return r.top <= 250 && r.bottom > 250; });
  return { sectionId: vis?.id, h2: vis?.querySelector("h2")?.textContent?.trim().slice(0,80) };
});
const name = `fresh-${id}-${Date.now() % 100000}`;
await page.screenshot({ path: `/tmp/opencode/qa/${name}.png` });
console.log(JSON.stringify({ name, ...heading }));
await browser.close();
