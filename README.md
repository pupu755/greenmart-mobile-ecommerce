# GreenMart — Mobile E-Commerce (UX/UI Design & Code Implementation)

> **“Từ nông trại, tới bàn ăn — Tươi mỗi ngày. Sống xanh hơn.”**  
> Đồ án nhóm môn **UX/UI Design** (`IN414706 · Học kỳ I, năm 3`) · Giảng viên hướng dẫn: **Lý Quỳnh Trân** · Định hướng phát triển bền vững **SDG 12** & **SDG 3**.

## Truy cập trực tiếp (Live Links)

| Hạng mục | Đường dẫn công khai | Trạng thái |
| :--- | :--- | :--- |
| **Live App Code (63 màn hình HTML/CSS/JS)** | https://pupu755.github.io/greenmart-mobile-ecommerce/ | Đạt chuẩn ≥50 màn hình |
| **UX/UI Case Study Portfolio (Web)** | https://pupu755.github.io/greenmart-mobile-ecommerce/portfolio.html | Đầy đủ Case Study |
| **Figma High-Fi Prototype (104 màn hình)** | [Mở High-Fi Demo trên Figma](https://www.figma.com/proto/eniq8Cn1p6uR6BfOFlaSmS/GREENMART_NEW?node-id=18-964&page-id=2%3A2&starting-point-node-id=18%3A964&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1) | Anyone · can view |
| **Figma Low-Fi Prototype (Wireframe Flow)** | [Mở Low-Fi Flow trên Figma](https://www.figma.com/proto/eniq8Cn1p6uR6BfOFlaSmS/GREENMART_NEW?node-id=16-164&page-id=2%3A2&starting-point-node-id=16%3A164&scaling=min-zoom&content-scaling=fixed&show-proto-sidebar=1) | Anyone · can view |
| **File Thiết kế Figma gốc** | [Mở GREENMART_NEW trên Figma](https://www.figma.com/design/eniq8Cn1p6uR6BfOFlaSmS/GREENMART_NEW?node-id=18-964) | 104 High-Fi + 15 Flow |

---

## Kiến trúc mã nguồn (63 Màn Hình · 8 Phân Hệ)

Toàn bộ giao diện chuẩn iOS `390 × 844 px` được hiện thực bằng **HTML5 / CSS3 (Design Tokens) / Vanilla ES6 Modules** (không cần bước build phức tạp, chạy trực tiếp trên trình duyệt máy tính & điện thoại di động):

```text
greenmart-mobile-ui/
├── index.html                        # Ứng dụng 63 màn hình tương tác + thanh chuyển nhanh 8 phân hệ
├── portfolio.html                    # Trang Portfolio UX/UI Case Study hoàn chỉnh
├── src/
│   ├── styles/
│   │   ├── tokens.css                # Biến màu 60-30-10 (#F7F8F2, #005941, #0B3A2D, #D9F57C), typography Inter, radius 16–26px
│   │   ├── components.css            # Thành phần tái sử dụng (TopBar, BottomNav 5 tab, ProductCard, Stepper, GPS Map, VietQR)
│   │   └── showcase.css              # Khung iPhone 14/15 trên Desktop & chế độ toàn màn hình trên điện thoại
│   ├── data/
│   │   ├── products.js               # Danh mục nông sản hữu cơ, bảng dinh dưỡng/100g, công thức nấu ăn, voucher, SVG minh họa
│   │   └── screens-meta.js           # Danh sách chuẩn hóa 63 màn hình ánh xạ đúng số thứ tự Figma
│   ├── components/
│   │   └── ui.js                     # Hàm dựng component tái sử dụng & bộ icon đồng bộ
│   ├── screens/
│   │   ├── auth.js                   # Phân hệ 01 · Khởi động & Xác thực (7 màn: 01–07)
│   │   ├── home.js                   # Phân hệ 02 · Trang chủ & Khám phá (9 màn: 11–18, 20)
│   │   ├── product.js                # Phân hệ 03 · Sản phẩm & Dinh dưỡng (10 màn: 21–26, 28–29, 84–85)
│   │   ├── cart.js                   # Phân hệ 04 · Giỏ hàng & Thanh toán (9 màn: 31–35, 37–38, 40, 92)
│   │   ├── orders.js                 # Phân hệ 05 · Đơn hàng & Theo dõi GPS (7 màn: 41–45, 48–49)
│   │   ├── account.js                # Phân hệ 06 · Tài khoản & Cài đặt (8 màn: 51–55, 58–59, 99)
│   │   ├── rewards.js                # Phân hệ 07 · Ưu đãi & Hỗ trợ (7 màn: 61, 63–64, 66–67, 70, 103)
│   │   └── system.js                 # Phân hệ 08 · Trạng thái hệ thống WCAG (6 màn: 71–72, 74–75, 79–80)
│   └── app.js                        # Quản lý trạng thái giỏ hàng, yêu thích, mã GREEN30, GreenPoints, Dark Mode & điều hướng
├── docs/                             # Dữ liệu khảo sát UX Research (N=40) & Phân tích 20 ứng dụng đối thủ
└── screenshots/                      # Ảnh chụp màn hình thực tế từ bản code (đối chiếu Slide 19)
```

### Tính năng tương tác thực tế trong bản Code
- **Luồng mua sắm trọn vẹn End-to-End:** `11 Trang chủ → 23 Chi tiết sản phẩm → 31 Giỏ hàng → 34 Thanh toán → 40 Đặt hàng thành công → 43 Theo dõi GPS #GM2411`.
- **Cập nhật trạng thái thật:** Tăng/giảm số lượng (`− 1 +`), tự động tính lại tạm tính & miễn phí giao hàng (≥150.000đ), áp dụng mã `GREEN30` (`−30.000đ`), chọn khối lượng/địa chỉ/giờ giao/thanh toán VietQR, đổi quà trừ điểm `GreenPoints`, bật/tắt **Giao diện tối (Dark Mode)**, chat trực tiếp với tài xế & hỗ trợ.
- **Hiện thực đúng 2 cải tiến Before → After (Slide 14):** Màn hình `23` có 2 lối tắt *Dinh dưỡng / 100g* & *Công thức nấu ăn* kèm nút `− 1 +` phóng lớn; màn hình `34` làm rõ *Giờ giao hàng* & *Mã giảm giá · Đã áp dụng*.

---

## Thành viên nhóm (5 thành viên)

| STT | Họ và tên | MSSV | Phụ trách |
| :---: | :--- | :---: | :--- |
| 1 | Phạm Nguyễn Hoàng Nam | `0024418645` | Figma + Code + Thuyết trình |
| 2 | Lê Văn Nam Anh | `0022411346` | Figma + Code + Thuyết trình |
| 3 | Bùi Trung Tín | `0024416184` | UX Research + PowerPoint + Web UI + Thuyết trình |
| 4 | Thái Văn Toàn | `0024419416` | Phác thảo app + Thuyết trình |
| 5 | Võ Văn Toàn | `0024417563` | Hỗ trợ PPT, tìm tư liệu + Thuyết trình |
