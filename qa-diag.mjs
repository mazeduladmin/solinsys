import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu"] });

/* A) identify the 1024 overflow offender */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1024, height: 900 });
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(2000);
  const info = await page.evaluate(() => {
    const w = window.innerWidth;
    const res = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.right > w + 2 && getComputedStyle(el).position !== "absolute") {
        res.push({
          tag: el.tagName, cls: (el.className || "").toString().slice(0, 120),
          right: Math.round(r.right), text: (el.textContent || "").trim().slice(0, 60),
          parentCls: (el.parentElement?.className || "").toString().slice(0, 80),
        });
      }
    }
    return res.slice(0, 6);
  });
  console.log("OVERFLOW@1024:", JSON.stringify(info, null, 2));
  await page.close();
}

/* B) reduced-motion: loader state + hydration mismatch source */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 500)));
  page.on("pageerror", (e) => errors.push("PAGEERROR: " + e.message.slice(0, 500)));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(3000);
  const loader = await page.evaluate(() => {
    const el = document.getElementById("page-loader");
    if (!el) return { present: false };
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return { present: true, display: cs.display, opacity: cs.opacity, visibility: cs.visibility, rect: [r.width, r.height], ariaHidden: el.getAttribute("aria-hidden") };
  });
  console.log("LOADER(reduce):", JSON.stringify(loader));
  console.log("ERRORS(reduce):", JSON.stringify(errors, null, 2));
  await page.close();
}

/* C) normal motion: confirm no hydration error */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 300)));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(3000);
  console.log("ERRORS(normal):", JSON.stringify(errors));
  await page.close();
}
await browser.close();
