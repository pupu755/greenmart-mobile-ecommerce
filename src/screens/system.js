/**
 * Subsystem 08 · Trạng thái hệ thống (6 screens: 71, 72, 74, 75, 79, 80)
 * Follows WCAG & Slide 17 Feedback Rules: Blush #FCE2D6 icon + Clear Error + Next Action CTA
 */

import { ICONS, renderBottomNav, renderStatusBar } from '../components/ui.js';
import { PRODUCE_ART } from '../data/products.js';

export function renderSystemScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);

  if (id === '71') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div style="width:54px;height:54px;border-radius:50%;border:4px solid var(--gm-sage);border-top-color:var(--gm-primary);animation:gmSpin 0.9s linear infinite;margin-bottom:20px"></div>
          <style>@keyframes gmSpin{to{transform:rotate(360deg)}}</style>
          <h2 class="gm-h2">Đang tải nông sản tươi…</h2>
          <p class="gm-sub">Vui lòng đợi trong giây lát.</p>
          <button class="gm-link-btn" style="margin-top:18px" data-nav="11">Về Trang chủ</button>
        </div>
      </div>`;
  }

  if (id === '72') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon">${ICONS.wifiOff}</div>
          <p class="gm-eyebrow" style="color:var(--gm-coral-deep)">KẾT NỐI</p>
          <h2 class="gm-h2">Không có kết nối mạng</h2>
          <p class="gm-sub" style="margin-bottom:24px">Kiểm tra Wi-Fi hoặc dữ liệu di động rồi thử tải lại trang.</p>
          <button class="gm-btn gm-btn-primary" data-nav="11" data-toast="Đã kết nối lại thành công!">Thử lại</button>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '74') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon sage">${ICONS.search}</div>
          <p class="gm-eyebrow">KẾT QUẢ TÌM KIẾM</p>
          <h2 class="gm-h2">Không tìm thấy kết quả</h2>
          <p class="gm-sub" style="margin-bottom:24px">Chưa tìm thấy “măng tây tím”. Thử từ khóa khác hoặc xem danh mục đang có sẵn.</p>
          <button class="gm-btn gm-btn-primary" data-nav="12">Xem danh mục sản phẩm</button>
        </div>
        ${renderBottomNav('home', cartCount)}
      </div>`;
  }

  if (id === '75') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon sage" style="width:94px;height:94px">${PRODUCE_ART.avocado}</div>
          <p class="gm-eyebrow">TỒN KHO</p>
          <h2 class="gm-h2">Bơ sáp tạm hết hàng</h2>
          <p class="gm-sub" style="margin-bottom:24px">GreenMart không tự ý đổi món. Đăng ký nhận thông báo ngay khi vườn về hàng mới.</p>
          <button class="gm-btn gm-btn-primary" style="margin-bottom:10px" data-toast="Đã đăng ký báo khi có hàng Bơ sáp!">Báo tôi khi có hàng</button>
          <button class="gm-btn gm-btn-outline" data-nav="21">Xem sản phẩm tương tự</button>
        </div>
        ${renderBottomNav('categories', cartCount)}
      </div>`;
  }

  if (id === '79') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon">${ICONS.alert}</div>
          <p class="gm-eyebrow" style="color:var(--gm-coral-deep)">THANH TOÁN</p>
          <h2 class="gm-h2">Thanh toán chưa thành công</h2>
          <p class="gm-sub" style="margin-bottom:24px">Thẻ bị từ chối. Hãy thử thẻ khác, quét mã VietQR hoặc thanh toán tiền mặt.</p>
          <button class="gm-btn gm-btn-primary" style="margin-bottom:10px" data-nav="38">Đổi phương thức</button>
          <button class="gm-btn gm-btn-outline" data-nav="34">Thử lại</button>
        </div>
        ${renderBottomNav('cart', cartCount)}
      </div>`;
  }

  if (id === '80') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        <div class="gm-state-center screen-animate">
          <div class="gm-state-icon sage">${ICONS.check}</div>
          <p class="gm-eyebrow">GIAO HÀNG THÀNH CÔNG</p>
          <h2 class="gm-h2">Đơn hàng đã giao</h2>
          <p class="gm-sub" style="margin-bottom:24px">Bạn thấy độ tươi và tốc độ giao đơn <strong>#GM2411</strong> thế nào?</p>
          <button class="gm-btn gm-btn-primary" style="margin-bottom:10px" data-nav="48">Đánh giá đơn (+15 điểm)</button>
          <button class="gm-btn gm-btn-outline" data-nav="11">Bỏ qua</button>
        </div>
        ${renderBottomNav('orders', cartCount)}
      </div>`;
  }
  return '';
}
