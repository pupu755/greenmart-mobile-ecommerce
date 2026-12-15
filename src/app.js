/**
 * GreenMart Mobile E-Commerce — Core Application Store, Router & Studio Shell
 * Implements 63 interactive screens across 8 subsystems (390x844 iOS spec)
 */

import { ALL_SCREENS, SUBSYSTEMS } from './data/screens-meta.js';
import { PRODUCTS } from './data/products.js';
import { renderAuthScreen } from './screens/auth.js';
import { renderHomeScreen } from './screens/home.js';
import { renderProductScreen } from './screens/product.js';
import { renderCartScreen } from './screens/cart.js';
import { renderOrdersScreen } from './screens/orders.js';
import { renderAccountScreen } from './screens/account.js';
import { renderRewardsScreen } from './screens/rewards.js';
import { renderSystemScreen } from './screens/system.js';

const params = new URLSearchParams(window.location.search);
const initialScreen = params.get('screen') || '11';
const isScreenshotMode = params.get('screenshot') === '1';

const state = {
  screen: ALL_SCREENS.some((s) => s.id === initialScreen) ? initialScreen : '11',
  selectedProductId: 'tomato',
  selectedWeightIdx: 1,
  detailQty: 1,
  searchQuery: 'cà chua',
  sortIdx: 0,
  voucherCode: 'GREEN30',
  deliverySlot: 'Hôm nay, 09:00 – 10:00',
  paymentMethod: 'Thẻ Visa •• 4821',
  address: {
    short: 'Quận 1, TP.HCM',
    full: '12 Lê Lợi, Phường Bến Nghé, Quận 1',
  },
  cart: [
    { id: 'tomato', qty: 1 },
    { id: 'avocado', qty: 1 },
    { id: 'spinach', qty: 2 },
    { id: 'milk', qty: 1 },
  ],
  favorites: ['tomato', 'strawberry', 'avocado', 'carrot'],
  greenPoints: 1280,
  orderRating: 5,
  language: 'Tiếng Việt',
  notifications: true,
  darkMode: false,
  sidebarFilter: '',
  driverMessages: [
    { from: 'in', text: 'Chào bạn, mình đang ở cổng chính giao đơn #GM2411 nhé!' },
    { from: 'out', text: 'Mình xuống ngay trong 2 phút nhé ạ.' },
    { from: 'in', text: 'Ok bạn, rau củ mình vẫn đang giữ trong thùng lạnh.' },
  ],
  supportMessages: [
    { from: 'in', text: 'Xin chào Minh Anh! GreenMart có thể hỗ trợ gì cho bạn hôm nay?' },
    { from: 'out', text: 'Mình muốn đổi khung giờ giao đơn #GM2411 sang 09:30 được không?' },
    { from: 'in', text: 'Dạ được ạ! Mình đã cập nhật lịch giao 09:00–10:00 với tài xế Trần Văn Nam.' },
  ],
};

let toastTimer = null;

function showToast(msg) {
  const el = document.getElementById('gm-toast');
  if (!el || !msg) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}

function renderScreenById(id) {
  const meta = ALL_SCREENS.find((s) => s.id === id);
  if (!meta) return renderHomeScreen('11', state);
  switch (meta.subsystemId) {
    case '01': return renderAuthScreen(id, state);
    case '02': return renderHomeScreen(id, state);
    case '03': return renderProductScreen(id, state);
    case '04': return renderCartScreen(id, state);
    case '05': return renderOrdersScreen(id, state);
    case '06': return renderAccountScreen(id, state);
    case '07': return renderRewardsScreen(id, state);
    case '08': return renderSystemScreen(id, state);
    default:   return renderHomeScreen('11', state);
  }
}

function renderSidebar() {
  const container = document.getElementById('sidebar-list');
  if (!container) return;
  const q = state.sidebarFilter.trim().toLowerCase();
  container.innerHTML = SUBSYSTEMS.map((sub) => {
    const filtered = sub.screens.filter(
      (s) => !q || s.title.toLowerCase().includes(q) || s.id.includes(q) || sub.name.toLowerCase().includes(q)
    );
    if (!filtered.length) return '';
    return `
      <div class="subsys-group">
        <div class="subsys-label">
          <span>${sub.name}</span>
          <span>${filtered.length}</span>
        </div>
        ${filtered
          .map(
            (s) => `
          <button class="screen-nav-btn ${s.id === state.screen ? 'active' : ''}" data-nav="${s.id}">
            <span class="screen-id-tag">${s.id}</span>
            <span>${s.title}</span>
          </button>`
          )
          .join('')}
      </div>`;
  }).join('');
}

function renderStage() {
  const mount = document.getElementById('app-viewport');
  if (!mount) return;
  mount.innerHTML = renderScreenById(state.screen) + `<div id="gm-toast" class="gm-toast" role="status"></div>`;
  const phoneEl = mount.querySelector('.phone-screen');
  if (phoneEl && state.darkMode) phoneEl.classList.add('is-dark');

  const meta = ALL_SCREENS.find((s) => s.id === state.screen) || ALL_SCREENS[0];
  const idx = ALL_SCREENS.findIndex((s) => s.id === state.screen);
  const crumb = document.getElementById('stage-crumb');
  if (crumb) {
    crumb.innerHTML = `<span style="color:var(--gm-primary)">#${meta.id}</span> · ${meta.title} <span style="color:var(--gm-ink-muted);font-weight:500">(${idx + 1}/${ALL_SCREENS.length})</span>`;
  }
  renderSidebar();
}

function navigate(id, toastMsg = '') {
  if (!ALL_SCREENS.some((s) => s.id === id)) return;
  state.screen = id;
  const sidebar = document.getElementById('studio-sidebar');
  if (sidebar) sidebar.classList.remove('open-drawer');
  renderStage();
  if (toastMsg) showToast(toastMsg);
}

function addToCart(productId, qty = 1) {
  const existing = state.cart.find((i) => i.id === productId);
  if (existing) existing.qty += qty;
  else state.cart.push({ id: productId, qty });
  const p = PRODUCTS.find((x) => x.id === productId);
  renderStage();
  showToast(`Đã thêm ${p ? p.shortName : 'sản phẩm'} vào giỏ hàng`);
}

function stepScreen(delta) {
  const idx = ALL_SCREENS.findIndex((s) => s.id === state.screen);
  const nextIdx = (idx + delta + ALL_SCREENS.length) % ALL_SCREENS.length;
  navigate(ALL_SCREENS[nextIdx].id);
}

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-cart]');
  if (addBtn) {
    e.stopPropagation();
    addToCart(addBtn.dataset.addCart, 1);
    if (addBtn.dataset.toast) showToast(addBtn.dataset.toast);
    return;
  }

  const addDetailBtn = e.target.closest('[data-add-detail]');
  if (addDetailBtn) {
    addToCart(addDetailBtn.dataset.addDetail, state.detailQty);
    navigate('31', 'Đã thêm vào giỏ hàng!');
    return;
  }

  const openProd = e.target.closest('[data-open-product]');
  if (openProd) {
    state.selectedProductId = openProd.dataset.openProduct;
    state.selectedWeightIdx = 0;
    state.detailQty = 1;
    navigate('23');
    return;
  }

  const favBtn = e.target.closest('[data-toggle-fav]');
  if (favBtn) {
    const pid = favBtn.dataset.toggleFav;
    if (state.favorites.includes(pid)) {
      state.favorites = state.favorites.filter((x) => x !== pid);
      renderStage();
      showToast('Đã bỏ khỏi Yêu thích');
    } else {
      state.favorites.push(pid);
      renderStage();
      showToast('Đã lưu vào Yêu thích ♥');
    }
    return;
  }

  const dQty = e.target.closest('[data-detail-qty]');
  if (dQty) {
    state.detailQty = Math.max(1, state.detailQty + Number(dQty.dataset.detailQty));
    renderStage();
    return;
  }

  const cQty = e.target.closest('[data-cart-qty]');
  if (cQty) {
    const [pid, delta] = cQty.dataset.cartQty.split(':');
    const item = state.cart.find((i) => i.id === pid);
    if (item) {
      item.qty += Number(delta);
      if (item.qty <= 0) state.cart = state.cart.filter((i) => i.id !== pid);
      renderStage();
    }
    return;
  }

  const voucherBtn = e.target.closest('[data-apply-voucher]');
  if (voucherBtn) {
    state.voucherCode = voucherBtn.dataset.applyVoucher;
    navigate('34', `Đã áp dụng mã ${state.voucherCode}!`);
    return;
  }

  const addrBtn = e.target.closest('[data-set-addr]');
  if (addrBtn) {
    const [short, full] = addrBtn.dataset.setAddr.split('|');
    state.address = { short, full };
    navigate('34', `Giao đến: ${short}`);
    return;
  }

  const slotBtn = e.target.closest('[data-set-slot]');
  if (slotBtn) {
    state.deliverySlot = slotBtn.dataset.setSlot;
    navigate('34', 'Đã chọn khung giờ giao hàng');
    return;
  }

  const payBtn = e.target.closest('[data-set-pay]');
  if (payBtn) {
    state.paymentMethod = payBtn.dataset.setPay;
    navigate('34', `Đã chọn ${state.paymentMethod}`);
    return;
  }

  const weightBtn = e.target.closest('[data-set-weight]');
  if (weightBtn) {
    state.selectedWeightIdx = Number(weightBtn.dataset.setWeight);
    renderStage();
    return;
  }

  const sortBtn = e.target.closest('[data-set-sort]');
  if (sortBtn) {
    state.sortIdx = Number(sortBtn.dataset.setSort);
    renderStage();
    return;
  }

  const setSearch = e.target.closest('[data-set-search]');
  if (setSearch) {
    state.searchQuery = setSearch.dataset.setSearch;
    navigate('15');
    return;
  }

  const ratingBtn = e.target.closest('[data-set-rating]');
  if (ratingBtn) {
    state.orderRating = Number(ratingBtn.dataset.setRating);
    renderStage();
    return;
  }

  const langBtn = e.target.closest('[data-set-lang]');
  if (langBtn) {
    state.language = langBtn.dataset.setLang;
    navigate('59', `Ngôn ngữ: ${state.language}`);
    return;
  }

  const settingBtn = e.target.closest('[data-toggle-setting]');
  if (settingBtn) {
    const k = settingBtn.dataset.toggleSetting;
    state[k] = !state[k];
    renderStage();
    showToast(k === 'darkMode' ? (state.darkMode ? 'Đã bật giao diện tối' : 'Đã về giao diện sáng') : 'Đã cập nhật cài đặt');
    return;
  }

  const redeemBtn = e.target.closest('[data-redeem]');
  if (redeemBtn) {
    const [costStr, name] = redeemBtn.dataset.redeem.split(':');
    const cost = Number(costStr);
    if (state.greenPoints >= cost) {
      state.greenPoints -= cost;
      renderStage();
      showToast(`Đổi thành công: ${name}!`);
    } else {
      showToast('Chưa đủ điểm GreenPoints!');
    }
    return;
  }

  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    navigate(navBtn.dataset.nav, navBtn.dataset.toast || '');
    return;
  }

  const toastOnly = e.target.closest('[data-toast]');
  if (toastOnly) {
    showToast(toastOnly.dataset.toast);
  }
});

document.addEventListener('submit', (e) => {
  const searchForm = e.target.closest('[data-search-form]');
  if (searchForm) {
    e.preventDefault();
    const val = new FormData(searchForm).get('q')?.toString().trim();
    state.searchQuery = val || 'cà chua';
    navigate('15');
    return;
  }

  const chatForm = e.target.closest('[data-chat-form]');
  if (chatForm) {
    e.preventDefault();
    const input = chatForm.querySelector('input[name="msg"]');
    const txt = input?.value.trim();
    if (!txt) return;
    if (chatForm.dataset.chatForm === 'driver') {
      state.driverMessages.push({ from: 'out', text: txt });
      state.driverMessages.push({ from: 'in', text: 'Dạ ok bạn, mình tới liền đây!' });
    } else {
      state.supportMessages.push({ from: 'out', text: txt });
      state.supportMessages.push({ from: 'in', text: 'GreenMart đã ghi nhận và hỗ trợ bạn ngay ạ!' });
    }
    renderStage();
  }
});

document.getElementById('sidebar-search')?.addEventListener('input', (e) => {
  state.sidebarFilter = e.target.value;
  renderSidebar();
});
document.getElementById('btn-prev')?.addEventListener('click', () => stepScreen(-1));
document.getElementById('btn-next')?.addEventListener('click', () => stepScreen(1));
document.getElementById('btn-toggle-mobile')?.addEventListener('click', () => {
  document.body.classList.toggle('mode-mobile');
});
document.getElementById('mobile-drawer-fab')?.addEventListener('click', () => {
  if (document.body.classList.contains('mode-mobile')) {
    document.body.classList.remove('mode-mobile');
  } else {
    document.getElementById('studio-sidebar')?.classList.toggle('open-drawer');
  }
});

document.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (e.key === 'ArrowRight') stepScreen(1);
  if (e.key === 'ArrowLeft') stepScreen(-1);
});

if (isScreenshotMode) {
  document.body.classList.add('mode-clean');
}

renderStage();
