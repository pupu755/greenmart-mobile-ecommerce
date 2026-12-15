/**
 * Subsystem 06 · Tài khoản & Cài đặt (8 screens: 51, 52, 53, 54, 55, 58, 59, 99)
 */

import { ICONS, renderBottomNav, renderStatusBar, renderTopBar } from '../components/ui.js';

export function renderAccountScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  if (id === '51') {
    const menu = [
      { title: 'Điểm GreenPoints & Đổi quà', sub: `${state.greenPoints.toLocaleString('vi-VN')} điểm · Hạng Bạc`, nav: '55', icon: ICONS.leaf },
      { title: 'Đổi quà sống xanh', sub: 'Voucher, túi vải tái chế, cây mầm', nav: '99', icon: ICONS.spark },
      { title: 'Thẻ & Ví GreenMart', sub: 'Số dư ví 120.000đ · Visa •• 4821', nav: '54', icon: ICONS.card },
      { title: 'Sổ địa chỉ giao hàng', sub: state.address.short, nav: '53', icon: ICONS.pin },
      { title: 'Sản phẩm yêu thích', sub: `${state.favorites.length} món đã lưu`, nav: '29', icon: ICONS.heart },
      { title: 'Nhiệm vụ sống xanh & Mời bạn', sub: 'Nhận thêm +120 điểm tuần này', nav: '103', icon: ICONS.ticket },
      { title: 'Cài đặt & Giao diện tối', sub: `Ngôn ngữ: ${state.language}`, nav: '59', icon: ICONS.settings },
      { title: 'Trợ giúp & Về GreenMart', sub: 'FAQ, Chat hỗ trợ, SDG 12', nav: '70', icon: ICONS.shield },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-scroll screen-animate" style="padding-top:10px">
          <div class="gm-card-dark" style="margin-bottom:14px;cursor:pointer" data-nav="52">
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px">
              <div style="width:54px;height:54px;border-radius:18px;background:var(--gm-lime);color:var(--gm-ink);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800">MA</div>
              <div>
                <div style="font-size:18px;font-weight:800">Nguyễn Minh Anh</div>
                <div style="font-size:12.5px;color:#CBE1D7">minhanh@email.com · Hạng Bạc</div>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:8px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">24</div>
                <div style="font-size:11px;color:#CBE1D7">Đơn hàng</div>
              </div>
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:8px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">${state.greenPoints.toLocaleString('vi-VN')}</div>
                <div style="font-size:11px;color:#CBE1D7">GreenPoints</div>
              </div>
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:8px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">5</div>
                <div style="font-size:11px;color:#CBE1D7">Voucher</div>
              </div>
            </div>
          </div>

          ${menu
            .map(
              (m) => `
            <div class="gm-list-row" data-nav="${m.nav}">
              <span class="gm-list-icon">${m.icon}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${m.title}</p>
                <p class="gm-list-sub">${m.sub}</p>
              </div>
              <span>${ICONS.chevron}</span>
            </div>`
            )
            .join('')}
        </div>
        ${renderBottomNav('account', cartCount)}
      </div>`;
  }

  if (id === '52') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Sửa hồ sơ', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-field"><label class="gm-label">Họ tên</label><input class="gm-input" value="Nguyễn Minh Anh" /></div>
          <div class="gm-field"><label class="gm-label">Email</label><input class="gm-input" value="minhanh@email.com" /></div>
          <div class="gm-field"><label class="gm-label">Số điện thoại</label><input class="gm-input" value="0912 345 678" /></div>
          <button class="gm-btn gm-btn-primary" data-nav="51" data-toast="Đã lưu thông tin hồ sơ!">Lưu thay đổi</button>
        </div>
      </div>`;
  }

  if (id === '53') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Sổ địa chỉ', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-list-row" data-nav="35">
            <span class="gm-list-icon">${ICONS.pin}</span>
            <div class="gm-list-main"><p class="gm-list-title">Nhà (Mặc định)</p><p class="gm-list-sub">12 Lê Lợi, Phường Bến Nghé, Quận 1</p></div>
          </div>
          <div class="gm-list-row" data-nav="35">
            <span class="gm-list-icon">${ICONS.pin}</span>
            <div class="gm-list-main"><p class="gm-list-title">Công ty</p><p class="gm-list-sub">45 Nguyễn Huệ, Quận 1, TP.HCM</p></div>
          </div>
          <button class="gm-btn gm-btn-secondary" data-toast="Mở biểu mẫu thêm địa chỉ mới">+ Thêm địa chỉ mới</button>
        </div>
      </div>`;
  }

  if (id === '54') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Thẻ & ví', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">VÍ GREENMART</p>
            <div style="font-size:28px;font-weight:800;margin-bottom:4px">120.000đ</div>
            <p style="font-size:12px;color:#CBE1D7;margin:0 0 14px">Số dư khả dụng · Nạp nhận +2% GreenPoints</p>
            <button class="gm-btn gm-btn-lime gm-btn-sm" data-toast="Đã nạp nhanh +100.000đ vào Ví GreenMart">Nạp tiền ngay</button>
          </div>
          <div class="gm-list-row">
            <span class="gm-list-icon">${ICONS.card}</span>
            <div class="gm-list-main"><p class="gm-list-title">Visa •• 4821</p><p class="gm-list-sub">Hết hạn 08/28 · Đã liên kết</p></div>
          </div>
        </div>
      </div>`;
  }

  if (id === '55') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'GreenPoints', backTo: '51', rightHtml: `<button class="gm-icon-btn sage" data-nav="99">${ICONS.spark}</button>` })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">ĐIỂM HIỆN CÓ</p>
            <div style="font-size:32px;font-weight:800;color:var(--gm-lime)">${state.greenPoints.toLocaleString('vi-VN')}</div>
            <p style="font-size:12.5px;color:#CBE1D7;margin:2px 0 14px">Hạng Bạc · Còn 720 điểm lên hạng Vàng</p>
            <div style="display:flex;gap:8px">
              <button class="gm-btn gm-btn-lime gm-btn-sm" data-nav="99">Đổi quà xanh</button>
              <button class="gm-btn gm-btn-sm" style="background:rgba(255,255,255,0.12);color:#FFF" data-nav="64">Xem hạng</button>
            </div>
          </div>
          <p class="gm-eyebrow">LỊCH SỬ ĐIỂM</p>
          ${[
            ['Mua đơn #GM2398', '28/11', '+24 điểm'],
            ['Đổi voucher 20k', '20/11', '−200 điểm'],
            ['Nhiệm vụ không dùng túi nilon', '18/11', '+40 điểm'],
          ]
            .map(
              ([t, d, p]) => `
            <div class="gm-list-row">
              <span class="gm-list-icon">${ICONS.leaf}</span>
              <div class="gm-list-main"><p class="gm-list-title">${t}</p><p class="gm-list-sub">${d}</p></div>
              <strong style="color:${p.startsWith('+') ? 'var(--gm-primary)' : 'var(--gm-coral)'};font-size:13px">${p}</strong>
            </div>`
            )
            .join('')}
        </div>
        ${renderBottomNav('account', cartCount)}
      </div>`;
  }

  if (id === '58') {
    const langs = ['Tiếng Việt', 'English'];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Ngôn ngữ', backTo: '59' })}
        <div class="gm-scroll screen-animate">
          ${langs
            .map(
              (l) => `
            <div class="gm-list-row" data-set-lang="${l}">
              <div class="gm-list-main"><p class="gm-list-title">${l}</p><p class="gm-list-sub">${l === 'Tiếng Việt' ? 'Mặc định' : 'International'}</p></div>
              <span class="gm-radio ${state.language === l ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '59') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Cài đặt', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-list-row" style="cursor:default">
            <div class="gm-list-main"><p class="gm-list-title">Thông báo đơn hàng & ưu đãi</p><p class="gm-list-sub">Cập nhật trạng thái giao 60 phút</p></div>
            <button class="gm-switch ${state.notifications ? 'on' : ''}" data-toggle-setting="notifications" aria-label="Thông báo"></button>
          </div>
          <div class="gm-list-row" style="cursor:default">
            <div class="gm-list-main"><p class="gm-list-title">Giao diện tối (Dark Mode)</p><p class="gm-list-sub">Chuyển đổi tức thì trên toàn ứng dụng</p></div>
            <button class="gm-switch ${state.darkMode ? 'on' : ''}" data-toggle-setting="darkMode" aria-label="Giao diện tối"></button>
          </div>
          <div class="gm-list-row" data-nav="58">
            <div class="gm-list-main"><p class="gm-list-title">Ngôn ngữ ứng dụng</p><p class="gm-list-sub">${state.language}</p></div>
            <span>${ICONS.chevron}</span>
          </div>
        </div>
      </div>`;
  }

  if (id === '99') {
    const gifts = [
      { id: 'v20', title: 'Voucher giảm 20.000đ', cost: 200, desc: 'Áp dụng mọi đơn từ 100k' },
      { id: 'bag', title: 'Túi vải Canvas GreenMart', cost: 450, desc: 'Giảm túi nilon · SDG 12' },
      { id: 'seed', title: 'Bộ hạt giống rau mầm hữu cơ', cost: 320, desc: 'Trồng tại nhà trong 7 ngày' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Đổi quà xanh', backTo: '55' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">ĐIỂM HIỆN CÓ</p>
            <div style="font-size:28px;font-weight:800;color:var(--gm-lime)">${state.greenPoints.toLocaleString('vi-VN')} điểm</div>
            <p style="font-size:12px;color:#CBE1D7;margin:2px 0 0">Hạng Bạc · Đổi quà xanh không giới hạn</p>
          </div>
          ${gifts
            .map(
              (g) => `
            <div class="gm-list-row" style="cursor:default">
              <span class="gm-list-icon">${ICONS.spark}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${g.title}</p>
                <p class="gm-list-sub">${g.desc} · <strong>${g.cost} điểm</strong></p>
              </div>
              <button class="gm-btn gm-btn-lime gm-btn-sm" data-redeem="${g.cost}:${g.title}">Đổi</button>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }
  return '';
}
