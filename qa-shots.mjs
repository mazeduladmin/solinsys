import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars","--font-render-hinting=none"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
await sleep(2500);
const ids = ["capabilities","about","services","solutions","process","why-choose","technology","work","innovation","testimonials","cta","contact"];
for (const id of ids) {
  await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "instant" });
  }, id);
  await sleep(1200);
  const landed = await page.evaluate(() => document.elementFromPoint(720, 200)?.closest("section")?.id);
  console.log(id, "->", landed, landed === id ? "OK" : "MISMATCH");
  await page.screenshot({ path: `/tmp/opencode/qa/shot-${id}.png` });
}
await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
await sleep(900);
await page.screenshot({ path: "/tmp/opencode/qa/shot-footer.png" });
await browser.close();
