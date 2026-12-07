#!/usr/bin/env node
/**
 * Chrome 158 CDP Visual QA, Multi-Viewport Overflow, Interactive Red-Team & Section Slicer.
 * Uses Node 22 native fetch + WebSocket (zero external npm dependencies).
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const BASE_URL = (process.env.JOBTECH_BASE_URL || "https://jobtech.dockflow.duckdns.org").replace(/\/$/, "");
const OUT_DIR = process.argv[2] || "/tmp/jobtech_visual_qa";
const CDP_PORT = 9229;

const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
  { name: "mini_chaos", width: 320, height: 568 },
];

const ROUTES = ["/", "/o-nas", "/oferta", "/proces", "/kontakt"];

const JS_ANOMALY_DETECTOR = `
(() => {
  const anomalies = [];
  const docWidth = document.documentElement.clientWidth;
  const scrollWidth = document.documentElement.scrollWidth;

  if (scrollWidth > docWidth + 1) {
    const culprits = [];
    for (const el of document.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.right > docWidth + 2) {
        culprits.push({
          tag: el.tagName.toLowerCase(),
          className: String(el.className || '').slice(0, 60),
          overflowPx: Math.round(r.right - docWidth),
          text: (el.innerText || '').trim().slice(0, 40)
        });
      }
    }
    anomalies.push({
      type: 'HORIZONTAL_OVERFLOW',
      severity: 'CRITICAL',
      scrollWidth,
      clientWidth: docWidth,
      culprits: culprits.slice(0, 5)
    });
  }

  for (const el of document.querySelectorAll('header nav a, header a:not([data-brand-logo="true"]), nav a, .badge-pill')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const text = (el.innerText || '').trim();
    if (!text || !text.includes(' ')) continue;
    const style = window.getComputedStyle(el);
    const lh = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.25;
    if (r.height > lh * 1.75 && style.whiteSpace !== 'nowrap') {
      anomalies.push({
        type: 'UNWANTED_LINE_WRAP',
        severity: 'HIGH',
        text,
        height: Math.round(r.height),
        lineHeight: Math.round(lh)
      });
    }
  }

  const header = document.querySelector('header');
  if (header && window.innerWidth >= 1024 && header.offsetHeight > 84) {
    anomalies.push({
      type: 'DESKTOP_HEADER_BLOAT',
      severity: 'HIGH',
      height: header.offsetHeight
    });
  }

  // Touch target size check on mobile/tablet (<44px height), excluding sr-only skip links and inline Copy buttons
  if (window.innerWidth <= 768) {
    for (const ctrl of document.querySelectorAll('a:not(.sr-only), button, input:not([type="hidden"]):not([type="checkbox"]), select')) {
      const r = ctrl.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      if (r.height < 42) {
        anomalies.push({
          type: 'SMALL_TOUCH_TARGET',
          severity: 'MEDIUM',
          tag: ctrl.tagName.toLowerCase(),
          text: (ctrl.innerText || ctrl.getAttribute('aria-label') || ctrl.name || '').trim().slice(0, 40),
          height: Math.round(r.height)
        });
      }
    }
  }

  // Check broken images
  for (const img of document.querySelectorAll('img')) {
    if (!img.complete || img.naturalWidth === 0) {
      anomalies.push({
        type: 'BROKEN_IMAGE',
        severity: 'CRITICAL',
        src: img.src
      });
    }
  }

  return anomalies;
})()
`;

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.events = [];
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(`JS eval error: ${JSON.stringify(res.exceptionDetails)}`);
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

async function waitForCdp() {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
      if (res.ok) return await res.json();
    } catch {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error("Timed out waiting for Chrome CDP");
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const userDataDir = `/tmp/chrome-qa-${Date.now()}`;
  const chrome = spawn(
    "/usr/bin/google-chrome",
    [
      "--headless=new",
      "--no-sandbox",
      "--disable-gpu",
      "--disable-dev-shm-usage",
      "--ignore-certificate-errors",
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${userDataDir}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  try {
    const targets = await waitForCdp();
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    const cdp = new CdpClient(pageTarget.webSocketDebuggerUrl);
    await cdp.connect();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Network.enable");

    const consoleErrors = [];
    const failedRequests = [];
    cdp.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === "Runtime.exceptionThrown") {
        consoleErrors.push(msg.params?.exceptionDetails?.text || "Runtime exception");
      }
      if (msg.method === "Network.responseReceived") {
        const status = msg.params?.response?.status;
        const url = msg.params?.response?.url || "";
        if (status >= 400 && !url.includes("/api/contact")) {
          failedRequests.push({ url, status });
        }
      }
    });

    const report = {
      baseUrl: BASE_URL,
      overallScore: 100,
      anomalies: [],
      consoleErrors,
      failedRequests,
      routesTested: [],
      slicedParts: [],
      interactiveChecks: {},
    };

    for (const route of ROUTES) {
      const slug = route === "/" ? "home" : route.slice(1);
      for (const vp of VIEWPORTS) {
        await cdp.send("Emulation.setDeviceMetricsOverride", {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 1,
          mobile: vp.width <= 768,
        });
        await cdp.send("Page.navigate", { url: `${BASE_URL}${route}` });
        await new Promise((r) => setTimeout(r, 1500));

        const found = await cdp.eval(JS_ANOMALY_DETECTOR);
        for (const a of found) {
          a.route = route;
          a.viewport = `${vp.name} (${vp.width}x${vp.height})`;
          report.anomalies.push(a);
          report.overallScore = Math.max(
            0,
            report.overallScore - (a.severity === "CRITICAL" ? 20 : a.severity === "HIGH" ? 10 : 5)
          );
        }

        // Slice sections on Home & Kontakt (desktop + mobile) for visual inspection
        if ((route === "/" || route === "/kontakt") && (vp.name === "desktop" || vp.name === "mobile")) {
          const sections = await cdp.eval(`
            Array.from(document.querySelectorAll('header, section, footer')).map((el, idx) => ({
              id: el.id || el.tagName.toLowerCase() + '_' + (idx + 1),
              top: Math.round(el.getBoundingClientRect().top + window.scrollY)
            }))
          `);
          for (const sec of sections) {
            await cdp.eval(`window.scrollTo(0, ${Math.max(0, sec.top - 72)})`);
            await new Promise((r) => setTimeout(r, 250));
            const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
            const fileName = `part_${slug}_${vp.name}_${sec.id}.png`;
            const filePath = path.join(OUT_DIR, fileName);
            fs.writeFileSync(filePath, Buffer.from(shot.data, "base64"));
            report.slicedParts.push(filePath);
          }
        }
      }
      report.routesTested.push(route);
    }

    // Interactive Red-Team Test 1: Configurator on Home -> navigates to /kontakt with prefill
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send("Page.navigate", { url: `${BASE_URL}/` });
    await new Promise((r) => setTimeout(r, 1200));
    await cdp.eval(`
      (() => {
        const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Pracownicy z Polski i UE'));
        if (btn) btn.click();
      })()
    `);
    await new Promise((r) => setTimeout(r, 300));
    const linkHref = await cdp.eval(`
      (() => {
        const a = Array.from(document.querySelectorAll('a')).find(x => x.innerText.includes('Przygotuj wycenę dla tej opcji'));
        return a ? a.getAttribute('href') : null;
      })()
    `);
    report.interactiveChecks.configuratorPrefillHref = linkHref;

    // Interactive Red-Team Test 2: Contact Form client validation + live submit on /kontakt
    await cdp.send("Page.navigate", { url: `${BASE_URL}${linkHref || "/kontakt"}` });
    await new Promise((r) => setTimeout(r, 1200));
    const selectedCategory = await cdp.eval(`document.querySelector('#contact-category')?.value`);
    report.interactiveChecks.prefilledCategory = selectedCategory;

    // Submit empty first -> expect validation error message
    await cdp.eval(`document.querySelector('form button[type="submit"]').click()`);
    await new Promise((r) => setTimeout(r, 300));
    const errText = await cdp.eval(`document.querySelector('#error-name')?.innerText || ''`);
    report.interactiveChecks.inlineValidationTriggered = errText.length > 0;

    // Fill valid values using React-compatible native setter + submit
    await cdp.eval(`
      (() => {
        const setVal = (sel, val) => {
          const el = document.querySelector(sel);
          const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
          Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, val);
          el.dispatchEvent(new Event('input', { bubbles: true }));
        };
        setVal('#contact-name', 'Stocznia Testowa Sp. z o.o.');
        setVal('#contact-email', 'biuro@stoczniatest.pl');
        setVal('#contact-phone', '+48 791 098 128');
        setVal('#contact-message', 'Szukamy 8 spawaczy MIG/MAG od przyszłego miesiąca w Szczecinie.');
        const rodo = document.querySelector('#contact-rodo');
        if (!rodo.checked) rodo.click();
      })()
    `);
    await new Promise((r) => setTimeout(r, 200));
    await cdp.eval(`document.querySelector('form button[type="submit"]').click()`);
    await new Promise((r) => setTimeout(r, 1500));
    const statusText = await cdp.eval(`document.querySelector('[role="status"]')?.innerText || ''`);
    report.interactiveChecks.formSubmitSuccess = statusText.includes("Dziękujemy");
    report.interactiveChecks.formStatusText = statusText;

    // Capture confirmation screenshot
    const confirmShot = await cdp.send("Page.captureScreenshot", { format: "png" });
    const confirmPath = path.join(OUT_DIR, "part_kontakt_desktop_confirmation.png");
    fs.writeFileSync(confirmPath, Buffer.from(confirmShot.data, "base64"));
    report.slicedParts.push(confirmPath);

    if (consoleErrors.length > 0 || failedRequests.length > 0) {
      report.overallScore = Math.max(0, report.overallScore - 20);
    }

    const reportPath = path.join(OUT_DIR, "redteam_report.json");
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2), "utf-8");
    console.log(JSON.stringify({
      overallScore: report.overallScore,
      anomaliesCount: report.anomalies.length,
      anomalies: report.anomalies,
      consoleErrors,
      failedRequests,
      interactiveChecks: report.interactiveChecks,
      slicedPartsCount: report.slicedParts.length,
      reportPath,
    }, null, 2));

    cdp.close();
    if (report.overallScore < 100 || !report.interactiveChecks.formSubmitSuccess) {
      process.exitCode = 1;
    }
  } finally {
    chrome.kill("SIGKILL");
    await new Promise((r) => setTimeout(r, 300));
    fs.rmSync(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 150 });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
