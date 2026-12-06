import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
await sleep(2500);
for (const id of ["services", "why-choose", "work"]) {
  const r = await page.evaluate((sid) => {
    const el = document.getElementById(sid);
    const y = el.getBoundingClientRect().top + window.scrollY - 90;
    window.scrollTo({ top: y, behavior: "instant" });
    return { target: y, scrollY: window.scrollY };
  }, id);
  await sleep(1300);
  const after = await page.evaluate((sid) => ({
    scrollY: Math.round(window.scrollY),
    sectionTop: Math.round(document.getElementById(sid).getBoundingClientRect().top),
    topEl: document.elementFromPoint(720, 120)?.closest("section")?.id || "?",
  }), id);
  console.log(id, JSON.stringify({ r, after }));
}
await browser.close();
