/**
 * Subsystem 07 · Ưu đãi & Hỗ trợ (7 screens: 61, 63, 64, 66, 67, 70, 103)
 */

import { ICONS, renderStatusBar, renderTopBar } from '../components/ui.js';

export function renderRewardsScreen(id, state) {
  if (id === '61') {
    const notes = [
      { title: 'Đơn #GM2411 đang giao tới bạn', sub: 'Tài xế Trần Văn Nam cách bạn 1,2 km', time: '2 phút trước', unread: true, nav: '43' },
      { title: 'Voucher GREEN30 sắp hết hạn', sub: 'Giảm 30.000đ cho đơn nông sản từ 150k', time: '1 giờ trước', unread: true, nav: '18' },
      { title: 'Dâu tây Đà Lạt vừa về kho sáng nay', sub: 'Hái lúc 05:30 · Giảm 21% trong Flash Sale', time: 'Hôm nay', unread: false, nav: '17' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Thông báo', backTo: '11' })}
        <div class="gm-scroll screen-animate">
          ${notes
            .map(
              (n) => `
            <div class="gm-list-row" data-nav="${n.nav}">
              <span class="gm-list-icon">${ICONS.bell}</span>
              <div class="gm-list-main">
                <p class="gm-list-title">${n.title}</p>
                <p class="gm-list-sub">${n.sub} · ${n.time}</p>
              </div>
              ${n.unread ? `<span style="width:9px;height:9px;border-radius:50%;background:var(--gm-coral);flex-shrink:0"></span>` : ''}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '63') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Giới thiệu bạn bè', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="text-align:center;padding:24px 18px;margin-bottom:14px">
            <p class="gm-eyebrow on-dark">GIỚI THIỆU BẠN BÈ</p>
            <h2 style="font-size:24px;font-weight:800;margin:0 0 8px">Mời bạn, nhận 50.000đ</h2>
            <p style="font-size:13px;color:#CBE1D7;margin:0 0 18px">Mỗi bạn đặt đơn đầu tiên, cả hai cùng nhận voucher 50.000đ và +50 GreenPoints.</p>
            <div style="background:rgba(255,255,255,0.1);border-radius:14px;padding:12px;font-size:18px;font-weight:800;letter-spacing:0.12em;color:var(--gm-lime);margin-bottom:14px">MINHANH50</div>
            <button class="gm-btn gm-btn-lime" data-toast="Đã sao chép mã giới thiệu MINHANH50">Sao chép mã giới thiệu</button>
          </div>
        </div>
      </div>`;
  }

  if (id === '64') {
    const tiers = [
      { name: 'Bạc (Hiện tại)', pts: '1.280 điểm', perk: 'Tích 1% điểm · Freeship 3 đơn/tháng', active: true },
      { name: 'Vàng', pts: '2.000 điểm', perk: 'Tích 2% điểm · Ưu tiên khung giờ giao 60p' },
      { name: 'Kim cương', pts: '5.000 điểm', perk: 'Tích 3% điểm · Miễn phí giao không giới hạn' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Hạng thành viên', backTo: '55' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">HẠNG HIỆN TẠI</p>
            <div style="font-size:26px;font-weight:800;color:var(--gm-lime)">Hạng Bạc</div>
            <p style="font-size:12.5px;color:#CBE1D7;margin:4px 0 10px">${state.greenPoints.toLocaleString('vi-VN')} / 2.000 điểm lên hạng Vàng</p>
            <div style="height:8px;border-radius:99px;background:rgba(255,255,255,0.16);overflow:hidden">
              <div style="height:100%;width:64%;background:var(--gm-lime);border-radius:99px"></div>
            </div>
          </div>
          ${tiers
            .map(
              (t) => `
            <div class="gm-card" style="margin-bottom:10px;border-color:${t.active ? 'var(--gm-primary)' : 'var(--gm-border)'}">
              <div style="display:flex;justify-content:space-between;font-weight:800;font-size:14px;margin-bottom:4px">
                <span>${t.name}</span><span style="color:var(--gm-primary)">${t.pts}</span>
              </div>
              <p class="gm-sub">${t.perk}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '66') {
    const faqs = [
      ['Giao hàng mất bao lâu?', '45–60 phút nội thành TP.HCM & Hà Nội, có thể chọn khung giờ cố định.'],
      ['Phí giao hàng là bao nhiêu?', 'Miễn phí hoàn toàn cho đơn hàng từ 150.000đ; đơn nhỏ hơn chỉ 15.000đ.'],
      ['Nếu rau củ bị dập hoặc hết hàng thì sao?', 'GreenMart hoàn tiền 100% hoặc đổi mới trong 60 phút, không tự ý thay món khi chưa hỏi bạn.'],
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Câu hỏi thường gặp', backTo: '70' })}
        <div class="gm-scroll screen-animate">
          ${faqs
            .map(
              ([q, a]) => `
            <details class="gm-card" style="margin-bottom:10px" open>
              <summary style="font-size:14px;font-weight:700;cursor:pointer;list-style:none">${q}</summary>
              <p class="gm-sub" style="margin-top:8px">${a}</p>
            </details>`
            )
            .join('')}
          <button class="gm-btn gm-btn-secondary" data-nav="67">Chat trực tiếp với hỗ trợ</button>
        </div>
      </div>`;
  }

  if (id === '67') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Hỗ trợ GreenMart', backTo: '66' })}
        <div class="gm-scroll screen-animate" style="display:flex;flex-direction:column">
          ${state.supportMessages
            .map((m) => `<div class="gm-chat-bubble ${m.from}">${m.text}</div>`)
            .join('')}
        </div>
        <form class="gm-sticky-cta" style="display:flex;gap:8px" data-chat-form="support">
          <input class="gm-input" name="msg" placeholder="Nhập câu hỏi cần hỗ trợ…" style="height:44px" />
          <button class="gm-btn gm-btn-primary gm-btn-sm" style="height:44px">Gửi</button>
        </form>
      </div>`;
  }

  if (id === '70') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Về GreenMart', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">CÂU CHUYỆN GREENMART</p>
            <h2 style="font-size:22px;font-weight:800;margin:0 0 8px">Từ nông trại, tới bàn ăn</h2>
            <p style="font-size:13px;color:#CBE1D7;line-height:1.55;margin:0">Chúng tôi kết nối trực tiếp nhà vườn hữu cơ Việt Nam với bữa ăn sạch mỗi ngày — định hướng mục tiêu phát triển bền vững SDG 12 & SDG 3.</p>
          </div>
          <div class="gm-list-row" data-nav="66"><span class="gm-list-icon">${ICONS.shield}</span><div class="gm-list-main"><p class="gm-list-title">Câu hỏi thường gặp (FAQ)</p><p class="gm-list-sub">Giao hàng, đổi trả & hoàn tiền</p></div><span>${ICONS.chevron}</span></div>
          <div class="gm-list-row" data-nav="67"><span class="gm-list-icon">${ICONS.chat}</span><div class="gm-list-main"><p class="gm-list-title">Chat hỗ trợ trực tuyến</p><p class="gm-list-sub">Phản hồi trong 2 phút · Hotline 1900 1234</p></div><span>${ICONS.chevron}</span></div>
          <div class="gm-list-row" data-nav="63"><span class="gm-list-icon">${ICONS.spark}</span><div class="gm-list-main"><p class="gm-list-title">Giới thiệu bạn bè</p><p class="gm-list-sub">Nhận ngay 50.000đ mỗi lượt mời</p></div><span>${ICONS.chevron}</span></div>
        </div>
      </div>`;
  }

  if (id === '103') {
    const missions = [
      { title: 'Không lấy túi nilon (2/2 đơn)', pts: '+40 điểm', done: true },
      { title: 'Mua nông sản hữu cơ Đà Lạt', pts: '+30 điểm', done: true },
      { title: 'Đặt khung giờ giao gộp tiết kiệm khí thải', pts: '+30 điểm', done: false },
      { title: 'Đánh giá kèm ảnh thật sản phẩm', pts: '+20 điểm', done: false },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Nhiệm vụ xanh', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">TUẦN NÀY · SDG 12</p>
            <div style="font-size:24px;font-weight:800;color:var(--gm-lime)">2 / 4 nhiệm vụ</div>
            <p style="font-size:12.5px;color:#CBE1D7;margin:4px 0 0">Hoàn thành hết để nhận thưởng thêm +120 GreenPoints</p>
          </div>
          ${missions
            .map(
              (m) => `
            <div class="gm-list-row" data-toast="${m.done ? 'Nhiệm vụ đã hoàn thành!' : 'Đã kích hoạt nhiệm vụ xanh!'}">
              <span class="gm-list-icon" style="background:${m.done ? 'var(--gm-primary)' : 'var(--gm-sage)'};color:${m.done ? '#FFF' : 'var(--gm-primary)'}">${m.done ? '✓' : '○'}</span>
              <div class="gm-list-main"><p class="gm-list-title">${m.title}</p><p class="gm-list-sub">${m.pts}</p></div>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }
  return '';
}
