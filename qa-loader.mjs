import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
const errors = [];
page.on("pageerror", (e) => errors.push(e.message.slice(0, 200)));
await page.goto("http://localhost:3000/", { waitUntil: "domcontentloaded" });
for (const t of [300, 900, 1500, 3000, 5000]) {
  await sleep(t === 300 ? 300 : t - (t === 900 ? 300 : t === 1500 ? 900 : t === 3000 ? 1500 : 3000));
  const s = await page.evaluate(() => {
    const el = document.getElementById("page-loader");
    return {
      mq: matchMedia("(prefers-reduced-motion: reduce)").matches,
      loader: el ? { op: getComputedStyle(el).opacity, disp: getComputedStyle(el).display } : null,
    };
  });
  console.log(t, JSON.stringify(s));
}
console.log("errors:", JSON.stringify(errors));
await browser.close();
