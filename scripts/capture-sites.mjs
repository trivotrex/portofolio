import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const OUTPUT_DIR = path.resolve(process.cwd(), "public/projects");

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

async function captureWaygo(page) {
  console.log("Capturing https://gowaygo.vercel.app ...");
  await page.goto("https://gowaygo.vercel.app", {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });
  await page.waitForTimeout(2500);

  const exploreBtn = page.getByRole("button", { name: /Explore globe/i });
  if (await exploreBtn.isVisible().catch(() => false)) {
    await exploreBtn.click();
    await page.waitForTimeout(4500);
  } else {
    await page.waitForTimeout(2500);
  }

  const buf = await page.screenshot({ type: "png" });
  const targetPath = path.join(OUTPUT_DIR, "waygo.png");
  fs.writeFileSync(targetPath, buf);
  console.log(`Saved ${targetPath} (${buf.length} bytes)`);
}

async function captureSkillForge(page) {
  console.log("Capturing https://www.skillforge.my.id ...");
  try {
    await page.goto("https://www.skillforge.my.id", {
      waitUntil: "networkidle",
      timeout: 20000,
    });
  } catch {
    // Allow hero fonts/content to settle if long-polling analytics stays open
  }
  await page.waitForTimeout(1600);

  const buf = await page.screenshot({ type: "png" });
  const targetPath = path.join(OUTPUT_DIR, "skillforge.png");
  fs.writeFileSync(targetPath, buf);
  console.log(`Saved ${targetPath} (${buf.length} bytes)`);
}

async function run() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const executablePath = resolveBrowserExecutable();

  const browser = await chromium.launch({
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

  try {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await context.newPage();

    await captureWaygo(page);
    await captureSkillForge(page);

    const unfoldlyPath = path.join(OUTPUT_DIR, "unfoldly.png");
    if (!fs.existsSync(unfoldlyPath) || fs.statSync(unfoldlyPath).size < 1000) {
      throw new Error("Expected crisp public/projects/unfoldly.png to exist");
    }

    await context.close();
  } finally {
    await browser.close();
  }
}

void run();
