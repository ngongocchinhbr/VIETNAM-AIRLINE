---
description: Quy tắc dự án website du lịch & đặt vé máy bay Vietjet (HTML, CSS, JS thuần)
---

# AGENTS.md — Hướng dẫn Dự án Website Du Lịch Vietjet

File này là tài liệu quy tắc cốt lõi cho Antigravity khi thiết kế, lập trình và kiểm thử website **Vietjet**.

## 1. Tổng quan & Công nghệ bắt buộc

- **Tên thương hiệu / Website**: `Vietjet`
- **Ngôn ngữ & Stack**: **HTML5, CSS3, JavaScript thuần (Vanilla JS ES6+)** — **KHÔNG** sử dụng backend, **KHÔNG** dùng framework/build tool nặng (không React, Vue, Angular, Tailwind build step, jQuery hay PHP/Node server). Website phải chạy được trực tiếp bằng trình duyệt hoặc static server đơn giản.
- **Ngôn ngữ hiển thị**: Tiếng Việt (có dấu chuẩn xác, thân thiện, chuyên nghiệp cho ngành hàng không & du lịch).
- **Lưu trữ dữ liệu**:
  - Dữ liệu tĩnh (chuyến bay, tour du lịch, hãng hàng không) lưu trong các file JS module hoặc script data thuần (ví dụ `js/data/airlines.js`, `js/data/flights.js`, `js/data/tours.js`) để không bị lỗi CORS khi mở trực tiếp `file://` hoặc static server.
  - Trạng thái **Giỏ Hàng (Cart)** và bộ lọc/tìm kiếm truyền qua **URL Query Parameters** + **`localStorage`**.

## 2. Giao diện & Hệ thống Màu sắc

- **Phong cách**: Hiện đại, thoáng, tông màu **sáng**, nền chủ đạo **trắng (`#FFFFFF`)** và xám rất nhạt (`#F8F9FA`) cho các vùng phân tách.
- **Màu chủ đạo (Primary Brand Color)**: Đỏ Vietjet **`#ee1d23`** (hover: `#c9141a`).
- **Màu nhấn phụ (Accent)**: Vàng ấm **`#FFC20E`** (chỉ dùng tiết chế cho badge nổi bật/hạng thương gia/CTA phụ) và chữ tối **`#1A1D24`**, chữ phụ **`#5C6470`**, viền **`#E5E7EB`**.
- **Chi tiết UI/UX**: Đọc [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md) trước khi viết CSS.

## 3. Cấu trúc Trang & Điều hướng Bắt buộc

Website gồm các trang chính (multi-page HTML thuần, dùng chung Header & Footer):

1. `index.html` — **Trang chủ**
2. `flights.html` — **Chuyến bay (Flights)**
3. `flight-detail.html` — **Chi tiết chuyến bay (Detail Flights)**
4. `tours.html` — **Tour du lịch (Tour)**
5. `tour-detail.html` — **Chi tiết Tour (Detail Tour)**
6. `cart.html` (kèm badge số lượng trên Header) — **Giỏ hàng**

Đọc đặc tả chi tiết từng trang tại:
- [docs/PRD.md](./docs/PRD.md)
- [docs/PAGES_SPEC.md](./docs/PAGES_SPEC.md)
- [docs/DATA_SCHEMA.md](./docs/DATA_SCHEMA.md)

## 4. Quy ước Tài nguyên & Hình ảnh

Các file logo hãng hàng không hiện có sẵn ở thư mục gốc (hoặc chuyển/tham chiếu thống nhất vào `assets/logos/` nếu tổ chức lại, nhưng phải giữ đường dẫn hoạt động):
- `airlogo_Vietjet-Air.svg` (`Vietjet-Air.svg`)
- `airlogo_Vietnam-Airlines.svg`
- `airlogo_Bamboo-Airways.svg` (`Bamboo-Airways.svg`)
- `airlogo_Pacific-Airlines.svg`
- `airlogo_Vietravel-Airlines.png`
- Thư mục `images/` dùng để chứa ảnh thumbnail tour (`600x400`) và banner. Nếu thiếu ảnh thực tế, tạo SVG/ảnh placeholder chất lượng cao đúng tỉ lệ `600x400` hoặc ảnh thật lưu local trong `images/`, tuyệt đối không để `<img>` bị broken (`naturalWidth === 0`).

## 5. Quy tắc Code Quality & Kiểm thử

1. **Tái sử dụng component JS**: Header (có logo Vietjet, menu Trang chủ / Chuyến bay / Tour / Giỏ hàng + badge đếm), Footer, format tiền tệ VND (`1.250.000 ₫`), format giờ/ngày, và module quản lý Giỏ Hàng (`localStorage`) viết tập trung trong `js/common.js` và `js/cart.js`.
2. **Không trùng lặp CSS**: Dùng CSS Custom Properties (`:root` variables) trong `css/variables.css` và `css/main.css`.
3. **Responsive**: Tương thích tốt trên Desktop (`>= 1024px`), Tablet (`768px - 1023px`) và Mobile (`< 768px`).
4. **Kiểm tra sau khi code**:
   - Đảm bảo mọi luồng click hoạt động đúng: Tìm kiếm trên Trang chủ -> `flights.html` (giữ đúng tham số tìm kiếm); Click logo hãng bay -> `flights.html?airline=...`; Click 8 tour nổi bật -> `tours.html` hoặc `tour-detail.html`; Chọn chuyến bay -> `flight-detail.html?id=...`; Chọn hạng vé -> Lưu vào Giỏ hàng; Chọn tour -> `tour-detail.html?id=...` -> Lưu vào Giỏ hàng.
   - Không có lỗi JavaScript trong Console, không có ảnh/logo lỗi đường dẫn.
