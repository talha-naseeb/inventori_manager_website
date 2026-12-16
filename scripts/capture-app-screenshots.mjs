import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { _electron as electron } from "playwright-core";

const APP_ROOT = "/Users/talhajutt/Desktop/Personal /inventoriMan";
const OUT_DIR = "/Users/talhajutt/Desktop/inventori_manager_website/public/screenshots";

fs.mkdirSync(OUT_DIR, { recursive: true });
const tmpUserData = fs.mkdtempSync(path.join(os.tmpdir(), "inventoriman-site-shots-"));

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function isPortUp(url) {
  try {
    const res = await fetch(url);
    return res.ok;
  } catch {
    return false;
  }
}

let viteProc = null;
let electronApp = null;

try {
  const alreadyUp = await isPortUp("http://localhost:5173");
  if (!alreadyUp) {
    viteProc = spawn("npm", ["run", "dev", "--", "--port", "5173", "--strictPort"], {
      cwd: APP_ROOT,
      stdio: "ignore",
      detached: true,
    });
    await waitForHttp("http://localhost:5173", 25000);
  }

  const electronBin = path.join(APP_ROOT, "node_modules", ".bin", "electron");
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;

  electronApp = await electron.launch({
    executablePath: electronBin,
    args: [`--user-data-dir=${tmpUserData}`, APP_ROOT],
    env,
  });

  const page = await electronApp.firstWindow();
  await electronApp.evaluate(({ BrowserWindow }) => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      win.setSize(1440, 900);
      win.center();
    }
  });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForLoadState("networkidle");

  // Wait for login/enrollment screen
  await page.waitForSelector("form", { timeout: 15000 });

  // Check if owner enrollment is shown
  const enrollBtn = page.locator("button:has-text('Create secure owner')");
  if (await enrollBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
    await page.locator("input[placeholder='Business owner']").fill("Alex Rivera");
    const pinInputs = page.locator("input[type='password']");
    await pinInputs.nth(0).fill("2580");
    await pinInputs.nth(1).fill("2580");
    await enrollBtn.click();
  }

  // Wait for Dashboard to mount
  await page.waitForSelector("text=Dashboard Overview", { timeout: 15000 });

  // Switch currency to USD ($) and global store details in localStorage + seed rich global demo data
  await page.evaluate(async () => {
    const raw = localStorage.getItem("theme-storage");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed?.state?.businessDetails) {
          parsed.state.businessDetails.name = "Nordic & Co. Flagship";
          parsed.state.businessDetails.currency = "$";
          parsed.state.businessDetails.address = "240 Mercer Street, Suite 4B";
          parsed.state.businessDetails.website = "www.inventoriman.com";
          localStorage.setItem("theme-storage", JSON.stringify(parsed));
        }
      } catch {}
    }

    const api = window.electronAPI;
    // Set business mode to fashion so variants + brands + barcode labels are active
    await api.settings.setBusinessProfile({
      businessType: "general",
      customStockUnit: "pcs",
      businessMode: "fashion",
      customCapabilities: [],
    });

    // Seed products across multiple brands
    const seedProducts = [
      { name: "Merino Wool Overshirt", sku: "APP-101", brand: "Northline", category: "Outerwear", price: 145, wholesalePrice: 98, costPrice: 62, stock: 28, unit: "pcs", metersPerUnit: 1, description: "Heavyweight brushed merino wool overshirt.", image: null, trackStock: true },
      { name: "Selvedge Indigo Denim", sku: "APP-102", brand: "Northline", category: "Denim", price: 168, wholesalePrice: 115, costPrice: 74, stock: 19, unit: "pcs", metersPerUnit: 1, description: "14oz Japanese selvedge denim.", image: null, trackStock: true },
      { name: "Studio Wireless ANC Headphones", sku: "ELC-204", brand: "Aether", category: "Audio", price: 249, wholesalePrice: 185, costPrice: 132, stock: 14, unit: "pcs", metersPerUnit: 1, description: "Reference active noise cancelling over-ear.", image: null, trackStock: true },
      { name: "Mechanical Tactile Keyboard", sku: "ELC-209", brand: "Aether", category: "Accessories", price: 135, wholesalePrice: 95, costPrice: 64, stock: 22, unit: "pcs", metersPerUnit: 1, description: "CNC aluminum gasket-mounted keyboard.", image: null, trackStock: true },
      { name: "Artisan Pour-Over Kettle", sku: "HOM-301", brand: "Verve Goods", category: "Lifestyle", price: 89, wholesalePrice: 60, costPrice: 38, stock: 34, unit: "pcs", metersPerUnit: 1, description: "Precision gooseneck matte steel kettle.", image: null, trackStock: true },
      { name: "Single Origin Reserve Beans 1kg", sku: "GRO-402", brand: "Verve Goods", category: "Pantry", price: 36, wholesalePrice: 24, costPrice: 15, stock: 52, unit: "pcs", metersPerUnit: 1, description: "Washed Ethiopian high-altitude roast.", image: null, trackStock: true },
      { name: "Full-Grain Leather Weekender", sku: "ACC-501", brand: "Kanso", category: "Bags", price: 295, wholesalePrice: 210, costPrice: 145, stock: 9, unit: "pcs", metersPerUnit: 1, description: "Vegetable-tanned travel duffle.", image: null, trackStock: true },
      { name: "Minimalist Ceramic Tumbler", sku: "HOM-305", brand: "Kanso", category: "Lifestyle", price: 32, wholesalePrice: 21, costPrice: 12, stock: 45, unit: "pcs", metersPerUnit: 1, description: "Double-wall insulated ceramic cup.", image: null, trackStock: true },
    ];
    await api.products.bulkImport({ products: seedProducts });

    const products = await api.products.list({});
    const bySku = Object.fromEntries(products.map((p) => [p.sku, p]));

    // Seed customers
    const c1 = await api.customers.create({
      customer: { name: "Maya Lin", phone: "+1 415 890 3312", email: "maya.lin@example.com", address: "San Francisco, CA" },
    });
    const c2 = await api.customers.create({
      customer: { name: "Liam O'Connor", phone: "+44 20 7946 0921", email: "liam@studio-north.co.uk", address: "London, UK" },
    });

    // Open a shift
    await api.shifts.open({ openingCash: 250, notes: "Morning Counter Register #1" });

    // Create sample orders so Dashboard, Sales History & Reports look rich
    const ordersToCreate = [
      {
        customerId: c1,
        customerName: "Maya Lin",
        paymentMethod: "card",
        payments: [{ method: "card", amount: 394, reference: "VISA-4821" }],
        items: [
          { productId: bySku["APP-101"].id, quantity: 1, priceType: "retail" },
          { productId: bySku["ELC-204"].id, quantity: 1, priceType: "retail" },
        ],
      },
      {
        customerId: c2,
        customerName: "Liam O'Connor",
        paymentMethod: "mixed",
        payments: [
          { method: "cash", amount: 200, reference: "" },
          { method: "card", amount: 263, reference: "MC-1092" },
        ],
        items: [
          { productId: bySku["APP-102"].id, quantity: 1, priceType: "retail" },
          { productId: bySku["ACC-501"].id, quantity: 1, priceType: "retail" },
        ],
      },
      {
        customerId: null,
        customerName: "Walk-in Guest",
        paymentMethod: "cash",
        payments: [{ method: "cash", amount: 157, reference: "" }],
        items: [
          { productId: bySku["HOM-301"].id, quantity: 1, priceType: "retail" },
          { productId: bySku["GRO-402"].id, quantity: 1, priceType: "retail" },
          { productId: bySku["HOM-305"].id, quantity: 1, priceType: "retail" },
        ],
      },
      {
        customerId: c1,
        customerName: "Maya Lin",
        paymentMethod: "upi",
        payments: [{ method: "upi", amount: 270, reference: "TAP-991" }],
        items: [
          { productId: bySku["ELC-209"].id, quantity: 2, priceType: "retail" },
        ],
      },
    ];

    for (const o of ordersToCreate) {
      await api.orders.create({
        requestId: crypto.randomUUID(),
        orderId: crypto.randomUUID(),
        customerId: o.customerId,
        customerName: o.customerName,
        paymentMethod: o.paymentMethod,
        payments: o.payments,
        discountType: "fixed",
        discountValue: 0,
        taxEnabled: false,
        storeCreditUsed: 0,
        items: o.items,
        overridePin: null,
      });
    }
  });

  // Reload to hydrate updated currency & mode cleanly, then sign back in with owner PIN
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForSelector("text=Welcome back", { timeout: 10000 }).catch(() => {});
  await page.keyboard.type("2580");
  await page.keyboard.press("Enter");
  await page.waitForSelector("text=Dashboard Overview", { timeout: 15000 });
  await page.waitForTimeout(1000);

  // 1. Dashboard Light
  await page.screenshot({ path: path.join(OUT_DIR, "dashboard-light.png") });

  // Helper to toggle theme via header button
  const toggleTheme = async () => {
    const themeBtn = page.locator("button[aria-label='Toggle dark mode']").first();
    await themeBtn.click();
    await page.waitForTimeout(750);
  };

  // Switch to Dark Mode
  await toggleTheme();
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT_DIR, "dashboard-dark.png") });

  // 2. POS Dark (add two items to cart so checkout panel is populated!)
  await page.locator("aside button:has-text('POS')").click();
  await page.waitForSelector("text=Merino Wool Overshirt", { timeout: 10000 });
  await page.waitForTimeout(500);
  const closeOverlays = async () => {
    for (let i = 0; i < 3; i++) {
      const overlay = page.locator("div.fixed.inset-0").first();
      if (!(await overlay.isVisible().catch(() => false))) break;
      await page.keyboard.press("Escape").catch(() => {});
      await page.waitForTimeout(300);
      const closeBtn = page.locator("div.fixed.inset-0 button:has(svg.lucide-x)").first();
      if (await closeBtn.isVisible().catch(() => false)) await closeBtn.click().catch(() => {});
      await page.waitForTimeout(300);
    }
  };
  const addToCart = async (name) => {
    // the card's increment button is the last button inside the card holding the product title
    const card = page.locator(`h4[title="${name}"]`).first().locator("xpath=ancestor::div[contains(@class,'cursor-pointer')][1]");
    const plus = card.locator("button").last();
    await plus.click({ timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
    await closeOverlays();
  };
  await addToCart("Merino Wool Overshirt");
  await addToCart("Studio Wireless ANC Headphones");
  await addToCart("Full-Grain Leather Weekender");
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "pos-dark.png") });

  // 2b. Complete checkout to capture live Thermal Receipt Preview
  try {
    await page.locator("button:has-text('PROCEED TO CHECKOUT')").first().click({ timeout: 5000 });
    await page.waitForSelector("h2:has-text('Checkout')", { timeout: 5000 });
    await page.locator("button:has-text('Complete Order'), button:has-text('Complete Sale'), button:has-text('Pay Now'), button:has-text('Confirm Payment')").first().click({ timeout: 5000 });
    await page.waitForSelector("text=Payment Successful", { timeout: 8000 });
    await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(OUT_DIR, "receipt-dark.png") });
    await page.locator("button:has-text('Go Green')").first().click().catch(() => {});
    await page.waitForTimeout(400);
  } catch (e) {
    console.warn("receipt capture skipped:", e.message);
  }
  await closeOverlays();

  // Re-add 2 items so POS Light also shows an active cart
  await addToCart("Merino Wool Overshirt");
  await addToCart("Studio Wireless ANC Headphones");

  // 3. Phone Wi-Fi Scanner Modal on POS (Dark)
  try {
    await page.locator("button[aria-label='Scan Barcode or QR Code']").first().click({ timeout: 5000 });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: path.join(OUT_DIR, "scanner-dark.png") });
  } catch (e) {
    console.warn("scanner capture skipped:", e.message);
  }
  await closeOverlays();

  // 4. POS Light
  await toggleTheme();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "pos-light.png") });

  // Back to Dark for remaining hero screens + capture Inventory Light as well
  // 5. Inventory Light
  await page.locator("aside button:has-text('Inventory')").click();
  await page.waitForSelector("text=Merino Wool Overshirt", { timeout: 10000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "inventory-light.png") });

  // 6. Inventory Dark
  await toggleTheme();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "inventory-dark.png") });

  // 7. Label Printer Modal (select checkboxes / print labels)
  try {
    await page.locator("button").filter({ hasText: /^Select All$|Select all/i }).first().click({ timeout: 5000 });
    await page.waitForTimeout(400);
    await page.locator("button").filter({ hasText: /Print \d+ Labels/ }).first().click({ timeout: 5000 });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: path.join(OUT_DIR, "labels-dark.png") });
  } catch (e) {
    console.warn("labels capture skipped:", e.message);
  }
  await closeOverlays();

  // 8. Reports Dark
  await page.locator("aside button:has-text('Reports')").click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(OUT_DIR, "reports-dark.png") });

  // 9. Settings -> System Preferences (12 Business Modes Picker) Dark
  await page.locator("aside button:has-text('Settings')").click();
  await page.waitForTimeout(400);
  await page.locator("button:has-text('System Preferences')").click();
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(OUT_DIR, "modes-dark.png") });

  // 10. Settings -> Cloud Sync (with Custom Supabase credentials section expanded)
  await page.locator("button:has-text('Cloud Sync')").click();
  await page.waitForTimeout(600);
  const advBtn = page.locator("button:has-text('Custom Supabase Server')").first();
  if (await advBtn.isVisible().catch(() => false)) {
    await advBtn.click();
    await page.waitForTimeout(450);
  }
  await page.screenshot({ path: path.join(OUT_DIR, "cloud-sync-dark.png") });

  // Cloud Sync Light
  await toggleTheme();
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(OUT_DIR, "cloud-sync-light.png") });

  console.log("Captured screenshots:", fs.readdirSync(OUT_DIR));
} finally {
  if (electronApp) {
    await electronApp.close().catch(() => {});
  }
  if (viteProc && viteProc.pid) {
    try {
      process.kill(-viteProc.pid, "SIGTERM");
    } catch {
      viteProc.kill("SIGTERM");
    }
  }
  fs.rmSync(tmpUserData, { recursive: true, force: true });
}
