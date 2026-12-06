import puppeteer from "puppeteer-core";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: "/usr/bin/google-chrome", headless: "new", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
const out = {};

/* ---- 1. prefers-reduced-motion: reduce ---- */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(2500);
  const rm = await page.evaluate(() => {
    const anims = document.getAnimations();
    const running = anims.filter(a => a.playState === "running" && a.effect?.getTiming?.().iterations === Infinity).map(a => a.animationName || a.id || "?");
    const h1 = document.querySelector("h1");
    const h1Opacity = getComputedStyle(h1.querySelector("span")).opacity;
    return {
      infiniteAnimations: running.length,
      sample: [...new Set(running)].slice(0, 8),
      loaderGone: !document.getElementById("page-loader"),
      h1Visible: h1Opacity === "1",
      revealOpacity: getComputedStyle(document.querySelector("#about h2")).opacity,
    };
  });
  // carousel must NOT auto-advance under reduced motion
  await page.evaluate(() => document.getElementById("testimonials")?.scrollIntoView());
  await sleep(500);
  const q1 = await page.evaluate(() => document.querySelector("#testimonials blockquote")?.textContent?.slice(0, 40));
  await sleep(7500);
  const q2 = await page.evaluate(() => document.querySelector("#testimonials blockquote")?.textContent?.slice(0, 40));
  rm.carouselStatic = q1 === q2;
  rm.pageErrors = errors;
  out.reducedMotion = rm;
  await page.close();
}

/* ---- 2. responsive: 768 and 1024 ---- */
for (const w of [768, 1024]) {
  const page = await browser.newPage();
  await page.setViewport({ width: w, height: 900 });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0,200)));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
  await sleep(2200);
  const r = await page.evaluate(() => {
    const w = window.innerWidth;
    const offenders = [];
    for (const el of document.querySelectorAll("body *")) {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) continue;
      if (rect.right > w + 2) {
        const cs = getComputedStyle(el);
        // ignore elements inside horizontal scrollers / decorative absolute orbs with clipped parents
        let p = el.parentElement, inScroller = false;
        while (p && p !== document.body) { const ps = getComputedStyle(p); if (ps.overflowX === "auto" || ps.overflowX === "scroll") { inScroller = true; break; } p = p.parentElement; }
        if (!inScroller && cs.position !== "absolute") offenders.push(`${el.tagName}.${(el.className||"").toString().split(" ").slice(0,3).join(".")} right=${Math.round(rect.right)}`);
      }
      if (offenders.length >= 8) break;
    }
    return {
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: w,
      offenders,
      mobileDrawerButton: Boolean(document.querySelector("button[aria-controls='mobile-navigation']")),
      desktopNavVisible: getComputedStyle(document.querySelector("header nav")).display !== "none",
      h1FontSize: getComputedStyle(document.querySelector("h1")).fontSize,
    };
  });
  r.consoleErrors = errors;
  out[`w${w}`] = r;
  await page.close();
}

await browser.close();
console.log(JSON.stringify(out, null, 2));
