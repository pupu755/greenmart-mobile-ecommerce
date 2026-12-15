/**
 * Subsystem 03 · Sản phẩm & Dinh dưỡng (10 screens: 21, 22, 23, 24, 25, 26, 28, 29, 84, 85)
 * Includes Slide 14 "After" Improvement on Screen 23 (Nutrition & Recipe shortcuts + enlarged stepper)
 */

import { ICONS, renderBottomNav, renderProductCard, renderStatusBar, renderTopBar } from '../components/ui.js';
import { PRODUCE_ART, PRODUCTS, RECIPES, formatVND } from '../data/products.js';

export function renderProductScreen(id, state) {
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const product = PRODUCTS.find((p) => p.id === state.selectedProductId) || PRODUCTS[0];
  const isFav = state.favorites.includes(product.id);
  const weightOpt = product.weights[state.selectedWeightIdx] || product.weights[0];

  if (id === '21') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({
          title: 'Trái cây & Nông sản',
          backTo: '12',
          rightHtml: `<button class="gm-icon-btn" data-nav="22" title="Chuyển dạng hàng">${ICONS.filter}</button>`,
        })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            <button class="gm-chip active">Tất cả</button>
            <button class="gm-chip">Tươi nhất</button>
            <button class="gm-chip">Giá tốt</button>
            <button class="gm-chip">Hữu cơ</button>
          </div>
          <div class="gm-product-grid" style="margin-top:8px">${PRODUCTS.slice(0, 6).map(renderProductCard).join('')}</div>
        </div>
        ${renderBottomNav('categories', cartCount)}
      </div>`;
  }

  if (id === '22') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Danh sách dạng hàng', backTo: '21' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-chips">
            <button class="gm-chip active">Danh sách</button>
            <button class="gm-chip" data-nav="21">Lưới</button>
          </div>
          <div style="margin-top:8px">
            ${PRODUCTS.slice(0, 6)
              .map(
                (p) => `
              <div class="gm-list-row" data-open-product="${p.id}">
                <div style="width:58px;height:58px;border-radius:14px;background:${p.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <div style="transform:scale(0.62)">${PRODUCE_ART[p.art]}</div>
                </div>
                <div class="gm-list-main">
                  <p class="gm-list-title">${p.name}</p>
                  <p class="gm-list-sub">${p.weight} · ★ ${p.rating}</p>
                  <span class="gm-price">${formatVND(p.price)}</span>
                </div>
                <button class="gm-add-btn" data-add-cart="${p.id}">+</button>
              </div>`
              )
              .join('')}
          </div>
        </div>
        ${renderBottomNav('categories', cartCount)}
      </div>`;
  }

  if (id === '23') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({
          title: 'Chi tiết sản phẩm',
          backTo: '11',
          rightHtml: `<button class="gm-icon-btn" data-toggle-fav="${product.id}" aria-label="Yêu thích">${isFav ? ICONS.heartFilled : ICONS.heart}</button>`,
        })}
        <div class="gm-scroll screen-animate">
          <div style="height:178px;border-radius:24px;background:${product.bg};display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:14px">
            <div style="transform:scale(1.45)">${PRODUCE_ART[product.art]}</div>
            <button data-nav="85" style="position:absolute;bottom:10px;right:10px;border:none;background:rgba(11,58,45,0.88);color:var(--gm-lime);font-size:11px;font-weight:700;padding:5px 10px;border-radius:99px;cursor:pointer">✓ VietGAP</button>
          </div>

          <p class="gm-eyebrow">${product.origin}</p>
          <h2 class="gm-h2" style="font-size:21px;margin-bottom:6px">${product.name}</h2>

          <div style="display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px">
            <div>
              <span style="font-size:20px;font-weight:800;color:var(--gm-primary)">${formatVND(weightOpt.price)}</span>
              ${product.oldPrice ? `<span class="gm-price-old">${formatVND(product.oldPrice)}</span>` : ''}
            </div>
            <button class="gm-link-btn" data-nav="24">${weightOpt.label} ⌄</button>
          </div>

          <div style="display:flex;align-items:center;gap:6px;font-size:12.5px;color:var(--gm-ink-sub);margin-bottom:10px;cursor:pointer" data-nav="26">
            ${ICONS.star} <strong>${product.rating}</strong> (${product.reviews} đánh giá) · <span style="color:var(--gm-primary);font-weight:600">Còn hàng</span>
          </div>

          <p class="gm-sub" style="margin-bottom:14px">${product.desc}</p>

          <!-- Slide 14 After Improvement: 2 clear shortcut pills (Nutrition & Recipe) -->
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px">
            <button class="gm-btn gm-btn-secondary gm-btn-sm" style="height:40px;width:100%" data-nav="25">Dinh dưỡng / 100g</button>
            <button class="gm-btn gm-btn-secondary gm-btn-sm" style="height:40px;width:100%" data-nav="28">Công thức nấu ăn</button>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <div class="gm-stepper">
              <button data-detail-qty="-1">−</button>
              <span>${state.detailQty}</span>
              <button data-detail-qty="1">+</button>
            </div>
            <button class="gm-link-btn" data-nav="84">Xem nhà vườn Đà Lạt ›</button>
          </div>
        </div>
        <div class="gm-sticky-cta">
          <button class="gm-btn gm-btn-primary" data-add-detail="${product.id}">
            Thêm vào giỏ · ${formatVND(weightOpt.price * state.detailQty)}
          </button>
        </div>
      </div>`;
  }

  if (id === '24') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Chọn khối lượng', backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">${product.name}</p>
          ${product.weights
            .map(
              (w, idx) => `
            <div class="gm-list-row" data-set-weight="${idx}">
              <div class="gm-list-main">
                <p class="gm-list-title">${w.label}</p>
                <p class="gm-list-sub">${formatVND(w.price)}</p>
              </div>
              <span class="gm-radio ${state.selectedWeightIdx === idx ? 'checked' : ''}"></span>
            </div>`
            )
            .join('')}
        </div>
        <div class="gm-sticky-cta">
          <button class="gm-btn gm-btn-primary" data-nav="23">Xác nhận khối lượng</button>
        </div>
      </div>`;
  }

  if (id === '25') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Thông tin dinh dưỡng', backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">${product.name}</p>
          <h2 class="gm-h2">Bảng dinh dưỡng trên 100g</h2>
          <p class="gm-sub" style="margin-bottom:16px">Kiểm định minh bạch giúp bạn kiểm soát khẩu phần ăn sạch.</p>
          <div class="gm-card">
            ${product.nutrition
              .map(
                (n) => `
              <div style="margin-bottom:14px">
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:5px">
                  <span>${n.label}</span>
                  <span style="color:var(--gm-primary)">${n.val}</span>
                </div>
                <div style="height:8px;border-radius:99px;background:var(--gm-sage);overflow:hidden">
                  <div style="height:100%;width:${n.pct}%;background:var(--gm-primary);border-radius:99px"></div>
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  }

  if (id === '26') {
    const reviews = [
      { name: 'Lan Anh', date: 'Hôm nay', text: 'Rau tươi rói, giao đúng 45 phút, đóng gói hộp giấy rất sạch.' },
      { name: 'Minh Khôi', date: 'Hôm qua', text: 'Cà chua ngọt giòn, có mã truy xuất nhà vườn Đà Lạt nên rất yên tâm.' },
      { name: 'Thu Hà', date: '2 ngày trước', text: 'Đặt lần thứ 5 rồi, thích nhất là không bao giờ bị dập.' },
    ];
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: `Đánh giá (${product.reviews})`, backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between">
            <div>
              <p class="gm-eyebrow on-dark">ĐÁNH GIÁ SẢN PHẨM</p>
              <div style="font-size:28px;font-weight:800">${product.rating} <span style="font-size:15px;opacity:0.7">/ 5</span></div>
              <div style="font-size:12px;color:#CBE1D7">${product.reviews} đánh giá kèm ảnh thật</div>
            </div>
            <div style="color:var(--gm-lime);font-size:20px">★★★★★</div>
          </div>
          ${reviews
            .map(
              (r) => `
            <div class="gm-card" style="margin-bottom:10px">
              <div style="display:flex;justify-content:space-between;margin-bottom:5px">
                <strong style="font-size:13.5px">${r.name}</strong>
                <span style="font-size:11.5px;color:var(--gm-ink-muted)">${r.date}</span>
              </div>
              <div style="color:#F59E0B;font-size:12px;margin-bottom:6px">★★★★★</div>
              <p class="gm-sub">${r.text}</p>
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  if (id === '28') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Bếp GreenMart', backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <p class="gm-eyebrow">GỢI Ý NẤU ĂN 15–20 PHÚT</p>
          <h2 class="gm-h2">Món ngon từ nguyên liệu tươi</h2>
          ${RECIPES.map(
            (r) => `
            <div class="gm-card" style="margin-bottom:12px">
              <div style="display:flex;gap:12px;align-items:center;margin-bottom:10px">
                <div style="width:64px;height:64px;border-radius:16px;background:${r.bg};display:flex;align-items:center;justify-content:center;flex-shrink:0">
                  <div style="transform:scale(0.68)">${PRODUCE_ART[r.art]}</div>
                </div>
                <div>
                  <div style="font-size:15px;font-weight:800">${r.title}</div>
                  <div style="font-size:12px;color:var(--gm-ink-sub);margin-top:3px">⏱ ${r.time} · 🔥 ${r.kcal} · ${r.servings}</div>
                </div>
              </div>
              <div style="font-size:12.5px;color:var(--gm-ink-sub);margin-bottom:10px">
                ${r.ingredients.map((ing) => `<div>• ${ing}</div>`).join('')}
              </div>
              <button class="gm-btn gm-btn-secondary gm-btn-sm" data-add-cart="tomato" data-toast="Đã thêm nguyên liệu món ${r.title} vào giỏ">Thêm đủ nguyên liệu vào giỏ</button>
            </div>`
          ).join('')}
        </div>
      </div>`;
  }

  if (id === '29') {
    const favs = PRODUCTS.filter((p) => state.favorites.includes(p.id));
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Yêu thích', backTo: '51' })}
        <div class="gm-scroll screen-animate">
          ${
            favs.length
              ? `<div class="gm-product-grid">${favs.map(renderProductCard).join('')}</div>`
              : `<div class="gm-state-center"><p class="gm-sub">Chưa có sản phẩm yêu thích nào.</p></div>`
          }
        </div>
        ${renderBottomNav('account', cartCount)}
      </div>`;
  }

  if (id === '84') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Nhà vườn đối tác', backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">NHÀ VƯỜN ĐỐI TÁC</p>
            <h2 style="font-size:22px;font-weight:800;margin:0 0 4px">Xuân Hương · Đà Lạt</h2>
            <p style="font-size:12.5px;color:#CBE1D7;margin:0 0 14px">Phường 8 · Đà Lạt, Lâm Đồng</p>
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center">
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:10px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">12 năm</div>
                <div style="font-size:11px;color:#CBE1D7">Canh tác</div>
              </div>
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:10px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">4,9 ★</div>
                <div style="font-size:11px;color:#CBE1D7">Đánh giá</div>
              </div>
              <div style="background:rgba(255,255,255,0.09);border-radius:12px;padding:10px">
                <div style="font-size:16px;font-weight:800;color:var(--gm-lime)">05:30</div>
                <div style="font-size:11px;color:#CBE1D7">Thu hoạch</div>
              </div>
            </div>
          </div>
          <div class="gm-list-row" data-nav="85">
            <span class="gm-list-icon">${ICONS.shield}</span>
            <div class="gm-list-main">
              <p class="gm-list-title">Chứng nhận VietGAP · Hữu cơ</p>
              <p class="gm-list-sub">Đã xác thực · Hiệu lực đến 12/2027</p>
            </div>
            <span>${ICONS.chevron}</span>
          </div>
        </div>
      </div>`;
  }

  if (id === '85') {
    return `
      <div class="phone-screen">
        ${renderStatusBar()}
        ${renderTopBar({ title: 'Chứng nhận hữu cơ', backTo: '23' })}
        <div class="gm-scroll screen-animate">
          <div class="gm-card-dark" style="margin-bottom:14px">
            <p class="gm-eyebrow on-dark">ĐÃ XÁC THỰC NGUỒN GỐC</p>
            <h2 style="font-size:22px;font-weight:800;margin:0 0 6px">VietGAP · Hữu cơ</h2>
            <p style="font-size:12.5px;color:#CBE1D7;margin:0">Hiệu lực đến 12/2027 · Mã số VG-DL-2025-089</p>
          </div>
          <div class="gm-card">
            ${[
              ['Đơn vị cấp phép', 'Trung tâm Kiểm định Nông sản Lâm Đồng'],
              ['Quy trình tưới tiêu', 'Nước sạch nhỏ giọt · Không thuốc trừ sâu hóa học'],
              ['Thời điểm thu hoạch', '05:30 sáng hằng ngày · Đóng gói lạnh 4°C'],
              ['Cam kết GreenMart', 'Hoàn tiền 100% nếu sản phẩm không đạt chuẩn tươi'],
            ]
              .map(
                ([k, v]) => `
              <div style="padding:10px 0;border-bottom:1px solid var(--gm-divider)">
                <div style="font-size:11.5px;color:var(--gm-ink-muted);font-weight:600">${k}</div>
                <div style="font-size:13.5px;font-weight:700;margin-top:2px">${v}</div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>`;
  }
  return '';
}
