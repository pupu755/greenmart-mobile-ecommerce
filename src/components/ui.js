/**
 * Reusable UI Primitives (StatusBar, TopBar, BottomNav, Icons, ProductCard, GPS Map)
 */

import { PRODUCE_ART, formatVND } from '../data/products.js';

export const ICONS = {
  back: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
  search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  bell: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  heart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
  heartFilled: `<svg width="18" height="18" viewBox="0 0 24 24" fill="#ED5A40" stroke="#ED5A40" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>`,
  leaf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5.1-6.5"/></svg>`,
  home: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"/></svg>`,
  grid: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  cart: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.6 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.5L22 7H6"/></svg>`,
  box: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/></svg>`,
  user: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6"/></svg>`,
  chevron: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>`,
  pin: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
  clock: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  card: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M2 10h20"/></svg>`,
  ticket: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3a2 2 0 0 0 0-4V7z"/></svg>`,
  filter: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg>`,
  shield: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5-3.4 9-8 10-4.6-1-8-5-8-10V6l8-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  phone: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.8l-1.3 1.3a16 16 0 0 0 6.8 6.8l1.3-1.3a2 2 0 0 1 1.8-.6l2.8.5a2 2 0 0 1 1.7 1.9z"/></svg>`,
  chat: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12z"/></svg>`,
  wifiOff: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M1 1l22 22"/><path d="M16.7 11.1A10.9 10.9 0 0 1 19 12.6"/><path d="M5 12.6a10.9 10.9 0 0 1 5.2-2.4"/><path d="M8.5 16.1a6 6 0 0 1 7 0"/><circle cx="12" cy="20" r="1"/></svg>`,
  alert: `<svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></svg>`,
  check: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`,
  star: `<svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" stroke-width="1.5"><path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21 7 14.2 2 9.3l6.9-1L12 2z"/></svg>`,
  spark: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z"/></svg>`,
  settings: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9c.2.6.8 1 1.5 1H21a2 2 0 1 1 0 4h-.1c-.7 0-1.3.4-1.5 1z"/></svg>`,
  qr: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2"/></svg>`,
};

export function renderStatusBar(onDark = false) {
  return `
    <div class="ios-status-bar ${onDark ? 'on-dark' : ''}">
      <span>9:41</span>
      <div class="ios-status-icons" aria-hidden="true">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="0.8"/>
          <rect x="4.5" y="4.5" width="3" height="6.5" rx="0.8"/>
          <rect x="9" y="2" width="3" height="9" rx="0.8"/>
          <rect x="13.5" y="0" width="2.5" height="11" rx="0.8" opacity="0.4"/>
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
          <path d="M1.5 3.8a9 9 0 0 1 12 0"/><path d="M4.2 6.6a5.2 5.2 0 0 1 6.6 0"/><circle cx="7.5" cy="9.5" r="1.2" fill="currentColor" stroke="none"/>
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11" fill="none">
          <rect x="0.7" y="0.7" width="20" height="9.6" rx="2.6" stroke="currentColor" stroke-width="1.3"/>
          <rect x="2.6" y="2.6" width="15" height="5.8" rx="1.2" fill="currentColor"/>
          <rect x="22" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor"/>
        </svg>
      </div>
    </div>`;
}

export function renderTopBar({ title, backTo = '11', rightHtml = '' }) {
  return `
    <header class="gm-topbar">
      ${backTo
        ? `<button class="gm-icon-btn" data-nav="${backTo}" aria-label="Quay lại">${ICONS.back}</button>`
        : `<div style="width:38px"></div>`}
      <h1 class="gm-topbar-title">${title}</h1>
      ${rightHtml || `<div style="width:38px"></div>`}
    </header>`;
}

export function renderBottomNav(activeTab, cartCount) {
  const items = [
    { key: 'home', label: 'Trang chủ', nav: '11', icon: ICONS.home },
    { key: 'categories', label: 'Danh mục', nav: '12', icon: ICONS.grid },
    { key: 'cart', label: 'Giỏ hàng', nav: '31', icon: ICONS.cart, badge: cartCount },
    { key: 'orders', label: 'Đơn hàng', nav: '41', icon: ICONS.box },
    { key: 'account', label: 'Tài khoản', nav: '51', icon: ICONS.user },
  ];
  return `
    <nav class="gm-bottom-nav" aria-label="Điều hướng chính">
      ${items
        .map(
          (it) => `
        <button class="gm-nav-item ${activeTab === it.key ? 'active' : ''}" data-nav="${it.nav}">
          <span class="gm-nav-pill">${it.icon}</span>
          <span>${it.label}</span>
          ${it.badge > 0 ? `<span class="gm-cart-dot">${it.badge}</span>` : ''}
        </button>`
        )
        .join('')}
    </nav>`;
}

export function renderProductCard(product) {
  return `
    <article class="gm-product-card" data-open-product="${product.id}">
      <div class="gm-product-thumb" style="background:${product.bg}">
        ${product.badge ? `<span class="gm-product-badge ${product.badgeType === 'green' ? 'green' : ''}">${product.badge}</span>` : ''}
        ${PRODUCE_ART[product.art]}
      </div>
      <h3 class="gm-product-name">${product.shortName}</h3>
      <p class="gm-product-unit">${product.weight}</p>
      <div class="gm-product-foot">
        <div>
          <span class="gm-price">${formatVND(product.price)}</span>
          ${product.oldPrice ? `<span class="gm-price-old">${formatVND(product.oldPrice)}</span>` : ''}
        </div>
        <button class="gm-add-btn" data-add-cart="${product.id}" aria-label="Thêm ${product.shortName}">+</button>
      </div>
    </article>`;
}

export function renderGpsMapSvg() {
  return `
    <div style="border-radius:20px;overflow:hidden;border:1px solid var(--gm-border);background:#EBF2E7;margin-bottom:14px">
      <svg viewBox="0 0 354 166" width="100%" height="166" style="display:block">
        <rect width="354" height="166" fill="#E9F2E4"/>
        <path d="M0 116 Q96 86 176 108 T354 78 L354 106 Q240 136 172 128 T0 144 Z" fill="#C4DFD6"/>
        <path d="M-10 42 L364 134" stroke="#FFFFFF" stroke-width="11" opacity="0.9"/>
        <path d="M62 -6 L112 174" stroke="#FFFFFF" stroke-width="9" opacity="0.85"/>
        <path d="M220 -8 L266 174" stroke="#FFFFFF" stroke-width="9" opacity="0.85"/>
        <path d="M66 112 L134 96 L186 112 L248 54" stroke="#005941" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="66" cy="112" r="8" fill="#0B3A2D" stroke="#FFFFFF" stroke-width="3"/>
        <circle cx="186" cy="112" r="7" fill="#D9F57C" stroke="#005941" stroke-width="2.5"/>
        <circle cx="248" cy="54" r="14" fill="#005941" opacity="0.18"/>
        <circle cx="248" cy="54" r="8" fill="#005941" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="206" y="16" width="132" height="26" rx="13" fill="#0B3A2D"/>
        <text x="272" y="33" text-anchor="middle" fill="#D9F57C" font-size="11" font-weight="700" font-family="Inter,sans-serif">Cách bạn 1,2 km · 8p</text>
      </svg>
    </div>`;
}

export function renderVietQrSvg() {
  const cells = [
    [0,0],[1,0],[2,0],[3,0],[4,0],[6,0],[8,0],[10,0],[11,0],[12,0],[13,0],[14,0],
    [0,1],[4,1],[7,1],[9,1],[10,1],[14,1],
    [0,2],[2,2],[4,2],[6,2],[8,2],[10,2],[12,2],[14,2],
    [0,3],[4,3],[7,3],[10,3],[14,3],
    [0,4],[1,4],[2,4],[3,4],[4,4],[6,4],[8,4],[10,4],[11,4],[12,4],[13,4],[14,4],
    [1,6],[3,6],[5,6],[7,6],[9,6],[11,6],[13,6],
    [0,7],[2,7],[4,7],[6,7],[8,7],[10,7],[12,7],[14,7],
    [1,8],[4,8],[6,8],[9,8],[11,8],[13,8],
    [0,10],[1,10],[2,10],[3,10],[4,10],[6,10],[8,10],[10,10],[12,10],[14,10],
    [0,11],[4,11],[7,11],[9,11],[11,11],[13,11],
    [0,12],[2,12],[4,12],[6,12],[8,12],[10,12],[13,12],
    [0,13],[4,13],[7,13],[11,13],[14,13],
    [0,14],[1,14],[2,14],[3,14],[4,14],[6,14],[9,14],[10,14],[12,14],[14,14],
  ];
  return `
    <svg viewBox="0 0 170 170" width="166" height="166" style="display:block;margin:0 auto">
      <rect width="170" height="170" rx="16" fill="#FFFFFF" stroke="#DAE4DB"/>
      <g transform="translate(17,17)" fill="#0B3A2D">
        ${cells.map(([x, y]) => `<rect x="${x * 9}" y="${y * 9}" width="7.8" height="7.8" rx="1.6"/>`).join('')}
      </g>
    </svg>`;
}
