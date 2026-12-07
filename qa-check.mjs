import puppeteer from "puppeteer-core";
import { mkdirSync } from "node:fs";

const OUT = "/tmp/opencode/qa";
mkdirSync(OUT, { recursive: true });

const URL = "http://localhost:3000/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SECTIONS = [
  "home",
  "capabilities",
  "about",
  "services",
  "solutions",
  "process",
  "why-choose",
  "technology",
  "work",
  "innovation",
  "testimonials",
  "cta",
  "contact",
];

const browser = await puppeteer.launch({
  executablePath: "/usr/bin/google-chrome",
  headless: "new",
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--font-render-hinting=none"],
});

const report = {};

async function run(label, viewport, withShots) {
  const page = await browser.newPage();
  await page.setViewport(viewport);
  const consoleErrors = [];
  const badResponses = [];
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text().slice(0, 300));
  });
  page.on("pageerror", (e) => consoleErrors.push("PAGEERROR: " + e.message.slice(0, 300)));
  page.on("response", (r) => {
    if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`);
  });

  const t0 = Date.now();
  await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
  await sleep(2000); // allow the intro veil to dismiss

  const basics = await page.evaluate(() => {
    const js = performance
      .getEntriesByType("resource")
      .filter((r) => r.initiatorType === "script" || r.name.endsWith(".js"))
      .reduce((a, r) => a + (r.transferSize || 0), 0);
    const css = performance
      .getEntriesByType("resource")
      .filter((r) => r.name.endsWith(".css"))
      .reduce((a, r) => a + (r.transferSize || 0), 0);
    return {
      title: document.title,
      h1Count: document.querySelectorAll("h1").length,
      sectionIds: [...document.querySelectorAll("section[id]")].map((s) => s.id),
      fonts: document.fonts.status,
      jsBytes: js,
      cssBytes: css,
      scrollHeight: document.documentElement.scrollHeight,
      loaderVisible: Boolean(document.getElementById("page-loader")),
      navLinks: document.querySelectorAll("header nav a, header nav button").length,
      linksWithoutHref: [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href")).length,
      imgsWithoutAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
      buttons: document.querySelectorAll("button").length,
    };
  });

  /* ---- horizontal overflow ---- */
  const overflow = await page.evaluate(() => {
    const w = window.innerWidth;
    const offenders = [];
    for (const el of document.querySelectorAll("body *")) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (r.right > w + 2 || r.left < -2) {
        offenders.push(
          `${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.split(" ").slice(0, 3).join(".") : ""} [${Math.round(r.left)}→${Math.round(r.right)}]`,
        );
      }
      if (offenders.length >= 10) break;
    }
    return { scrollWidth: document.documentElement.scrollWidth, innerWidth: w, offenders };
  });

  /* ---- screenshots ---- */
  if (withShots) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(700);
    await page.screenshot({ path: `${OUT}/${label}-00-hero.png` });

    let i = 1;
    for (const id of SECTIONS.slice(1)) {
      const found = await page.evaluate((sid) => {
        const el = document.getElementById(sid);
        if (!el) return false;
        const y = el.getBoundingClientRect().top + window.scrollY - 90;
        window.scrollTo({ top: y, behavior: "instant" });
        return true;
      }, id);
      if (!found) continue;
      await sleep(1100); // let reveals finish
      await page.screenshot({ path: `${OUT}/${label}-${String(i).padStart(2, "0")}-${id}.png` });
      i++;
    }

    // footer
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sleep(900);
    await page.screenshot({ path: `${OUT}/${label}-${String(i).padStart(2, "0")}-footer.png` });
  }

  report[label] = {
    loadMs: Date.now() - t0,
    basics,
    overflow,
    consoleErrors,
    badResponses: [...new Set(badResponses)],
  };
  await page.close();
}

await run("desktop", { width: 1440, height: 900, deviceScaleFactor: 1 }, true);
await run("mobile", { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, true);

/* ---- interaction checks on a fresh desktop page ---- */
{
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL, { waitUntil: "networkidle2" });
  await sleep(1800);

  const interactions = {};

  // mega menu
  await page.hover("header nav button");
  await sleep(700);
  interactions.megaMenuVisible = await page.evaluate(() =>
    Boolean(document.querySelector("header .absolute.inset-x-0.top-full")),
  );

  // portfolio filters
  await page.evaluate(() => document.getElementById("work")?.scrollIntoView());
  await sleep(900);
  const filterBtns = await page.$$("#work [role='group'] button");
  interactions.filterButtons = filterBtns.length;
  interactions.cardsAll = await page.evaluate(
    () => document.querySelectorAll("#work article").length,
  );
  if (filterBtns[3]) {
    await filterBtns[3].click();
    await sleep(900);
    interactions.cardsAfterFilter = await page.evaluate(
      () => document.querySelectorAll("#work article").length,
    );
    await filterBtns[0].click();
    await sleep(700);
  }
  interactions.noDemoLabels = await page.evaluate(
    () => !document.getElementById("work")?.innerText.toLowerCase().includes("demo"),
  );

  // PUMS gallery dots
  const dots = await page.$$("#work article button[aria-label*='screenshot']");
  interactions.galleryDots = dots.length;
  if (dots[2]) {
    const before = await page.evaluate(
      () => document.querySelector("#work article img")?.getAttribute("src") || "",
    );
    await dots[2].click();
    await sleep(700);
    const after = await page.evaluate(
      () => document.querySelector("#work article img")?.getAttribute("src") || "",
    );
    interactions.gallerySwitched = Boolean(before && after && before !== after);
  }

  // View Project toggle
  const viewBtn = await page.evaluateHandle(() =>
    [...document.querySelectorAll("#work button")].find((b) => /view project/i.test(b.textContent || "")),
  );
  if (viewBtn) {
    await page.evaluate((b) => b && b.click(), viewBtn);
    await sleep(700);
    interactions.projectExpanded = await page.evaluate(
      () => document.getElementById("work")?.innerText.includes("role middleware") || false,
    );
  }

  // testimonial carousel
  await page.evaluate(() => document.getElementById("testimonials")?.scrollIntoView());
  await sleep(800);
  const next = await page.evaluateHandle(() =>
    [...document.querySelectorAll("#testimonials button")].find((b) => /next/i.test(b.getAttribute("aria-label") || "")),
  );
  const quoteBefore = await page.evaluate(() => document.querySelector("#testimonials blockquote p")?.textContent?.slice(0, 40));
  await page.evaluate((b) => b && b.click(), next);
  await sleep(800);
  const quoteAfter = await page.evaluate(() => document.querySelector("#testimonials blockquote p")?.textContent?.slice(0, 40));
  interactions.carouselChanged = quoteBefore !== quoteAfter;
  interactions.testimonialsClean = await page.evaluate(() => {
    const text = (document.getElementById("testimonials")?.innerText || "").toLowerCase();
    return !text.includes("demo") && !text.includes("organisation") && !text.includes("client name");
  });

  // service → contact preselect
  await page.evaluate(() => document.getElementById("services")?.scrollIntoView());
  await sleep(700);
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("#services button")].find((b) => /learn more/i.test(b.textContent || ""));
    btn?.click();
  });
  await sleep(1400);
  interactions.servicePreselected = await page.evaluate(
    () => document.getElementById("contact-service")?.value || "",
  );

  // form validation (submit empty)
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("#contact button[type=submit]")][0];
    btn?.click();
  });
  await sleep(700);
  interactions.validationErrorsShown = await page.evaluate(
    () => document.querySelectorAll("#contact [id$='-error']").length,
  );

  // form happy-path (server should accept)
  await page.type("#contact-name", "QA Tester");
  await page.type("#contact-email", "qa@example.com");
  await page.type("#contact-phone", "+15551234567");
  await page.select("#contact-service", "Web Development");
  await page.type("#contact-message", "This is an automated quality-assurance submission for the contact form.");
  await page.evaluate(() => {
    const btn = [...document.querySelectorAll("#contact button[type=submit]")][0];
    btn?.click();
  });
  await sleep(1800);
  interactions.formResult = await page.evaluate(() => {
    const status = document.querySelector("#contact [role='status'], #contact [role='alert']");
    return status ? status.textContent?.slice(0, 120) : "no banner";
  });

  // mobile nav (fresh mobile page below)
  interactions.pageErrors = errors;
  report.interactions = interactions;
  await page.close();
}

{
  const page = await browser.newPage();
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
  await page.goto(URL, { waitUntil: "networkidle2" });
  await sleep(1600);
  const m = {};
  await page.tap("header button[aria-controls='mobile-navigation']");
  await sleep(800);
  m.drawerOpen = await page.evaluate(() =>
    Boolean(document.getElementById("mobile-navigation")),
  );
  await page.screenshot({ path: `${OUT}/mobile-menu-open.png` });
  // open accordion
  await page.evaluate(() => {
    const b = [...document.querySelectorAll("#mobile-navigation button")].find((x) => /services/i.test(x.textContent || ""));
    b?.click();
  });
  await sleep(600);
  m.accordionOpen = await page.evaluate(() =>
    [...document.querySelectorAll("#mobile-navigation a")].some((a) => /web development/i.test(a.textContent || "")),
  );
  await page.screenshot({ path: `${OUT}/mobile-menu-services.png` });
  // navigate
  await page.evaluate(() => {
    const a = [...document.querySelectorAll("#mobile-navigation a")].find((x) => /about/i.test(x.textContent || ""));
    a?.click();
  });
  await sleep(1200);
  m.drawerClosedAfterNav = await page.evaluate(
    () => !document.getElementById("mobile-navigation"),
  );
  m.scrollY = await page.evaluate(() => Math.round(window.scrollY));
  report.mobileNav = m;
  await page.close();
}

await browser.close();
console.log(JSON.stringify(report, null, 2));
