/**
 * Subsystem 02 · Trang chủ & Khám phá (9 screens: 11, 12, 13, 14, 15, 16, 17, 18, 20)
 */

import { ICONS, renderBottomNav, renderProductCard, renderStatusBar, renderTopBar } from '../components/ui.js';
import { CATEGORIES, PRODUCE_ART, PRODUCTS, VOUCHERS } from '../data/products.js';

export function renderHomeScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  if (id === '11') {
    const featured = PRODUCTS.slice(0, 4);
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div style="padding:4px 18px 8px;display:flex;align-items:center;justify-content:space-between">
          <div data-nav="35" style="cursor:pointer">
            <div style="font-size:11px;color:var(--gm-ink-muted);font-weight:600">Giao đến</div>
            <div style="font-size:15px;font-weight:800;color:var(--gm-ink);display:flex;align-items:center;gap:4px">
              ${state.address.short} <span style="font-size:12px;color:var(--gm-primary)">⌄</span>
            </div>
          </div>
          <button class="gm-icon-btn sage" data-nav="61" aria-label="Thông báo" style="position:relative">
            ${ICONS.bell}
            <span style="position:absolute;top:7px;right:8px;width:8px;height:8px;border-radius:50%;background:var(--gm-coral)"></span>
          </button>
        </div>

        <div class="gm-scroll screen-animate">
          <div class="gm-search" data-nav="14">
            ${ICONS.search}
            <span>Tìm rau củ, thịt cá, sữa…</span>
          </div>

          <div class="gm-card-dark" style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer" data-nav="17">
            <div style="z-index:2">
              <p class="gm-eyebrow on-dark">TƯƠI NGON ĐẦU MÙA</p>
              <div style="font-size:22px;font-weight:800;line-height:1.15;margin-bottom:5px">Giảm đến 30%</div>
              <p style="font-size:12px;color:#CBE1D7;margin:0 0 12px">Rau củ tươi đầu mùa giao 60 phút</p>
              <span class="gm-btn gm-btn-lime gm-btn-sm" style="height:30px;font-size:12px">Mua ngay</span>
            </div>
            <div style="width:82px;height:82px;border-radius:20px;background:rgba(217,245,124,0.16);display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--gm-lime)">
              <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5.1-6.5"/></svg>
            </div>
          </div>

          <div class="gm-cat-strip">
            ${[
              { label: 'Rau củ', nav: '13', icon: ICONS.leaf },
              { label: 'Trái cây', nav: '21', icon: ICONS.spark },
              { label: 'Flash sale', nav: '17', icon: ICONS.clock },
              { label: 'Voucher', nav: '18', icon: ICONS.ticket },
              { label: 'Mới về', nav: '20', icon: ICONS.box },
            ]
              .map(
                (c) => `
              <button class="gm-cat-btn" data-nav="${c.nav}">
                <span class="gm-cat-circle">${c.icon}</span>
                <span>${c.label}</span>
              </button>`
              )
              .join('')}
          </div>

          <div class="gm-sec-row">
            <h2 class="gm-sec-title">Bán chạy hôm nay</h2>
            <button class="gm-link-btn" data-nav="21">Xem tất cả</button>
          </div>
          <div class="gm-product-grid">
            ${featured.map(renderProductCard).join('')}
          </div>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '12') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Danh mục', backTo: '', rightHtml: `<button class="gm-icon-btn" data-nav="14">${ICONS.search}</button>` })}
        <div class="gm-scroll screen-animate">
          <div class="gm-product-grid">
            ${CATEGORIES.map(
              (c) => `
              <div class="gm-card" style="padding:12px;cursor:pointer" data-nav="${c.id === 'Rau củ' ? '13' : '21'}">
                <div style="height:86px;border-radius:14px;background:${c.bg};display:flex;align-items:center;justify-content:center;margin-bottom:10px">
                  ${PRODUCE_ART[c.art]}
                </div>
                <div style="font-size:14px;font-weight:800;color:var(--gm-ink)">${c.name}</div>
                <div style="font-size:11.5px;color:var(--gm-ink-muted)">${c.count} sản phẩm</div>
              </div>`
            ).join('')}
          </div>
        </div>
        ${renderBottomNav('categories', cartCount)}
      </div>`;
  }

  if (id === '13') {
    const chips = ['Tất cả', 'Tươi nhất', 'Giá tốt', 'Hữu cơ'];
    const veggies = PRODUCTS.filter((p) => p.category === 'Rau củ' || p.id === 'avocado' || p.id === 'banana');
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Rau củ', backTo: '12', rightHtml: `<button class="gm-icon-btn" data-nav="16">${ICONS.filter}</button>` })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            ${chips.map((c, i) => `<button class="gm-chip ${i === 0 ? 'active' : ''}" data-toast="Lọc: ${c}">${c}</button>`).join('')}
          </div>
          <div class="gm-product-grid" style="margin-top:8px">
            ${veggies.map(renderProductCard).join('')}
          </div>
        </div>
        ${renderBottomNav('categories', cartCount)}
      </div>`;
  }

  if (id === '14') {
    const recents = ['cà chua', 'bơ sáp', 'sữa tươi', 'cải bó xôi'];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Tìm kiếm', backTo: '11' })}
        <div class="gm-scroll screen-animate">
          <form class="gm-search" data-search-form>
            ${ICONS.search}
            <input name="q" value="${state.searchQuery}" placeholder="Tìm sản phẩm hữu cơ…" autofocus />
          </form>
          <div class="gm-sec-row">
            <h2 class="gm-sec-title">Tìm gần đây</h2>
            <button class="gm-link-btn" data-toast="Đã xóa lịch sử tìm kiếm">Xóa tất cả</button>
          </div>
          ${recents
            .map(
              (term) => `
            <div class="gm-list-row" data-set-search="${term}">
              <span class="gm-list-icon">${ICONS.clock}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${term}</p>
                <p class="gm-list-sub">Tìm gần đây</p>
              </div>
              <span style="color:var(--gm-ink-muted)">${ICONS.chevron}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '15') {
    const q = (state.searchQuery || 'cà chua').toLowerCase();
    const matches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    const list = matches.length ? matches : PRODUCTS.slice(0, 2);
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: `“${state.searchQuery || 'cà chua'}”`, backTo: '14', rightHtml: `<button class="gm-icon-btn" data-nav="16">${ICONS.filter}</button>` })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            <button class="gm-chip active">Phù hợp</button>
            <button class="gm-chip">Giá thấp</button>
            <button class="gm-chip">Bán chạy</button>
          </div>
          <p class="gm-sub" style="margin:6px 0 12px">Tìm thấy <strong>${list.length}</strong> sản phẩm tươi ngon hôm nay</p>
          <div class="gm-product-grid">${list.map(renderProductCard).join('')}</div>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '16') {
    const opts = ['Phù hợp nhất', 'Giá thấp đến cao', 'Giá cao đến thấp', 'Đánh giá cao nhất', 'Chỉ sản phẩm VietGAP / Hữu cơ'];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Sắp xếp & lọc', backTo: '13' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">TÙY CHỌN HIỂN THỊ</p>
          ${opts
            .map(
              (o, idx) => `
            <div class="gm-list-row" data-set-sort="${idx}">
              <div class="gm-list-main"><p class="gm-list-title">${o}</p></div>
              <span class="gm-radio ${state.sortIdx === idx ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
        <div class="gm-sticky-cta">
          <button class="gm-btn gm-btn-primary" data-nav="13" data-toast="Đã áp dụng bộ lọc!">Áp dụng bộ lọc</button>
        </div>
      </div>`;
  }

  if (id === '17') {
    const sales = PRODUCTS.filter((p) => p.flashSale);
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Flash sale', backTo: '11' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between">
            <div>
              <p class="gm-eyebrow on-dark">FLASH SALE HÔM NAY</p>
              <div style="font-size:24px;font-weight:800;letter-spacing:0.04em;color:var(--gm-lime)">02 : 15 : 40</div>
              <div style="font-size:12px;color:#CBE1D7;margin-top:3px">Thời gian còn lại · Số lượng có hạn</div>
            </div>
            <span style="padding:7px 11px;border-radius:12px;background:var(--gm-coral);color:#FFF;font-size:12px;font-weight:800">-30%</span>
          </div>
          <div class="gm-product-grid">${sales.map(renderProductCard).join('')}</div>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '18') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Ưu đãi', backTo: '11' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">ƯU ĐÃI GREENMART</p>
          <h2 class="gm-h2">Voucher dành cho bạn</h2>
          <p class="gm-sub" style="margin-bottom:14px">Chọn mã để áp dụng trực tiếp vào giỏ hàng.</p>
          ${VOUCHERS.map(
            (v) => `
            <div class="gm-list-row" style="cursor:default">
              <span class="gm-list-icon">${ICONS.ticket}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${v.title} · <span style="color:var(--gm-primary)">${v.code}</span></p>
                <p class="gm-list-sub">${v.desc} · ${v.exp}</p>
              </div>
              <button class="gm-btn gm-btn-lime gm-btn-sm" data-apply-voucher="${v.code}">${state.voucherCode === v.code ? 'Đã dùng' : 'Dùng'}</button>
            </div>`
          ).join('')}
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '20') {
    const newItems = PRODUCTS.filter((p) => p.isNew);
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Hàng mới về', backTo: '11' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            <button class="gm-chip active">Hôm nay</button>
            <button class="gm-chip">Tuần này</button>
            <button class="gm-chip">Đà Lạt mới hái</button>
          </div>
          <div class="gm-product-grid" style="margin-top:8px">${newItems.map(renderProductCard).join('')}</div>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }
  return '';
}
