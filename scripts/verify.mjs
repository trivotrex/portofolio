import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const PORT = 3101;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const SCREENSHOT_DIR = path.resolve(process.cwd(), "screenshots");

const CHROME_CANDIDATES = [
  process.env.PLAYWRIGHT_CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  process.env.LOCALAPPDATA
    ? path.join(process.env.LOCALAPPDATA, "Google\\Chrome\\Application\\chrome.exe")
    : undefined,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

function resolveBrowserExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    if (candidate && fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    `No Chromium/Chrome/Edge executable found. Checked: ${CHROME_CANDIDATES.join(", ")}`
  );
}

async function waitForServerReady(url, timeoutMs = 25000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url} to respond HTTP 200`);
}

function attachErrorCollectors(page) {
  const errors = [];

  page.on("pageerror", (err) => {
    errors.push(`[pageerror] ${err.message}`);
  });

  page.on("response", (res) => {
    if (res.status() >= 400) {
      errors.push(`[http.${res.status()}] ${res.url()}`);
    }
  });

  page.on("console", (msg) => {
    const type = msg.type();
    const text = msg.text();
    const isHydration =
      /Hydration failed|did not match|Text content does not match/i.test(text);
    const isShaderOrWebGL =
      /THREE\.WebGLProgram|Shader Error|GL_INVALID|WebGL context|INVALID_OPERATION/i.test(
        text
      );

    const isBenignDriverOrR3FClockWarn =
      type === "warning" &&
      (/GL Driver Message.*ReadPixels/i.test(text) ||
        /THREE\.Clock: This module has been deprecated/i.test(text));

    if (
      type === "error" ||
      (type === "warning" && !isBenignDriverOrR3FClockWarn) ||
      isHydration ||
      isShaderOrWebGL
    ) {
      errors.push(`[console.${type}] ${text}`);
    }
  });

  return errors;
}

async function waitForPreloaderDissolve(page, errors = []) {
  const preloader = page.locator('[aria-label="Loading spatial portfolio"]');
  try {
    await preloader.waitFor({ state: "detached", timeout: 12000 });
  } catch {
    // Allow fallback check below if preloader remained visible
  }
  const stillVisible = await preloader.isVisible().catch(() => false);
  if (stillVisible) {
    const errText = errors.length > 0 ? `\nCaptured errors:\n${errors.join("\n")}` : "";
    throw new Error(`Preloader did not dissolve within 12 seconds.${errText}`);
  }
}

async function captureScreenshot(page, fileName) {
  const buffer = await page.screenshot();
  fs.writeFileSync(path.join(SCREENSHOT_DIR, fileName), buffer);
}

async function scrollToRatio(page, ratio) {
  await page.evaluate((r) => {
    const maxY = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    window.scrollTo({ top: Math.round(maxY * r), behavior: "instant" });
  }, ratio);
  await page.waitForTimeout(320);
}

async function assertHeadingClearsHud(page, sectionId) {
  const result = await page.evaluate((id) => {
    const hud = document.querySelector("header");
    const heading = document.querySelector(`#${id} h2`);
    if (!hud || !heading) return { ok: false, reason: `Missing hud or #${id} h2` };
    const hudRect = hud.getBoundingClientRect();
    const hRect = heading.getBoundingClientRect();
    return {
      ok: hRect.top >= hudRect.bottom - 1,
      hudBottom: Math.round(hudRect.bottom),
      headingTop: Math.round(hRect.top),
    };
  }, sectionId);

  if (!result.ok) {
    throw new Error(
      `HUD overlap check failed for #${sectionId}: ${JSON.stringify(result)}`
    );
  }
}

async function waitForActiveChapter(page, expectedNavLabel, expectedWaypoint) {
  await page.waitForFunction(
    ({ navLabel, waypoint }) => {
      const nav = document.querySelector(
        '[aria-label="Primary sections"] [aria-current="location"]'
      )?.textContent;
      const way = document.querySelector(
        '[aria-label="Chapter waypoints"] [aria-current="step"]'
      )?.textContent;
      return nav === navLabel && way === waypoint;
    },
    { navLabel: expectedNavLabel, waypoint: expectedWaypoint },
    { timeout: 5000 }
  );
  await page.waitForTimeout(200);
}

async function run() {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  const executablePath = resolveBrowserExecutable();

  const nextBin = path.resolve(process.cwd(), "node_modules/next/dist/bin/next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    stdio: ["ignore", "pipe", "pipe"],
    env: { ...process.env, NODE_ENV: "production" },
  });

  let serverLogs = "";
  server.stdout?.on("data", (chunk) => {
    serverLogs += chunk.toString();
  });
  server.stderr?.on("data", (chunk) => {
    serverLogs += chunk.toString();
  });

  let browser;
  try {
    await waitForServerReady(`${BASE_URL}/`);

    browser = await chromium.launch({
      executablePath,
      headless: true,
      args: [
        "--use-gl=angle",
        "--use-angle=swiftshader",
        "--enable-webgl",
        "--ignore-gpu-blocklist",
        "--no-sandbox",
      ],
    });

    // 1. Desktop (1440x900) Full Exhibition Audit
    const desktopContext = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await desktopContext.newPage();
    const desktopErrors = attachErrorCollectors(page);

    const homeRes = await page.goto(`${BASE_URL}/`, {
      waitUntil: "networkidle",
    });
    if (!homeRes || !homeRes.ok()) {
      throw new Error(`GET / returned ${homeRes?.status() ?? "null"}`);
    }

    await waitForPreloaderDissolve(page, desktopErrors);
    await page.waitForTimeout(350);

    // Confirm WebGL canvas rendered cleanly
    const canvasBox = await page.locator("canvas").first().boundingBox();
    if (!canvasBox || canvasBox.width < 400 || canvasBox.height < 400) {
      throw new Error("Main WebGL <canvas> missing or zero-sized");
    }

    await captureScreenshot(page, "hero.png");

    // Verify Frost <-> Obsidian synchronized DOM + WebGL theme transition
    await page
      .getByRole("button", { name: /Switch to Obsidian dark theme/i })
      .click();
    const darkThemeAttr = await page.evaluate(
      () => document.documentElement.dataset.theme
    );
    if (darkThemeAttr !== "dark") {
      throw new Error(`Expected data-theme="dark", got "${darkThemeAttr}"`);
    }
    await page.locator('[data-webgl-theme="dark"]').waitFor({
      state: "attached",
      timeout: 8000,
    });
    await page.waitForTimeout(250);
    await captureScreenshot(page, "obsidian.png");

    await page
      .getByRole("button", { name: /Switch to Frost mist theme/i })
      .click();
    await page.locator('[data-webgl-theme="light"]').waitFor({
      state: "attached",
      timeout: 8000,
    });

    // Sweep scroll through entire exhibition so all lazy images decode
    for (const ratio of [0, 0.16, 0.28, 0.42, 0.56, 0.72, 0.86, 1.0]) {
      await scrollToRatio(page, ratio);
    }

    // Confirm zero broken images across the entire homepage
    const brokenImages = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => !img.complete || img.naturalWidth === 0)
        .map((img) => img.getAttribute("src") || img.alt || "unknown");
    });
    if (brokenImages.length > 0) {
      throw new Error(`Broken images detected on /: ${brokenImages.join(", ")}`);
    }

    // Check top navigation jump + HUD clearance on #works
    await page
      .locator('nav[aria-label="Primary sections"] button')
      .nth(0)
      .click();
    await page.waitForFunction(
      () => {
        const el = document.getElementById("works");
        return el ? Math.abs(el.getBoundingClientRect().top - 64) < 12 : false;
      },
      undefined,
      { timeout: 6000 }
    );
    await page.waitForTimeout(350);
    await assertHeadingClearsHud(page, "works");

    // Frame first live showcase card cleanly & capture works.png (leave 80px clearance from bottom HUD)
    await page.evaluate(() => {
      const card = document.getElementById("work-waygo");
      if (card) {
        const y = card.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
      }
    });
    await waitForActiveChapter(page, "Works", "02");
    await page.waitForTimeout(300);
    await captureScreenshot(page, "works.png");

    // Test interactive 3D artifact focus drawer open + Escape close
    await page.getByRole("button", { name: /Focus 3D & Dossier/i }).first().click();
    const drawer = page.getByRole("dialog");
    await drawer.waitFor({ state: "visible", timeout: 3000 });
    await page.keyboard.press("Escape");
    await drawer.waitFor({ state: "detached", timeout: 3000 });

    // Check Architecture HUD clearance
    await page
      .locator('nav[aria-label="Primary sections"] button')
      .nth(1)
      .click();
    await page.waitForFunction(
      () => {
        const el = document.getElementById("architecture");
        return el ? Math.abs(el.getBoundingClientRect().top - 64) < 12 : false;
      },
      undefined,
      { timeout: 6000 }
    );
    await assertHeadingClearsHud(page, "architecture");

    // Jump to Credentials chapter, verify HUD clearance, category filter, and lightbox modal
    await page
      .locator('nav[aria-label="Primary sections"] button')
      .nth(2)
      .click();
    await page.waitForFunction(
      () => {
        const el = document.getElementById("credentials");
        return el ? Math.abs(el.getBoundingClientRect().top - 64) < 12 : false;
      },
      undefined,
      { timeout: 6000 }
    );
    await page.waitForTimeout(300);
    await assertHeadingClearsHud(page, "credentials");
    await waitForActiveChapter(page, "Credentials", "04");
    await page.waitForTimeout(220);
    await captureScreenshot(page, "credentials.png");

    await page
      .locator("#credentials")
      .getByRole("tab", { name: /IBM SkillsBuild/i })
      .click();
    const ibmVerifyLinks = await page
      .locator('#credentials a[href*="credly.com"]')
      .count();
    if (ibmVerifyLinks !== 3) {
      throw new Error(`Expected 3 Credly links after IBM filter, got ${ibmVerifyLinks}`);
    }
    await page
      .locator("#credentials")
      .getByRole("tab", { name: /All \(9\)/i })
      .click();

    await page
      .locator("#credentials")
      .getByRole("button", { name: /Inspect HackerRank SQL/i })
      .first()
      .click();
    const lightbox = page.getByRole("dialog");
    await lightbox.waitFor({ state: "visible", timeout: 3000 });
    await page.keyboard.press("Escape");
    await lightbox.waitFor({ state: "detached", timeout: 3000 });

    // Jump to Piano Harmonics (05/06), check HUD clearance, play 4-note arpeggio & capture piano.png
    await page
      .locator('nav[aria-label="Primary sections"] button')
      .nth(3)
      .click();
    await page.waitForFunction(
      () => {
        const el = document.getElementById("harmonics");
        return el ? Math.abs(el.getBoundingClientRect().top - 64) < 12 : false;
      },
      undefined,
      { timeout: 6000 }
    );
    await page.waitForTimeout(300);
    await assertHeadingClearsHud(page, "harmonics");
    await waitForActiveChapter(page, "Piano", "05");
    await page.getByRole("button", { name: /PLAY 4-NOTE ARPEGGIO/i }).click();
    await page.waitForTimeout(450);
    await captureScreenshot(page, "piano.png");

    // Verify sub-routes & live project screenshot rendering on /projects/waygo
    for (const route of ["/resume", "/projects/waygo"]) {
      const subRes = await page.goto(`${BASE_URL}${route}`, {
        waitUntil: "networkidle",
      });
      if (!subRes || !subRes.ok()) {
        throw new Error(`GET ${route} returned ${subRes?.status() ?? "null"}`);
      }
      const mainVisible = await page.locator("main").isVisible();
      if (!mainVisible) {
        throw new Error(`<main> not visible on ${route}`);
      }
    }

    await desktopContext.close();

    // 2. Mobile (390x844) Responsive & Overflow Audit
    const mobileContext = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const mobilePage = await mobileContext.newPage();
    const mobileErrors = attachErrorCollectors(mobilePage);

    const mobileRes = await mobilePage.goto(`${BASE_URL}/`, {
      waitUntil: "networkidle",
    });
    if (!mobileRes || !mobileRes.ok()) {
      throw new Error(`Mobile GET / returned ${mobileRes?.status() ?? "null"}`);
    }
    await waitForPreloaderDissolve(mobilePage, mobileErrors);
    await mobilePage.waitForTimeout(350);

    const overflow = await mobilePage.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    if (overflow.scrollWidth > overflow.innerWidth + 1) {
      throw new Error(
        `Mobile horizontal overflow detected: scrollWidth=${overflow.scrollWidth} > innerWidth=${overflow.innerWidth}`
      );
    }

    await captureScreenshot(mobilePage, "mobile.png");
    await mobileContext.close();

    const allErrors = [...desktopErrors, ...mobileErrors];
    if (allErrors.length > 0) {
      throw new Error(`Runtime/WebGL errors captured:\n${allErrors.join("\n")}`);
    }

    console.log(
      "VERIFY PASS: desktop (1440x900), mobile (390x844), zero HUD overlap, live screenshots, credentials lightbox, drawer, theme toggle, piano visualizer, /resume, /projects/waygo — 0 errors."
    );
  } catch (err) {
    console.error("VERIFY FAILED:", err);
    if (serverLogs) {
      console.error("--- SERVER LOGS ---\n", serverLogs);
    }
    process.exitCode = 1;
  } finally {
    if (browser) {
      await browser.close();
    }
    server.kill("SIGTERM");
  }
}

void run();
