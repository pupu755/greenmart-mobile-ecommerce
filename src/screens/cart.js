/**
 * Subsystem 04 · Giỏ hàng & Thanh toán (9 screens: 31, 32, 33, 34, 35, 37, 38, 40, 92)
 * Includes Slide 14 "After" Improvement on Screen 34 (Clear Giờ giao hàng & Mã giảm giá · Đã áp dụng)
 */

import { ICONS, renderBottomNav, renderStatusBar, renderTopBar, renderVietQrSvg } from '../components/ui.js';
import { PRODUCE_ART, PRODUCTS, VOUCHERS, formatVND } from '../data/products.js';

export function computeCartTotals(state) {
  const subtotal = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find((x) => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  const shipping = subtotal >= 150000 || subtotal === 0 ? 0 : 15000;
  const v = VOUCHERS.find((x) => x.code === state.voucherCode);
  const discount = v && subtotal >= 150000 ? v.discount : 0;
  const total = Math.max(0, subtotal + shipping - discount);
  return { subtotal, shipping, discount, total, voucher: v };
}

export function renderCartScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const totals = computeCartTotals(state);

  if (id === '31') {
    if (state.cart.length === 0) return renderCartScreen('32', state);
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Giỏ hàng', backTo: '11', rightHtml: `<button class="gm-icon-btn sage" data-nav="33">${ICONS.ticket}</button>` })}
        <div class="gm-scroll screen-animate">
          <div class="gm-sec-row" style="margin-top:2px">
            <h2 class="gm-sec-title">Sản phẩm trong giỏ (${cartCount})</h2>
            <button class="gm-link-btn" data-nav="32">Xem giỏ trống</button>
          </div>
          ${state.cart
            .map((item) => {
              const p = PRODUCTS.find((x) => x.id === item.id);
              if (!p) return '';
              return `
                <div class="gm-list-row" style="cursor:default">
                  <div style="width:52px;height:52px;border-radius:14px;background:${p.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                    <div style="transform:scale(0.55)">${PRODUCE_ART[p.art]}</div>
                  </div>
                  <div class="gm-list-main">
                    <p class="gm-list-title">${p.shortName}</p>
                    <p class="gm-list-sub">${formatVND(p.price)} · ${p.weight}</p>
                  </div>
                  <div class="gm-stepper" style="height:32px;padding:3px 6px;gap:7px">
                    <button data-cart-qty="${p.id}:-1">−</button>
                    <span>${item.qty}</span>
                    <button data-cart-qty="${p.id}:1">+</button>
                  </div>
                </div>`;
            })
            .join('')}

          <div class="gm-card" style="margin-top:12px">
            <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:8px">
              <span style="color:var(--gm-ink-sub)">Tạm tính</span>
              <strong>${formatVND(totals.subtotal)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:13.5px;margin-bottom:8px">
              <span style="color:var(--gm-ink-sub)">Phí giao hàng 60p</span>
              <strong style="color:var(--gm-primary)">${totals.shipping === 0 ? 'Miễn phí' : formatVND(totals.shipping)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:15.5px;font-weight:800;padding-top:10px;border-top:1px solid var(--gm-divider)">
              <span>Tổng cộng</span>
              <span style="color:var(--gm-primary)">${formatVND(totals.subtotal + totals.shipping)}</span>
            </div>
          </div>
        </div>
        <div class="gm-sticky-cta">
          <button class="gm-btn gm-btn-primary" data-nav="34">Thanh toán · ${formatVND(totals.total)}</button>
        </div>
        ${renderBottomNav('cart', cartCount)}
      </div>`;
  }

  if (id === '32') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Giỏ hàng', backTo: '' })}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon sage">${ICONS.cart}</div>
          <h2 class="gm-h2">Giỏ hàng đang trống</h2>
          <p class="gm-sub" style="margin-bottom:22px">Thêm vài món nông sản hữu cơ tươi ngon để bắt đầu nhé.</p>
          <button class="gm-btn gm-btn-primary" style="max-width:220px" data-nav="11">Đi mua sắm</button>
        </div>
        ${renderBottomNav('cart', cartCount)}
      </div>`;
  }

  if (id === '33') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Mã giảm giá', backTo: '34' })}
        <div class="gm-scroll screen-animate">
          <div style="display:flex;gap:8px;margin-bottom:16px">
            <input class="gm-input" value="${state.voucherCode || 'GREEN30'}" placeholder="Nhập mã giảm giá" />
            <button class="gm-btn gm-btn-primary gm-btn-sm" style="height:46px" data-apply-voucher="GREEN30">Áp dụng</button>
          </div>
          <p class="gm-eyebrow">MÃ CÓ SẴN CHO ĐƠN NÀY</p>
          ${VOUCHERS.map(
            (v) => `
            <div class="gm-list-row" style="cursor:default">
              <span class="gm-list-icon">${ICONS.ticket}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${v.code} · ${v.title}</p>
                <p class="gm-list-sub">${v.desc}</p>
              </div>
              <button class="gm-btn ${state.voucherCode === v.code ? 'gm-btn-primary' : 'gm-btn-lime'} gm-btn-sm" data-apply-voucher="${v.code}">
                ${state.voucherCode === v.code ? 'Đang dùng' : 'Dùng'}
              </button>
            </div>`
          ).join('')}
        </div>
      </div>`;
  }

  if (id === '34') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Thanh toán', backTo: '31' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">THÔNG TIN GIAO HÀNG</p>
          <div class="gm-list-row" data-nav="35">
            <span class="gm-list-icon">${ICONS.pin}</span>
            <div class="gm-list-main">
              <p class="gm-list-title">Giao đến</p>
              <p class="gm-list-sub">${state.address.full}</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>

          <!-- Slide 14 After Improvement: Explicit "Giờ giao hàng" label -->
          <div class="gm-list-row" data-nav="37">
            <span class="gm-list-icon">${ICONS.clock}</span>
            <div class="gm-list-main">
              <p class="gm-list-title">Giờ giao hàng</p>
              <p class="gm-list-sub">${state.deliverySlot}</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>

          <div class="gm-list-row" data-nav="38">
            <span class="gm-list-icon">${ICONS.card}</span>
            <div class="gm-list-main">
              <p class="gm-list-title">Phương thức thanh toán</p>
              <p class="gm-list-sub">${state.paymentMethod}</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>

          <!-- Slide 14 After Improvement: Clear Applied Voucher Status -->
          <div class="gm-list-row" data-nav="33" style="border-color:var(--gm-primary);background:var(--gm-sage-soft)">
            <span class="gm-list-icon" style="background:var(--gm-lime);color:var(--gm-ink)">${ICONS.ticket}</span>
            <div class="gm-list-main">
              <p class="gm-list-title" style="color:var(--gm-primary)">Mã giảm giá · Đã áp dụng</p>
              <p class="gm-list-sub">${state.voucherCode || 'GREEN30'} · Giảm ${formatVND(totals.discount)}</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>

          <div class="gm-card" style="margin-top:8px">
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
              <span style="color:var(--gm-ink-sub)">Tạm tính</span>
              <span>${formatVND(totals.subtotal)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
              <span style="color:var(--gm-ink-sub)">Giảm giá (${state.voucherCode})</span>
              <span style="color:var(--gm-primary);font-weight:700">−${formatVND(totals.discount)}</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:16px;font-weight:800;padding-top:8px;border-top:1px solid var(--gm-divider)">
              <span>Tổng thanh toán</span>
              <span style="color:var(--gm-primary)">${formatVND(totals.total)}</span>
            </div>
          </div>
        </div>
        <div class="gm-sticky-cta" style="display:flex;gap:8px">
          <button class="gm-btn gm-btn-secondary" style="width:92px" data-nav="92">VietQR</button>
          <button class="gm-btn gm-btn-primary" style="flex:1" data-nav="40" data-toast="Đặt hàng #GM2411 thành công!">Đặt hàng · ${formatVND(totals.total)}</button>
        </div>
      </div>`;
  }

  if (id === '35') {
    const addrs = [
      { label: 'Nhà', short: 'Quận 1, TP.HCM', full: '12 Lê Lợi, Phường Bến Nghé, Quận 1' },
      { label: 'Công ty', short: 'Nguyễn Huệ, Q.1', full: '45 Nguyễn Huệ, Quận 1, TP.HCM' },
      { label: 'Nhà ba mẹ', short: 'Quận 3, TP.HCM', full: '108 Võ Văn Tần, Quận 3, TP.HCM' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Địa chỉ giao hàng', backTo: '34' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">CHỌN ĐỊA CHỈ NHẬN HÀNG</p>
          ${addrs
            .map(
              (a) => `
            <div class="gm-list-row" data-set-addr="${a.short}|${a.full}">
              <span class="gm-list-icon">${ICONS.pin}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${a.label}</p>
                <p class="gm-list-sub">${a.full}</p>
              </div>
              <span class="gm-radio ${state.address.full === a.full ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '37') {
    const slots = [
      'Càng sớm càng tốt (45–60 phút)',
      'Hôm nay, 09:00 – 10:00',
      'Hôm nay, 11:00 – 12:00',
      'Hôm nay, 17:00 – 18:00 (Kịp giờ cơm tối)',
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Chọn giờ giao hàng', backTo: '34' })}
        <div class="gm-scroll screen-animate">
          ${slots
            .map(
              (s) => `
            <div class="gm-list-row" data-set-slot="${s}">
              <span class="gm-list-icon">${ICONS.clock}</span>
              <div class="gm-list-main"><p class="gm-list-title">${s}</p></div>
              <span class="gm-radio ${state.deliverySlot === s ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '38') {
    const methods = [
      { name: 'Thẻ Visa •• 4821', sub: 'Hết hạn 08/28 · Thanh toán nhanh' },
      { name: 'Ví GreenMart (120.000đ)', sub: 'Tích thêm +2% GreenPoints' },
      { name: 'Chuyển khoản VietQR', sub: 'Quét mã xác nhận tức thì' },
      { name: 'Tiền mặt khi nhận hàng (COD)', sub: 'Kiểm tra độ tươi trước khi trả' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Phương thức thanh toán', backTo: '34' })}
        <div class="gm-scroll screen-animate">
          ${methods
            .map(
              (m) => `
            <div class="gm-list-row" data-set-pay="${m.name}">
              <span class="gm-list-icon">${ICONS.card}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${m.name}</p>
                <p class="gm-list-sub">${m.sub}</p>
              </div>
              <span class="gm-radio ${state.paymentMethod === m.name ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '40') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon lime">${ICONS.check}</div>
          <p class="gm-eyebrow">ĐƠN HÀNG ĐÃ XÁC NHẬN</p>
          <h1 class="gm-h1">Đặt hàng thành công!</h1>
          <p class="gm-sub" style="margin-bottom:24px">Mã đơn <strong>#GM2411</strong> · Shipper sẽ giao trong 45–60 phút. Bạn vừa nhận thêm <strong>+24 GreenPoints</strong>!</p>
          <button class="gm-btn gm-btn-primary" style="margin-bottom:10px" data-nav="43">Theo dõi đơn #GM2411</button>
          <button class="gm-btn gm-btn-outline" data-nav="11">Quay về Trang chủ</button>
        </div>
      </div>`;
  }

  if (id === '92') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Thanh toán QR', backTo: '34' })}
        <div class="gm-scroll screen-animate" style="text-align:center">
          <div class="gm-card" style="padding:20px">
            <div style="font-size:26px;font-weight:800;color:var(--gm-primary)">${formatVND(totals.total)}</div>
            <p class="gm-sub" style="margin:4px 0 14px">Đơn #GM2411 · GreenMart · Hết hạn sau <strong>09:42</strong></p>
            ${renderVietQrSvg()}
            <p class="gm-sub" style="margin-top:14px">Mở ứng dụng ngân hàng hoặc ví điện tử để quét mã VietQR.</p>
          </div>
          <button class="gm-btn gm-btn-primary" style="margin-top:14px" data-nav="40">Tôi đã thanh toán</button>
        </div>
      </div>`;
  }
  return '';
}
