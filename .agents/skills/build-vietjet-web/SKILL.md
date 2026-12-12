---
name: build-vietjet-web
description: >-
  Hướng dẫn Antigravity xây dựng toàn bộ website du lịch và đặt vé máy bay Vietjet
  bằng HTML, CSS, JavaScript thuần (không backend) dựa trên bộ tài liệu đặc tả
  trong dự án. Dùng skill này khi người dùng yêu cầu tạo, dựng hoặc hoàn thiện
  code website Vietjet.
---

# Build Vietjet Travel Website (Pure HTML/CSS/JS)

Skill này hướng dẫn quy trình từng bước để Antigravity triển khai hoàn chỉnh website **Vietjet** đúng chuẩn thiết kế, nghiệp vụ và kiểm thử.

## Bước 1: Đọc đầy đủ tài liệu đặc tả

Trước khi tạo file code, đọc các tài liệu sau trong workspace:
1. [AGENTS.md](../../../AGENTS.md)
2. [docs/PRD.md](../../../docs/PRD.md)
3. [docs/DESIGN_SYSTEM.md](../../../docs/DESIGN_SYSTEM.md)
4. [docs/DATA_SCHEMA.md](../../../docs/DATA_SCHEMA.md)
5. [docs/PAGES_SPEC.md](../../../docs/PAGES_SPEC.md)

## Bước 2: Chuẩn bị Tài nguyên Hình ảnh & Logo

1. Kiểm tra các file logo hiện có tại thư mục gốc (`airlogo_Vietjet-Air.svg`, `airlogo_Vietnam-Airlines.svg`, `airlogo_Bamboo-Airways.svg`, `airlogo_Pacific-Airlines.svg`, `airlogo_Vietravel-Airlines.png`, `Vietjet-Air.svg`, `Bamboo-Airways.svg`).
2. Tạo logo SVG bổ sung cho **Singapore Airlines** tại `images/airlogo_Singapore-Airlines.svg`.
3. Tạo đủ **8+ hình thumbnail tour du lịch** tỉ lệ `600x400` (`3:2`) trong thư mục `images/` (SVG/ảnh sắc nét chủ đề du lịch tương ứng từng tour) để không bao giờ bị lỗi ảnh trống.

## Bước 3: Tổ chức Cấu trúc Thư mục Code

```text
├── index.html                  # Trang chủ
├── flights.html                # Trang Chuyến bay (Flights)
├── flight-detail.html          # Trang Chi tiết chuyến bay (Detail Flights)
├── tours.html                  # Trang Tour du lịch
├── tour-detail.html            # Trang Chi tiết Tour
├── cart.html                   # Trang Giỏ hàng
├── css/
│   ├── variables.css           # Tokens màu (#ee1d23, nền trắng #ffffff), font, spacing
│   ├── main.css                # Layout chung, header, footer, cards, buttons, responsive
│   └── pages.css               # Style riêng cho từng trang (hero search, sidebar filter, fare cards, timeline)
├── js/
│   ├── data/
│   │   ├── airlines.js         # Danh sách hãng bay & sân bay
│   │   ├── flights.js          # Dữ liệu mẫu 15+ chuyến bay
│   │   └── tours.js            # Dữ liệu mẫu 8+ tour du lịch (8 featured: true)
│   ├── common.js               # Render Header/Footer, formatVND, URL params helper, toast
│   ├── cart.js                 # Quản lý Giỏ hàng qua localStorage ('vietjet_cart_v1')
│   └── pages/
│       ├── home.js             # Logic form tìm kiếm, 8 tour nổi bật, logo hãng bay
│       ├── flights.js          # Logic filter sidebar & render danh sách chuyến bay
│       ├── flight-detail.js    # Logic chọn hạng Phổ thông/Thương gia & thêm giỏ hàng
│       ├── tours.js            # Logic filter sidebar & render danh sách tour
│       ├── tour-detail.js      # Logic lịch trình & thêm tour vào giỏ hàng
│       └── cart.js             # Logic xem/sửa/xóa/tổng tiền & modal đặt chỗ
└── images/                     # Hình tour 600x400 & logo bổ sung
```

## Bước 4: Triển khai Từng Phần theo Thứ tự

1. **Nền tảng**: Tạo `css/variables.css`, `css/main.css`, `css/pages.css`, `js/common.js`, `js/cart.js`.
2. **Dữ liệu thuần**: Tạo `js/data/airlines.js`, `js/data/flights.js`, `js/data/tours.js` gắn vào `window.APP_DATA` để mở trực tiếp `index.html` trên trình duyệt không gặp lỗi CORS.
3. **Trang chủ (`index.html` + `js/pages/home.js`)**:
   - Đủ form chọn ngày, tìm chuyến bay, điểm đi, điểm đến, vé khứ hồi / vé một chiều -> Click Tìm Kiếm sang `flights.html`.
   - Đúng 8 tour nổi bật (`600x400`, hãng du lịch, số ngày/đêm, giá tour) -> Click dẫn sang `tours.html`.
   - Logo các hãng hàng không -> Click dẫn sang `flights.html?airline=...`.
4. **Chuyến bay & Chi tiết (`flights.html`, `flight-detail.html`)**:
   - Sidebar trái đầy đủ bộ lọc: giá tăng/giảm, khứ hồi/một chiều, bay thẳng/nhiều thành phố, hãng hàng không, giờ cất cánh, hạng dịch vụ (Phổ thông/Thương gia).
   - Chi tiết chuyến bay hiển thị điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay (Boeing/Airbus), 2 thẻ chọn giá vé Hạng Phổ Thông & Hạng Thương Gia -> Lưu vào Giỏ Hàng.
5. **Tour & Chi tiết Tour (`tours.html`, `tour-detail.html`)**:
   - Sidebar trái: lọc giá tăng/giảm, hãng hàng không, giờ cất cánh.
   - Chi tiết Tour: điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay, lịch trình chuyến đi theo ngày -> Lưu vào Giỏ Hàng.
6. **Giỏ hàng (`cart.html`)**: Hiển thị đầy đủ chuyến bay và tour đã lưu, cập nhật số lượng, xóa, tổng tiền và xác nhận đặt chỗ giả lập.

## Bước 5: Kiểm thử Trước khi Bàn giao

1. Chạy local static server (ví dụ `python -m http.server` hoặc `npx serve`) hoặc mở kiểm tra qua trình duyệt:
   - Không có lỗi JavaScript Console.
   - Mọi `<img>` load thành công (`complete && naturalWidth > 0`).
   - Kiểm tra tất cả các luồng chuyển trang và `localStorage` Giỏ hàng hoạt động chính xác.
   - Kiểm tra giao diện trên Desktop và Mobile.
