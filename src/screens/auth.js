/**
 * Subsystem 01 · Khởi động & Xác thực (7 screens: 01, 02, 03, 04, 05, 06, 07)
 */

import { ICONS, renderStatusBar, renderTopBar } from '../components/ui.js';
import { PRODUCE_ART } from '../data/products.js';

export function renderAuthScreen(id) {
  if (id === '01') {
    return `
      <div class="phone-screen" style="background:linear-gradient(165deg,#0B3A2D 0%,#082B21 100%);color:#FFF">
        ${renderStatusBar(true)}
        <div class="gm-state-center screen-animate">
          <div style="width:94px;height:94px;border-radius:28px;background:rgba(255,255,255,0.08);border:1px solid rgba(217,245,124,0.28);display:flex;align-items:center;justify-content:center;color:#D9F57C;margin-bottom:22px;transform:rotate(-6deg)">
            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.5 5.1-6.5"/></svg>
          </div>
          <div style="font-size:34px;font-weight:800;letter-spacing:-0.03em;margin-bottom:8px">greenmart</div>
          <p style="font-size:14px;color:#B7CFC5;margin:0 0 44px">Tươi mỗi ngày. Sống xanh hơn.</p>
          <button class="gm-btn gm-btn-lime" style="max-width:240px" data-nav="02">Bắt đầu khám phá</button>
          <button class="gm-link-btn" style="color:#B7CFC5;margin-top:14px" data-nav="11">Vào thẳng Trang chủ</button>
        </div>
        <div style="height:4px;width:128px;background:#D9F57C;border-radius:99px;margin:0 auto 14px;opacity:0.85"></div>
      </div>`;
  }

  const onboarding = {
    '02': {
      step: '01 / 03 · MUA SẮM',
      title: 'Chọn nhanh, đủ loại',
      desc: 'Hàng nghìn sản phẩm tươi từ nông trại Đà Lạt tới bàn ăn trong chưa đầy 2 phút đặt hàng.',
      art: PRODUCE_ART.tomato,
      bg: '#FCE5DD',
      cta: 'Tiếp tục',
      next: '03',
      dots: 0,
    },
    '03': {
      step: '02 / 03 · GIAO HÀNG',
      title: 'Giao trong 60 phút',
      desc: 'Chọn khung giờ giao linh hoạt, giữ lạnh chuẩn 4°C và theo dõi bản đồ GPS theo thời gian thực.',
      art: PRODUCE_ART.avocado,
      bg: '#E8F3DC',
      cta: 'Tiếp tục',
      next: '04',
      dots: 1,
    },
    '04': {
      step: '03 / 03 · GREENPOINTS',
      title: 'Sống xanh mỗi ngày',
      desc: 'Tích điểm GreenPoints trên mỗi đơn hàng, đổi voucher xanh và đồng hành cùng mục tiêu SDG 12.',
      art: PRODUCE_ART.spinach,
      bg: '#E3F2E7',
      cta: 'Bắt đầu ngay',
      next: '05',
      dots: 2,
    },
  };

  if (onboarding[id]) {
    const o = onboarding[id];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div style="padding:8px 20px;display:flex;justify-content:flex-end">
          <button class="gm-link-btn" data-nav="11">Bỏ qua</button>
        </div>
        <div class="gm-scroll screen-animate" style="display:flex;flex-direction:column;justify-content:center">
          <div style="height:260px;border-radius:28px;background:${o.bg};display:flex;align-items:center;justify-content:center;margin-bottom:28px;transform:scale(1.0)">
            <div style="transform:scale(1.85)">${o.art}</div>
          </div>
          <p class="gm-eyebrow">${o.step}</p>
          <h1 class="gm-h1">${o.title}</h1>
          <p class="gm-sub" style="margin-bottom:24px">${o.desc}</p>
          <div style="display:flex;gap:7px;margin-bottom:28px">
            ${[0, 1, 2]
              .map(
                (i) =>
                  `<span style="height:7px;width:${i === o.dots ? '26px' : '7px'};border-radius:99px;background:${i === o.dots ? 'var(--gm-primary)' : 'var(--gm-border)'}"></span>`
              )
              .join('')}
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="${o.next}">${o.cta}</button>
        </div>
      </div>`;
  }

  if (id === '05') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: '', backTo: '04' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">TÀI KHOẢN GREENMART</p>
          <h1 class="gm-h1">Chào bạn trở lại!</h1>
          <p class="gm-sub" style="margin-bottom:24px">Đăng nhập để mua sắm nông sản tươi ngon mỗi ngày.</p>
          <div class="gm-field">
            <label class="gm-label">Email hoặc số điện thoại</label>
            <input class="gm-input" value="minhanh@email.com" />
          </div>
          <div class="gm-field">
            <label class="gm-label">Mật khẩu</label>
            <input class="gm-input" type="password" value="••••••••" />
          </div>
          <div style="text-align:right;margin:-4px 0 20px">
            <button class="gm-link-btn" data-nav="07">Xác minh OTP</button>
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="11" data-toast="Đăng nhập thành công!">Đăng nhập</button>
          <button class="gm-btn gm-btn-outline" style="margin-top:10px" data-nav="06">Tạo tài khoản mới</button>
        </div>
      </div>`;
  }

  if (id === '06') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: '', backTo: '05' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">TÀI KHOẢN GREENMART</p>
          <h1 class="gm-h1">Đăng ký tài khoản</h1>
          <p class="gm-sub" style="margin-bottom:20px">Tạo tài khoản để nhận ngay voucher 30.000đ cho đơn đầu tiên.</p>
          <div class="gm-field">
            <label class="gm-label">Họ và tên</label>
            <input class="gm-input" value="Nguyễn Minh Anh" />
          </div>
          <div class="gm-field">
            <label class="gm-label">Số điện thoại</label>
            <input class="gm-input" value="0912 345 678" />
          </div>
          <div class="gm-field">
            <label class="gm-label">Mật khẩu</label>
            <input class="gm-input" type="password" value="••••••••" />
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="07">Tiếp tục xác minh OTP</button>
        </div>
      </div>`;
  }

  if (id === '07') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: '', backTo: '06' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">BẢO MẬT TÀI KHOẢN</p>
          <h1 class="gm-h1">Xác minh số điện thoại</h1>
          <p class="gm-sub" style="margin-bottom:26px">Nhập mã 4 số vừa gửi tới số <strong>0912 *** 678</strong>.</p>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:24px">
            ${['4', '8', '2', '9']
              .map(
                (n) =>
                  `<div style="height:64px;border-radius:16px;background:var(--gm-surface);border:2px solid var(--gm-primary);display:flex;align-items:center;justify-content:center;font-size:24px;font-weight:800;color:var(--gm-ink)">${n}</div>`
              )
              .join('')}
          </div>
          <button class="gm-btn gm-btn-primary" data-nav="11" data-toast="Xác minh thành công! Chào mừng tới GreenMart">Xác nhận & vào app</button>
          <p style="text-align:center;font-size:12.5px;color:var(--gm-ink-sub);margin-top:16px">Chưa nhận được mã? <button class="gm-link-btn" data-toast="Đã gửi lại mã OTP">Gửi lại (00:45)</button></p>
        </div>
      </div>`;
  }
  return '';
}
