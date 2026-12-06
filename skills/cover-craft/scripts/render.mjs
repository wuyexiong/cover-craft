#!/usr/bin/env node
/**
 * cover-craft portable renderer & programmatic safe-zone / min-font QA auditor.
 *
 * Zero hardcoded user paths. Auto-discovers Playwright / Puppeteer and system Chrome/Chromium.
 *
 * Usage:
 *   node render.mjs --input examples/demo-batch.json --out ./output --strict
 *   node render.mjs --input cover_16x9_1920x1080.html --out ./cover.png --format 16x9 --strict
 */

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const FORMAT_SPECS = {
  '16x9': {
    label: '16:9 Landscape (YouTube / Bilibili / X)',
    width: 1920,
    height: 1080,
    minFont: 52,
    brExclusion: { x1: 1670, y1: 970, x2: 1920, y2: 1080 }, // 250x110
    margins: { left: 0, right: 0, top: 0, bottom: 0 },
  },
  '4x3': {
    label: '4:3 Feed (Bilibili)',
    width: 1440,
    height: 1080,
    minFont: 52,
    brExclusion: { x1: 1180, y1: 970, x2: 1440, y2: 1080 }, // 260x110
    margins: { left: 0, right: 0, top: 0, bottom: 0 },
  },
  xhs: {
    label: '3:4 Xiaohongshu (小红书)',
    width: 1242,
    height: 1660,
    minFont: 54,
    brExclusion: null,
    margins: { left: 80, right: 80, top: 80, bottom: 80 }, // target >=84px (4px subpixel tolerance)
  },
  douyin: {
    label: '3:4 Douyin (抖音)',
    width: 1242,
    height: 1660,
    minFont: 58,
    brExclusion: null,
    margins: { left: 80, right: 80, top: 158, bottom: 218 },
  },
};

function printHelp() {
  console.log(`
cover-craft renderer & QA auditor

Usage:
  node render.mjs --input <file.html|batch.json> [options]

Options:
  --input <path>    HTML file or JSON batch manifest (required)
  --out <path>      Output PNG file (single HTML) or output directory (batch)
  --format <key>    16x9 | 4x3 | xhs | douyin (auto-detected from filename if omitted)
  --chrome <path>   Explicit Chrome/Chromium binary path (or set CHROME_PATH env var)
  --report <path>   Write JSON QA audit report to this path
  --strict          Exit with code 1 if any cover fails safe-zone or min-font QA
  --timeout <ms>    Page navigation timeout in ms (default: 30000)
  --help            Show this help message
`.trim());
}

function parseArgs(argv) {
  const opts = {
    input: null,
    out: null,
    format: null,
    chrome: process.env.CHROME_PATH || process.env.PUPPETEER_EXECUTABLE_PATH || process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || null,
    report: null,
    strict: false,
    timeout: 30000,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--strict') opts.strict = true;
    else if (a === '--input' || a === '-i') opts.input = argv[++i];
    else if (a === '--out' || a === '-o') opts.out = argv[++i];
    else if (a === '--format' || a === '-f') opts.format = argv[++i];
    else if (a === '--chrome') opts.chrome = argv[++i];
    else if (a === '--report') opts.report = argv[++i];
    else if (a === '--timeout') opts.timeout = Number(argv[++i]) || 30000;
  }
  return opts;
}

function inferFormat(filename, explicit) {
  if (explicit && FORMAT_SPECS[explicit]) return explicit;
  const lower = path.basename(filename).toLowerCase();
  if (lower.includes('douyin') || lower.includes('_dy')) return 'douyin';
  if (lower.includes('xiaohongshu') || lower.includes('xhs')) return 'xhs';
  if (lower.includes('4x3') || lower.includes('1440x1080')) return '4x3';
  if (lower.includes('16x9') || lower.includes('1920x1080')) return '16x9';
  return '16x9';
}

function detectSystemChrome(explicitPath) {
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

async function launchBrowser(explicitChrome) {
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
              await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load', timeout });
              await waitFontsAndImages(page);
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
      } catch (err) {
        if (modName === 'playwright' && !explicitChrome) {
          const sysChrome = detectSystemChrome(null);
          if (sysChrome) {
            const browser = await pw.chromium.launch({
              headless: true,
              executablePath: sysChrome,
              args: commonArgs,
            });
            return {
              driver: `${modName} (system Chrome)`,
              async renderAndAudit(htmlPath, outPath, spec, timeout) {
                const context = await browser.newContext({
                  viewport: { width: spec.width, height: spec.height },
                  deviceScaleFactor: 1,
                });
                const page = await context.newPage();
                try {
                  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load', timeout });
                  await waitFontsAndImages(page);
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
          }
        }
        throw err;
      }
    }
  }

  // 2. Try Puppeteer / puppeteer-core
  for (const modName of ['puppeteer', 'puppeteer-core']) {
    const mod = await tryLoadModule(modName);
    const pup = mod?.launch ? mod : mod?.default;
    if (pup?.launch) {
      const execPath = explicitChrome || (modName === 'puppeteer-core' ? detectSystemChrome(null) : undefined);
      if (modName === 'puppeteer-core' && !execPath) {
        throw new Error(
          'Found puppeteer-core but could not detect a system Chrome/Chromium binary.\n' +
          'Install Chrome or pass --chrome /path/to/chrome (or set CHROME_PATH).'
        );
      }
      const launchOpts = {
        headless: true,
        pipe: true,
        args: commonArgs,
      };
      if (execPath) launchOpts.executablePath = execPath;
      const browser = await pup.launch(launchOpts);
      return {
        driver: modName,
        async renderAndAudit(htmlPath, outPath, spec, timeout) {
          const page = await browser.newPage();
          try {
            await page.setViewport({ width: spec.width, height: spec.height, deviceScaleFactor: 1 });
            await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'load', timeout });
            await waitFontsAndImages(page);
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
    }
  }

  throw new Error(
    'No browser automation driver found.\n' +
    'Install one of the following in your project or globally:\n' +
    '  npm install -D playwright && npx playwright install chromium\n' +
    '  # OR (uses your existing Chrome):\n' +
    '  npm install -D puppeteer-core'
  );
}

async function waitFontsAndImages(page) {
  await page.evaluate(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    await Promise.race([document.fonts.ready, sleep(4000)]);
    const imgs = [...document.querySelectorAll('img')];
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
      sleep(4000),
    ]);
  });
}

function runInPageAudit(spec) {
  const issues = [];
  let minFontPx = Infinity;
  let minFontSample = '';

  const isDecor = (el) => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      if (cur.getAttribute && cur.getAttribute('data-cover-decor') === 'true') return true;
      cur = cur.parentElement;
    }
    return false;
  };

  const isVisible = (el) => {
    if (!el || el.nodeType !== 1) return false;
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) <= 0.01) return false;
    return true;
  };

  const intersects = (r, zone) =>
    r.width > 1 && r.height > 1 && r.right > zone.x1 && r.left < zone.x2 && r.bottom > zone.y1 && r.top < zone.y2;

  const checkRect = (r, label) => {
    if (!r || r.width < 1 || r.height < 1) return;
    if (r.left < -2 || r.top < -2 || r.right > spec.width + 2 || r.bottom > spec.height + 2) {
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

  // 1. Check broken images
  for (const img of document.querySelectorAll('img')) {
    if (isVisible(img) && img.naturalWidth === 0) {
      issues.push({ type: 'broken_image', label: img.getAttribute('src') || '<img>' });
    }
  }

  // 2. Check all DOM text nodes
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const txt = (node.nodeValue || '').trim();
    if (!txt) continue;
    const parent = node.parentElement;
    if (!parent || !isVisible(parent) || isDecor(parent)) continue;
    if (parent.closest('svg')) continue; // handled in SVG pass

    const cs = getComputedStyle(parent);
    const baseFont = parseFloat(cs.fontSize) || 0;
    // Account for CSS transform scaling if applied on ancestors
    let scaleY = 1;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rect = range.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) continue;

    // Estimate cumulative scale from transform matrices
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
    if (effFont < minFontPx) {
      minFontPx = effFont;
      minFontSample = shortTxt;
    }
    if (effFont < spec.minFont - 0.5) {
      issues.push({ type: 'min_font', label: `"${shortTxt}"`, got: effFont, min: spec.minFont });
    }
    checkRect(rect, `text:"${shortTxt}"`);
  }

  // 3. Check all SVG <text> nodes using getScreenCTM() for true rendered size
  for (const svgText of document.querySelectorAll('svg text')) {
    const txt = (svgText.textContent || '').trim();
    if (!txt || !isVisible(svgText) || isDecor(svgText)) continue;
    const cs = getComputedStyle(svgText);
    const baseFont = parseFloat(cs.fontSize) || parseFloat(svgText.getAttribute('font-size')) || 0;
    const ctm = typeof svgText.getScreenCTM === 'function' ? svgText.getScreenCTM() : null;
    const scale = ctm ? Math.hypot(ctm.c, ctm.d) : 1;
    const effFont = Math.round(baseFont * scale * 10) / 10;
    const shortTxt = txt.slice(0, 28);
    if (effFont < minFontPx) {
      minFontPx = effFont;
      minFontSample = `svg:${shortTxt}`;
    }
    if (effFont < spec.minFont - 0.5) {
      issues.push({ type: 'min_font_svg', label: `svg:"${shortTxt}"`, got: effFont, min: spec.minFont });
    }
    checkRect(svgText.getBoundingClientRect(), `svg:"${shortTxt}"`);
  }

  // 4. Check explicit foreground cards/badges marked with data-cover-block="true"
  for (const block of document.querySelectorAll('[data-cover-block="true"]')) {
    if (!isVisible(block) || isDecor(block)) continue;
    const tag = block.getAttribute('data-cover-name') || block.className || block.tagName;
    checkRect(block.getBoundingClientRect(), `block:${String(tag).slice(0, 32)}`);
  }

  return {
    pass: issues.length === 0,
    minFontPx: Number.isFinite(minFontPx) ? minFontPx : null,
    minFontSample,
    minFontFloor: spec.minFont,
    issueCount: issues.length,
    issues,
  };
}

function loadTasks(opts) {
  const inputPath = path.resolve(opts.input);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Input not found: ${inputPath}`);
  }

  if (inputPath.toLowerCase().endsWith('.json')) {
    const raw = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
    const list = Array.isArray(raw) ? raw : raw.items || raw.covers || [];
    if (!Array.isArray(list) || list.length === 0) {
      throw new Error(`Batch JSON contains no items: ${inputPath}`);
    }
    const baseDir = path.dirname(inputPath);
    const outOverride = opts.out ? path.resolve(opts.out) : null;
    return list.map((item) => {
      const html = path.resolve(baseDir, item.html);
      const format = inferFormat(item.html, item.format || opts.format);
      const baseSpec = FORMAT_SPECS[format];
      const spec = {
        ...baseSpec,
        width: item.width || baseSpec.width,
        height: item.height || baseSpec.height,
      };
      let out;
      if (outOverride) {
        const relOut = item.out ? path.basename(item.out) : path.basename(html).replace(/\.html?$/i, '.png');
        const subDir = item.variant ? item.variant : '';
        out = path.join(outOverride, subDir, relOut);
      } else {
        out = item.out
          ? path.resolve(baseDir, item.out)
          : html.replace(/\.html?$/i, '.png');
      }
      return { html, out, format, spec };
    });
  }

  const format = inferFormat(inputPath, opts.format);
  const spec = FORMAT_SPECS[format];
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

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help || !opts.input) {
    printHelp();
    process.exit(opts.help ? 0 : 1);
  }

  const tasks = loadTasks(opts);
  const runner = await launchBrowser(opts.chrome);
  console.log(`cover-craft render (${runner.driver}) — ${tasks.length} cover(s)\n`);

  const results = [];
  let failedCount = 0;

  try {
    for (const t of tasks) {
      if (!fs.existsSync(t.html)) {
        throw new Error(`HTML template not found: ${t.html}`);
      }
      const qa = await runner.renderAndAudit(t.html, t.out, t.spec, opts.timeout);
      const kb = Math.round(fs.statSync(t.out).size / 1024);
      const status = qa.pass ? 'PASS' : 'FAIL';
      if (!qa.pass) failedCount++;
      const relOut = path.relative(process.cwd(), t.out) || t.out;
      console.log(
        `[${status}] ${t.format.padEnd(6)} ${t.spec.width}x${t.spec.height}  minFont=${String(qa.minFontPx ?? '-').padEnd(5)} (>=${qa.minFontFloor})  ${String(kb).padStart(4)} KB  -> ${relOut}`
      );
      if (!qa.pass) {
        for (const iss of qa.issues) {
          console.log(`       ↳ ${iss.type}: ${iss.label} ${JSON.stringify(iss)}`);
        }
      }
      results.push({ format: t.format, html: t.html, out: t.out, sizeKB: kb, qa });
    }
  } finally {
    await runner.close();
  }

  if (opts.report) {
    const reportPath = path.resolve(opts.report);
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2), 'utf8');
    console.log(`\nQA report written to ${reportPath}`);
  }

  console.log(`\nSummary: ${tasks.length - failedCount}/${tasks.length} passed QA.`);
  if (opts.strict && failedCount > 0) {
    console.error('Exiting with code 1 (--strict enabled and QA violations detected).');
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(`\n[cover-craft error] ${err.message}`);
  process.exit(1);
});
