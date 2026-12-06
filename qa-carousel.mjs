import puppeteer from "puppeteer-core";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto("http://localhost:3000/", { waitUntil: "networkidle2" });
await sleep(1800);

await page.evaluate(() => document.getElementById("testimonials")?.scrollIntoView());
await sleep(1000);

const grab = () =>
  page.evaluate(() => {
    const region = document.querySelector("#testimonials [aria-live]");
    return {
      live: region?.textContent?.replace(/\s+/g, " ").trim().slice(0, 90) ?? null,
      quotes: [...document.querySelectorAll("#testimonials blockquote")].map((q) =>
        (q.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60),
      ),
      dots: [...document.querySelectorAll("#testimonials [aria-label^='Show testimonial']")].map(
        (d) => d.getAttribute("aria-current") || d.className.includes("bg-navy"),
      ),
    };
  });

const before = await grab();
const clicked = await page.evaluate(() => {
  const b = [...document.querySelectorAll("#testimonials button")].find((x) =>
    /next/i.test(x.getAttribute("aria-label") || ""),
  );
  if (!b) return false;
  b.click();
  return true;
});
await sleep(2000);
const after = await grab();

// dots navigation
await page.evaluate(() => {
  const b = document.querySelector("#testimonials [aria-label^='Show testimonial 3']");
  b?.click();
});
await sleep(1600);
const afterDot = await grab();

// auto-advance check (6.5s interval) — wait and see if it moves on its own
const auto1 = await grab();
await sleep(7500);
const auto2 = await grab();

console.log(JSON.stringify({ clicked, before, after, afterDot, autoMoved: auto1.live !== auto2.live, errors }, null, 2));
await browser.close();
