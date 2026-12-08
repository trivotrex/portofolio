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
  await page.waitForTimeout(420);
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

    // 1. Desktop (1440x900) Full Flow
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

    // Verify Frost <-> Obsidian synchronized DOM + WebGL theme transition on Hero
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

    // Scroll 0%, 25%, 50%, 75%, 100%
    for (const ratio of [0, 0.25, 0.5, 0.75, 1.0]) {
      await scrollToRatio(page, ratio);
    }

    // Frame Waygo station (~37.5%) & capture projects.png after Lenis + CameraRig converge
    await scrollToRatio(page, 0.375);
    await page.locator("header").getByText("03/05").waitFor({ state: "visible", timeout: 5000 });
    await page.waitForTimeout(1000);
    await page.getByRole("heading", { name: "Waygo" }).waitFor({ state: "visible" });
    await captureScreenshot(page, "projects.png");

    // Test interactive artifact drawer open + Escape close
    await page.getByRole("button", { name: /FOCUS & INSPECT/i }).first().click();
    const drawer = page.getByRole("dialog");
    await drawer.waitFor({ state: "visible", timeout: 3000 });
    await page.keyboard.press("Escape");
    await drawer.waitFor({ state: "detached", timeout: 3000 });

    // Jump to Beyond Code (04/05), wait for deterministic scroll arrival, play 4-note arpeggio & capture piano.png
    await page.locator('nav[aria-label="Chapter waypoints"] button').nth(3).click();
    await page.waitForFunction(
      () => {
        const el = document.getElementById("harmonics");
        return el ? Math.abs(el.getBoundingClientRect().top - 16) < 6 : false;
      },
      undefined,
      { timeout: 6000 }
    );
    await page.waitForTimeout(250);
    await page.getByRole("button", { name: /PLAY 4-NOTE ARPEGGIO/i }).click();
    await page.waitForTimeout(450);
    const pianoCardTop = await page.evaluate(
      () => document.querySelector("#harmonics > div")?.getBoundingClientRect().top ?? 999
    );
    if (pianoCardTop > 220) {
      throw new Error(`Beyond Code card not cleanly framed (cardTop=${pianoCardTop})`);
    }
    await captureScreenshot(page, "piano.png");

    // Verify sub-routes render cleanly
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
      "VERIFY PASS: desktop (1440x900), mobile (390x844), scroll spline, drawer, theme toggle, piano visualizer, /resume, /projects/waygo — 0 errors."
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
