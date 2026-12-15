# Hướng dẫn thực hiện Slides 11 – 14 (Low-Fi, Kiểm thử & Cải tiến)
**Dự án:** GreenMart – Mobile E-Commerce (Nhóm 5 thành viên)  
**Mục đích:** Hướng dẫn chi tiết từng bước để team Thiết kế & UX thực hiện đủ đầu mục theo đề bài *GROUP ASSIGNMENT – UX/UI DESIGN PROJECT*, sau đó bàn giao nguyên liệu (ảnh, video, số liệu) để ghép vào file `GreenMart_UXUI_Presentation.pptx`.

---

## Tổng quan đầu việc cần hoàn thành

| Slide | Tên hạng mục | Đầu ra bắt buộc | Điểm / Yêu cầu đề bài |
|---|---|---|---|
| **Slide 11** | Low-Fidelity Design | Ảnh Sketch tay + Bộ Wireframe đen trắng (Figma) | Bắt buộc mục 3(1) & 3(8) · 5% điểm |
| **Slide 12** | Low-Fi Prototype | Ảnh chụp nối luồng Figma + Video Demo (1–3 phút) | Bắt buộc mục 3(2) |
| **Slide 13** | Usability Testing | Số liệu test (5–8 người) + Phát hiện Vòng 1/2 + Quote | Chứng minh quy trình UX |
| **Slide 14** | Improvements | 2 cặp ảnh so sánh **Before → After** + lý do sửa | Chứng minh thiết kế có cải tiến |

---

## 1. Slide 11 – Low-Fidelity Design (Sketch tay & Wireframe Low-Fi)

### A. Cách làm Initial Sketches (Phác thảo tay / Digital)
1. **Dụng cụ:** Giấy A4 trắng + bút bi/bút mực đen (hoặc vẽ tay trên iPad/GoodNotes/Excalidraw).
2. **Nên vẽ bao nhiêu màn?** Tối thiểu **6–8 màn hình cốt lõi** của luồng mua sắm GreenMart:
   - `Trang chủ` (vị trí địa chỉ giao, ô tìm kiếm, banner giảm giá, 5 danh mục, 2 thẻ sản phẩm, Bottom Nav 5 tab)
   - `Danh mục / Bộ lọc`
   - `Chi tiết sản phẩm` (ảnh SP, giá, khối lượng, nút thêm giỏ)
   - `Bảng dinh dưỡng / Công thức nấu ăn`
   - `Giỏ hàng`
   - `Thanh toán` (địa chỉ, giờ giao, voucher, phương thức trả)
   - `Theo dõi đơn hàng` (bản đồ + 5 bước tiến trình)
   - `Trạng thái hết hàng` (nút Báo có hàng / Xem SP tương tự)
3. **Cách trình bày:** Vẽ khung chữ nhật đứng tỉ lệ điện thoại, dùng hình chữ nhật gạch chéo `X` thay cho ảnh, gạch ngang thay cho chữ nhỏ, ghi chú mũi tên nhỏ giải thích ý tưởng ngay bên cạnh.
4. **Chụp ảnh đẹp:** Đặt giấy nơi đủ sáng (tránh bóng tay), chụp thẳng góc từ trên xuống (dùng app **CamScanner** hoặc **Adobe Scan** xuất ảnh trắng sạch, độ phân giải rõ).

### B. Cách làm Wireframe Low-Fi trên Figma
1. Tạo 1 Page riêng trong Figma đặt tên `Low-Fidelity Wireframes` (khung iPhone `390 × 844 px`).
2. **Quy tắc màu Low-Fi:** Chỉ dùng **trắng (`#FFFFFF`), xám nhạt (`#F2F2F2`), xám trung (`#D9D9D9`) và đen/xám đậm (`#333333`)**. Không dùng màu xanh GreenMart, không chèn hình rau củ có màu — thay ảnh bằng ô xám có dấu `X` hoặc icon khung ảnh.
3. **Mẹo làm nhanh từ bản High-Fi đã có:**
   - Nhân bản (Duplicate) **10–15 màn hình chính** của luồng mua sắm sang Page `Low-Fidelity Wireframes`.
   - Đổi toàn bộ fill màu về thang xám (trắng/xám nhạt/xám đậm), thay minh họa rau củ bằng khung xám placeholder, đơn giản hóa chữ phụ về mức khung bố cục.
4. **Cần xuất để đưa vào Slide 11:**
   - 1–2 ảnh chụp **Sketch tay** rõ nét.
   - 1 ảnh chụp tổng quan **6–8 màn hình Wireframe Low-Fi** xếp ngang trên Figma.
   - 2 gạch đầu dòng ngắn giải thích **Quyết định bố cục (Layout Decisions)** (ví dụ: *Tại sao chọn 5 tab Bottom Nav? Tại sao đặt nút Thêm vào giỏ cố định ở đáy màn hình?*).

---

## 2. Slide 12 – Low-Fi Prototype (Nối luồng & Video 1–3 phút)

### A. Cách nối dây tương tác (Prototype) trên Figma
1. Chuyển sang tab **Prototype** (góc trên bên phải Figma).
2. Đặt **Flow starting point** tại màn hình `01 · Splash` hoặc `11 · Trang chủ` (bản Low-Fi).
3. Nối ít nhất **1 luồng mua sắm hoàn chỉnh (End-to-End Flow)**:
   - `Trang chủ` → bấm thẻ *Cà chua bi* → `Chi tiết sản phẩm`
   - `Chi tiết sản phẩm` → bấm *Dinh dưỡng* / *Công thức* (nút Back quay lại) → bấm *Thêm vào giỏ* → `Giỏ hàng`
   - `Giỏ hàng` → bấm *Thanh toán* → `Thanh toán`
   - `Thanh toán` → chọn *Giờ giao hàng* / *Mã giảm giá* → bấm *Đặt hàng* → `Đặt hàng thành công` → `Theo dõi đơn hàng`
   - Nối thêm 5 nút trên thanh **Bottom Nav** (`Trang chủ`, `Danh mục`, `Giỏ hàng`, `Đơn hàng`, `Tài khoản`) để người test chuyển tab tự nhiên.
4. Dùng animation `Smart Animate` hoặc `Instant` / `Move in` (200–300ms).

### B. Cách quay Video Low-Fi Prototype (Thời lượng 1–3 phút)
1. Bấm nút **Play (Present)** trên Figma để mở chế độ chạy thử trên khung điện thoại.
2. Dùng phần mềm quay màn hình (OBS Studio, Windows Game Bar `Win + G`, hoặc Loom).
3. **Kịch bản quay chuẩn (khoảng 1 phút 30 giây – 2 phút):**
   - `0:00 – 0:20`: Giới thiệu nhanh đây là bản Low-Fi tập trung vào bố cục & luồng thao tác.
   - `0:20 – 1:10`: Thực hiện chậm rãi từng bước: mở Trang chủ → tìm/lọc rau củ → xem Chi tiết SP & Bảng dinh dưỡng → thêm vào Giỏ hàng → áp Voucher & chọn Giờ giao → Thanh toán.
   - `1:10 – 1:45`: Xem màn hình Đặt hàng thành công → chuyển sang Theo dõi đơn hàng & thử chuyển qua lại 5 tab Bottom Nav.
4. **Cần bàn giao cho Slide 12:**
   - 1 ảnh chụp màn hình Figma (ở tab Prototype, thấy rõ các đường dây nối xanh giữa các màn hình).
   - Link Figma Low-Fi Prototype (đã bật quyền *Anyone with the link can view*).
   - File/Link Video demo Low-Fi (1–3 phút).

---

## 3. Slide 13 – Usability Testing (Kiểm thử khả năng sử dụng)

### A. Chuẩn bị buổi kiểm thử (Làm trong 15–20 phút)
- **Số lượng người test:** Mời **5 đến 8 người** (bạn bè, sinh viên, người đi làm — đúng nhóm tuổi 18–34 của khảo sát).
- **Cách thực hiện:** Mở link Figma Low-Fi (hoặc High-Fi) trên điện thoại/máy tính, giao **5 nhiệm vụ** bên dưới, yêu cầu người test **nói thành tiếng suy nghĩ của họ** (Think-Aloud), **không chỉ tay nhắc hộ**, và bấm giờ.

### B. Bộ 5 nhiệm vụ (Tasks) chuẩn cho GreenMart
1. **Task 1 (Tìm kiếm & Lọc):** *"Hãy tìm sản phẩm **Cà chua bi hữu cơ** trong danh mục Rau củ."*
2. **Task 2 (Kiểm tra thông tin):** *"Xem bảng **thành phần dinh dưỡng / 100g** và **gợi ý công thức nấu ăn** của sản phẩm đó."*
3. **Task 3 (Thêm giỏ & Áp mã):** *"Thêm 1 gói Cà chua bi vào giỏ hàng, vào giỏ hàng và áp mã giảm giá **GREEN30**."*
4. **Task 4 (Thanh toán & Chọn giờ):** *"Chọn khung giờ giao hàng mong muốn và hoàn tất **Đặt hàng**."*
5. **Task 5 (Theo dõi & Xử lý lỗi):** *"Mở màn hình **Theo dõi đơn hàng #GM2411** để xem trạng thái tài xế đang giao."*

### C. Bảng ghi chép kết quả mẫu (Copy sang Excel / Google Sheets)

| Người test | Task 1 | Task 2 | Task 3 | Task 4 | Task 5 | Tổng thời gian | Điểm bị khựng / Nhận xét chính |
|---|---|---|---|---|---|---|---|
| User #1 | Đạt / Lỗi | Đạt / Lỗi | Đạt / Lỗi | Đạt / Lỗi | Đạt / Lỗi | ___ giây | *(Ghi lại chỗ người test ngập ngừng)* |
| User #2 | ... | ... | ... | ... | ... | ... | ... |
| User #3 | ... | ... | ... | ... | ... | ... | ... |
| User #4 | ... | ... | ... | ... | ... | ... | ... |
| User #5 | ... | ... | ... | ... | ... | ... | ... |

### D. Công thức tính 4 chỉ số điền vào Slide 13
- **Số người kiểm thử:** `5` (hoặc `6–8`) người.
- **Số nhiệm vụ:** `5` tasks.
- **Tỷ lệ hoàn thành (Task Success Rate):** `(Tổng số lượt Đạt / (Số người × 5)) × 100%`.
- **Thời gian trung bình:** Trung bình cộng tổng thời gian hoàn thành cả 5 task của tất cả người test.
- **Ghi lại 3–4 phát hiện chung (Findings)** mà từ 2 người trở lên cùng gặp + **1–2 câu trích dẫn nguyên văn (Quote)** của người test.

---

## 4. Slide 14 – Improvements (Cải tiến thiết kế Before / After)

### A. Cách chọn cải tiến để đưa lên Slide 14
Chọn **2 màn hình tiêu biểu nhất** mà người dùng góp ý trong buổi Usability Testing (Slide 13). Ví dụ các cải tiến thực tế dễ chứng minh trên GreenMart:
- **Ví dụ 1 (Màn hình Chi tiết sản phẩm):**
  - *Before:* Mục xem **Dinh dưỡng** và **Công thức nấu ăn** nằm ẩn sâu bên dưới nên người test khó tìm thấy.
  - *After:* Đưa tab/nút truy cập nhanh *Dinh dưỡng* & *Công thức* lên ngay dưới mô tả sản phẩm và tăng kích thước nút `− 1 +` màu xanh chanh `#D9F57C`.
- **Ví dụ 2 (Màn hình Thanh toán / Giỏ hàng):**
  - *Before:* Dòng chọn *Khung giờ giao hàng* và *Nhập Voucher* chưa nổi bật, người test bấm nhầm nút Đặt hàng trước khi áp mã.
  - *After:* Nhóm rõ từng thẻ *Địa chỉ → Thời gian giao → Thanh toán → Voucher* có mũi tên `>` và hiển thị ngay số tiền giảm `−30.000đ` ở phần tổng kết.

### B. Cách trình bày chuẩn trên Slide 14
- Với mỗi cặp cải tiến (#1 và #2), chuẩn bị:
  1. **Ảnh Before (Trước):** Xuất ảnh màn hình cũ trước khi sửa (PNG, tỉ lệ `390 × 844`).
  2. **Ảnh After (Sau):** Xuất ảnh màn hình mới sau khi sửa (PNG, tỉ lệ `390 × 844`).
  3. **3 dòng giải thích ngắn gọn:**
     - **Vấn đề trước test:** Người dùng gặp khó khăn gì? (kèm số lượng, ví dụ: *3/5 người không thấy...*)
     - **Thay đổi đã làm:** Sửa cụ thể yếu tố UI nào (vị trí, màu sắc, kích thước, nhãn chữ)?
     - **Hiệu quả đạt được:** Sau khi sửa và test lại vòng 2, thời gian thao tác giảm / tỷ lệ hoàn thành tăng lên bao nhiêu?

---

## 5. Checklist bàn giao cho người làm PowerPoint

Khi làm xong, team gửi lại vào thư mục chung đủ **6 món** sau để cập nhật vào `GreenMart_UXUI_Presentation.pptx`:
- [ ] **Slide 11:** 1–2 ảnh Sketch tay + 1 ảnh tổng hợp Wireframes Low-Fi + 2 dòng ghi chú Layout Decisions.
- [ ] **Slide 12:** 1 ảnh chụp đường nối Prototype Low-Fi + Link Figma Low-Fi + Link Video Low-Fi (1–3 phút).
- [ ] **Slide 13:** Bảng kết quả test 5–8 người (4 chỉ số KPI + 3 phát hiện Vòng 1 + 3 phát hiện Vòng 2 + 1 câu Quote thật).
- [ ] **Slide 14:** 2 cặp ảnh PNG (`before_1.png`, `after_1.png`, `before_2.png`, `after_2.png`) + mô tả 3 dòng cho mỗi cặp.
