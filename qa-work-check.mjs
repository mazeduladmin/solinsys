import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";
mkdirSync("/tmp/opencode/qa", { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));

await page.goto("http://localhost:3000/", { waitUntil: "networkidle2", timeout: 90000 });
await sleep(2500);
await page.evaluate(() => {
  const el = document.getElementById("work");
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90, behavior: "instant" });
});
await sleep(1800);
await page.screenshot({ path: "/tmp/opencode/qa/work-grid.png" });

const state = await page.evaluate(() => {
  const sec = document.getElementById("work");
  const imgs = [...sec.querySelectorAll("img")];
  return {
    cards: sec.querySelectorAll("article").length,
    imgCount: imgs.length,
    imgsLoaded: imgs.every((i) => i.complete && i.naturalWidth > 0),
    missingAlt: imgs.filter((i) => !i.hasAttribute("alt")).length,
    hasDemo: /demo/i.test(sec.innerText),
    filterBtns: sec.querySelectorAll("[role='group'] button").length,
    galleryDots: sec.querySelectorAll("button[aria-label*='screenshot']").length,
  };
});
console.log(JSON.stringify(state, null, 2));

// switch PUMS gallery to shot 3
const dots = await page.$$("#work article button[aria-label*='screenshot']");
const before = await page.evaluate(() => document.querySelector("#work article img")?.src);
await dots[2].click();
await sleep(800);
const after = await page.evaluate(() => document.querySelector("#work article img")?.src);
console.log("gallery switched:", before !== after, "| dots:", dots.length);
await page.screenshot({ path: "/tmp/opencode/qa/work-gallery.png" });

// expand PUMS details
await page.evaluate(() =>
  [...document.querySelectorAll("#work button")].find((b) => /view project/i.test(b.textContent || ""))?.click(),
);
await sleep(900);
const expanded = await page.evaluate(() => document.getElementById("work")?.innerText.includes("role middleware"));
console.log("pums details expanded:", expanded);
await page.screenshot({ path: "/tmp/opencode/qa/work-expanded.png" });

// scroll to second row of cards
await page.evaluate(() => window.scrollBy(0, 750));
await sleep(900);
await page.screenshot({ path: "/tmp/opencode/qa/work-row2.png" });

// mobile check
await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
await page.reload({ waitUntil: "networkidle2" });
await sleep(2200);
await page.evaluate(() => {
  const el = document.getElementById("work");
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 70, behavior: "instant" });
});
await sleep(1500);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
console.log("mobile overflow px:", overflow);
await page.screenshot({ path: "/tmp/opencode/qa/work-mobile.png" });

console.log("page errors:", errors);
await browser.close();
