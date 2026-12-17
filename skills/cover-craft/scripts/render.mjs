#!/usr/bin/env node
/**
 * Cover-Craft v2 · Portable Renderer (Playwright / Puppeteer / Zero-Dep Native Chrome CDP)
 * & 8-Point Forensic Visual QA Auditor.
 *
 * Works out-of-the-box with ZERO npm dependencies whenever Chrome / Edge / Brave / Chromium
 * is installed on macOS, Linux, or Windows (uses Node's built-in WebSocket + CDP).
 *
 * Usage:
 *   node render.mjs --input examples/demo-batch.json --out ./output --strict
 *   node render.mjs --input examples/demo-spec.json --out ./output --strict
 *   node render.mjs --input cover_16x9_1920x1080.html --out ./cover.png --format 16x9 --strict
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { FORMAT_SPECS, inferFormatKey } from '../engine/formats.mjs';
import { compileToDirectory } from './compile.mjs';

const require = createRequire(import.meta.url);

export function printRenderHelp() {
  console.log(`
cover-craft renderer & 8-point visual QA auditor

Usage:
  node render.mjs --input <file.html|batch.json|spec.json> [options]

Options:
  --input <path>    HTML file, batch.json manifest, or declarative spec.json (required)
  --out <path>      Output PNG file (single HTML) or output directory (batch/spec)
  --format <key>    16x9 | 4x3 | xhs | douyin | wechat (auto-detected from filename if omitted)
  --chrome <path>   Explicit Chrome/Chromium binary path (or set CHROME_PATH env var)
  --report <path>       Write JSON QA audit report to this path
  --video-title <text>  Draft video title for Title × Cover complementarity (anti-parrot) audit
  --strict              Exit with code 1 if any cover fails 9-point QA
  --timeout <ms>        Page navigation timeout in ms (default: 20000)
  --help                Show this help message
`.trim());
}

export function parseRenderArgs(argv) {
  const opts = {
    input: null,
    out: null,
    format: null,
    chrome:
      process.env.CHROME_PATH ||
      process.env.PUPPETEER_EXECUTABLE_PATH ||
      process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
      null,
    report: null,
    videoTitle: null,
    strict: false,
    timeout: 20000,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '--input' || a === '-i' || a === '--spec') opts.input = argv[++i];
    else if (a === '--out' || a === '-o') opts.out = argv[++i];
    else if (a === '--format' || a === '-f') opts.format = argv[++i];
    else if (a === '--chrome') opts.chrome = argv[++i];
    else if (a === '--report') opts.report = argv[++i];
    else if (a === '--video-title') opts.videoTitle = argv[++i];
    else if (a === '--timeout') opts.timeout = Number(argv[++i]) || 20000;
  }
  return opts;
}

export function detectSystemChrome(explicitPath) {
  if (explicitPath) {
    if (fs.existsSync(explicitPath)) return explicitPath;
    throw new Error(`Specified --chrome / CHROME_PATH not found: ${explicitPath}`);
  }
  const candidates = [];
  if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Chromium.app/Contents/MacOS/Chromium',
      '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary'
    );
  } else if (process.platform === 'linux') {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/google-chrome-stable',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser',
      '/snap/bin/chromium'
    );
  } else if (process.platform === 'win32') {
    const pf = process.env.PROGRAMFILES || 'C:\\Program Files';
    const pf86 = process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)';
    const local = process.env.LOCALAPPDATA || '';
    candidates.push(
      path.join(pf, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf86, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(local, 'Google', 'Chrome', 'Application', 'chrome.exe'),
      path.join(pf86, 'Microsoft', 'Edge', 'Application', 'msedge.exe'),
      path.join(pf, 'BraveSoftware', 'Brave-Browser', 'Application', 'brave.exe')
    );
  }
  for (const p of candidates) {
    if (p && fs.existsSync(p)) return p;
  }
  return null;
}

async function tryLoadModule(name) {
  try {
    return await import(name);
  } catch {
    const extraPaths = [
      process.cwd(),
      ...(process.env.NODE_PATH ? process.env.NODE_PATH.split(path.delimiter).filter(Boolean) : []),
    ];
    try {
      const resolved = require.resolve(name, { paths: extraPaths });
      return require(resolved);
    } catch {
      return null;
    }
  }
}

/**
 * Zero-dependency Native Chrome DevTools Protocol (CDP) driver using Node's built-in WebSocket.
 */
async function launchNativeCdpBrowser(chromeBin) {
  if (typeof WebSocket === 'undefined') {
    throw new Error('Global WebSocket not available (requires Node.js >= 21 or playwright/puppeteer-core).');
  }

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-craft-cdp-'));
  const args = [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${userDataDir}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-extensions',
    '--disable-sync',
    '--hide-scrollbars',
    '--mute-audio',
    '--allow-file-access-from-files',
    '--no-sandbox',
    '--disable-setuid-sandbox',
  ];

  const proc = spawn(chromeBin, args, { stdio: ['ignore', 'ignore', 'pipe'] });

  const wsEndpoint = await new Promise((resolve, reject) => {
    let stderrBuf = '';
    const timer = setTimeout(() => {
      reject(new Error(`Timed out waiting for Chrome CDP endpoint. stderr: ${stderrBuf.slice(0, 300)}`));
    }, 10000);

    proc.stderr.on('data', (chunk) => {
      stderrBuf += chunk.toString('utf8');
      const match = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s]+)/);
      if (match) {
        clearTimeout(timer);
        resolve(match[1]);
      }
    });
    proc.once('error', (err) => {
      clearTimeout(timer);
      reject(err);
    });
    proc.once('exit', (code) => {
      clearTimeout(timer);
      reject(new Error(`Chrome exited prematurely with code ${code}. stderr: ${stderrBuf.slice(0, 300)}`));
    });
  });

  const ws = new WebSocket(wsEndpoint);
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true });
    ws.addEventListener('error', (e) => reject(e.error || new Error('CDP WebSocket connection error')), { once: true });
  });

  let nextId = 1;
  const pending = new Map();
  const eventListeners = new Set();

  ws.addEventListener('message', (ev) => {
    const raw = typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString('utf8');
    const msg = JSON.parse(raw);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`CDP ${msg.error.message || JSON.stringify(msg.error)}`));
      else resolve(msg.result);
      return;
    }
    if (msg.method) {
      for (const listener of eventListeners) {
        listener(msg);
      }
    }
  });

  function send(method, params = {}, sessionId = undefined) {
    const id = nextId++;
    const payload = sessionId ? { id, method, params, sessionId } : { id, method, params };
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify(payload));
    });
  }

  function waitForEvent(method, sessionId, timeoutMs) {
    return new Promise((resolve) => {
      const timer = setTimeout(() => {
        eventListeners.delete(handler);
        resolve({ timedOut: true });
      }, timeoutMs);
      function handler(msg) {
        if (msg.method === method && (!sessionId || msg.sessionId === sessionId)) {
          clearTimeout(timer);
          eventListeners.delete(handler);
          resolve(msg.params || {});
        }
      }
      eventListeners.add(handler);
    });
  }

  return {
    driver: `native-cdp (${path.basename(chromeBin)})`,
    async renderAndAudit(htmlPath, outPath, spec, timeout) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      try {
        await send('Page.enable', {}, sessionId);
        await send(
          'Emulation.setDeviceMetricsOverride',
          { width: spec.width, height: spec.height, deviceScaleFactor: 1, mobile: false },
          sessionId
        );

        const loadPromise = waitForEvent('Page.loadEventFired', sessionId, Math.min(timeout, 8000));
        await send('Page.navigate', { url: pathToFileURL(htmlPath).href }, sessionId);
        await loadPromise;

        // Settle fonts, images, and runtime auto-fit
        await send(
          'Runtime.evaluate',
          {
            expression: `(${inPageSettleAndFit.toString()})()`,
            awaitPromise: true,
            returnByValue: true,
          },
          sessionId
        );

        // Run 8-point QA audit
        const evalRes = await send(
          'Runtime.evaluate',
          {
            expression: `(${runInPageAudit.toString()})(${JSON.stringify(spec)})`,
            returnByValue: true,
          },
          sessionId
        );
        const qa = evalRes?.result?.value;
        if (!qa) {
          throw new Error(`QA evaluation returned empty result: ${JSON.stringify(evalRes)}`);
        }

        const shot = await send(
          'Page.captureScreenshot',
          {
            format: 'png',
            clip: { x: 0, y: 0, width: spec.width, height: spec.height, scale: 1 },
          },
          sessionId
        );
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
        return qa;
      } finally {
        try {
          await send('Target.closeTarget', { targetId });
        } catch {
          // ignore cleanup race
        }
      }
    },
    async close() {
      try { ws.close(); } catch {}
      try { proc.kill('SIGTERM'); } catch {}
      await new Promise((r) => setTimeout(r, 80));
      try { if (!proc.killed) proc.kill('SIGKILL'); } catch {}
      try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    },
  };
}

export async function launchBrowser(explicitChrome) {
  const commonArgs = ['--no-sandbox', '--disable-setuid-sandbox', '--allow-file-access-from-files'];

  // 1. Try Playwright (bundled Chromium or explicit Chrome)
  for (const modName of ['playwright', 'playwright-core']) {
    const mod = await tryLoadModule(modName);
    const pw = mod?.chromium ? mod : mod?.default;
    if (pw?.chromium) {
      const execPath = explicitChrome || (modName === 'playwright-core' ? detectSystemChrome(null) : undefined);
      try {
        const browser = await pw.chromium.launch({
          headless: true,
          executablePath: execPath || undefined,
          args: commonArgs,
        });
        return {
          driver: modName,
          async renderAndAudit(htmlPath, outPath, spec, timeout) {
            const context = await browser.newContext({
              viewport: { width: spec.width, height: spec.height },
              deviceScaleFactor: 1,
            });
            const page = await context.newPage();
            try {
              await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'domcontentloaded', timeout });
              await page.evaluate(inPageSettleAndFit);
              const qa = await page.evaluate(runInPageAudit, spec);
              fs.mkdirSync(path.dirname(outPath), { recursive: true });
              await page.screenshot({ path: outPath, type: 'png' });
              return qa;
            } finally {
              await context.close();
            }
          },
          async close() {
            await browser.close();
          },
        };
      } catch {
        // fall through to next driver
      }
    }
  }

  // 2. Try Puppeteer / puppeteer-core
  for (const modName of ['puppeteer', 'puppeteer-core']) {
    const mod = await tryLoadModule(modName);
    const pup = mod?.launch ? mod : mod?.default;
    if (pup?.launch) {
      const execPath = explicitChrome || (modName === 'puppeteer-core' ? detectSystemChrome(null) : undefined);
      if (modName !== 'puppeteer-core' || execPath) {
        try {
          const launchOpts = { headless: true, pipe: true, args: commonArgs };
          if (execPath) launchOpts.executablePath = execPath;
          const browser = await pup.launch(launchOpts);
          return {
            driver: modName,
            async renderAndAudit(htmlPath, outPath, spec, timeout) {
              const page = await browser.newPage();
              try {
                await page.setViewport({ width: spec.width, height: spec.height, deviceScaleFactor: 1 });
                await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'domcontentloaded', timeout });
                await page.evaluate(inPageSettleAndFit);
                const qa = await page.evaluate(runInPageAudit, spec);
                fs.mkdirSync(path.dirname(outPath), { recursive: true });
                await page.screenshot({ path: outPath, type: 'png' });
                return qa;
              } finally {
                await page.close();
              }
            },
            async close() {
              await browser.close();
            },
          };
        } catch {
          // fall through to native CDP
        }
      }
    }
  }

  // 3. Zero-dependency Native Chrome CDP
  const sysChrome = detectSystemChrome(explicitChrome);
  if (sysChrome) {
    return launchNativeCdpBrowser(sysChrome);
  }

  throw new Error(
    'No browser found.\n' +
      'Either install Google Chrome / Chromium / Edge / Brave (zero npm packages needed!),\n' +
      'or install Playwright:\n' +
      '  npm install -D playwright && npx playwright install chromium'
  );
}

async function inPageSettleAndFit() {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  if (document.fonts && document.fonts.ready) {
    await Promise.race([document.fonts.ready, sleep(2800)]);
  }
  const imgs = [...document.querySelectorAll('img')];
  if (imgs.length > 0) {
    await Promise.race([
      Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise((res) => {
                img.onload = res;
                img.onerror = res;
              })
        )
      ),
      sleep(3000),
    ]);
  }
  if (typeof window.__ccRunFit === 'function') {
    window.__ccRunFit();
  }
  // Allow 1 layout frame after auto-fit adjustments
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

/**
 * 8-Point Forensic In-Page Visual QA Auditor:
 * 1. broken_image
 * 2. min_font & min_font_svg (>= 52 / 54 / 58px)
 * 3. safe_zone (BR duration badge & 4-side margins) & viewport_clip
 * 4. text_overflow (clipped overflow:hidden containers)
 * 5. text_overlap (accidental sibling text-on-text collision)
 * 6. low_contrast (WCAG luminance contrast against underlying card/canvas surfaces)
 * 7. copy_budget & sensitive_word guardrails
 * 8. font_mode telemetry (native-heavy vs synth-heavy)
 */
function runInPageAudit(spec) {
  const issues = [];
  const warnings = [];
  let minFontPx = Infinity;
  let minFontSample = '';
  let minContrast = Infinity;
  let minContrastSample = '';
  let totalCopyUnits = 0;

  const isDecor = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.getAttribute && cur.getAttribute('data-cover-decor') === 'true') return true;
      cur = cur.parentElement;
    }
    return false;
  };

  const getLayerGroup = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const layer = cur.getAttribute && cur.getAttribute('data-cover-layer');
      if (layer) return layer;
      cur = cur.parentElement;
    }
    return null;
  };

  const isVisible = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const cs = getComputedStyle(cur);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.01) return false;
      cur = cur.parentElement;
    }
    return Boolean(el && el.nodeType === 1);
  };

  const intersects = (r, zone) =>
    r.width > 1 && r.height > 1 && r.right > zone.x1 && r.left < zone.x2 && r.bottom > zone.y1 && r.top < zone.y2;

  const checkRect = (r, label) => {
    if (!r || r.width < 1 || r.height < 1) return;
    if (r.left < -3 || r.top < -3 || r.right > spec.width + 3 || r.bottom > spec.height + 3) {
      issues.push({
        type: 'viewport_clip',
        label,
        rect: { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) },
      });
    }
    if (spec.brExclusion && intersects(r, spec.brExclusion)) {
      issues.push({
        type: 'br_safe_zone',
        label,
        rect: { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) },
      });
    }
    if (spec.margins.left > 0 && r.left < spec.margins.left) {
      issues.push({ type: 'margin_left', label, got: Math.round(r.left), min: spec.margins.left });
    }
    if (spec.margins.right > 0 && spec.width - r.right < spec.margins.right) {
      issues.push({ type: 'margin_right', label, got: Math.round(spec.width - r.right), min: spec.margins.right });
    }
    if (spec.margins.top > 0 && r.top < spec.margins.top) {
      issues.push({ type: 'margin_top', label, got: Math.round(r.top), min: spec.margins.top });
    }
    if (spec.margins.bottom > 0 && spec.height - r.bottom < spec.margins.bottom) {
      issues.push({ type: 'margin_bottom', label, got: Math.round(spec.height - r.bottom), min: spec.margins.bottom });
    }
  };

  // --- Color & WCAG Contrast Helpers ---
  const parseRgbaStrings = (str) => {
    if (!str) return [];
    const out = [];
    const re = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*[,/]\s*([\d.]+))?\s*\)/g;
    let m;
    while ((m = re.exec(str)) !== null) {
      const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
      if (a > 0.15) out.push([Number(m[1]), Number(m[2]), Number(m[3]), a]);
    }
    return out;
  };

  const relLum = ([r, g, b]) => {
    const chan = (v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * chan(r) + 0.7152 * chan(g) + 0.0722 * chan(b);
  };

  const contrastRatio = (c1, c2) => {
    const l1 = relLum(c1);
    const l2 = relLum(c2);
    const hi = Math.max(l1, l2);
    const lo = Math.min(l1, l2);
    return (hi + 0.05) / (lo + 0.05);
  };

  const resolveBgCandidates = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const cs = getComputedStyle(cur);
      const bgImg = cs.backgroundImage;
      if (bgImg && bgImg !== 'none' && bgImg.includes('gradient')) {
        const stops = parseRgbaStrings(bgImg).filter((c) => c[3] >= 0.55);
        if (stops.length > 0) return stops;
      }
      const bgCol = parseRgbaStrings(cs.backgroundColor);
      if (bgCol.length > 0 && bgCol[0][3] >= 0.55) {
        return [bgCol[0]];
      }
      cur = cur.parentElement;
    }
    return [[16, 18, 24, 1]];
  };

  const countUnits = (txt) => {
    let u = 0;
    const cleaned = txt.replace(/[★☆⚡✕×✓✔▶●◆▲·/|—\-+!?？！，。:：()（）[\]]/g, ' ');
    // Count CJK characters
    for (const ch of cleaned) {
      if (ch.codePointAt(0) > 0x2e80) u += 1;
    }
    // Count contiguous ASCII/number tokens as ~1.1 units each
    const asciiTokens = cleaned.replace(/[^\x00-\x7F]+/g, ' ').trim().split(/\s+/).filter(Boolean);
    u += asciiTokens.length * 1.1;
    return u;
  };

  // 1. Broken images
  for (const img of document.querySelectorAll('img')) {
    if (isVisible(img) && img.naturalWidth === 0) {
      issues.push({ type: 'broken_image', label: img.getAttribute('src')?.slice(0, 60) || '<img>' });
    }
  }

  // 2. DOM text nodes: min font, safe zones, contrast, copy budget, and overlap boxes
  const textBoxes = [];
  const fullTextParts = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;

  while ((node = walker.nextNode())) {
    const txt = (node.nodeValue || '').trim();
    if (!txt) continue;
    const parent = node.parentElement;
    if (!parent || !isVisible(parent) || isDecor(parent)) continue;
    if (parent.closest('svg')) continue;

    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) continue;

    const cs = getComputedStyle(parent);
    const baseFont = parseFloat(cs.fontSize) || 0;
    let scaleY = 1;
    let cur = parent;
    while (cur && cur !== document.body) {
      const tr = getComputedStyle(cur).transform;
      if (tr && tr !== 'none' && tr.startsWith('matrix(')) {
        const vals = tr.slice(7, -1).split(',').map(Number);
        if (vals.length >= 4) {
          const sy = Math.hypot(vals[2], vals[3]);
          if (sy > 0) scaleY *= sy;
        }
      }
      cur = cur.parentElement;
    }

    const effFont = Math.round(baseFont * scaleY * 10) / 10;
    const shortTxt = txt.slice(0, 28);
    fullTextParts.push(txt);
    totalCopyUnits += countUnits(txt);

    if (effFont < minFontPx) {
      minFontPx = effFont;
      minFontSample = shortTxt;
    }
    if (effFont < spec.minFont - 0.5) {
      issues.push({ type: 'min_font', label: `"${shortTxt}"`, got: effFont, min: spec.minFont });
    }

    checkRect(rect, `text:"${shortTxt}"`);

    // Contrast check ( skip pure decorative punctuation tokens )
    if (/[A-Za-z0-9\u4e00-\u9fff]/.test(txt) && cs.webkitBackgroundClip !== 'text') {
      const fg = parseRgbaStrings(cs.color)[0];
      if (fg) {
        const bgStops = resolveBgCandidates(parent);
        // Also consider protective opaque text-shadow outline if present
        const shadowColors = parseRgbaStrings(cs.textShadow).filter((c) => c[3] >= 0.65);
        const candidates = [...bgStops, ...shadowColors];
        const ratios = candidates.map((bg) => contrastRatio(fg, bg));
        const ratio = Math.round((ratios.reduce((a, b) => a + b, 0) / ratios.length) * 100) / 100;
        const maxRatio = Math.round(Math.max(...ratios) * 100) / 100;
        const effectiveRatio = Math.max(ratio, maxRatio * 0.88);
        const roundedEff = Math.round(effectiveRatio * 100) / 100;

        if (roundedEff < minContrast) {
          minContrast = roundedEff;
          minContrastSample = shortTxt;
        }
        const floor = effFont >= 92 ? 2.45 : 2.95;
        if (roundedEff < floor) {
          issues.push({ type: 'low_contrast', label: `"${shortTxt}"`, ratio: roundedEff, min: floor });
        }
      }
    }

    textBoxes.push({
      el: parent,
      layer: getLayerGroup(parent),
      label: shortTxt,
      rect,
    });
  }

  // 3. SVG <text> nodes
  for (const svgText of document.querySelectorAll('svg text')) {
    const txt = (svgText.textContent || '').trim();
    if (!txt || !isVisible(svgText) || isDecor(svgText)) continue;
    const cs = getComputedStyle(svgText);
    const baseFont = parseFloat(cs.fontSize) || parseFloat(svgText.getAttribute('font-size')) || 0;
    const ctm = typeof svgText.getScreenCTM === 'function' ? svgText.getScreenCTM() : null;
    const scale = ctm ? Math.hypot(ctm.c, ctm.d) : 1;
    const effFont = Math.round(baseFont * scale * 10) / 10;
    const shortTxt = txt.slice(0, 28);
    totalCopyUnits += countUnits(txt);

    if (effFont < minFontPx) {
      minFontPx = effFont;
      minFontSample = `svg:${shortTxt}`;
    }
    if (effFont < spec.minFont - 0.5) {
      issues.push({ type: 'min_font_svg', label: `svg:"${shortTxt}"`, got: effFont, min: spec.minFont });
    }
    checkRect(svgText.getBoundingClientRect(), `svg:"${shortTxt}"`);
  }

  // 4. Semantic foreground blocks
  for (const block of document.querySelectorAll('[data-cover-block="true"]')) {
    if (!isVisible(block) || isDecor(block)) continue;
    const tag = block.getAttribute('data-cover-name') || block.className || block.tagName;
    checkRect(block.getBoundingClientRect(), `block:${String(tag).slice(0, 32)}`);
  }

  // 5. Text overflow inside genuinely clipping containers
  for (const el of document.querySelectorAll('[data-cover-block="true"], [data-autofit]')) {
    if (!isVisible(el) || isDecor(el)) continue;
    const cs = getComputedStyle(el);
    const clipsX = cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflow === 'hidden' || cs.overflow === 'clip';
    if (clipsX && el.clientWidth > 0) {
      const fsPx = parseFloat(cs.fontSize) || 54;
      const punctSlack = Math.max(10, Math.round(fsPx * 0.26));
      if (el.scrollWidth > el.clientWidth + punctSlack) {
        issues.push({
          type: 'text_overflow',
          label: (el.textContent || '').trim().slice(0, 24),
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
        });
      }
    }
  }

  // 6. Pairwise text-on-text collision check
  for (let i = 0; i < textBoxes.length; i++) {
    for (let j = i + 1; j < textBoxes.length; j++) {
      const a = textBoxes[i];
      const b = textBoxes[j];
      if (a.el === b.el || a.el.contains(b.el) || b.el.contains(a.el)) continue;
      if (a.layer && b.layer && a.layer !== b.layer) continue;

      const ix1 = Math.max(a.rect.left, b.rect.left);
      const iy1 = Math.max(a.rect.top, b.rect.top);
      const ix2 = Math.min(a.rect.right, b.rect.right);
      const iy2 = Math.min(a.rect.bottom, b.rect.bottom);
      const iw = ix2 - ix1;
      const ih = iy2 - iy1;
      if (iw > 6 && ih > 8) {
        const interArea = iw * ih;
        const minArea = Math.min(a.rect.width * a.rect.height, b.rect.width * b.rect.height);
        if (minArea > 0 && interArea / minArea > 0.18) {
          issues.push({
            type: 'text_overlap',
            label: `"${a.label}" × "${b.label}"`,
            overlapPct: Math.round((interArea / minArea) * 100),
          });
        }
      }
    }
  }

  // 7. Sensitive / throttled trigger words & copy budget telemetry
  const joinedText = fullTextParts.join(' ');
  const bannedMatch = joinedText.match(/杀死|暴死|弄死|必死|血洗|处决/);
  if (bannedMatch) {
    issues.push({
      type: 'sensitive_word',
      label: `"${bannedMatch[0]}" (risk of platform feed throttling; prefer 淘汰/被替/终结/碾压)`,
    });
  }

  const roundedUnits = Math.round(totalCopyUnits * 10) / 10;
  const maxUnits = spec.maxCopyUnits || 28;
  if (roundedUnits > maxUnits + 12) {
    issues.push({ type: 'copy_budget_exceeded', got: roundedUnits, max: maxUnits + 12 });
  } else if (roundedUnits > maxUnits) {
    warnings.push({ type: 'copy_heavy', got: roundedUnits, recommendedMax: maxUnits });
  }

  // 8. Font rendering telemetry & psychological angle metadata
  const fontMode = document.documentElement.classList.contains('cc-synth-heavy') ? 'local-synth-900' : 'native-900';
  const angle = document.documentElement.getAttribute('data-angle') || spec.angle || '';

  // 9. First-Principles Title × Cover Synergy Audit (Information-Gap / Anti-Parrot Check)
  const vTitle = (spec.videoTitle || document.documentElement.getAttribute('data-video-title') || '').trim();
  let titleOverlapPct = null;
  let titleSynergyPct = null;

  const extractGrams = (str) => {
    const lower = String(str || '').toLowerCase();
    const grams = new Set();
    // Contiguous CJK 2-grams
    const cjkRuns = lower.match(/[\u4e00-\u9fff]{2,}/g) || [];
    for (const run of cjkRuns) {
      for (let i = 0; i < run.length - 1; i++) {
        grams.add(run.slice(i, i + 2));
      }
    }
    // Alphanumeric tokens >= 2 chars
    const words = lower.match(/[a-z0-9%★+]{2,}/g) || [];
    for (const w of words) {
      grams.add(w);
    }
    return grams;
  };

  const longestSharedCjk = (a, b) => {
    const ca = String(a || '').replace(/[^\u4e00-\u9fff]/g, '');
    const cb = String(b || '').replace(/[^\u4e00-\u9fff]/g, '');
    let best = 0;
    for (let i = 0; i < ca.length; i++) {
      for (let len = best + 1; i + len <= ca.length; len++) {
        if (cb.includes(ca.slice(i, i + len))) best = len;
        else break;
      }
    }
    return best;
  };

  if (vTitle) {
    const coverGrams = extractGrams(joinedText);
    const titleGrams = extractGrams(vTitle);
    if (coverGrams.size > 0 && titleGrams.size > 0) {
      let hit = 0;
      for (const g of coverGrams) {
        if (titleGrams.has(g)) hit++;
      }
      const ratio = hit / coverGrams.size;
      titleOverlapPct = Math.round(ratio * 100);
      titleSynergyPct = Math.max(0, 100 - titleOverlapPct);
      const sharedRun = longestSharedCjk(joinedText, vTitle);

      if (ratio >= 0.78 || (ratio >= 0.65 && sharedRun >= 8)) {
        issues.push({
          type: 'title_parrot',
          overlapPct: titleOverlapPct,
          sharedCjkRun: sharedRun,
          label: `Cover repeats ${titleOverlapPct}% of videoTitle — zero curiosity gap! Split into Visual Paradox (Cover) + Context (Title).`,
        });
      } else if (ratio >= 0.52 || sharedRun >= 7) {
        warnings.push({
          type: 'title_parrot',
          overlapPct: titleOverlapPct,
          sharedCjkRun: sharedRun,
          hint: 'High lexical overlap with videoTitle; differentiate cover hook to widen the curiosity gap.',
        });
      }
    }
  }

  return {
    pass: issues.length === 0,
    minFontPx: Number.isFinite(minFontPx) ? minFontPx : null,
    minFontSample,
    minFontFloor: spec.minFont,
    minContrast: Number.isFinite(minContrast) ? minContrast : null,
    minContrastSample,
    copyUnits: roundedUnits,
    titleOverlapPct,
    titleSynergyPct,
    angle,
    coverText: joinedText.slice(0, 140),
    fontMode,
    issueCount: issues.length,
    issues,
    warnings,
  };
}

export function loadRenderTasks(opts) {
  const inputPath = path.resolve(opts.input);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input not found: ${inputPath}`);
  }

  if (inputPath.toLowerCase().endsWith('.json')) {
    const raw = JSON.parse(fs.readFileSync(inputPath, 'utf8'));

    // Auto-compile if user passed a declarative spec.json instead of a batch.json
    const isSpecJson = !Array.isArray(raw) && !raw.items && !raw.covers && (raw.slots || raw.variants || raw.skeleton || raw.skeletons || raw.skin || raw.skins);
    if (isSpecJson) {
      const outDir = opts.out ? path.resolve(opts.out) : path.join(path.dirname(inputPath), 'covers-out');
      const compiled = compileToDirectory(raw, { out: outDir }, path.dirname(inputPath));
      return loadRenderTasks({ ...opts, input: compiled.manifestPath, out: outDir });
    }

    const list = Array.isArray(raw) ? raw : raw.items || raw.covers || [];
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error(`Batch JSON contains no items: ${inputPath}`);
    }
    const baseDir = path.dirname(inputPath);
    const outOverride = opts.out ? path.resolve(opts.out) : null;

    return list.map((item) => {
      const html = path.resolve(baseDir, item.html);
      const format = inferFormatKey(item.html, item.format || opts.format);
      const baseSpec = FORMAT_SPECS[format];
      const spec = {
        ...baseSpec,
        width: item.width || baseSpec.width,
        height: item.height || baseSpec.height,
        videoTitle: opts.videoTitle || item.videoTitle || raw.videoTitle || '',
        angle: item.angle || '',
      };
      let out;
      if (outOverride) {
        const relOut = item.out ? path.basename(item.out) : path.basename(html).replace(/\.html?$/i, '.png');
        const subDir = item.variant ? item.variant : '';
        out = path.join(outOverride, subDir, relOut);
      } else {
        out = item.out ? path.resolve(baseDir, item.out) : html.replace(/\.html?$/i, '.png');
      }
      return { html, out, format, spec, variant: item.variant || null, label: item.label || null };
    });
  }

  const format = inferFormatKey(inputPath, opts.format);
  const spec = {
    ...FORMAT_SPECS[format],
    videoTitle: opts.videoTitle || '',
  };
  let out;
  if (opts.out) {
    const resolvedOut = path.resolve(opts.out);
    out = resolvedOut.toLowerCase().endsWith('.png')
      ? resolvedOut
      : path.join(resolvedOut, path.basename(inputPath).replace(/\.html?$/i, '.png'));
  } else {
    out = inputPath.replace(/\.html?$/i, '.png');
  }
  return [{ html: inputPath, out, format, spec }];
}

export async function runRenderBatch(opts) {
  const tasks = loadRenderTasks(opts);
  const runner = await launchBrowser(opts.chrome);
  console.log(`cover-craft render (${runner.driver}) — ${tasks.length} cover(s)\n`);

  const results = [];
  let failedCount = 0;

  const timeoutMs = Number(opts.timeout) || 20000;
  try {
    for (const t of tasks) {
      if (!fs.existsSync(t.html)) {
        throw new Error(`HTML template not found: ${t.html}`);
      }
      const qa = await runner.renderAndAudit(t.html, t.out, t.spec, timeoutMs);
      const kb = Math.round(fs.statSync(t.out).size / 1024);
      const status = qa.pass ? 'PASS' : 'FAIL';
      if (!qa.pass) failedCount++;
      const relOut = path.relative(process.cwd(), t.out) || t.out;
      const synStr = qa.titleSynergyPct !== null && qa.titleSynergyPct !== undefined
        ? `  synergy=${String(qa.titleSynergyPct + '%').padEnd(4)}`
        : '';
      console.log(
        `[${status}] ${t.format.padEnd(6)} ${t.spec.width}x${t.spec.height}  ` +
          `minFont=${String(qa.minFontPx ?? '-').padEnd(5)} (>=${qa.minFontFloor})  ` +
          `contrast=${String(qa.minContrast ?? '-').padEnd(4)}  ` +
          `copy=${String(qa.copyUnits ?? '-').padEnd(4)}u${synStr}  ` +
          `${String(kb).padStart(4)} KB  -> ${relOut}`
      );
      if (!qa.pass) {
        for (const iss of qa.issues) {
          console.log(`       ↳ [ISSUE] ${iss.type}: ${iss.label || ''} ${JSON.stringify(iss)}`);
        }
      }
      for (const w of qa.warnings || []) {
        console.log(`       ↳ [WARN]  ${w.type}: ${JSON.stringify(w)}`);
      }
      results.push({ format: t.format, variant: t.variant, html: t.html, out: t.out, sizeKB: kb, qa });
    }
  } finally {
    await runner.close();
  }

  if (opts.report) {
    const reportPath = path.resolve(opts.report);
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(
      reportPath,
      JSON.stringify({ generatedAt: new Date().toISOString(), driver: runner.driver, results }, null, 2),
      'utf8'
    );
    console.log(`\nQA report written to ${reportPath}`);
  }

  // Auto-save .cover-craft-qa.json inside batch output directory so build-compare.mjs displays rich telemetry
  if (opts.out && !opts.out.toLowerCase().endsWith('.png')) {
    try {
      const autoQaPath = path.join(path.resolve(opts.out), '.cover-craft-qa.json');
      fs.writeFileSync(autoQaPath, JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2), 'utf8');
    } catch {}
  }

  console.log(`\nSummary: ${tasks.length - failedCount}/${tasks.length} passed 9-point QA.`);
  return { tasks, results, failedCount, driver: runner.driver };
}

async function main() {
  const opts = parseRenderArgs(process.argv.slice(2));
  if (opts.help || !opts.input) {
    printRenderHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const { failedCount } = await runRenderBatch(opts);
  if (opts.strict && failedCount > 0) {
    console.error('Exiting with code 1 (--strict enabled and QA violations detected).');
    process.exit(1);
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(`\n[cover-craft error] ${err.message}`);
    process.exit(1);
  });
}
