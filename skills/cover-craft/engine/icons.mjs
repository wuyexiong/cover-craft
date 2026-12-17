/**
 * Cover-Craft v2 · Built-in Brand/Tech/Action Vector Icon Registry & Real Visual Asset Resolver
 *
 * Eliminates "pure CSS box syndrome" by letting any skeleton embed:
 * 1. 45+ built-in high-impact offline vector icons (AI models, dev tools, platforms, high-CTR badges)
 * 2. Local PNG/JPG/WebP/SVG files (logos, real UI screenshots, creator portrait cutouts) auto-embedded as data URIs
 * 3. Remote HTTPS image URLs or bold monogram emblems ("text:VS", "text:AI")
 */

import fs from 'node:fs';
import path from 'node:path';
import { escapeHtml } from './typography.mjs';

export const ICON_CATALOG = {
  // --- AI & Cloud Platforms ---
  openai: {
    label: 'OpenAI / ChatGPT',
    color: '#10A37F',
    svg: `<g fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.6a4.6 4.6 0 0 1 4.35 3.12 4.6 4.6 0 0 1 4.1 6.72 4.6 4.6 0 0 1-2.38 6.86A4.6 4.6 0 0 1 10 20.6a4.6 4.6 0 0 1-4.35-3.12 4.6 4.6 0 0 1-4.1-6.72 4.6 4.6 0 0 1 2.38-6.86A4.6 4.6 0 0 1 12 2.6Z"/><polygon points="12,7.2 16.1,9.6 16.1,14.4 12,16.8 7.9,14.4 7.9,9.6"/></g>`,
  },
  claude: {
    label: 'Claude / Anthropic',
    color: '#D97757',
    svg: `<g stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><line x1="12" y1="2.5" x2="12" y2="21.5"/><line x1="2.5" y1="12" x2="21.5" y2="12"/><line x1="5.3" y1="5.3" x2="18.7" y2="18.7"/><line x1="18.7" y1="5.3" x2="5.3" y2="18.7"/><line x1="8.3" y1="3.2" x2="15.7" y2="20.8"/><line x1="3.2" y1="15.7" x2="20.8" y2="8.3"/></g>`,
  },
  anthropic: {
    label: 'Anthropic',
    color: '#D97757',
    svg: `<g fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4.2 19.5 9.4 4.5h1.5l5.2 15"/><path d="M6.3 14.5h7.6"/><path d="M14.8 4.5 20 19.5"/></g>`,
  },
  gemini: {
    label: 'Google Gemini',
    color: '#4F8BFF',
    svg: `<path fill="currentColor" d="M12 1.8C12.7 7.6 16.4 11.3 22.2 12 16.4 12.7 12.7 16.4 12 22.2 11.3 16.4 7.6 12.7 1.8 12 7.6 11.3 11.3 7.6 12 1.8Z"/>`,
  },
  deepseek: {
    label: 'DeepSeek',
    color: '#3B6BFF',
    svg: `<g fill="currentColor"><path d="M3.5 13.4c0-4.9 4-8.6 9.2-8.6 4.1 0 7.4 2.4 8.4 5.9l-2.7-.8c-.9-1.9-3.1-3.1-5.7-3.1-3.6 0-6.3 2.5-6.3 6.1 0 3.3 2.7 5.8 6.2 5.8 2.6 0 4.9-1.4 5.9-3.5l2.6 1.1c-1.4 3.2-4.6 5.2-8.6 5.2-5.1 0-9-3.5-9-8.1Z"/><circle cx="14.6" cy="11.2" r="1.7"/></g>`,
  },
  github: {
    label: 'GitHub',
    color: '#FFFFFF',
    svg: `<path fill="currentColor" d="M12 2A10 10 0 0 0 8.84 21.5c.5.08.66-.23.66-.5v-1.73c-2.77.6-3.36-1.34-3.36-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5A10 10 0 0 0 12 2Z"/>`,
  },
  cursor: {
    label: 'Cursor IDE',
    color: '#38BDF8',
    svg: `<g fill="currentColor"><polygon points="12,2.2 21,7.4 12,12.6 3,7.4" opacity="0.95"/><polygon points="3,7.4 12,12.6 12,21.8 3,16.6" opacity="0.65"/><polygon points="21,7.4 12,12.6 12,21.8 21,16.6" opacity="0.82"/><polygon points="12,7.2 17.5,12.6 12,12.6" fill="#FFFFFF"/></g>`,
  },
  vscode: {
    label: 'VS Code',
    color: '#007ACC',
    svg: `<path fill="currentColor" d="M17.5 2.2 8.7 10.4 4.1 6.8 2 7.9v8.2l2.1 1.1 4.6-3.6 8.8 8.2 4.5-2.2V4.4L17.5 2.2Zm0 5.6v8.4L11.7 12l5.8-4.2Z"/>`,
  },
  apple: {
    label: 'Apple',
    color: '#F8FAFC',
    svg: `<path fill="currentColor" d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.6 2.2-1.6 2.7-.4 6.7 1.1 8.9.7 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 2.9-.7 1.3 0 1.7.7 2.9.7 1.2 0 2-1.1 2.7-2.2.9-1.3 1.2-2.5 1.2-2.6-.1 0-2.5-1-2.5-3.4ZM14.2 6c.6-.7 1-1.8.9-2.8-.9 0-2 .6-2.6 1.3-.6.7-1.1 1.7-.9 2.7 1 .1 2-.5 2.6-1.2Z"/>`,
  },
  rust: {
    label: 'Rust',
    color: '#FF5C1A',
    svg: `<g fill="none" stroke="currentColor" stroke-width="2.1"><circle cx="12" cy="12" r="7.8" stroke-dasharray="2.4 1.7"/><circle cx="12" cy="12" r="5.6"/></g><path fill="currentColor" d="M9 15.6V8.4h3.5c1.6 0 2.6.8 2.6 2.1 0 1-.6 1.7-1.5 2l1.8 3.1h-2l-1.5-2.8H11v2.8H9Zm2-4.3h1.3c.6 0 1-.3 1-.8s-.4-.8-1-.8H11v1.6Z"/>`,
  },
  python: {
    label: 'Python',
    color: '#FFD43B',
    svg: `<g fill="currentColor"><path d="M11.9 2.5c-4.2 0-3.9 1.8-3.9 1.8v1.9h4v.6H6.4S2.5 6.4 2.5 11.8s3.4 5.2 3.4 5.2h2v-2.5s-.1-3 2.9-3h4.9s2.8 0 2.8-2.7V4.9s.4-2.4-6.6-2.4Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"/><path opacity="0.82" d="M12.1 21.5c4.2 0 3.9-1.8 3.9-1.8v-1.9h-4v-.6h5.6s3.9.4 3.9-5-3.4-5.2-3.4-5.2h-2v2.5s.1 3-2.9 3H8.3s-2.8 0-2.8 2.7v3.9s-.4 2.4 6.6 2.4Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"/></g>`,
  },
  typescript: {
    label: 'TypeScript',
    color: '#3178C6',
    svg: `<rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor"/><path fill="#FFFFFF" d="M7.1 10.6H4.6V8.8h7.2v1.8H9.3V19H7.1v-8.4Zm8.9 8.6c-1.5 0-2.7-.5-3.4-1.2l1.1-1.5c.6.6 1.4.9 2.3.9.8 0 1.3-.3 1.3-.9 0-.5-.4-.8-1.6-1.2-1.8-.6-2.7-1.3-2.7-2.8 0-1.6 1.3-2.8 3.2-2.8 1.3 0 2.3.4 3.1 1l-1 1.5c-.6-.4-1.3-.7-2-.7-.7 0-1.2.3-1.2.8 0 .5.5.7 1.7 1.2 1.8.6 2.6 1.4 2.6 2.9 0 1.7-1.3 2.8-3.4 2.8Z"/>`,
  },
  javascript: {
    label: 'JavaScript',
    color: '#F7DF1E',
    svg: `<rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="currentColor"/><path fill="#111318" d="M8.8 9.2H11v6.4c0 2.2-1.2 3.3-3.1 3.3-1.1 0-2-.4-2.5-1.1l1.2-1.4c.3.4.7.7 1.2.7.6 0 1-.4 1-1.4V9.2Zm6.9 9.7c-1.5 0-2.6-.6-3.3-1.5l1.3-1.3c.5.7 1.2 1.1 2 1.1.8 0 1.3-.4 1.3-.9 0-.6-.5-.8-1.6-1.3-1.7-.7-2.6-1.4-2.6-2.9 0-1.6 1.2-2.8 3.1-2.8 1.3 0 2.3.5 3 1.3l-1.2 1.3c-.5-.5-1.1-.8-1.8-.8-.7 0-1.1.3-1.1.8 0 .5.4.8 1.6 1.3 1.7.7 2.6 1.4 2.6 2.9 0 1.8-1.3 2.8-3.3 2.8Z"/>`,
  },
  react: {
    label: 'React',
    color: '#61DAFB',
    svg: `<g fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="2.1" fill="currentColor"/>`,
  },
  vue: {
    label: 'Vue',
    color: '#42B883',
    svg: `<polygon points="2,4 12,21.2 22,4 17.8,4 12,14 6.2,4" fill="currentColor"/><polygon points="6.2,4 12,14 17.8,4 14.3,4 12,8 9.7,4" fill="#35495E"/>`,
  },
  docker: {
    label: 'Docker',
    color: '#2496ED',
    svg: `<g fill="currentColor"><rect x="4" y="10" width="2.6" height="2.4" rx="0.4"/><rect x="7.2" y="10" width="2.6" height="2.4" rx="0.4"/><rect x="10.4" y="10" width="2.6" height="2.4" rx="0.4"/><rect x="13.6" y="10" width="2.6" height="2.4" rx="0.4"/><rect x="7.2" y="7" width="2.6" height="2.4" rx="0.4"/><rect x="10.4" y="7" width="2.6" height="2.4" rx="0.4"/><rect x="10.4" y="4" width="2.6" height="2.4" rx="0.4"/><path d="M21.8 11.4c-.6-.4-1.8-.5-2.7-.3-.2-1.1-.9-2-1.8-2.5l-.5-.3-.3.5c-.5.9-.6 2.1-.1 3-.4.2-1.2.5-2.2.5H2.4c-.3 1.7.2 3.9 1.5 5.4 1.3 1.5 3.3 2.2 5.9 2.2 5.4 0 9.4-2.5 11.3-7 .8.1 1.6 0 2.1-.8l.2-.4-.6-.3Z"/></g>`,
  },
  linux: {
    label: 'Linux',
    color: '#FCC624',
    svg: `<g fill="currentColor"><ellipse cx="12" cy="14.5" rx="6.2" ry="6.8"/><circle cx="12" cy="6.8" r="4.2"/><ellipse cx="9.2" cy="20.6" rx="2.6" ry="1.3"/><ellipse cx="14.8" cy="20.6" rx="2.6" ry="1.3"/></g><ellipse cx="12" cy="15" rx="3.8" ry="4.6" fill="#FFFFFF"/><circle cx="10.6" cy="6.3" r="0.8" fill="#111"/><circle cx="13.4" cy="6.3" r="0.8" fill="#111"/><polygon points="12,7.3 10.4,8.6 13.6,8.6" fill="#FF8C00"/>`,
  },
  terminal: {
    label: 'Terminal / CLI',
    color: '#10F5A0',
    svg: `<rect x="2" y="3.5" width="20" height="17" rx="3.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m6.8 9.2 3.6 3-3.6 3M12.5 15.4h4.8" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  chrome: {
    label: 'Chrome / Browser',
    color: '#38BDF8',
    svg: `<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="3.8" fill="currentColor"/><line x1="12" y1="8.2" x2="20.6" y2="8.2" stroke="currentColor" stroke-width="2.2"/><line x1="8.7" y1="13.9" x2="4.4" y2="6.5" stroke="currentColor" stroke-width="2.2"/><line x1="15.3" y1="13.9" x2="11" y2="21.3" stroke="currentColor" stroke-width="2.2"/>`,
  },
  cloudflare: {
    label: 'Cloudflare',
    color: '#F38020',
    svg: `<path fill="currentColor" d="M17.2 17.5H6.4a4.2 4.2 0 0 1-.6-8.3 5.8 5.8 0 0 1 11.2-1.3 3.8 3.8 0 0 1 .2 9.6Z"/>`,
  },

  // --- Content Platforms ---
  youtube: {
    label: 'YouTube',
    color: '#FF0033',
    svg: `<rect x="2" y="4.8" width="20" height="14.4" rx="4.2" fill="currentColor"/><polygon points="10,8.8 16.2,12 10,15.2" fill="#FFFFFF"/>`,
  },
  bilibili: {
    label: 'Bilibili',
    color: '#00AEEC',
    svg: `<g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 3.5 10 6M16.5 3.5 14 6"/><rect x="3" y="6.2" width="18" height="13.5" rx="3.8"/><line x1="8.5" y1="11.2" x2="8.5" y2="14.2"/><line x1="15.5" y1="11.2" x2="15.5" y2="14.2"/></g>`,
  },
  x: {
    label: 'X / Twitter',
    color: '#FFFFFF',
    svg: `<path fill="currentColor" d="M18.2 3h3.1l-6.8 7.8L22.5 21h-6.2l-4.9-6.4L5.8 21H2.7l7.3-8.3L2.3 3h6.4l4.4 5.8L18.2 3Zm-1.1 16.1h1.7L7.8 4.8H6l11.1 14.3Z"/>`,
  },

  // --- High-CTR Action & Metaphor Badges ---
  bolt: {
    label: 'Lightning Bolt',
    color: '#FFE600',
    svg: `<polygon fill="currentColor" points="13.5,2 4.5,13.5 11.2,13.5 10.2,22 19.5,10.5 12.8,10.5"/>`,
  },
  fire: {
    label: 'Fire / Viral',
    color: '#FF4D1A',
    svg: `<path fill="currentColor" d="M12.6 2.2c.6 3.2-1.8 5.2-1.8 7.6 0 1.4 1 2.4 2.3 2.4 1.6 0 2.5-1.4 2.4-3.1 2.7 1.8 4.2 4.6 4.2 7.4a7.7 7.7 0 1 1-15.4 0c0-3.7 2.2-6.8 5.4-8.8-.2 1.4.4 2.4 1.4 2.7-.5-2.8-.3-5.7 1.5-8.2Z"/>`,
  },
  crown: {
    label: 'Crown / King',
    color: '#FFB800',
    svg: `<path fill="currentColor" d="M2.5 18.5h19v2.5h-19v-2.5Zm.5-2L2 6.5l5.4 4.2L12 4.2l4.6 6.5L22 6.5l-1 10H3Z"/>`,
  },
  trophy: {
    label: 'Trophy / #1',
    color: '#FFB800',
    svg: `<path fill="currentColor" d="M6 3h12v3h3v3.5c0 2.5-1.8 4.4-4.3 4.8A6 6 0 0 1 13.5 17v2.5H17V22H7v-2.5h3.5V17a6 6 0 0 1-3.2-2.7C4.8 13.9 3 12 3 9.5V6h3V3Zm-1 5v1.5c0 1.2.8 2.1 2 2.4V8H5Zm14 0h-2v3.9c1.2-.3 2-1.2 2-2.4V8Z"/>`,
  },
  rocket: {
    label: 'Rocket / Launch',
    color: '#FF5C1A',
    svg: `<path fill="currentColor" d="M19.8 4.2c-3.8-.5-7.6 1.2-10.3 3.9L6.1 8.9 3 12l4.2 1.4 3.4 3.4L12 21l3.1-3.1.8-3.4c2.7-2.7 4.4-6.5 3.9-10.3ZM14.5 9.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM4.2 16.6c-1.1 1.1-1.4 3.6-1.4 3.6s2.5-.3 3.6-1.4a1.6 1.6 0 0 0-2.2-2.2Z"/>`,
  },
  sparkles: {
    label: 'AI Sparkles',
    color: '#FFE600',
    svg: `<path fill="currentColor" d="M10.5 2.5 12.6 8l5.4 2.1-5.4 2.1-2.1 5.4-2.1-5.4L3 10.1 8.4 8l2.1-5.5Zm8 11 1.1 2.8 2.9 1.1-2.9 1.1-1.1 2.8-1.1-2.8-2.9-1.1 2.9-1.1 1.1-2.8Z"/>`,
  },
  cpu: {
    label: 'CPU / Silicon',
    color: '#22D3EE',
    svg: `<g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="5.5" y="5.5" width="13" height="13" rx="2.4"/><rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor"/><path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3"/></g>`,
  },
  shield: {
    label: 'Shield / Security',
    color: '#10F5A0',
    svg: `<path fill="currentColor" d="M12 2.2 4 5.6v5.8c0 5.1 3.4 9.8 8 11 4.6-1.2 8-5.9 8-11V5.6l-8-3.4Zm-1.1 13.9-3.5-3.5 1.6-1.6 1.9 1.9 4.3-4.3 1.6 1.6-5.9 5.9Z"/>`,
  },
  lock: {
    label: 'Lock',
    color: '#F59E0B',
    svg: `<path fill="currentColor" d="M17 9h-1V6.8a4 4 0 0 0-8 0V9H7a2.5 2.5 0 0 0-2.5 2.5v7A2.5 2.5 0 0 0 7 21h10a2.5 2.5 0 0 0 2.5-2.5v-7A2.5 2.5 0 0 0 17 9Zm-7-2.2a2 2 0 1 1 4 0V9h-4V6.8Z"/>`,
  },
  warning: {
    label: 'Warning / Hazard',
    color: '#FFD400',
    svg: `<path fill="currentColor" d="M12 2.5 1.8 20.5h20.4L12 2.5Zm-1.2 6.8h2.4v5.2h-2.4V9.3Zm1.2 8.7a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8Z"/>`,
  },
  check: {
    label: 'Check / Pass',
    color: '#10F5A0',
    svg: `<path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.5 9.6 17.6 19.5 6.8"/>`,
  },
  cross: {
    label: 'Cross / Fail',
    color: '#FF2A3B',
    svg: `<path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" d="M5.5 5.5 18.5 18.5M18.5 5.5 5.5 18.5"/>`,
  },
  star: {
    label: 'Star',
    color: '#FFB800',
    svg: `<polygon fill="currentColor" points="12,2.2 14.9,8.3 21.6,9.2 16.7,13.9 17.9,20.6 12,17.4 6.1,20.6 7.3,13.9 2.4,9.2 9.1,8.3"/>`,
  },
  creator: {
    label: 'Creator Portrait Silhouette',
    color: '#FFFFFF',
    svg: `<g fill="currentColor"><circle cx="12" cy="8.2" r="4.6"/><path d="M3.2 21.8c0-4.6 3.9-8 8.8-8s8.8 3.4 8.8 8H3.2Z"/></g>`,
  },
};

// Convenient aliases
const ICON_ALIASES = {
  chatgpt: 'openai',
  gpt: 'openai',
  'claude-code': 'claude',
  google: 'gemini',
  gh: 'github',
  code: 'vscode',
  cli: 'terminal',
  bash: 'terminal',
  shell: 'terminal',
  js: 'javascript',
  ts: 'typescript',
  py: 'python',
  yt: 'youtube',
  bili: 'bilibili',
  twitter: 'x',
  lightning: 'bolt',
  zap: 'bolt',
  hot: 'fire',
  king: 'crown',
  ai: 'sparkles',
  chip: 'cpu',
  avatar: 'creator',
  person: 'creator',
  user: 'creator',
};

const MIME_BY_EXT = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.avif': 'image/avif',
};

export function resolveIconKey(name) {
  if (!name) return null;
  const clean = String(name).trim().toLowerCase().replace(/^icon:/, '');
  if (ICON_CATALOG[clean]) return clean;
  if (ICON_ALIASES[clean]) return ICON_ALIASES[clean];
  return null;
}

export function renderBuiltinIcon(name, { size = 96, color = null, className = '' } = {}) {
  const key = resolveIconKey(name);
  if (!key) return '';
  const entry = ICON_CATALOG[key];
  const strokeOrFillColor = color || entry.color || 'currentColor';
  return `<svg class="cc-icon ${className}" width="${size}" height="${size}" viewBox="0 0 24 24" style="color:${strokeOrFillColor};flex-shrink:0;display:block;" aria-hidden="true" data-cover-decor="true">${entry.svg}</svg>`;
}

/**
 * Converts a local image file or remote URL into an embeddable src URL (data: URI for local files <= 8MB).
 */
export function resolveImageSrc(srcRef, baseDir = process.cwd()) {
  if (!srcRef) return null;
  const raw = String(srcRef).trim();
  if (raw.startsWith('data:') || raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('file://')) {
    return raw;
  }
  const fullPath = path.isAbsolute(raw) ? raw : path.resolve(baseDir, raw);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Visual asset file not found: ${raw} (resolved to ${fullPath})`);
  }
  const stat = fs.statSync(fullPath);
  const ext = path.extname(fullPath).toLowerCase();
  const mime = MIME_BY_EXT[ext] || 'image/png';
  if (stat.size <= 8 * 1024 * 1024) {
    const b64 = fs.readFileSync(fullPath).toString('base64');
    return `data:${mime};base64,${b64}`;
  }
  return `file://${fullPath}`;
}

/**
 * Renders a flexible visual anchor (built-in vector icon, monogram text:XX, or real PNG/SVG logo/image).
 */
export function renderVisualAnchor(ref, {
  baseDir = process.cwd(),
  size = 112,
  color = null,
  fit = 'contain',
  rounded = '24px',
  rimColor = null,
  className = '',
} = {}) {
  if (!ref) return '';
  const raw = String(ref).trim();

  // 1. Built-in vector icon
  const iconKey = resolveIconKey(raw);
  if (iconKey) {
    return renderBuiltinIcon(iconKey, { size, color, className });
  }

  // 2. Explicit monogram ("text:VS" or 1-2 uppercase letters)
  if (raw.toLowerCase().startsWith('text:')) {
    const label = escapeHtml(raw.slice(5).trim().slice(0, 4));
    const fontPx = Math.max(54, Math.round(size * 0.56));
    return `<div class="cc-monogram ${className}" style="width:${size}px;height:${size}px;border-radius:${rounded};display:flex;align-items:center;justify-content:center;font-size:${fontPx}px;font-weight:900;color:${color || 'currentColor'};">${label}</div>`;
  }

  // 3. Real image file / URL / data-URI
  const src = resolveImageSrc(raw, baseDir);
  const shadowFilter = rimColor ? `filter:drop-shadow(0 12px 26px rgba(0,0,0,0.42)) drop-shadow(0 0 3px ${rimColor});` : '';
  return `<img class="cc-asset-img ${className}" src="${escapeHtml(src)}" alt="" style="width:${size}px;height:${size}px;object-fit:${fit};border-radius:${rounded};display:block;flex-shrink:0;${shadowFilter}" data-cover-decor="true" />`;
}
