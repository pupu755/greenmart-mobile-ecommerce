/**
 * Complete Registry of 63 Implemented GreenMart Mobile Screens
 * Organized across all 8 Subsystems matching GREENMART_NEW.fig (exceeds 30/50 requirement)
 */

export const SUBSYSTEMS = [
  {
    id: '01',
    name: '01 · Khởi động & Xác thực',
    screens: [
      { id: '01', title: 'Splash', tab: 'home' },
      { id: '02', title: 'Onboarding 1 · Mua sắm', tab: 'home' },
      { id: '03', title: 'Onboarding 2 · Giao 60p', tab: 'home' },
      { id: '04', title: 'Onboarding 3 · GreenPoints', tab: 'home' },
      { id: '05', title: 'Đăng nhập', tab: 'account' },
      { id: '06', title: 'Đăng ký tài khoản', tab: 'account' },
      { id: '07', title: 'Xác minh OTP', tab: 'account' },
    ],
  },
  {
    id: '02',
    name: '02 · Trang chủ & Khám phá',
    screens: [
      { id: '11', title: 'Trang chủ (Home)', tab: 'home' },
      { id: '12', title: 'Danh mục sản phẩm', tab: 'categories' },
      { id: '13', title: 'Rau củ hữu cơ', tab: 'categories' },
      { id: '14', title: 'Tìm kiếm', tab: 'home' },
      { id: '15', title: 'Kết quả tìm kiếm', tab: 'home' },
      { id: '16', title: 'Sắp xếp & Bộ lọc', tab: 'categories' },
      { id: '17', title: 'Flash Sale hôm nay', tab: 'home' },
      { id: '18', title: 'Ưu đãi & Voucher', tab: 'home' },
      { id: '20', title: 'Hàng mới về', tab: 'home' },
    ],
  },
  {
    id: '03',
    name: '03 · Sản phẩm & Dinh dưỡng',
    screens: [
      { id: '21', title: 'Lưới sản phẩm', tab: 'categories' },
      { id: '22', title: 'Danh sách dạng hàng', tab: 'categories' },
      { id: '23', title: 'Chi tiết sản phẩm (After)', tab: 'categories' },
      { id: '24', title: 'Chọn khối lượng', tab: 'categories' },
      { id: '25', title: 'Thông tin dinh dưỡng / 100g', tab: 'categories' },
      { id: '26', title: 'Đánh giá sản phẩm', tab: 'categories' },
      { id: '28', title: 'Bếp GreenMart · Công thức', tab: 'categories' },
      { id: '29', title: 'Sản phẩm yêu thích', tab: 'account' },
      { id: '84', title: 'Nhà vườn đối tác Đà Lạt', tab: 'categories' },
      { id: '85', title: 'Chứng nhận VietGAP · Hữu cơ', tab: 'categories' },
    ],
  },
  {
    id: '04',
    name: '04 · Giỏ hàng & Thanh toán',
    screens: [
      { id: '31', title: 'Giỏ hàng', tab: 'cart' },
      { id: '32', title: 'Giỏ hàng trống', tab: 'cart' },
      { id: '33', title: 'Mã giảm giá', tab: 'cart' },
      { id: '34', title: 'Thanh toán (After)', tab: 'cart' },
      { id: '35', title: 'Chọn địa chỉ giao hàng', tab: 'cart' },
      { id: '37', title: 'Chọn giờ giao hàng', tab: 'cart' },
      { id: '38', title: 'Phương thức thanh toán', tab: 'cart' },
      { id: '40', title: 'Đặt hàng thành công', tab: 'orders' },
      { id: '92', title: 'Thanh toán VietQR', tab: 'cart' },
    ],
  },
  {
    id: '05',
    name: '05 · Đơn hàng & Theo dõi',
    screens: [
      { id: '41', title: 'Quản lý đơn hàng', tab: 'orders' },
      { id: '42', title: 'Chi tiết đơn #GM2411', tab: 'orders' },
      { id: '43', title: 'Theo dõi GPS #GM2411', tab: 'orders' },
      { id: '44', title: 'Thông tin tài xế', tab: 'orders' },
      { id: '45', title: 'Chat với tài xế', tab: 'orders' },
      { id: '48', title: 'Đánh giá đơn hàng', tab: 'orders' },
      { id: '49', title: 'Hóa đơn điện tử #GM2398', tab: 'orders' },
    ],
  },
  {
    id: '06',
    name: '06 · Tài khoản & Cài đặt',
    screens: [
      { id: '51', title: 'Hồ sơ cá nhân', tab: 'account' },
      { id: '52', title: 'Chỉnh sửa hồ sơ', tab: 'account' },
      { id: '53', title: 'Sổ địa chỉ', tab: 'account' },
      { id: '54', title: 'Thẻ & Ví GreenMart', tab: 'account' },
      { id: '55', title: 'Điểm GreenPoints', tab: 'account' },
      { id: '58', title: 'Ngôn ngữ hiển thị', tab: 'account' },
      { id: '59', title: 'Cài đặt ứng dụng', tab: 'account' },
      { id: '99', title: 'Đổi quà xanh GreenPoints', tab: 'account' },
    ],
  },
  {
    id: '07',
    name: '07 · Ưu đãi & Hỗ trợ',
    screens: [
      { id: '61', title: 'Thông báo', tab: 'home' },
      { id: '63', title: 'Giới thiệu bạn bè', tab: 'account' },
      { id: '64', title: 'Hạng thành viên', tab: 'account' },
      { id: '66', title: 'Câu hỏi thường gặp (FAQ)', tab: 'account' },
      { id: '67', title: 'Chat hỗ trợ GreenMart', tab: 'account' },
      { id: '70', title: 'Về GreenMart · SDG 12', tab: 'account' },
      { id: '103', title: 'Nhiệm vụ sống xanh', tab: 'account' },
    ],
  },
  {
    id: '08',
    name: '08 · Trạng thái hệ thống',
    screens: [
      { id: '71', title: 'Đang tải dữ liệu', tab: 'home' },
      { id: '72', title: 'Mất kết nối mạng', tab: 'home' },
      { id: '74', title: 'Không tìm thấy kết quả', tab: 'home' },
      { id: '75', title: 'Sản phẩm tạm hết hàng', tab: 'categories' },
      { id: '79', title: 'Thanh toán chưa thành công', tab: 'cart' },
      { id: '80', title: 'Giao hàng thành công', tab: 'orders' },
    ],
  },
];

export const ALL_SCREENS = SUBSYSTEMS.flatMap((sub) =>
  sub.screens.map((s) => ({ ...s, subsystem: sub.name, subsystemId: sub.id }))
);
