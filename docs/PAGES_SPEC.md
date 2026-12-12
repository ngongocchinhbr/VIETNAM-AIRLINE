# Đặc tả Chi tiết Từng Trang (`PAGES_SPEC.md`)

Tất cả các trang sử dụng chung Header (Logo Vietjet + Menu + Nút Giỏ hàng kèm số lượng) và Footer, giữ nền trắng `#FFFFFF`, tông màu sáng, màu chủ đạo `#ee1d23`.

---

## 1. Trang chủ (`index.html`)

### 1.1. Hero Banner & Thanh Tìm Kiếm Chuyến Bay
- Banner sáng, hình ảnh/minh họa du lịch tinh tế kết hợp sắc đỏ `#ee1d23` làm điểm nhấn.
- **Card Tìm Kiếm Chuyến Bay** nổi bật ngay vùng Hero:
  - Radio / Tab chọn loại vé: **Vé khứ hồi** | **Vé một chiều**.
  - **Điểm xuất phát** (Select/Dropdown sân bay kèm mã IATA).
  - Nút đảo chiều nhanh (`⇄`) giữa Điểm xuất phát và Điểm đến.
  - **Điểm đến** (Select/Dropdown sân bay).
  - **Ngày đi** (`<input type="date">`, mặc định ngày hợp lệ gần nhất).
  - **Ngày về** (`<input type="date">`, tự động ẩn/vô hiệu hóa khi chọn **Vé một chiều**).
  - Nút **Tìm Kiếm** (màu `#ee1d23`, chữ trắng):
    - Validate điểm đi != điểm đến, ngày hợp lệ.
    - Click sẽ điều hướng sang `flights.html` kèm query params (`tripType`, `from`, `to`, `departDate`, `returnDate`).

### 1.2. Phần Tour Du Lịch Nổi Bật (8 Tour)
- Tiêu đề section: *"Tour Du Lịch Nổi Bật"* kèm link *"Xem tất cả tour →"* dẫn sang `tours.html`.
- Hiển thị lưới **đúng 8 tour du lịch nổi bật** (4 cột trên Desktop, 2 cột trên Tablet, 1 cột trên Mobile).
- Mỗi Tour Card bắt buộc hiển thị đầy đủ:
  1. **Hình thumbnail `600x400`** (tỉ lệ `3:2`, `aspect-ratio: 3 / 2; object-fit: cover`).
  2. **Tên tour**.
  3. **Hãng du lịch** (VD: Vietjet Holidays, Saigontourist, Vietravel...).
  4. **Số ngày / đêm** (VD: `3 Ngày 2 Đêm`, `4 Ngày 3 Đêm`).
  5. **Giá tour** (định dạng VND màu đỏ `#ee1d23`).
- **Tương tác**: Click vào card tour (hoặc nút xem chi tiết trên card) sẽ dẫn đến trang **Tour** (`tours.html`, có thể kèm `?tour=<id>` hoặc xem trực tiếp trong `tours.html` để giữ đúng luồng mô tả).

### 1.3. Phần Các Hãng Hàng Không Đối Tác
- Tiêu đề section: *"Các Hãng Hàng Không Đối Tác"*.
- Hiển thị dải/lưới các thẻ logo rõ ràng trên nền trắng:
  - **VietJet Air** (`airlogo_Vietjet-Air.svg`)
  - **Vietnam Airlines** (`airlogo_Vietnam-Airlines.svg`)
  - **Singapore Airlines** (`images/airlogo_Singapore-Airlines.svg`)
  - **Bamboo Airways** (`airlogo_Bamboo-Airways.svg`)
  - **Pacific Airlines** (`airlogo_Pacific-Airlines.svg`)
  - **Vietravel Airlines** (`airlogo_Vietravel-Airlines.png`)
- **Tương tác**: Click vào logo của hãng nào sẽ dẫn sang `flights.html?airline=<airlineCode>` và tự động lọc chuyến bay của hãng đó.

---

## 2. Trang Chuyến Bay (`flights.html`)

Bố cục **2 cột**:

### 2.1. Cột bên trái — Bộ lọc (Sidebar Filter)
1. **Sắp xếp giá vé**:
   - Giá vé tăng dần (`price_asc`)
   - Giá vé giảm dần (`price_desc`)
2. **Loại vé**:
   - Vé khứ hồi (`roundtrip`)
   - Vé một chiều (`oneway`)
3. **Hành trình bay**:
   - Bay thẳng (`direct`)
   - Nhiều thành phố (`multicity`)
4. **Các hãng hàng không** (Checkbox nhiều lựa chọn):
   - VietJet Air, Vietnam Airlines, Singapore Airlines, Bamboo Airways, Pacific Airlines, Vietravel Airlines.
5. **Thời gian cất cánh (giờ)** (Checkbox theo khung giờ):
   - Sáng sớm (`00:00 - 06:00`)
   - Buổi sáng (`06:00 - 12:00`)
   - Buổi chiều (`12:00 - 18:00`)
   - Buổi tối (`18:00 - 24:00`)
6. **Hạng dịch vụ**:
   - Phổ thông (`economy`)
   - Thương gia (`business`)
7. Nút **"Đặt lại bộ lọc"** để xóa toàn bộ filter.

### 2.2. Cột bên phải — Danh sách Chuyến Bay
- Thanh tóm tắt phía trên: hiển thị tuyến đường đang tìm (nếu có), số lượng chuyến bay tìm thấy, và chip bộ lọc đang bật.
- Mỗi **Flight Card** hiển thị:
  - Logo + Tên hãng hàng không + Số hiệu chuyến bay.
  - **Ngày cất cánh** (`departDate`).
  - **Giờ cất cánh → Giờ hạ cánh**, điểm đi → điểm đến, **Thời gian bay** (`durationText`), nhãn `Bay thẳng` hoặc `Nhiều thành phố`.
  - **Dịch vụ đi kèm** (badges nhỏ: hành lý, suất ăn, đổi vé...).
  - **Giá tiền** (hiển thị theo hạng dịch vụ đang lọc, mặc định từ giá Phổ thông, màu `#ee1d23`).
  - Nút **"Chọn chuyến bay"** (màu `#ee1d23`).
- **Tương tác**: Click vào nút **"Chọn chuyến bay"** (hoặc cả thẻ) sẽ dẫn sang `flight-detail.html?id=<flightId>`.

---

## 3. Trang Chi Tiết Chuyến Bay (`flight-detail.html`)

Đọc `id` từ URL query params (nếu không có hoặc sai `id`, hiển thị thông báo kèm nút quay lại `flights.html`).

### 3.1. Thông tin Hành trình Chuyến Bay
- Breadcrumb: `Trang chủ > Chuyến bay > Chi tiết chuyến bay`.
- Card tóm tắt lộ trình:
  - Logo + Tên **Hãng bay** + Số hiệu chuyến bay.
  - **Điểm đi** (tên thành phố + mã sân bay) → **Điểm đến** (tên thành phố + mã sân bay).
  - **Ngày cất cánh**, giờ đi – giờ đến, **Thời gian bay** (VD: `2g 10p`), hình thức bay thẳng/nhiều điểm dừng.
  - **Loại máy bay** (VD: `Airbus A321neo`, `Boeing 787-9 Dreamliner`, `Airbus A350-900`...).

### 3.2. Chọn Giá Vé: Hạng Phổ Thông & Hạng Thương Gia
> [!NOTE]
> Nếu bạn có ảnh mẫu giao diện chọn hạng vé cụ thể ("giống trong hình"), hãy đặt ảnh vào thư mục `images/` và nhắc tên file khi yêu cầu Antigravity build code. Nếu chưa có ảnh, thiết kế theo 2 thẻ so sánh song song tiêu chuẩn hàng không dưới đây.

Hiển thị **2 thẻ chọn hạng vé** song song (clickable radio cards):
1. **Hạng Phổ Thông (Economy)**:
   - Hiển thị giá vé rõ ràng (`1.290.000 ₫`).
   - Danh sách quyền lợi: Hành lý xách tay 7kg, hành lý ký gửi mua thêm, chọn ghế tiêu chuẩn, đổi vé có phí.
   - Nút/trạng thái chọn: `"Chọn Hạng Phổ Thông"`.
2. **Hạng Thương Gia (Business)**:
   - Badge nổi bật (màu vàng `#ffc20e` / đỏ `#ee1d23`).
   - Hiển thị giá vé (`3.890.000 ₫`).
   - Danh sách quyền lợi: Hành lý xách tay 14kg + ký gửi 40kg, phòng chờ VIP, ưu tiên làm thủ tục & lên máy bay, suất ăn nóng miễn phí, đổi vé miễn phí, hoàn vé linh hoạt.
   - Nút/trạng thái chọn: `"Chọn Hạng Thương Gia"`.

### 3.3. Lưu vào Giỏ Hàng
- Thanh tóm tắt phía dưới hoặc cột phải: hiển thị chuyến bay đã chọn + hạng vé đang active + chọn số lượng hành khách + tổng tiền tạm tính.
- Nút CTA lớn màu `#ee1d23`: **"Chọn Chuyến Bay & Lưu Vào Giỏ Hàng"**.
- Khi click: lưu vào `localStorage` (`vietjet_cart_v1`), cập nhật ngay badge Giỏ hàng trên Header và hiện Toast/Modal thông báo thành công với 2 lựa chọn: *"Xem Giỏ Hàng"* (`cart.html`) hoặc *"Tiếp tục tìm chuyến bay"*.

---

## 4. Trang Tour Du Lịch (`tours.html`)

Bố cục **2 cột** đồng nhất với trang Chuyến bay:

### 4.1. Cột bên trái — Bộ lọc (Sidebar Filter)
1. **Sắp xếp giá tour**:
   - Giá tăng dần (`price_asc`)
   - Giá giảm dần (`price_desc`)
2. **Các hãng hàng không** (Checkbox):
   - VietJet Air, Vietnam Airlines, Singapore Airlines, Bamboo Airways, Pacific Airlines, Vietravel Airlines.
3. **Thời gian cất cánh (giờ)** (Checkbox):
   - Sáng sớm (`00:00 - 06:00`)
   - Buổi sáng (`06:00 - 12:00`)
   - Buổi chiều (`12:00 - 18:00`)
   - Buổi tối (`18:00 - 24:00`)
4. Nút **"Đặt lại bộ lọc"**.

### 4.2. Cột bên phải — Danh sách Tour Du Lịch
- Hiển thị tổng số tour phù hợp.
- Mỗi **Tour Card** hiển thị:
  - Hình thumbnail tỉ lệ `600x400`.
  - Tên tour + số ngày/đêm + hãng du lịch.
  - **Hãng bay** (logo + tên hãng).
  - **Ngày cất cánh**, giờ bay & **thời gian bay**.
  - **Dịch vụ đi kèm** (Vé máy bay, Khách sạn, Xe đưa đón, Ăn uống...).
  - **Giá tiền** (màu `#ee1d23`).
  - Nút **"Xem chi tiết Tour"**.
- **Tương tác**: Click chọn tour sẽ dẫn sang `tour-detail.html?id=<tourId>`.

---

## 5. Trang Chi Tiết Tour (`tour-detail.html`)

Đọc `id` từ URL query params.

### 5.1. Tổng quan & Thông tin Chuyến bay đi kèm
- Ảnh lớn tour (`3:2`), tên tour, hãng du lịch, số ngày/đêm, giá tour/khách.
- Khối **Thông tin chuyến bay đi kèm**:
  - **Điểm đi** → **Điểm đến**.
  - **Ngày cất cánh**, giờ khởi hành & **Thời gian bay**.
  - **Hãng bay** (logo + tên hãng).
  - **Loại máy bay** (Boeing, Airbus...).
  - Các dịch vụ bao gồm trong tour.

### 5.2. Lịch trình Chuyến đi
- Hiển thị dạng **Timeline / Accordion** từng ngày (Ngày 1, Ngày 2, Ngày 3...): tiêu đề hoạt động + mô tả chi tiết từng ngày.

### 5.3. Chọn Tour & Lưu vào Giỏ Hàng
- Cho phép chọn số lượng khách (`1, 2, 3...`) và hiển thị tổng tiền tự động.
- Nút CTA màu `#ee1d23`: **"Chọn Tour & Lưu Vào Giỏ Hàng"**.
- Khi click: lưu tour vào `localStorage` (`vietjet_cart_v1`), cập nhật badge Header và hiện thông báo dẫn đến `cart.html`.

---

## 6. Trang Giỏ Hàng (`cart.html`)

- Hiển thị tất cả Chuyến bay (kèm hạng vé Phổ Thông/Thương Gia) và Tour đã chọn từ `localStorage`.
- Cho phép tăng/giảm số lượng, xóa từng mục, xóa toàn bộ giỏ hàng.
- Tính tổng cộng chính xác bằng VND.
- Nút **"Xác nhận đặt chỗ"** mở form/modal nhập thông tin liên hệ giả lập (không backend) và thông báo đặt chỗ thành công.
