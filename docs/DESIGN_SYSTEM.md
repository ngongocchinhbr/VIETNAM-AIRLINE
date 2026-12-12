# Design System — Website Du Lịch Vietjet

## 1. Triết lý Thiết kế

- **Sáng sủa, tinh gọn & tin cậy**: Nền trắng tinh khiết giúp hình ảnh điểm đến, logo hãng bay và giá vé nổi bật rõ ràng.
- **Nhận diện thương hiệu Vietjet**: Màu đỏ **`#ee1d23`** dùng cho CTA chính, điểm nhấn trạng thái active, giá nổi bật và logo header. Không lạm dụng nền đỏ toàn trang gây chói mắt.

---

## 2. Bảng Màu (Color Tokens)

Định nghĩa trong `css/variables.css`:

```css
:root {
  /* Brand Colors */
  --color-primary: #ee1d23;
  --color-primary-hover: #c9141a;
  --color-primary-soft: #fff1f2;
  --color-accent: #ffc20e;       /* Vàng điểm nhấn hạng Thương gia / Badge Hot */
  --color-accent-dark: #b45309;

  /* Light Surfaces */
  --bg-page: #ffffff;
  --bg-subtle: #f8f9fa;
  --bg-card: #ffffff;
  --bg-hover: #f3f4f6;

  /* Text Colors */
  --text-main: #1a1d24;
  --text-secondary: #4b5563;
  --text-muted: #6b7280;
  --text-on-primary: #ffffff;

  /* Borders & Shadows */
  --border-light: #e5e7eb;
  --border-focus: #ee1d23;
  --shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.08);
  --shadow-md: 0 6px 20px rgba(16, 24, 40, 0.08);
  --shadow-lg: 0 12px 32px rgba(238, 29, 35, 0.12);

  /* Status */
  --color-success: #16a34a;
  --color-info: #0284c7;
  --color-warning: #d97706;

  /* Radius & Spacing */
  --radius-sm: 6px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-pill: 9999px;
  --container-max: 1200px;
}
```

---

## 3. Typography

- **Font Stack**: Google Fonts `Be Vietnam Pro` hoặc `Inter` (fallback: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`) để hiển thị dấu tiếng Việt sắc nét.
- **Thang kích thước**:
  - `H1` (Hero Title): `clamp(1.75rem, 3vw, 2.5rem)`, `font-weight: 700`
  - `H2` (Section Title): `clamp(1.375rem, 2vw, 1.75rem)`, `font-weight: 700`
  - `H3` (Card Title): `1.125rem`, `font-weight: 600`
  - `Body`: `0.95rem` (`15px–16px`), `line-height: 1.6`
  - `Price`: `1.25rem`–`1.5rem`, `font-weight: 700`, `color: #ee1d23`

---

## 4. Layout & Thành phần Chung

### 4.1. Header (Sticky Topbar)
- Nền trắng `#FFFFFF`, viền dưới `1px solid #e5e7eb`, chiều cao `72px`.
- **Trái**: Logo Vietjet (`Vietjet-Air.svg` hoặc `airlogo_Vietjet-Air.svg` + chữ thương hiệu **Vietjet**).
- **Giữa**: Menu điều hướng:
  - `Trang chủ` (`index.html`)
  - `Chuyến bay` (`flights.html`)
  - `Tour du lịch` (`tours.html`)
- **Phải**: Nút **Giỏ hàng** (`cart.html`) kèm icon giỏ hàng và badge đếm số lượng nền đỏ `#ee1d23`, chữ trắng.
- Mobile (`< 768px`): Hamburger menu thu gọn gọn gàng.

### 4.2. Footer
- Nền xám rất nhạt `#f8f9fa`, viền trên `#e5e7eb`, giữ đúng tông sáng.
- 3–4 cột: Giới thiệu Vietjet, Liên kết nhanh (Chuyến bay, Tour, Giỏ hàng), Hãng hàng không đối tác, Thông tin liên hệ.

### 4.3. Bố cục 2 cột (Trang Chuyến Bay & Trang Tour)
- Container `max-width: 1200px`.
- **Cột trái (Sidebar Filter)**: Rộng `280px–300px` (`position: sticky; top: 92px`), nền `#ffffff`, viền `#e5e7eb`, bo góc `12px`. Trên mobile có nút **"Bộ lọc"** mở drawer/panel.
- **Cột phải (Danh sách kết quả)**: `flex: 1`, hiển thị thanh tóm tắt số lượng kết quả + danh sách thẻ dọc (Flight cards) hoặc lưới/danh sách (Tour cards).

### 4.4. Quy chuẩn Hình ảnh & Logo

#### Thumbnail Tour Du Lịch (`600x400`)
- Tỉ lệ khung hình bắt buộc: `aspect-ratio: 3 / 2` (tương ứng kích thước `600x400`).
- `width: 100%; object-fit: cover; border-radius: 12px 12px 0 0;`.

#### Logo Hãng Hàng Không
Các file logo đã có sẵn trong thư mục gốc workspace:
- VietJet Air: `airlogo_Vietjet-Air.svg` (hoặc `Vietjet-Air.svg`)
- Vietnam Airlines: `airlogo_Vietnam-Airlines.svg`
- Bamboo Airways: `airlogo_Bamboo-Airways.svg` (hoặc `Bamboo-Airways.svg`)
- Pacific Airlines: `airlogo_Pacific-Airlines.svg`
- Vietravel Airlines: `airlogo_Vietravel-Airlines.png`
- **Các hãng bổ sung (như Singapore Airlines)**: Tạo thêm file SVG chuẩn vào `images/airlogo_Singapore-Airlines.svg` (hoặc `assets/logos/`) để đảm bảo hiển thị sắc nét, đồng nhất chiều cao (`height: 36px–44px; object-fit: contain`).

---

## 5. Components UI Tiêu chuẩn

- **Primary Button**: Nền `#ee1d23`, chữ trắng `#ffffff`, `border-radius: 8px`, `font-weight: 600`, hover `#c9141a`.
- **Secondary / Outline Button**: Nền `#ffffff`, viền `1.5px solid #ee1d23`, chữ `#ee1d23`, hover nền `#fff1f2`.
- **Card**: Nền `#ffffff`, viền `1px solid #e5e7eb`, `border-radius: 12px`, `box-shadow: var(--shadow-sm)`, hover nổi nhẹ `var(--shadow-md)` và viền nhạt `#fca5a5`.
- **Fare Class Cards (Chi tiết chuyến bay)**:
  - **Hạng Phổ Thông (Economy)**: Viền xám/trung tính, badge xám/xanh nhẹ, liệt kê quyền lợi (hành lý xách tay 7kg, đổi vé có phí, chọn ghế tiêu chuẩn), nút chọn màu viền đỏ hoặc đỏ đặc khi đang active.
  - **Hạng Thương Gia (Business / SkyBoss)**: Nền trắng ánh kem/viền vàng `#ffc20e` hoặc viền đỏ `#ee1d23` khi chọn, badge nổi bật, liệt kê quyền lợi cao cấp (hành lý ký gửi 30kg + xách tay 10kg, phòng chờ VIP, ưu tiên làm thủ tục, suất ăn nóng, hoàn/đổi linh hoạt).
