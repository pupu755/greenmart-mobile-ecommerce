/**
 * Subsystem 05 · Đơn hàng & Theo dõi (7 screens: 41, 42, 43, 44, 45, 48, 49)
 */

import { ICONS, renderBottomNav, renderGpsMapSvg, renderStatusBar, renderTopBar } from '../components/ui.js';

export function renderOrdersScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  if (id === '41') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Đơn hàng', backTo: '' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            <button class="gm-chip active">Đang giao (1)</button>
            <button class="gm-chip" data-nav="49">Đã giao (23)</button>
            <button class="gm-chip">Đã hủy</button>
          </div>
          <div class="gm-card-dark" style="margin:12px 0;cursor:pointer" data-nav="43">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
              <span class="gm-eyebrow on-dark" style="margin:0">ĐƠN HÀNG ĐANG GIAO</span>
              <span style="padding:3px 9px;border-radius:99px;background:var(--gm-lime);color:var(--gm-ink);font-size:11px;font-weight:800">Dự kiến 09:10</span>
            </div>
            <div style="font-size:20px;font-weight:800;margin-bottom:4px">#GM2411 · 183.000đ</div>
            <p style="font-size:12.5px;color:#CBE1D7;margin:0 0 12px">Cà chua bi, Bơ sáp, Cải bó xôi (4 món)</p>
            <div style="display:flex;gap:8px">
              <button class="gm-btn gm-btn-lime gm-btn-sm" data-nav="43">Theo dõi GPS</button>
              <button class="gm-btn gm-btn-sm" style="background:rgba(255,255,255,0.12);color:#FFF" data-nav="42">Chi tiết</button>
            </div>
          </div>

          <p class="gm-eyebrow" style="margin-top:16px">ĐƠN GẦN ĐÂY</p>
          <div class="gm-list-row" data-nav="49">
            <span class="gm-list-icon">${ICONS.box}</span>
            <div class="gm-list-main">
              <p class="gm-list-title">#GM2398 · Đã giao 28/11</p>
              <p class="gm-list-sub">230.000đ · 5 sản phẩm · +24 GreenPoints</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>
        </div>
        ${renderBottomNav('orders', cartCount)}
      </div>`;
  }

  if (id === '42') {
    const items = [
      ['Cà chua bi hữu cơ × 1', '500g', '32.000đ'],
      ['Bơ sáp Đắk Lắk × 1', '1kg', '89.000đ'],
      ['Cải bó xôi hữu cơ × 2', '300g', '48.000đ'],
      ['Sữa tươi Đà Lạt × 1', '950ml', '44.000đ'],
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Đơn #GM2411', backTo: '41' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">SẢN PHẨM TRONG ĐƠN</p>
          <div class="gm-card" style="margin-bottom:12px">
            ${items
              .map(
                ([name, unit, price]) => `
              <div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--gm-divider)">
                <div>
                  <div style="font-size:13.5px;font-weight:700">${name}</div>
                  <div style="font-size:11.5px;color:var(--gm-ink-muted)">${unit}</div>
                </div>
                <strong style="font-size:13.5px">${price}</strong>
              </div>`
              )
              .join('')}
            <div style="display:flex;justify-content:space-between;font-size:15px;font-weight:800;padding-top:10px;color:var(--gm-primary)">
              <span>Đã thanh toán (GREEN30 −30k)</span>
              <span>183.000đ</span>
            </div>
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="43">Xem bản đồ giao hàng</button>
        </div>
      </div>`;
  }

  if (id === '43') {
    const steps = [
      { title: 'Đã đặt hàng', time: '08:12', status: 'done' },
      { title: 'Cửa hàng đang soạn đồ tươi', time: '08:20', status: 'done' },
      { title: 'Tài xế đã nhận đơn', time: '08:41', status: 'done' },
      { title: 'Đang giao tới bạn', time: 'Dự kiến 09:10', status: 'active' },
      { title: 'Giao thành công', time: '—', status: '' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Theo dõi đơn #GM2411', backTo: '41', rightHtml: `<button class="gm-icon-btn sage" data-nav="44">${ICONS.user}</button>` })}
        <div class="gm-scroll screen-animate">
          ${renderGpsMapSvg()}
          <div class="gm-list-row" data-nav="44">
            <div style="width:42px;height:42px;border-radius:14px;background:var(--gm-pine);color:var(--gm-lime);display:flex;align-items:center;justify-content:center;font-weight:800">TN</div>
            <div class="gm-list-main">
              <p class="gm-list-title">Trần Văn Nam · ★ 4,9</p>
              <p class="gm-list-sub">59B-123.45 · Đang giao tới Quận 1</p>
            </div>
            <button class="gm-icon-btn sage" data-nav="45" aria-label="Nhắn tài xế">${ICONS.chat}</button>
          </div>

          <h2 class="gm-sec-title" style="margin:12px 0">Tiến trình giao hàng</h2>
          <div class="gm-card">
            ${steps
              .map(
                (st) => `
              <div class="gm-timeline-step ${st.status}">
                <span class="gm-step-dot">${st.status === 'done' ? '✓' : st.status === 'active' ? '●' : ''}</span>
                <div style="flex:1;display:flex;justify-content:space-between;align-items:center">
                  <span style="font-size:13.5px;font-weight:${st.status ? '700' : '500'};color:${st.status ? 'var(--gm-ink)' : 'var(--gm-ink-muted)'}">${st.title}</span>
                  <span style="font-size:11.5px;color:var(--gm-ink-muted)">${st.time}</span>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
        ${renderBottomNav('orders', cartCount)}
      </div>`;
  }

  if (id === '44') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Tài xế của bạn', backTo: '43' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="text-align:center;padding:24px 18px;margin-bottom:14px">
            <div style="width:68px;height:68px;border-radius:22px;background:var(--gm-lime);color:var(--gm-ink);display:inline-flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;margin-bottom:12px">TN</div>
            <p class="gm-eyebrow on-dark">ĐANG GIAO ĐƠN #GM2411</p>
            <h2 style="font-size:21px;font-weight:800;margin:0 0 4px">Trần Văn Nam</h2>
            <p style="font-size:13px;color:#CBE1D7;margin:0">★ 4,9 · 1.280 chuyến · Biển số 59B-123.45</p>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <button class="gm-btn gm-btn-primary" data-toast="Đang gọi tài xế Trần Văn Nam...">${ICONS.phone} Gọi tài xế</button>
            <button class="gm-btn gm-btn-secondary" data-nav="45">${ICONS.chat} Nhắn tin</button>
          </div>
        </div>
      </div>`;
  }

  if (id === '45') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Trần Văn Nam', backTo: '43' })}
        <div class="gm-scroll screen-animate" style="display:flex;flex-direction:column">
          <p style="text-align:center;font-size:11.5px;color:var(--gm-ink-muted);margin:4px 0 12px">Hôm nay · Đơn #GM2411</p>
          ${state.driverMessages
            .map((m) => `<div class="gm-chat-bubble ${m.from}">${m.text}</div>`)
            .join('')}
        </div>
        <form class="gm-sticky-cta" style="display:flex;gap:8px" data-chat-form="driver">
          <input class="gm-input" name="msg" placeholder="Nhắn cho tài xế…" style="height:44px" />
          <button class="gm-btn gm-btn-primary gm-btn-sm" style="height:44px">Gửi</button>
        </form>
      </div>`;
  }

  if (id === '48') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Đánh giá đơn hàng', backTo: '80' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">TRẢI NGHIỆM GIAO HÀNG</p>
          <h2 class="gm-h2">Bạn thấy đơn #GM2411 thế nào?</h2>
          <div style="display:flex;gap:10px;justify-content:center;margin:18px 0">
            ${[1, 2, 3, 4, 5]
              .map(
                (n) =>
                  `<button data-set-rating="${n}" style="width:46px;height:46px;border-radius:14px;border:1px solid var(--gm-border);background:${n <= state.orderRating ? 'var(--gm-lime)' : 'var(--gm-surface)'};font-size:22px;cursor:pointer">★</button>`
              )
              .join('')}
          </div>
          <div class="gm-field">
            <label class="gm-label">Nhận xét nhanh</label>
            <input class="gm-input" value="Giao đúng giờ, rau củ tươi xanh, đóng gói gọn gàng!" />
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="41" data-toast="Cảm ơn bạn! Đã cộng +15 GreenPoints">Gửi đánh giá (+15 điểm)</button>
        </div>
      </div>`;
  }

  if (id === '49') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Hóa đơn #GM2398', backTo: '41' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">HÓA ĐƠN GREENMART</p>
            <div style="font-size:22px;font-weight:800">#GM2398</div>
            <p style="font-size:12px;color:#CBE1D7;margin:4px 0 0">Đơn đã giao · 28/11 · Đã miễn phí vận chuyển</p>
          </div>
          <div class="gm-card">
            ${[
              ['Tạm tính (5 sản phẩm)', '230.000đ'],
              ['Phí giao hàng (miễn phí từ 150k)', '0đ'],
              ['Giảm giá thành viên', '−15.000đ'],
              ['Tổng thanh toán', '215.000đ'],
            ]
              .map(
                ([k, v], i) => `
              <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:${i < 3 ? '1px solid var(--gm-divider)' : 'none'};font-weight:${i === 3 ? '800' : '500'};color:${i === 3 ? 'var(--gm-primary)' : 'inherit'}">
                <span>${k}</span><span>${v}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  }
  return '';
}
