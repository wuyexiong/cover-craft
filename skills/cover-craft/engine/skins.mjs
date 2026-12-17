/**
 * Cover-Craft v2 · Complete 67-Skin Design Token & Procedural Material Engine (T01–T67)
 *
 * Every skin defines:
 * - High-contrast WCAG-safe semantic colors (canvas, primary card, secondary card, sticker slab, badge)
 * - Tactile border, radius, keycap bevel & shadow signatures
 * - Procedural CSS/SVG ambient texture & perimeter frame generator (respecting BR timestamp exclusion)
 */

const RAW_SKINS = [
  // === 1. Core Studio & Modern Tech (T01–T14) ===
  {
    code: 'T01', slug: 'obsidian-gold', zh: '黑曜石贴片', mood: 'dark',
    bg: 'radial-gradient(circle at 72% 38%, rgba(255,168,0,0.18), transparent 52%), linear-gradient(150deg, #19191E 0%, #0E0E12 100%)',
    ink: '#FFFFFF', muted: '#A1A1AA', hl: '#FFB800',
    cardBg: 'linear-gradient(165deg, #24242C 0%, #15151A 100%)', cardInk: '#FFFFFF', cardBorder: '3px solid #FFB800',
    cardShadow: '0 28px 64px rgba(0,0,0,0.62)',
    card2Bg: '#17171D', card2Ink: '#D4D4D8', card2Border: '2.5px solid #3F3F46',
    stickerBg: 'linear-gradient(180deg, #FFC400 0%, #FF8800 100%)', stickerInk: '#111114', stickerBorder: 'none',
    stickerShadow: '0 20px 44px rgba(255,153,0,0.34)', stickerRotate: -1.5,
    badgeBg: 'rgba(255,184,0,0.16)', badgeInk: '#FFD04D', badgeBorder: '2.5px solid #FFB800',
    danger: '#FF3B30', success: '#10F5A0', radius: 28, decor: 'grid-dark',
  },
  {
    code: 'T02', slug: 'swiss-editorial', zh: '瑞士纸感', mood: 'bright',
    bg: 'linear-gradient(165deg, #F7F3EA 0%, #EAE3D3 100%)',
    ink: '#111216', muted: '#52525B', hl: '#D9291C',
    cardBg: '#FFFFFF', cardInk: '#111216', cardBorder: '5px solid #111216',
    cardShadow: '13px 13px 0 #111216',
    card2Bg: '#EFE9DC', card2Ink: '#18181B', card2Border: '4px solid #111216',
    stickerBg: '#E63222', stickerInk: '#FFFFFF', stickerBorder: '5px solid #111216',
    stickerShadow: '10px 10px 0 #111216', stickerRotate: -1.2,
    badgeBg: '#111216', badgeInk: '#FAF7F0', badgeBorder: 'none',
    danger: '#E63222', success: '#059669', radius: 16, decor: 'swiss-paper',
  },
  {
    code: 'T03', slug: 'acid-terminal', zh: '酸绿赛博', mood: 'dark',
    bg: 'radial-gradient(circle at 75% 28%, rgba(34,211,238,0.16), transparent 50%), linear-gradient(155deg, #0D1526 0%, #050811 100%)',
    ink: '#F8FAFC', muted: '#94A3B8', hl: '#B8FF2C',
    cardBg: 'linear-gradient(170deg, #101A2E 0%, #080E1A 100%)', cardInk: '#F8FAFC', cardBorder: '3px solid #22D3EE',
    cardShadow: '0 24px 60px rgba(0,0,0,0.68), 0 0 28px rgba(34,211,238,0.18)',
    card2Bg: '#0A101D', card2Ink: '#CBD5E1', card2Border: '2px solid #1E293B',
    stickerBg: '#B8FF2C', stickerInk: '#060A12', stickerBorder: 'none',
    stickerShadow: '0 16px 42px rgba(184,255,44,0.32)', stickerRotate: -1.3,
    badgeBg: 'rgba(184,255,44,0.14)', badgeInk: '#B8FF2C', badgeBorder: '2.5px solid #B8FF2C',
    danger: '#FF3355', success: '#B8FF2C', radius: 22, decor: 'grid-cyan',
  },
  {
    code: 'T04', slug: 'klein-blueprint', zh: '克莱因蓝图', mood: 'editorial',
    bg: 'linear-gradient(150deg, #134BFF 0%, #061A82 100%)',
    ink: '#FFFFFF', muted: '#BFDBFE', hl: '#FFE600',
    cardBg: 'rgba(5,20,104,0.92)', cardInk: '#FFFFFF', cardBorder: '4.5px solid #FFFFFF',
    cardShadow: '12px 12px 0 rgba(0,0,0,0.38)',
    card2Bg: '#082099', card2Ink: '#E0F2FE', card2Border: '3px solid rgba(255,255,255,0.65)',
    stickerBg: '#FFE600', stickerInk: '#061568', stickerBorder: '4px solid #FFFFFF',
    stickerShadow: '10px 10px 0 rgba(4,12,56,0.45)', stickerRotate: 0,
    badgeBg: '#FFFFFF', badgeInk: '#0924A8', badgeBorder: 'none',
    danger: '#FF3B30', success: '#34D399', radius: 4, decor: 'blueprint',
  },
  {
    code: 'T05', slug: 'apple-porcelain', zh: '苹果白瓷', mood: 'bright',
    bg: 'radial-gradient(circle at 18% 20%, rgba(255,138,76,0.16), transparent 46%), radial-gradient(circle at 86% 74%, rgba(56,189,248,0.18), transparent 48%), linear-gradient(160deg, #FFFFFF 0%, #EEF2F7 100%)',
    ink: '#0A0B0E', muted: '#64748B', hl: '#FF4500',
    cardBg: 'linear-gradient(165deg, #1B1E26 0%, #0C0E13 100%)', cardInk: '#FFFFFF', cardBorder: '1.5px solid rgba(255,255,255,0.16)',
    cardShadow: '0 34px 72px rgba(15,23,42,0.28)',
    card2Bg: '#FFFFFF', card2Ink: '#0F172A', card2Border: '2px solid #E2E8F0',
    stickerBg: 'linear-gradient(135deg, #FF5E00 0%, #FF245B 100%)', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 22px 48px rgba(255,58,48,0.32)', stickerRotate: 1.2,
    badgeBg: '#FFFFFF', badgeInk: '#0F172A', badgeBorder: '2px solid #E2E8F0',
    danger: '#FF2D55', success: '#10B981', radius: 38, decor: 'clean',
  },
  {
    code: 'T06', slug: 'aurora-prism', zh: '极光紫棱镜', mood: 'dark',
    bg: 'radial-gradient(circle at 22% 24%, rgba(255,46,147,0.28), transparent 48%), radial-gradient(circle at 80% 68%, rgba(147,51,234,0.34), transparent 54%), linear-gradient(160deg, #170A30 0%, #070312 100%)',
    ink: '#FAF5FF', muted: '#C4B5FD', hl: '#FF47A3',
    cardBg: 'linear-gradient(165deg, #25114A 0%, #120726 100%)', cardInk: '#FFFFFF', cardBorder: '3.5px solid #A855F7',
    cardShadow: '0 28px 64px rgba(0,0,0,0.65), inset 0 2px 0 rgba(255,255,255,0.28)',
    card2Bg: '#16092E', card2Ink: '#E9D5FF', card2Border: '2px solid #6B21A8',
    stickerBg: 'linear-gradient(135deg, #FF2E93 0%, #8B5CF6 100%)', stickerInk: '#FFFFFF', stickerBorder: '2px solid rgba(255,255,255,0.45)',
    stickerShadow: '0 18px 46px rgba(255,46,147,0.38)', stickerRotate: -1.4,
    badgeBg: 'rgba(168,85,247,0.22)', badgeInk: '#F3E8FF', badgeBorder: '2px solid #C084FC',
    danger: '#FF3B6B', success: '#34D399', radius: 30, decor: 'dots-light',
  },
  {
    code: 'T07', slug: 'british-racing-green', zh: '英伦松绿', mood: 'editorial',
    bg: 'linear-gradient(155deg, #083E30 0%, #021611 100%)',
    ink: '#FBF7EE', muted: '#A7F3D0', hl: '#E6C16E',
    cardBg: '#FBF7EE', cardInk: '#062920', cardBorder: '4.5px solid #E6C16E',
    cardShadow: '0 28px 60px rgba(0,0,0,0.55)',
    card2Bg: '#0B352A', card2Ink: '#FBF7EE', card2Border: '2.5px solid #E6C16E',
    stickerBg: '#E6C16E', stickerInk: '#05231B', stickerBorder: 'none',
    stickerShadow: '0 16px 38px rgba(0,0,0,0.42)', stickerRotate: 0,
    badgeBg: 'rgba(230,193,110,0.16)', badgeInk: '#F2D68B', badgeBorder: '2px solid #E6C16E',
    danger: '#EF4444', success: '#34D399', radius: 18, decor: 'gold-frame',
  },
  {
    code: 'T08', slug: 'hazard-yellow-black', zh: '工业警戒', mood: 'dark',
    bg: 'linear-gradient(160deg, #141418 0%, #070709 100%)',
    ink: '#FFFFFF', muted: '#A1A1AA', hl: '#FFD400',
    cardBg: '#1A1B20', cardInk: '#FFFFFF', cardBorder: '4px solid #FFD400',
    cardShadow: '12px 12px 0 rgba(255,212,0,0.22)',
    card2Bg: '#101115', card2Ink: '#D4D4D8', card2Border: '2.5px solid #3F3F46',
    stickerBg: '#FFD400', stickerInk: '#09090B', stickerBorder: 'none',
    stickerShadow: '0 16px 40px rgba(255,212,0,0.28)', stickerRotate: -1.2,
    badgeBg: '#FF3B30', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#FF3B30', success: '#FFD400', radius: 10, decor: 'hazard',
  },
  {
    code: 'T09', slug: 'warm-terracotta', zh: '暖陶赤土', mood: 'editorial',
    bg: 'linear-gradient(155deg, #DA5A36 0%, #8C270E 100%)',
    ink: '#FBF4E8', muted: '#FED7AA', hl: '#FFE599',
    cardBg: '#FBF4E8', cardInk: '#1B120E', cardBorder: '4px solid #1B120E',
    cardShadow: '0 26px 56px rgba(45,12,4,0.46)',
    card2Bg: '#691D0A', card2Ink: '#FBF4E8', card2Border: '2.5px solid rgba(251,244,232,0.4)',
    stickerBg: '#1B120E', stickerInk: '#FBF4E8', stickerBorder: '3px solid #FBF4E8',
    stickerShadow: '0 18px 40px rgba(0,0,0,0.42)', stickerRotate: -1.4,
    badgeBg: '#14532D', badgeInk: '#F0FDF4', badgeBorder: '2px solid #86EFAC',
    danger: '#FFE600', success: '#16A34A', radius: 32, decor: 'dots-light',
  },
  {
    code: 'T10', slug: 'monochrome-slash', zh: '黑白斜切', mood: 'dark',
    bg: 'linear-gradient(112deg, #08080A 0% 53%, #FF2400 53% 54.4%, #F4F4F6 54.4% 100%)',
    ink: '#FFFFFF', muted: '#9CA3AF', hl: '#FF2400',
    cardBg: '#0B0B0E', cardInk: '#FFFFFF', cardBorder: '4px solid #FF2400',
    cardShadow: '0 28px 60px rgba(0,0,0,0.5)',
    card2Bg: '#18181D', card2Ink: '#F4F4F5', card2Border: '3px solid #FFFFFF',
    stickerBg: '#FF2400', stickerInk: '#FFFFFF', stickerBorder: '4px solid #08080A',
    stickerShadow: '10px 10px 0 #08080A', stickerRotate: -1.5,
    badgeBg: '#08080A', badgeInk: '#FFFFFF', badgeBorder: '3px solid #FF2400',
    danger: '#FF2400', success: '#10B981', radius: 12, decor: 'clean',
  },
  {
    code: 'T11', slug: 'anodized-aluminum', zh: '阳极氧化铝', mood: 'bright',
    bg: 'linear-gradient(155deg, #E6EAF0 0%, #CFD6E0 54%, #B2BBC7 100%)',
    ink: '#14171C', muted: '#475569', hl: '#E63B00',
    cardBg: 'linear-gradient(165deg, #262C36 0%, #0E1117 100%)', cardInk: '#FFFFFF', cardBorder: '3px solid rgba(255,255,255,0.82)',
    cardShadow: '0 34px 72px rgba(15,23,42,0.42)',
    card2Bg: 'linear-gradient(180deg, #F6F8FB 0%, #DCE2EB 100%)', card2Ink: '#14171C', card2Border: '3px solid #FFFFFF',
    stickerBg: 'linear-gradient(180deg, #FF5C1A 0%, #DF3B00 100%)', stickerInk: '#FFFFFF',
    stickerBorder: 'none', keycapBottom: '11px solid #8F2200',
    stickerShadow: '0 26px 56px rgba(15,23,42,0.4)', stickerRotate: 1.5,
    badgeBg: 'linear-gradient(180deg, #F8FAFC 0%, #DCE2EB 100%)', badgeInk: '#14171C', badgeBorder: '3px solid #FFFFFF',
    danger: '#FF3B00', success: '#22C55E', radius: 30, decor: 'brushed-rivets',
  },
  {
    code: 'T12', slug: 'tokyo-teal-risograph', zh: '东京碧青', mood: 'editorial',
    bg: 'linear-gradient(155deg, #008B90 0%, #004347 100%)',
    ink: '#FFFDF5', muted: '#99F6E4', hl: '#FFE875',
    cardBg: '#FFFDF7', cardInk: '#082F32', cardBorder: '4.5px solid #072224',
    cardShadow: '12px 12px 0 #FF5C39',
    card2Bg: '#005A5E', card2Ink: '#FFFDF5', card2Border: '3px solid #FFE875',
    stickerBg: '#FFE875', stickerInk: '#08272A', stickerBorder: '4px solid #08272A',
    stickerShadow: '10px 10px 0 #FF5C39', stickerRotate: -1.6,
    badgeBg: '#FF5C39', badgeInk: '#FFFFFF', badgeBorder: '3px solid #08272A',
    danger: '#FF5C39', success: '#2DD4BF', radius: 26, decor: 'halftone',
  },
  {
    code: 'T13', slug: 'chrome-yellow-ticket', zh: '明黄撕票', mood: 'bright',
    bg: 'linear-gradient(155deg, #FFE42B 0%, #FFC400 100%)',
    ink: '#09090B', muted: '#3F3F46', hl: '#D91B00',
    cardBg: '#FFFFFF', cardInk: '#09090B', cardBorder: '5px solid #09090B',
    cardShadow: '13px 13px 0 #09090B',
    card2Bg: '#18181B', card2Ink: '#FFFFFF', card2Border: '4px solid #09090B',
    stickerBg: '#09090B', stickerInk: '#FFE42B', stickerBorder: 'none',
    stickerShadow: '10px 10px 0 rgba(0,0,0,0.22)', stickerRotate: -1.4,
    badgeBg: '#FFFFFF', badgeInk: '#09090B', badgeBorder: '4px solid #09090B',
    danger: '#E11D48', success: '#059669', radius: 20, decor: 'dots-dark',
  },
  {
    code: 'T14', slug: 'crimson-headline-frame', zh: '红框头条', mood: 'editorial',
    bg: 'linear-gradient(155deg, #D9142B 0%, #740413 100%)',
    ink: '#FFFFFF', muted: '#FECDD3', hl: '#FFD600',
    cardBg: '#0B0C10', cardInk: '#FFFFFF', cardBorder: '4px solid #FFD600',
    cardShadow: '0 28px 60px rgba(0,0,0,0.52)',
    card2Bg: '#FFFFFF', card2Ink: '#111318', card2Border: '4px solid #0B0C10',
    stickerBg: '#FFD600', stickerInk: '#0B0C10', stickerBorder: '4px solid #FFFFFF',
    stickerShadow: '0 18px 44px rgba(0,0,0,0.44)', stickerRotate: 0,
    badgeBg: '#0B0C10', badgeInk: '#FFD600', badgeBorder: '2.5px solid #FFFFFF',
    danger: '#FFD600', success: '#34D399', radius: 14, decor: 'magazine-frame',
  },

  // === 2. Retro Computing, Print & Pop Culture (T15–T26) ===
  {
    code: 'T15', slug: 'classic-os-window', zh: '复古桌面', mood: 'bright',
    bg: 'linear-gradient(160deg, #D9E5F8 0%, #B4C8EA 100%)',
    ink: '#0F172A', muted: '#334155', hl: '#1D4ED8',
    cardBg: '#FAF9F4', cardInk: '#0F172A', cardBorder: '4.5px solid #0F172A',
    cardShadow: '12px 12px 0 #0F172A',
    card2Bg: '#E2E8F0', card2Ink: '#0F172A', card2Border: '4px solid #0F172A',
    stickerBg: '#1D4ED8', stickerInk: '#FFFFFF', stickerBorder: '4px solid #0F172A',
    stickerShadow: '9px 9px 0 #0F172A', stickerRotate: 0,
    badgeBg: '#FAF9F4', badgeInk: '#0F172A', badgeBorder: '3.5px solid #0F172A',
    danger: '#DC2626', success: '#059669', radius: 14, decor: 'pinstripe',
  },
  {
    code: 'T16', slug: 'cinema-35mm-film', zh: '35mm胶片', mood: 'dark',
    bg: 'radial-gradient(circle at 55% 45%, rgba(245,158,11,0.16), transparent 56%), linear-gradient(160deg, #1A1715 0%, #0C0B0A 100%)',
    ink: '#F5F0E6', muted: '#A8A29E', hl: '#F59E0B',
    cardBg: '#F4EFE6', cardInk: '#171412', cardBorder: '4px solid #F59E0B',
    cardShadow: '0 28px 64px rgba(0,0,0,0.7)',
    card2Bg: '#211E1B', card2Ink: '#F4EFE6', card2Border: '2px solid #57534E',
    stickerBg: '#F59E0B', stickerInk: '#14110F', stickerBorder: 'none',
    stickerShadow: '0 16px 40px rgba(245,158,11,0.34)', stickerRotate: -1.2,
    badgeBg: '#EF4444', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#EF4444', success: '#10B981', radius: 18, decor: 'film35',
  },
  {
    code: 'T17', slug: 'mint-matcha-pop', zh: '薄荷抹茶', mood: 'bright',
    bg: 'linear-gradient(155deg, #DCFCE7 0%, #8EE3AC 100%)',
    ink: '#062C1F', muted: '#166534', hl: '#EA4300',
    cardBg: '#FFFFFF', cardInk: '#062C1F', cardBorder: '4px solid #062C1F',
    cardShadow: '0 24px 52px rgba(6,44,31,0.18)',
    card2Bg: '#ECFDF5', card2Ink: '#064E3B', card2Border: '3px solid #059669',
    stickerBg: '#FF541F', stickerInk: '#FFFFFF', stickerBorder: '4px solid #062C1F',
    stickerShadow: '9px 9px 0 #062C1F', stickerRotate: 1.4,
    badgeBg: '#062C1F', badgeInk: '#DCFCE7', badgeBorder: 'none',
    danger: '#E11D48', success: '#059669', radius: 36, decor: 'dots-dark',
  },
  {
    code: 'T18', slug: 'kraft-classified', zh: '机密牛皮纸', mood: 'tactile',
    bg: 'linear-gradient(155deg, #DFC496 0%, #B38E54 100%)',
    ink: '#16120E', muted: '#44372B', hl: '#991B1B',
    cardBg: '#FAF3E3', cardInk: '#16120E', cardBorder: '4.5px solid #16120E',
    cardShadow: '12px 12px 0 rgba(22,18,14,0.85)',
    card2Bg: '#27201A', card2Ink: '#FAF3E3', card2Border: '3px solid #16120E',
    stickerBg: '#B91C1C', stickerInk: '#FFFFFF', stickerBorder: '4px solid #16120E',
    stickerShadow: '9px 9px 0 #16120E', stickerRotate: -1.8,
    badgeBg: '#16120E', badgeInk: '#FAF3E3', badgeBorder: 'none',
    danger: '#B91C1C', success: '#15803D', radius: 14, decor: 'kraft',
  },
  {
    code: 'T19', slug: 'lavender-dopamine', zh: '浅紫星爆', mood: 'bright',
    bg: 'linear-gradient(155deg, #EFE5FF 0%, #C29EFF 100%)',
    ink: '#15092A', muted: '#4C1D95', hl: '#6D28D9',
    cardBg: '#FFFFFF', cardInk: '#15092A', cardBorder: '4.5px solid #15092A',
    cardShadow: '12px 12px 0 #6D28D9',
    card2Bg: '#2E1065', card2Ink: '#F5F3FF', card2Border: '3.5px solid #15092A',
    stickerBg: '#D8FF00', stickerInk: '#15092A', stickerBorder: '4.5px solid #15092A',
    stickerShadow: '10px 10px 0 #6D28D9', stickerRotate: -1.6,
    badgeBg: '#6D28D9', badgeInk: '#FFFFFF', badgeBorder: '3px solid #15092A',
    danger: '#E11D48', success: '#059669', radius: 28, decor: 'grid-light-ink',
  },
  {
    code: 'T20', slug: 'sakura-manga-pop', zh: '东京樱粉', mood: 'bright',
    bg: 'linear-gradient(155deg, #FFE6F0 0%, #FFA8C9 100%)',
    ink: '#160914', muted: '#701A45', hl: '#BE123C',
    cardBg: '#FFFFFF', cardInk: '#160914', cardBorder: '5px solid #160914',
    cardShadow: '12px 12px 0 #160914',
    card2Bg: '#160914', card2Ink: '#FFFFFF', card2Border: '4px solid #E11D62',
    stickerBg: '#FFE600', stickerInk: '#160914', stickerBorder: '5px solid #160914',
    stickerShadow: '10px 10px 0 #E11D62', stickerRotate: 1.6,
    badgeBg: '#E11D62', badgeInk: '#FFFFFF', badgeBorder: '3.5px solid #160914',
    danger: '#E11D62', success: '#059669', radius: 28, decor: 'halftone-dark',
  },
  {
    code: 'T21', slug: 'liquid-chrome-ice', zh: '液态铬银', mood: 'dark',
    bg: 'radial-gradient(circle at 75% 30%, rgba(0,229,255,0.22), transparent 50%), linear-gradient(155deg, #060B12 0%, #102033 100%)',
    ink: '#F8FAFC', muted: '#94A3B8', hl: '#00E5FF',
    cardBg: 'linear-gradient(165deg, rgba(22,38,58,0.94) 0%, rgba(8,14,24,0.96) 100%)', cardInk: '#FFFFFF', cardBorder: '3px solid #00E5FF',
    cardShadow: '0 28px 68px rgba(0,0,0,0.7), inset 0 2px 0 rgba(255,255,255,0.35)',
    card2Bg: '#0A1320', card2Ink: '#CBD5E1', card2Border: '2px solid #334155',
    stickerBg: 'linear-gradient(180deg, #FFFFFF 0%, #CBD5E1 100%)', stickerInk: '#050A12', stickerBorder: '2px solid #00E5FF',
    stickerShadow: '0 18px 48px rgba(0,229,255,0.32)', stickerRotate: -1.2,
    badgeBg: 'rgba(0,229,255,0.15)', badgeInk: '#67E8F9', badgeBorder: '2px solid #00E5FF',
    danger: '#FF3366', success: '#00E5FF', radius: 26, decor: 'grid-cyan',
  },
  {
    code: 'T22', slug: 'vintage-chalkboard', zh: '黑板粉笔', mood: 'tactile',
    bg: 'linear-gradient(155deg, #24362E 0%, #111A16 100%)',
    ink: '#F8FAFC', muted: '#A7F3D0', hl: '#FCE166',
    cardBg: '#1A2822', cardInk: '#F8FAFC', cardBorder: '4px dashed #FCE166',
    cardShadow: '0 24px 56px rgba(0,0,0,0.52)',
    card2Bg: '#131E19', card2Ink: '#E2E8F0', card2Border: '3px dashed #7DD3FC',
    stickerBg: '#FCE166', stickerInk: '#111A16', stickerBorder: 'none',
    stickerShadow: '0 14px 36px rgba(0,0,0,0.38)', stickerRotate: -1.1,
    badgeBg: '#7DD3FC', badgeInk: '#0B1713', badgeBorder: 'none',
    danger: '#FB7185', success: '#4ADE80', radius: 18, decor: 'wood-frame',
  },
  {
    code: 'T23', slug: 'volt-split-flap', zh: '酸柠翻页', mood: 'bright',
    bg: 'linear-gradient(155deg, #DCFF36 0%, #ACE200 100%)',
    ink: '#0B0D10', muted: '#27272A', hl: '#0B0D10',
    cardBg: '#14171F', cardInk: '#FFFFFF', cardBorder: '4px solid #0B0D10',
    cardShadow: '0 26px 56px rgba(0,0,0,0.32)',
    card2Bg: '#FFFFFF', card2Ink: '#0B0D10', card2Border: '4px solid #0B0D10',
    stickerBg: '#0B0D10', stickerInk: '#DCFF36', stickerBorder: 'none',
    stickerShadow: '10px 10px 0 rgba(0,0,0,0.18)', stickerRotate: 0,
    badgeBg: '#0B0D10', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#E11D48', success: '#16A34A', radius: 16, decor: 'dots-dark',
  },
  {
    code: 'T24', slug: 'bauhaus-mondrian', zh: '包豪斯格', mood: 'bright',
    bg: '#FAF9F5',
    ink: '#0B0D12', muted: '#3F3F46', hl: '#0047E8',
    cardBg: '#0047E8', cardInk: '#FFFFFF', cardBorder: '7px solid #0B0D12',
    cardShadow: '12px 12px 0 #0B0D12',
    card2Bg: '#FFD400', card2Ink: '#0B0D12', card2Border: '7px solid #0B0D12',
    stickerBg: '#EB211A', stickerInk: '#FFFFFF', stickerBorder: '7px solid #0B0D12',
    stickerShadow: '10px 10px 0 #0B0D12', stickerRotate: 0,
    badgeBg: '#FFD400', badgeInk: '#0B0D12', badgeBorder: '5px solid #0B0D12',
    danger: '#EB211A', success: '#0047E8', radius: 0, decor: 'mondrian',
  },
  {
    code: 'T25', slug: 'burgundy-vinyl', zh: '酒红黑胶', mood: 'editorial',
    bg: 'radial-gradient(circle at 75% 40%, rgba(255,190,152,0.16), transparent 52%), linear-gradient(155deg, #6D122C 0%, #24030D 100%)',
    ink: '#FFF4EC', muted: '#FBCFE8', hl: '#FFBE98',
    cardBg: '#FFF5ED', cardInk: '#2D0612', cardBorder: '4px solid #FFBE98',
    cardShadow: '0 28px 64px rgba(0,0,0,0.58)',
    card2Bg: '#3D0818', card2Ink: '#FFF4EC', card2Border: '2.5px solid #FFBE98',
    stickerBg: '#FFBE98', stickerInk: '#28040E', stickerBorder: 'none',
    stickerShadow: '0 18px 42px rgba(0,0,0,0.45)', stickerRotate: -1.3,
    badgeBg: '#C9184A', badgeInk: '#FFFFFF', badgeBorder: '2px solid #FFBE98',
    danger: '#FB7185', success: '#34D399', radius: 24, decor: 'vinyl',
  },
  {
    code: 'T26', slug: 'sky-thermal-receipt', zh: '晴空小票', mood: 'bright',
    bg: 'linear-gradient(155deg, #52C7FF 0%, #007CE0 100%)',
    ink: '#FFFFFF', muted: '#E0F2FE', hl: '#FFE600',
    cardBg: '#FDFDFB', cardInk: '#0E1218', cardBorder: '4px solid #0E1218',
    cardShadow: '12px 12px 0 rgba(14,18,24,0.36)',
    card2Bg: '#092B4C', card2Ink: '#FFFFFF', card2Border: '3px solid #7DD3FC',
    stickerBg: '#FF331F', stickerInk: '#FFFFFF', stickerBorder: '4px solid #0E1218',
    stickerShadow: '9px 9px 0 rgba(14,18,24,0.42)', stickerRotate: -1.4,
    badgeBg: '#0E1218', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#FF331F', success: '#10B981', radius: 12, decor: 'dots-light',
  },

  // === 3. Tactile Materials, Maps & Artifacts (T27–T44) ===
  {
    code: 'T27', slug: 'holographic-pearl', zh: '镭射珍珠', mood: 'bright',
    bg: 'linear-gradient(130deg, #9CF6FF 0%, #FFC2E8 34%, #FFF3A8 68%, #BDC0FF 100%)',
    ink: '#0A0B10', muted: '#334155', hl: '#6D28D9',
    cardBg: 'rgba(255,255,255,0.92)', cardInk: '#0A0B10', cardBorder: '3px solid #FFFFFF',
    cardShadow: '0 28px 60px rgba(30,41,59,0.2)',
    card2Bg: '#0F121C', card2Ink: '#FFFFFF', card2Border: '2px solid rgba(255,255,255,0.5)',
    stickerBg: '#0A0B10', stickerInk: '#FFFFFF', stickerBorder: '3px solid #FFFFFF',
    stickerShadow: '0 18px 44px rgba(10,11,16,0.28)', stickerRotate: 1.4,
    badgeBg: '#FFFFFF', badgeInk: '#0A0B10', badgeBorder: '2.5px solid #0A0B10',
    danger: '#E11D48', success: '#059669', radius: 34, decor: 'clean',
  },
  {
    code: 'T28', slug: 'carbon-checkered-flag', zh: '赛道碳纤', mood: 'dark',
    bg: 'linear-gradient(155deg, #1E222C 0%, #080A0D 100%)',
    ink: '#FFFFFF', muted: '#9CA3AF', hl: '#FF2A00',
    cardBg: '#14171F', cardInk: '#FFFFFF', cardBorder: '4px solid #FF1E00',
    cardShadow: '0 28px 60px rgba(0,0,0,0.68)',
    card2Bg: '#0C0E13', card2Ink: '#E5E7EB', card2Border: '2.5px solid #374151',
    stickerBg: '#FF1E00', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 18px 44px rgba(255,30,0,0.38)', stickerRotate: -1.6,
    badgeBg: '#00E676', badgeInk: '#051B0E', badgeBorder: 'none',
    danger: '#FF1E00', success: '#00E676', radius: 14, decor: 'carbon-checker',
  },
  {
    code: 'T29', slug: 'vintage-airmail-stamp', zh: '航空邮票', mood: 'editorial',
    bg: 'linear-gradient(160deg, #FAF6EE 0%, #EFE8D8 100%)',
    ink: '#0E1C36', muted: '#475569', hl: '#1352C8',
    cardBg: '#FFFFFF', cardInk: '#0E1C36', cardBorder: '4.5px dashed #1352C8',
    cardShadow: '0 22px 48px rgba(14,28,54,0.16)',
    card2Bg: '#1352C8', card2Ink: '#FFFFFF', card2Border: '3px solid #0E1C36',
    stickerBg: '#E02B20', stickerInk: '#FFFFFF', stickerBorder: '3.5px solid #0E1C36',
    stickerShadow: '9px 9px 0 #0E1C36', stickerRotate: -1.3,
    badgeBg: '#1352C8', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#E02B20', success: '#059669', radius: 18, decor: 'airmail',
  },
  {
    code: 'T30', slug: 'spiral-notebook-grid', zh: '线圈手账', mood: 'bright',
    bg: 'linear-gradient(165deg, #FEFCE4 0%, #F5EAAA 100%)',
    ink: '#141B2D', muted: '#475569', hl: '#E03512',
    cardBg: '#FFFFFF', cardInk: '#141B2D', cardBorder: '4px solid #141B2D',
    cardShadow: '10px 10px 0 rgba(20,27,45,0.22)',
    card2Bg: '#141B2D', card2Ink: '#FEFCE4', card2Border: '3px solid #141B2D',
    stickerBg: '#FF4D29', stickerInk: '#FFFFFF', stickerBorder: '4px solid #141B2D',
    stickerShadow: '8px 8px 0 #141B2D', stickerRotate: 1.4,
    badgeBg: '#10B981', badgeInk: '#04261C', badgeBorder: '3px solid #141B2D',
    danger: '#E11D48', success: '#059669', radius: 20, decor: 'notebook',
  },
  {
    code: 'T31', slug: 'royal-purple-topo', zh: '紫晶地形', mood: 'dark',
    bg: 'linear-gradient(155deg, #6D28D9 0%, #270D58 100%)',
    ink: '#FFFFFF', muted: '#DDD6FE', hl: '#FFB347',
    cardBg: '#1D0942', cardInk: '#FFFFFF', cardBorder: '3.5px solid #FFB347',
    cardShadow: '0 28px 64px rgba(10,3,26,0.62)',
    card2Bg: 'rgba(255,255,255,0.12)', card2Ink: '#FFFFFF', card2Border: '2px solid rgba(255,255,255,0.35)',
    stickerBg: '#FF551A', stickerInk: '#FFFFFF', stickerBorder: '3px solid #FFE4C4',
    stickerShadow: '0 18px 44px rgba(255,85,26,0.42)', stickerRotate: -1.4,
    badgeBg: '#FFB347', badgeInk: '#1F0847', badgeBorder: 'none',
    danger: '#FF4D6D', success: '#34D399', radius: 28, decor: 'topo',
  },
  {
    code: 'T32', slug: 'crt-oscilloscope', zh: '示波器绿', mood: 'dark',
    bg: 'radial-gradient(circle at 50% 50%, #0A2E20 0%, #020A07 100%)',
    ink: '#E8FFF4', muted: '#6EE7B7', hl: '#00FF85',
    cardBg: '#041710', cardInk: '#E8FFF4', cardBorder: '3.5px solid #00FF85',
    cardShadow: '0 0 36px rgba(0,255,133,0.22), 0 24px 56px rgba(0,0,0,0.75)',
    card2Bg: '#03100B', card2Ink: '#A7F3D0', card2Border: '2px solid #047857',
    stickerBg: '#00FF85', stickerInk: '#02120B', stickerBorder: 'none',
    stickerShadow: '0 0 32px rgba(0,255,133,0.42)', stickerRotate: 0,
    badgeBg: 'rgba(255,184,0,0.16)', badgeInk: '#FFB800', badgeBorder: '2.5px solid #FFB800',
    danger: '#FF4757', success: '#00FF85', radius: 18, decor: 'oscilloscope',
  },
  {
    code: 'T33', slug: 'kyoto-washi-seal', zh: '京都宣纸', mood: 'editorial',
    bg: 'linear-gradient(160deg, #ECE5D6 0%, #D2C5AC 100%)',
    ink: '#171A21', muted: '#4B5563', hl: '#B91C1C',
    cardBg: '#FAF7F0', cardInk: '#171A21', cardBorder: '3.5px solid #C59B38',
    cardShadow: '0 24px 52px rgba(23,26,33,0.18)',
    card2Bg: '#1F232C', card2Ink: '#FAF7F0', card2Border: '3px solid #C59B38',
    stickerBg: '#C81E1E', stickerInk: '#FFFFFF', stickerBorder: '3px solid #FAF7F0',
    stickerShadow: '0 16px 36px rgba(200,30,30,0.32)', stickerRotate: 0,
    badgeBg: '#171A21', badgeInk: '#F3D27A', badgeBorder: '2px solid #C59B38',
    danger: '#C81E1E', success: '#15803D', radius: 12, decor: 'gold-frame',
  },
  {
    code: 'T34', slug: 'frosted-aurora-glass', zh: '磨砂玻璃', mood: 'dark',
    bg: 'radial-gradient(circle at 18% 22%, #FF5E62 0%, transparent 52%), radial-gradient(circle at 82% 26%, #00B4D8 0%, transparent 52%), linear-gradient(155deg, #1E1B4B 0%, #1D4ED8 55%, #090D1A 100%)',
    ink: '#FFFFFF', muted: '#E0E7FF', hl: '#FFF08A',
    cardBg: 'rgba(15,23,42,0.74)', cardInk: '#FFFFFF', cardBorder: '2.5px solid rgba(255,255,255,0.48)',
    cardShadow: '0 30px 68px rgba(0,0,0,0.45)',
    card2Bg: 'rgba(255,255,255,0.16)', card2Ink: '#FFFFFF', card2Border: '2px solid rgba(255,255,255,0.38)',
    stickerBg: '#FFF08A', stickerInk: '#0F172A', stickerBorder: '2px solid #FFFFFF',
    stickerShadow: '0 18px 44px rgba(0,0,0,0.34)', stickerRotate: 1.2,
    badgeBg: 'rgba(15,23,42,0.68)', badgeInk: '#FFFFFF', badgeBorder: '2px solid rgba(255,255,255,0.48)',
    danger: '#FF4D6D', success: '#34D399', radius: 36, decor: 'clean',
  },
  {
    code: 'T35', slug: 'broadway-marquee', zh: '霓虹灯泡', mood: 'dark',
    bg: 'linear-gradient(160deg, #17233B 0%, #060912 100%)',
    ink: '#FFFDF5', muted: '#CBD5E1', hl: '#F5C451',
    cardBg: '#FFFDF5', cardInk: '#111827', cardBorder: '5px solid #F5C451',
    cardShadow: '0 0 36px rgba(245,196,81,0.3), 0 26px 60px rgba(0,0,0,0.65)',
    card2Bg: '#1E293B', card2Ink: '#FFFDF5', card2Border: '3px solid #F5C451',
    stickerBg: '#C81D25', stickerInk: '#FFFFFF', stickerBorder: '3.5px solid #F5C451',
    stickerShadow: '0 18px 42px rgba(0,0,0,0.5)', stickerRotate: -1.2,
    badgeBg: '#F5C451', badgeInk: '#111827', badgeBorder: 'none',
    danger: '#EF4444', success: '#10B981', radius: 20, decor: 'marquee',
  },
  {
    code: 'T36', slug: 'salmon-financial-press', zh: '金融鲑粉', mood: 'editorial',
    bg: 'linear-gradient(160deg, #FCDCC7 0%, #ECB898 100%)',
    ink: '#191412', muted: '#57463E', hl: '#8C1D40',
    cardBg: '#FFF9F4', cardInk: '#191412', cardBorder: '4px solid #191412',
    cardShadow: '10px 10px 0 #8C1D40',
    card2Bg: '#191412', card2Ink: '#FCDCC7', card2Border: '3px solid #8C1D40',
    stickerBg: '#8C1D40', stickerInk: '#FFFFFF', stickerBorder: '3px solid #191412',
    stickerShadow: '8px 8px 0 #191412', stickerRotate: 0,
    badgeBg: '#0D7680', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#991B1B', success: '#0D7680', radius: 10, decor: 'newsprint',
  },
  {
    code: 'T37', slug: 'rgb-glitch-chroma', zh: '故障色差', mood: 'dark',
    bg: '#06060A',
    ink: '#FFFFFF', muted: '#A1A1AA', hl: '#00F0FF',
    cardBg: '#0E0E15', cardInk: '#FFFFFF', cardBorder: '3.5px solid #00F0FF',
    cardShadow: '-7px -4px 0 #00F0FF, 7px 6px 0 #FF004C',
    card2Bg: '#151520', card2Ink: '#F4F4F5', card2Border: '3px solid #FF004C',
    stickerBg: '#FF004C', stickerInk: '#FFFFFF', stickerBorder: '3px solid #FFFFFF',
    stickerShadow: '-6px 6px 0 #00F0FF', stickerRotate: -1.4,
    badgeBg: '#00F0FF', badgeInk: '#050508', badgeBorder: 'none',
    danger: '#FF004C', success: '#00F0FF', radius: 8, decor: 'glitch',
  },
  {
    code: 'T38', slug: 'retro-80s-cassette', zh: '复古卡带', mood: 'tactile',
    bg: 'linear-gradient(155deg, #243E4B 0%, #0D1A21 100%)',
    ink: '#F6EFE2', muted: '#94A3B8', hl: '#FFD200',
    cardBg: '#F6EFE2', cardInk: '#111D24', cardBorder: '4.5px solid #E83A28',
    cardShadow: '0 26px 56px rgba(0,0,0,0.56)',
    card2Bg: '#152832', card2Ink: '#F6EFE2', card2Border: '3px solid #26B5C8',
    stickerBg: '#E83A28', stickerInk: '#FFFFFF', stickerBorder: '3px solid #FFD200',
    stickerShadow: '0 16px 38px rgba(0,0,0,0.45)', stickerRotate: -1.2,
    badgeBg: '#FFD200', badgeInk: '#0D1A21', badgeBorder: 'none',
    danger: '#E83A28', success: '#26B5C8', radius: 20, decor: 'cassette',
  },
  {
    code: 'T39', slug: 'interstate-highway-sign', zh: '高速路牌', mood: 'editorial',
    bg: 'linear-gradient(160deg, #007E55 0%, #004A31 100%)',
    ink: '#FFFFFF', muted: '#A7F3D0', hl: '#FFD400',
    cardBg: '#003D28', cardInk: '#FFFFFF', cardBorder: '5px solid #FFFFFF',
    cardShadow: '0 24px 54px rgba(0,0,0,0.45)',
    card2Bg: '#FFFFFF', card2Ink: '#003D28', card2Border: '4px solid #003D28',
    stickerBg: '#FFD400', stickerInk: '#06261B', stickerBorder: '4px solid #FFFFFF',
    stickerShadow: '0 16px 38px rgba(0,0,0,0.36)', stickerRotate: 0,
    badgeBg: '#1D4ED8', badgeInk: '#FFFFFF', badgeBorder: '3px solid #FFFFFF',
    danger: '#EF4444', success: '#FFD400', radius: 22, decor: 'magazine-frame',
  },
  {
    code: 'T40', slug: 'cobalt-porcelain-tile', zh: '青花花砖', mood: 'bright',
    bg: 'linear-gradient(160deg, #FAFCFF 0%, #E1ECFF 100%)',
    ink: '#0A1D56', muted: '#3B5998', hl: '#1845B5',
    cardBg: '#FFFFFF', cardInk: '#0A1D56', cardBorder: '4.5px solid #1845B5',
    cardShadow: '0 24px 52px rgba(24,69,181,0.18)',
    card2Bg: '#1845B5', card2Ink: '#FFFFFF', card2Border: '3px solid #0A1D56',
    stickerBg: '#1845B5', stickerInk: '#FFFFFF', stickerBorder: '3.5px solid #D97706',
    stickerShadow: '0 16px 38px rgba(10,29,86,0.28)', stickerRotate: 0,
    badgeBg: '#D97706', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#DC2626', success: '#1845B5', radius: 18, decor: 'porcelain-tile',
  },
  {
    code: 'T41', slug: 'dunhuang-mineral-gold', zh: '敦煌青绿', mood: 'editorial',
    bg: 'linear-gradient(155deg, #136B6E 0%, #062D32 100%)',
    ink: '#FDF4E0', muted: '#99F6E4', hl: '#F7CD62',
    cardBg: '#FDF4E0', cardInk: '#0A2E33', cardBorder: '4.5px solid #F7CD62',
    cardShadow: '0 26px 58px rgba(0,0,0,0.52)',
    card2Bg: '#0A3D42', card2Ink: '#FDF4E0', card2Border: '3px solid #F7CD62',
    stickerBg: '#D93927', stickerInk: '#FFFFFF', stickerBorder: '3px solid #F7CD62',
    stickerShadow: '0 18px 42px rgba(0,0,0,0.44)', stickerRotate: 0,
    badgeBg: '#F7CD62', badgeInk: '#072C30', badgeBorder: 'none',
    danger: '#D93927', success: '#34D399', radius: 16, decor: 'gold-frame',
  },
  {
    code: 'T42', slug: 'retro-mechanical-keycap', zh: '机械键帽', mood: 'tactile',
    bg: 'linear-gradient(155deg, #2B303A 0%, #14171D 100%)',
    ink: '#F6F2E9', muted: '#9CA3AF', hl: '#FA6B46',
    cardBg: '#F6F2E9', cardInk: '#171A21', cardBorder: '3px solid #FFFFFF', keycapCardBottom: '12px solid #BFB6A4',
    cardShadow: '0 26px 56px rgba(0,0,0,0.56)',
    card2Bg: '#007B87', card2Ink: '#FFFFFF', card2Border: '3px solid #5EEAD4',
    stickerBg: '#FA6B46', stickerInk: '#FFFFFF', stickerBorder: 'none', keycapBottom: '11px solid #A83214',
    stickerShadow: '0 20px 44px rgba(0,0,0,0.48)', stickerRotate: 0,
    badgeBg: '#0098A6', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#FA6B46', success: '#2DD4BF', radius: 22, decor: 'dots-light',
  },
  {
    code: 'T43', slug: 'art-deco-black-gold', zh: '装饰黑金', mood: 'dark',
    bg: 'radial-gradient(circle at 50% 25%, rgba(194,138,32,0.22), transparent 55%), linear-gradient(160deg, #0E1324 0%, #04050A 100%)',
    ink: '#FDF5E6', muted: '#D6C7A9', hl: '#F7D27A',
    cardBg: '#0B0F1C', cardInk: '#FDF5E6', cardBorder: '4px solid #D4A23A',
    cardShadow: '0 28px 64px rgba(0,0,0,0.72)',
    card2Bg: '#151B2E', card2Ink: '#FDE68A', card2Border: '2.5px solid #D4A23A',
    stickerBg: 'linear-gradient(180deg, #FCE49D 0%, #C28A20 100%)', stickerInk: '#090C15', stickerBorder: 'none',
    stickerShadow: '0 18px 44px rgba(194,138,32,0.35)', stickerRotate: 0,
    badgeBg: '#0B8F78', badgeInk: '#FFFFFF', badgeBorder: '2px solid #FCE49D',
    danger: '#EF4444', success: '#10B981', radius: 10, decor: 'gold-frame',
  },
  {
    code: 'T44', slug: 'layered-papercut-depth', zh: '立体剪纸', mood: 'bright',
    bg: 'linear-gradient(165deg, #FFF7EB 0%, #FDE5C4 100%)',
    ink: '#172554', muted: '#475569', hl: '#E04F08',
    cardBg: '#FFFFFF', cardInk: '#172554', cardBorder: 'none',
    cardShadow: '0 26px 56px rgba(23,37,84,0.16)',
    card2Bg: '#14867E', card2Ink: '#FFFFFF', card2Border: 'none',
    stickerBg: '#F26A21', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 18px 40px rgba(242,106,33,0.34)', stickerRotate: -1.4,
    badgeBg: '#1D3B8B', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#E11D48', success: '#14867E', radius: 32, decor: 'papercut',
  },

  // === 4. Architecture, Craft & Scientific Instrumentation (T45–T54) ===
  {
    code: 'T45', slug: 'metro-transit-map', zh: '地铁导视', mood: 'bright',
    bg: '#F7F5EE',
    ink: '#0F172A', muted: '#475569', hl: '#003688',
    cardBg: '#FFFFFF', cardInk: '#0F172A', cardBorder: '5px solid #003688',
    cardShadow: '12px 12px 0 rgba(0,54,136,0.2)',
    card2Bg: '#003688', card2Ink: '#FFFFFF', card2Border: '4px solid #0F172A',
    stickerBg: '#E1251B', stickerInk: '#FFFFFF', stickerBorder: '4px solid #FFFFFF',
    stickerShadow: '0 16px 38px rgba(225,37,27,0.32)', stickerRotate: 0,
    badgeBg: '#003688', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#E1251B', success: '#0098D4', radius: 22, decor: 'metro',
  },
  {
    code: 'T46', slug: 'pixel-8bit-arcade', zh: '八位像素', mood: 'dark',
    bg: 'linear-gradient(160deg, #1E1558 0%, #090621 100%)',
    ink: '#FFFFFF', muted: '#C4B5FD', hl: '#FFD93D',
    cardBg: '#120C38', cardInk: '#FFFFFF', cardBorder: '5px solid #00F5D4',
    cardShadow: '12px 12px 0 #050314',
    card2Bg: '#241966', card2Ink: '#FFD93D', card2Border: '4px solid #FFFFFF',
    stickerBg: '#FF2E63', stickerInk: '#FFFFFF', stickerBorder: '5px solid #FFFFFF',
    stickerShadow: '10px 10px 0 #050314', stickerRotate: 0,
    badgeBg: '#FFD93D', badgeInk: '#090621', badgeBorder: '4px solid #090621',
    danger: '#FF2E63', success: '#00F5D4', radius: 0, decor: 'grid-dark',
  },
  {
    code: 'T47', slug: 'italian-terrazzo', zh: '意式水磨石', mood: 'bright',
    bg: 'linear-gradient(160deg, #F6F1E9 0%, #E7DED0 100%)',
    ink: '#171717', muted: '#57534E', hl: '#D6401F',
    cardBg: '#FFFFFF', cardInk: '#171717', cardBorder: '4.5px solid #171717',
    cardShadow: '12px 12px 0 #1E4EC7',
    card2Bg: '#1E4EC7', card2Ink: '#FFFFFF', card2Border: '4px solid #171717',
    stickerBg: '#DF4B2A', stickerInk: '#FFFFFF', stickerBorder: '4.5px solid #171717',
    stickerShadow: '10px 10px 0 #1E4EC7', stickerRotate: 1.3,
    badgeBg: '#1E4EC7', badgeInk: '#FFFFFF', badgeBorder: '3.5px solid #171717',
    danger: '#DF4B2A', success: '#13825D', radius: 24, decor: 'terrazzo',
  },
  {
    code: 'T48', slug: 'saddle-leather-stitch', zh: '马鞍皮革', mood: 'tactile',
    bg: 'radial-gradient(circle at 50% 45%, #884722 0%, #381707 100%)',
    ink: '#FDF4E4', muted: '#FDE68A', hl: '#F5CE74',
    cardBg: '#2A1206', cardInk: '#FDF4E4', cardBorder: '3.5px dashed #F5CE74',
    cardShadow: '0 28px 60px rgba(0,0,0,0.62)',
    card2Bg: '#FDF4E4', card2Ink: '#2A1206', card2Border: '4px solid #834420',
    stickerBg: '#F5CE74', stickerInk: '#260F04', stickerBorder: 'none',
    stickerShadow: '0 16px 40px rgba(0,0,0,0.45)', stickerRotate: -1.1,
    badgeBg: '#2A1206', badgeInk: '#F5CE74', badgeBorder: '2.5px solid #F5CE74',
    danger: '#EF4444', success: '#34D399', radius: 22, decor: 'leather',
  },
  {
    code: 'T49', slug: 'swiss-concrete-clock', zh: '清水混凝土', mood: 'bright',
    bg: 'linear-gradient(155deg, #CFD4DA 0%, #A3AAB3 100%)',
    ink: '#111316', muted: '#374151', hl: '#D10511',
    cardBg: '#14171C', cardInk: '#FFFFFF', cardBorder: 'none',
    cardShadow: '0 28px 60px rgba(17,19,22,0.34)',
    card2Bg: '#F8FAFC', card2Ink: '#111316', card2Border: '3px solid #111316',
    stickerBg: '#E30613', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 18px 42px rgba(227,6,19,0.34)', stickerRotate: 0,
    badgeBg: '#111316', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#E30613', success: '#16A34A', radius: 14, decor: 'concrete',
  },
  {
    code: 'T50', slug: 'ukiyoe-woodblock-wave', zh: '浮世绘浪', mood: 'editorial',
    bg: 'linear-gradient(160deg, #F5EBD4 0%, #E1CCA3 100%)',
    ink: '#141B29', muted: '#334155', hl: '#C72F1E',
    cardBg: '#173766', cardInk: '#FAF5E8', cardBorder: '4.5px solid #141B29',
    cardShadow: '12px 12px 0 rgba(20,27,41,0.28)',
    card2Bg: '#FAF5E8', card2Ink: '#141B29', card2Border: '4px solid #173766',
    stickerBg: '#D13825', stickerInk: '#FFFFFF', stickerBorder: '4px solid #141B29',
    stickerShadow: '9px 9px 0 #141B29', stickerRotate: -1.2,
    badgeBg: '#173766', badgeInk: '#FAF5E8', badgeBorder: 'none',
    danger: '#D13825', success: '#0F766E', radius: 16, decor: 'ukiyoe',
  },
  {
    code: 'T51', slug: 'intaglio-banknote', zh: '雕版纸币', mood: 'editorial',
    bg: 'linear-gradient(160deg, #EAEFE3 0%, #CDD9C0 100%)',
    ink: '#133525', muted: '#365344', hl: '#9E6810',
    cardBg: '#F9FBF7', cardInk: '#133525', cardBorder: '4.5px double #1D6846',
    cardShadow: '0 22px 50px rgba(19,53,37,0.18)',
    card2Bg: '#143A29', card2Ink: '#EAEFE3', card2Border: '3px solid #B67E1E',
    stickerBg: '#1D6846', stickerInk: '#FFFFFF', stickerBorder: '3px solid #B67E1E',
    stickerShadow: '0 16px 38px rgba(19,53,37,0.28)', stickerRotate: 0,
    badgeBg: '#B67E1E', badgeInk: '#FFFFFF', badgeBorder: 'none',
    danger: '#B91C1C', success: '#1D6846', radius: 16, decor: 'banknote',
  },
  {
    code: 'T52', slug: 'flir-thermal-infrared', zh: '红外热像', mood: 'dark',
    bg: 'radial-gradient(circle at 68% 42%, rgba(255,119,0,0.42), rgba(214,27,122,0.34) 40%, transparent 72%), linear-gradient(155deg, #160745 0%, #090320 100%)',
    ink: '#FFFFFF', muted: '#FBCFE8', hl: '#FFEE38',
    cardBg: 'rgba(15,5,44,0.9)', cardInk: '#FFFFFF', cardBorder: '3.5px solid #FF7700',
    cardShadow: '0 26px 60px rgba(0,0,0,0.68)',
    card2Bg: '#220A58', card2Ink: '#FFEE38', card2Border: '2.5px solid #D61B7A',
    stickerBg: 'linear-gradient(90deg, #FF4D00 0%, #FFB800 100%)', stickerInk: '#0D0326', stickerBorder: '3px solid #FFEE38',
    stickerShadow: '0 18px 46px rgba(255,119,0,0.42)', stickerRotate: -1.2,
    badgeBg: '#FFEE38', badgeInk: '#12063B', badgeBorder: 'none',
    danger: '#FF2A55', success: '#FFEE38', radius: 18, decor: 'blueprint',
  },
  {
    code: 'T53', slug: 'ruby-gold-pcb', zh: '镀金电路板', mood: 'tactile',
    bg: 'linear-gradient(155deg, #8A1620 0%, #42070C 100%)',
    ink: '#FAF8F2', muted: '#FECACA', hl: '#F2C14E',
    cardBg: '#14161B', cardInk: '#FAF8F2', cardBorder: '4px solid #F2C14E',
    cardShadow: '0 28px 64px rgba(0,0,0,0.65)',
    card2Bg: '#5C0D14', card2Ink: '#F2C14E', card2Border: '2.5px solid #F2C14E',
    stickerBg: '#F2C14E', stickerInk: '#14161B', stickerBorder: 'none',
    stickerShadow: '0 18px 42px rgba(0,0,0,0.48)', stickerRotate: 0,
    badgeBg: '#14161B', badgeInk: '#F2C14E', badgeBorder: '2.5px solid #F2C14E',
    danger: '#FF4D4D', success: '#F2C14E', radius: 14, decor: 'pcb',
  },
  {
    code: 'T54', slug: 'cathedral-stained-glass', zh: '彩绘玻璃', mood: 'bright',
    bg: 'linear-gradient(160deg, #FFFDF7 0%, #EADEC5 100%)',
    ink: '#111318', muted: '#4B5563', hl: '#1D4ED8',
    cardBg: '#FFFFFF', cardInk: '#111318', cardBorder: '5px solid #111318',
    cardShadow: '12px 12px 0 #1D4ED8',
    card2Bg: '#1D4ED8', card2Ink: '#FFFFFF', card2Border: '4.5px solid #111318',
    stickerBg: '#DC2626', stickerInk: '#FFFFFF', stickerBorder: '4.5px solid #111318',
    stickerShadow: '10px 10px 0 #F59E0B', stickerRotate: 0,
    badgeBg: '#F59E0B', badgeInk: '#111318', badgeBorder: '3.5px solid #111318',
    danger: '#DC2626', success: '#059669', radius: 20, decor: 'stained-glass',
  },

  // === 5. Native Skeleton Flagship Skins (T55–T67) ===
  {
    code: 'T55', slug: 'cyber-swarm-emerald', zh: '红叉绿蜂群', mood: 'dark',
    bg: 'linear-gradient(115deg, #15171F 0% 49.5%, #06281E 50.5% 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#10F5A0',
    cardBg: '#072E22', cardInk: '#FFFFFF', cardBorder: '3.5px solid #10F5A0',
    cardShadow: '0 26px 60px rgba(0,0,0,0.65), 0 0 32px rgba(16,245,160,0.2)',
    card2Bg: '#181A24', card2Ink: '#E2E8F0', card2Border: '3px solid #FF2A3B',
    stickerBg: '#FFE642', stickerInk: '#061A14', stickerBorder: 'none',
    stickerShadow: '0 18px 42px rgba(0,0,0,0.45)', stickerRotate: -1.3,
    badgeBg: '#0D1117', badgeInk: '#FFE642', badgeBorder: '2.5px solid #FFE642',
    danger: '#FF2A3B', success: '#10F5A0', radius: 26, decor: 'grid-dark',
  },
  {
    code: 'T56', slug: 'solar-amber-obsidian', zh: '鎏金暗夜', mood: 'dark',
    bg: 'radial-gradient(circle at 50% 42%, rgba(255,122,0,0.28), transparent 58%), linear-gradient(165deg, #1E1308 0%, #050507 100%)',
    ink: '#FFFFFF', muted: '#D6D3D1', hl: '#FFB800',
    cardBg: '#14110E', cardInk: '#FFFFFF', cardBorder: '3.5px solid #FFB800',
    cardShadow: '0 28px 64px rgba(0,0,0,0.72)',
    card2Bg: '#1C1917', card2Ink: '#FDE68A', card2Border: '2px solid #78350F',
    stickerBg: '#FFFFFF', stickerInk: '#09090B', stickerBorder: '4px solid #FFB800',
    stickerShadow: '0 20px 50px rgba(255,140,0,0.34)', stickerRotate: -1.6,
    badgeBg: 'rgba(255,184,0,0.16)', badgeInk: '#FFD24D', badgeBorder: '2px solid #FFB800',
    danger: '#FF3B30', success: '#FFB800', radius: 24, decor: 'clean',
  },
  {
    code: 'T57', slug: 'ivory-klein-electric', zh: '暖纸电蓝', mood: 'bright',
    bg: 'linear-gradient(108deg, #F5F1E8 0% 49%, #1442FF 49.5% 100%)',
    ink: '#111318', inkOnDark: '#FFFFFF', muted: '#475569', hl: '#E62229',
    cardBg: '#1138DF', cardInk: '#FFFFFF', cardBorder: '4.5px solid #0B0D13',
    cardShadow: '12px 12px 0 #0B0D13',
    card2Bg: '#FFFFFF', card2Ink: '#111318', card2Border: '4.5px solid #111318',
    stickerBg: '#FFE600', stickerInk: '#0B0D13', stickerBorder: '4.5px solid #0B0D13',
    stickerShadow: '9px 9px 0 #0B0D13', stickerRotate: -1.4,
    badgeBg: '#0B0D13', badgeInk: '#FFE600', badgeBorder: 'none',
    danger: '#E62229', success: '#FFE600', radius: 24, decor: 'dots-dark',
  },
  {
    code: 'T58', slug: 'deep-space-reactor', zh: '深空反应堆', mood: 'dark',
    bg: 'radial-gradient(circle at 60% 46%, rgba(255,122,24,0.22), transparent 52%), linear-gradient(160deg, #131B2E 0%, #04060C 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#FF7A18',
    cardBg: '#0E1526', cardInk: '#FFFFFF', cardBorder: '3.5px solid #38F2FF',
    cardShadow: '0 28px 64px rgba(0,0,0,0.72), 0 0 28px rgba(56,242,255,0.18)',
    card2Bg: '#161F33', card2Ink: '#CBD5E1', card2Border: '2px solid #334155',
    stickerBg: 'linear-gradient(135deg, #FF7A18 0%, #FF3B00 100%)', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 18px 46px rgba(255,122,24,0.4)', stickerRotate: 0,
    badgeBg: 'rgba(255,122,24,0.16)', badgeInk: '#FFB366', badgeBorder: '2px solid #FF7A18',
    danger: '#FF2A3B', success: '#38F2FF', radius: 26, decor: 'grid-cyan',
  },
  {
    code: 'T59', slug: 'gallery-white-crimson', zh: '白瓷绯红', mood: 'bright',
    bg: 'linear-gradient(165deg, #FFFFFF 0%, #ECE8DF 100%)',
    ink: '#0D0E12', muted: '#52525B', hl: '#E61C24',
    cardBg: '#0D0E12', cardInk: '#FFFFFF', cardBorder: 'none',
    cardShadow: '0 26px 56px rgba(13,14,18,0.24)',
    card2Bg: '#FFFFFF', card2Ink: '#0D0E12', card2Border: '4px solid #0D0E12',
    stickerBg: '#E61C24', stickerInk: '#FFFFFF', stickerBorder: '5px solid #0D0E12',
    stickerShadow: '0 18px 40px rgba(230,28,36,0.32)', stickerRotate: -1.6,
    badgeBg: '#0D0E12', badgeInk: '#FFE84D', badgeBorder: 'none',
    danger: '#E61C24', success: '#16A34A', radius: 22, decor: 'grid-light-ink',
  },
  {
    code: 'T60', slug: 'brutalist-volt-black', zh: '黑底酸柠', mood: 'dark',
    bg: '#08090C',
    ink: '#FFFFFF', muted: '#A1A1AA', hl: '#C8FF00',
    cardBg: '#C8FF00', cardInk: '#08090C', cardBorder: '6px solid #FFFFFF',
    cardShadow: '0 24px 56px rgba(0,0,0,0.65)',
    card2Bg: '#14161D', card2Ink: '#FFFFFF', card2Border: '4px solid #FFFFFF',
    stickerBg: '#C8FF00', stickerInk: '#08090C', stickerBorder: '5px solid #FFFFFF',
    stickerShadow: '0 16px 42px rgba(200,255,0,0.28)', stickerRotate: 0,
    badgeBg: '#FFFFFF', badgeInk: '#08090C', badgeBorder: 'none',
    danger: '#FF2A3B', success: '#C8FF00', radius: 12, decor: 'clean',
  },
  {
    code: 'T61', slug: 'studio-charcoal-neon', zh: '炭黑荧光黄', mood: 'dark',
    bg: 'linear-gradient(155deg, #171D2B 0%, #06080D 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#FF2442',
    cardBg: 'linear-gradient(165deg, #22293A 0%, #111520 100%)', cardInk: '#FFFFFF', cardBorder: '2.5px solid rgba(255,255,255,0.16)',
    cardShadow: '0 34px 72px rgba(0,0,0,0.68)',
    card2Bg: '#10141E', card2Ink: '#E2E8F0', card2Border: '2px solid #334155',
    stickerBg: '#FFE600', stickerInk: '#0A0C10', stickerBorder: '4px solid #0A0C10',
    stickerShadow: '12px 12px 0 #10F5A0', stickerRotate: 1.5,
    badgeBg: 'rgba(255,230,0,0.12)', badgeInk: '#FFE600', badgeBorder: '2.5px solid #FFE600',
    danger: '#FF1E3C', success: '#10F5A0', radius: 28, decor: 'grid-dark',
  },
  {
    code: 'T62', slug: 'navy-cyan-porcelain', zh: '电青白金', mood: 'dark',
    bg: 'radial-gradient(circle at 65% 50%, rgba(0,229,255,0.18), transparent 55%), linear-gradient(155deg, #13223D 0%, #04060B 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#00E5FF',
    cardBg: '#FFFFFF', cardInk: '#090D16', cardBorder: '5px solid #FFE600',
    cardShadow: '0 30px 68px rgba(0,0,0,0.68)',
    card2Bg: '#0B253C', card2Ink: '#67E8F9', card2Border: '3.5px solid #00E5FF',
    stickerBg: '#090D16', stickerInk: '#FFE600', stickerBorder: 'none',
    stickerShadow: '0 14px 34px rgba(0,0,0,0.38)', stickerRotate: 0,
    badgeBg: 'rgba(255,230,0,0.14)', badgeInk: '#FFE600', badgeBorder: '2.5px solid #FFE600',
    danger: '#FF3355', success: '#00E5FF', radius: 24, decor: 'grid-cyan',
  },
  {
    code: 'T63', slug: 'telemetry-slate-mint', zh: '测绘能量', mood: 'dark',
    bg: 'linear-gradient(160deg, #151B29 0%, #06080D 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#FFE600',
    cardBg: '#121826', cardInk: '#FFFFFF', cardBorder: '3px solid #00E88F',
    cardShadow: '0 26px 60px rgba(0,0,0,0.65)',
    card2Bg: '#1A202E', card2Ink: '#CBD5E1', card2Border: '2.5px solid #334155',
    stickerBg: 'linear-gradient(90deg, #00E88F 0%, #00E0FF 58%, #FFE600 100%)', stickerInk: '#051310', stickerBorder: 'none',
    stickerShadow: '0 18px 48px rgba(0,232,143,0.3)', stickerRotate: 0,
    badgeBg: 'rgba(255,230,0,0.14)', badgeInk: '#FFE600', badgeBorder: '2.5px solid #FFE600',
    danger: '#FF2A3B', success: '#00E88F', radius: 20, decor: 'telemetry',
  },
  {
    code: 'T64', slug: 'keynote-bento-quad', zh: '便当四色', mood: 'dark',
    bg: '#0A0B0F',
    ink: '#FFFFFF', muted: '#9CA3AF', hl: '#FFE600',
    cardBg: '#FAF9F6', cardInk: '#0A0B0F', cardBorder: 'none',
    cardShadow: '0 22px 48px rgba(0,0,0,0.5)',
    card2Bg: '#FF5E1A', card2Ink: '#FFFFFF', card2Border: 'none',
    tile3Bg: '#10F5A0', tile3Ink: '#052015',
    tile4Bg: '#12141C', tile4Ink: '#FFE600', tile4Border: '4.5px solid #FFE600',
    stickerBg: '#10F5A0', stickerInk: '#052015', stickerBorder: 'none',
    stickerShadow: '0 16px 40px rgba(16,245,160,0.28)', stickerRotate: 0,
    badgeBg: '#181A22', badgeInk: '#FFE600', badgeBorder: '2px solid #FFE600',
    danger: '#FF3B30', success: '#10F5A0', radius: 34, decor: 'clean',
  },
  {
    code: 'T65', slug: 'titanium-silver-tri', zh: '冷银三标', mood: 'bright',
    bg: 'linear-gradient(160deg, #F0F3F8 0%, #DFE5EF 100%)',
    ink: '#0F172A', muted: '#475569', hl: '#FF5E1A',
    cardBg: 'linear-gradient(165deg, #182236 0%, #07090F 100%)', cardInk: '#FFFFFF', cardBorder: 'none',
    cardShadow: '0 26px 56px rgba(15,23,42,0.28)',
    card2Bg: '#FFFFFF', card2Ink: '#0F172A', card2Border: '2px solid #E2E8F0',
    stickerBg: '#FF5E1A', stickerInk: '#FFFFFF', stickerBorder: 'none',
    stickerShadow: '0 16px 38px rgba(255,94,26,0.3)', stickerRotate: 0,
    badgeBg: '#0F172A', badgeInk: '#FFE600', badgeBorder: 'none',
    danger: '#FF3B30', success: '#00C980', radius: 28, decor: 'clean',
  },
  {
    code: 'T66', slug: 'ios-dark-messenger', zh: '暗黑气泡', mood: 'dark',
    bg: 'linear-gradient(160deg, #151B2B 0%, #06080D 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#FFE600',
    cardBg: 'linear-gradient(135deg, #1E78FF 0%, #0047FF 100%)', cardInk: '#FFFFFF', cardBorder: '4.5px solid #60A5FA',
    cardShadow: '0 26px 60px rgba(0,71,255,0.4)',
    card2Bg: '#F8FAFC', card2Ink: '#0F172A', card2Border: 'none',
    stickerBg: '#1E78FF', stickerInk: '#FFE600', stickerBorder: '4px solid #60A5FA',
    stickerShadow: '0 18px 44px rgba(30,120,255,0.38)', stickerRotate: 0,
    badgeBg: 'rgba(16,245,160,0.14)', badgeInk: '#10F5A0', badgeBorder: '2px solid #10F5A0',
    danger: '#FF3B30', success: '#10F5A0', radius: 36, decor: 'grid-dark',
  },
  {
    code: 'T67', slug: 'warp-cli-emerald', zh: '墨黑终端', mood: 'dark',
    bg: 'linear-gradient(155deg, #0D1E26 0%, #030508 100%)',
    ink: '#FFFFFF', muted: '#94A3B8', hl: '#10F5A0',
    cardBg: 'linear-gradient(170deg, #101620 0%, #080B10 100%)', cardInk: '#FFFFFF', cardBorder: '5px solid #10F5A0',
    cardShadow: '0 30px 68px rgba(0,0,0,0.74), 0 0 32px rgba(16,245,160,0.18)',
    card2Bg: '#151C28', card2Ink: '#E2E8F0', card2Border: '2px solid #334155',
    stickerBg: '#10F5A0', stickerInk: '#042217', stickerBorder: 'none',
    stickerShadow: '0 16px 42px rgba(16,245,160,0.3)', stickerRotate: 0,
    badgeBg: 'rgba(255,77,94,0.16)', badgeInk: '#FF6B7A', badgeBorder: '2.5px solid #FF4D5E',
    danger: '#FF4D5E', success: '#10F5A0', radius: 28, decor: 'grid-cyan',
  },
];

export const SKIN_MAP = new Map();
for (const s of RAW_SKINS) {
  SKIN_MAP.set(s.code.toUpperCase(), s);
  SKIN_MAP.set(s.slug.toLowerCase(), s);
  SKIN_MAP.set(s.zh, s);
}

export const ALL_SKINS = RAW_SKINS;

export function resolveSkin(query = 'T11') {
  if (!query) return SKIN_MAP.get('T11');
  const raw = String(query).trim();
  // Match T01..T67 prefix even if user passes "T11 (anodized-aluminum)"
  const codeMatch = raw.match(/\b(T\d{2})\b/i);
  if (codeMatch && SKIN_MAP.has(codeMatch[1].toUpperCase())) {
    return SKIN_MAP.get(codeMatch[1].toUpperCase());
  }
  const lower = raw.toLowerCase();
  if (SKIN_MAP.has(lower)) return SKIN_MAP.get(lower);
  if (SKIN_MAP.has(raw)) return SKIN_MAP.get(raw);
  for (const s of RAW_SKINS) {
    if (lower.includes(s.slug) || raw.includes(s.zh)) return s;
  }
  throw new Error(`Unknown skin "${query}". Expected T01–T67 or skin slug (e.g., anodized-aluminum).`);
}

function estimateHexLuminance(cssStr) {
  const hexes = String(cssStr || '').match(/#[0-9a-fA-F]{6}/g);
  if (!hexes || hexes.length === 0) {
    if (String(cssStr).includes('255,255,255')) return 0.85;
    return 0.08;
  }
  const lums = hexes.map((h) => {
    const r = parseInt(h.slice(1, 3), 16) / 255;
    const g = parseInt(h.slice(3, 5), 16) / 255;
    const b = parseInt(h.slice(5, 7), 16) / 255;
    const lin = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  });
  return lums.reduce((a, b) => a + b, 0) / lums.length;
}

function contrastSafeHighlight(surfaceCss, preferredHl, fallbackInk) {
  const surfLum = estimateHexLuminance(surfaceCss);
  const hlLum = estimateHexLuminance(preferredHl);
  const ratio = (Math.max(surfLum, hlLum) + 0.05) / (Math.min(surfLum, hlLum) + 0.05);
  if (ratio >= 2.85) return preferredHl;
  // Surface is light -> pick rich high-contrast dark/vivid accent
  if (surfLum > 0.4) return '#D92D18';
  // Surface is dark -> pick luminous gold/cyan accent
  return fallbackInk && estimateHexLuminance(fallbackInk) > 0.5 ? '#FFE600' : '#FFFFFF';
}

export function getSkinCssVars(skin) {
  const cardHl = skin.cardHl || contrastSafeHighlight(skin.cardBg, skin.hl, skin.cardInk);
  const card2Hl = skin.card2Hl || contrastSafeHighlight(skin.card2Bg, skin.hl, skin.card2Ink);
  return `
  --cc-bg: ${skin.bg};
  --cc-ink: ${skin.ink};
  --cc-muted: ${skin.muted};
  --cc-hl: ${skin.hl};
  --cc-card-hl: ${cardHl};
  --cc-card2-hl: ${card2Hl};
  --cc-card-bg: ${skin.cardBg};
  --cc-card-ink: ${skin.cardInk};
  --cc-card-border: ${skin.cardBorder || 'none'};
  --cc-card-shadow: ${skin.cardShadow};
  --cc-card2-bg: ${skin.card2Bg};
  --cc-card2-ink: ${skin.card2Ink};
  --cc-card2-border: ${skin.card2Border || 'none'};
  --cc-sticker-bg: ${skin.stickerBg};
  --cc-sticker-ink: ${skin.stickerInk};
  --cc-sticker-border: ${skin.stickerBorder || 'none'};
  --cc-sticker-shadow: ${skin.stickerShadow};
  --cc-badge-bg: ${skin.badgeBg};
  --cc-badge-ink: ${skin.badgeInk};
  --cc-badge-border: ${skin.badgeBorder || 'none'};
  --cc-danger: ${skin.danger};
  --cc-success: ${skin.success};
  --cc-radius: ${skin.radius}px;
  `.trim();
}

/**
 * Generates full-bleed background texture & decorative perimeter accents marked data-cover-decor="true".
 * Automatically keeps bottom-right duration zones free of corner ticks/rivets on 16:9 and 4:3.
 */
export function renderSkinDecor(skin, formatSpec) {
  const { width: W, height: H, brExclusion } = formatSpec;
  const hideBr = Boolean(brExclusion);
  const d = skin.decor || 'clean';

  if (d === 'grid-dark') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,0.045) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,0.045) 1.5px,transparent 1.5px);background-size:76px 76px;"></div>`;
  }
  if (d === 'grid-cyan') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(56,242,255,0.065) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(56,242,255,0.065) 1.5px,transparent 1.5px);background-size:72px 72px;"></div>`;
  }
  if (d === 'grid-light-ink') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(15,23,42,0.055) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(15,23,42,0.055) 1.5px,transparent 1.5px);background-size:72px 72px;"></div>`;
  }
  if (d === 'dots-light') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,0.16) 2.2px,transparent 2.2px);background-size:48px 48px;"></div>`;
  }
  if (d === 'dots-dark') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(15,23,42,0.12) 2.2px,transparent 2.2px);background-size:46px 46px;"></div>`;
  }
  if (d === 'swiss-paper') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(17,18,22,0.11) 2px,transparent 2px);background-size:44px 44px;"></div>
    <div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:16px;background:#E63222;"></div>`;
  }
  if (d === 'brushed-rivets') {
    const rivetStyle = `position:absolute;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#8D96A4,#EEF2F7);box-shadow:inset 0 2px 4px rgba(0,0,0,0.38),0 1px 0 rgba(255,255,255,0.85);`;
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,0.18) 0 1px,transparent 1px 3px);"></div>
    <div data-cover-decor="true" style="${rivetStyle}top:28px;left:28px;"></div>
    <div data-cover-decor="true" style="${rivetStyle}top:28px;right:28px;"></div>
    <div data-cover-decor="true" style="${rivetStyle}bottom:28px;left:28px;"></div>
    ${hideBr ? '' : `<div data-cover-decor="true" style="${rivetStyle}bottom:28px;right:28px;"></div>`}`;
  }
  if (d === 'blueprint') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(255,255,255,0.1) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,0.1) 1.5px,transparent 1.5px);background-size:72px 72px;"></div>
    <svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M28 76 V28 H76 M${W - 76} 28 H${W - 28} V76 M28 ${H - 76} V${H - 28} H76" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="5"/>
    </svg>`;
  }
  if (d === 'hazard') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:26px;background:repeating-linear-gradient(-45deg,#FFD400 0 24px,#09090B 24px 48px);"></div>`;
  }
  if (d === 'halftone' || d === 'halftone-dark') {
    const col = d === 'halftone' ? 'rgba(255,255,255,0.14)' : 'rgba(225,29,98,0.14)';
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(${col} 3px,transparent 3px);background-size:32px 32px;mask-image:radial-gradient(circle at 50% 50%,rgba(0,0,0,0.28) 25%,rgba(0,0,0,1) 85%);-webkit-mask-image:radial-gradient(circle at 50% 50%,rgba(0,0,0,0.28) 25%,rgba(0,0,0,1) 85%);"></div>`;
  }
  if (d === 'magazine-frame' || d === 'gold-frame' || d === 'wood-frame') {
    const col = d === 'gold-frame' ? 'rgba(230,193,110,0.65)' : d === 'wood-frame' ? '#8A5B32' : 'rgba(255,255,255,0.75)';
    const bw = d === 'wood-frame' ? 18 : 4;
    const inset = d === 'wood-frame' ? 0 : 24;
    const clip = hideBr ? `clip-path:polygon(0 0, 100% 0, 100% ${H - 122}px, ${W - 270}px ${H - 122}px, ${W - 270}px 100%, 0 100%);` : '';
    return `<div data-cover-decor="true" style="position:absolute;inset:${inset}px;border:${bw}px solid ${col};border-radius:12px;pointer-events:none;${clip}"></div>`;
  }
  if (d === 'pinstripe') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(29,78,216,0.06) 0 2px,transparent 2px 6px);"></div>`;
  }
  if (d === 'film35') {
    return `<div data-cover-decor="true" style="position:absolute;top:14px;left:0;right:0;height:28px;background:repeating-linear-gradient(90deg,transparent 0 22px,rgba(255,255,255,0.22) 22px 44px);"></div>`;
  }
  if (d === 'mondrian') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;right:0;width:140px;height:190px;background:#FFD400;border-left:8px solid #0B0D12;border-bottom:8px solid #0B0D12;"></div>
    <div data-cover-decor="true" style="position:absolute;bottom:0;left:0;width:180px;height:96px;background:#EB211A;border-top:8px solid #0B0D12;border-right:8px solid #0B0D12;"></div>`;
  }
  if (d === 'carbon-checker') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:24px;background:repeating-linear-gradient(90deg,#FFFFFF 0 24px,#09090B 24px 48px);opacity:0.88;"></div>`;
  }
  if (d === 'airmail') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:20px;background:repeating-linear-gradient(-45deg,#E02B20 0 26px,#FAF6EE 26px 46px,#1352C8 46px 72px,#FAF6EE 72px 92px);"></div>`;
  }
  if (d === 'notebook') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(20,27,45,0.08) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(20,27,45,0.08) 1.5px,transparent 1.5px);background-size:56px 56px;"></div>`;
  }
  if (d === 'topo') {
    return `<svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;opacity:0.18;">
      <ellipse cx="${W * 0.78}" cy="${H * 0.32}" rx="420" ry="250" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <ellipse cx="${W * 0.78}" cy="${H * 0.32}" rx="310" ry="180" fill="none" stroke="#FFFFFF" stroke-width="3"/>
      <ellipse cx="${W * 0.78}" cy="${H * 0.32}" rx="200" ry="110" fill="none" stroke="#FFFFFF" stroke-width="3"/>
    </svg>`;
  }
  if (d === 'oscilloscope' || d === 'telemetry') {
    return `<div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:linear-gradient(rgba(0,255,133,0.07) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(0,255,133,0.07) 1.5px,transparent 1.5px);background-size:96px 96px;"></div>`;
  }
  if (d === 'terrazzo') {
    // Terrazzo marble chips concentrated near edges, faded to 15% in center so text contrast stays ultra-clean
    const chips = [
      [80, 90, '#DF4B2A', 28], [220, 60, '#1E4EC7', 22], [W - 140, 110, '#E6A817', 30],
      [W - 90, 320, '#13825D', 26], [70, H - 150, '#1E4EC7', 32], [250, H - 80, '#E6A817', 24],
      [95, 460, '#13825D', 22], [W - 230, 72, '#DF4B2A', 24], [520, 52, '#13825D', 20],
    ];
    const polys = chips.map(([x, y, c, r]) => `<polygon points="${x},${y - r} ${x + r},${y - 6} ${x + r * 0.6},${y + r} ${x - r * 0.8},${y + r * 0.5}" fill="${c}" opacity="0.72"/>`).join('');
    return `<svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;">${polys}</svg>`;
  }
  if (d === 'metro') {
    return `<svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;opacity:0.85;">
      <polyline points="0,36 280,36 330,86 ${W},86" fill="none" stroke="#003688" stroke-width="12"/>
      <polyline points="36,0 36,${H - 130} 96,${H - 70} 480,${H - 70}" fill="none" stroke="#E1251B" stroke-width="12"/>
      <circle cx="280" cy="36" r="13" fill="#FFFFFF" stroke="#003688" stroke-width="6"/>
      <circle cx="96" cy="${H - 70}" r="13" fill="#FFFFFF" stroke="#E1251B" stroke-width="6"/>
    </svg>`;
  }
  if (d === 'leather') {
    const clip = hideBr ? `clip-path:polygon(0 0, 100% 0, 100% ${H - 125}px, ${W - 270}px ${H - 125}px, ${W - 270}px 100%, 0 100%);` : '';
    return `<div data-cover-decor="true" style="position:absolute;inset:26px;border:3.5px dashed rgba(245,206,116,0.62);border-radius:20px;pointer-events:none;${clip}"></div>`;
  }
  if (d === 'concrete') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:16px;background:#E30613;"></div>
    <div data-cover-decor="true" style="position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(rgba(17,19,22,0.16) 7px,transparent 8px);background-size:320px 320px;background-position:44px 44px;"></div>`;
  }
  if (d === 'pcb') {
    return `<svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;opacity:0.35;">
      <polyline points="0,120 140,120 210,50 520,50" fill="none" stroke="#F2C14E" stroke-width="5"/>
      <circle cx="520" cy="50" r="10" fill="none" stroke="#F2C14E" stroke-width="5"/>
      <polyline points="0,${H - 90} 180,${H - 90} 250,${H - 160}" fill="none" stroke="#F2C14E" stroke-width="5"/>
      <circle cx="250" cy="${H - 160}" r="10" fill="none" stroke="#F2C14E" stroke-width="5"/>
    </svg>`;
  }
  if (d === 'stained-glass') {
    return `<div data-cover-decor="true" style="position:absolute;top:0;left:0;right:0;height:22px;background:linear-gradient(90deg,#1D4ED8 0 25%,#DC2626 25% 50%,#F59E0B 50% 75%,#059669 75% 100%);border-bottom:5px solid #111318;"></div>`;
  }
  if (d === 'glitch') {
    return `<div data-cover-decor="true" style="position:absolute;top:92px;left:0;width:160px;height:10px;background:#00F0FF;opacity:0.8;"></div>
    <div data-cover-decor="true" style="position:absolute;bottom:160px;right:0;width:190px;height:12px;background:#FF004C;opacity:0.8;"></div>`;
  }
  if (d === 'papercut') {
    return `<svg data-cover-decor="true" viewBox="0 0 ${W} ${H}" style="position:absolute;inset:0;pointer-events:none;opacity:0.35;">
      <path d="M0 ${H - 140} Q ${W * 0.35} ${H - 230} ${W * 0.7} ${H - 130} T ${W} ${H - 160} V ${H} H 0 Z" fill="#FBB03B"/>
    </svg>`;
  }
  return '';
}
