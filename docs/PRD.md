# Product Requirements Document (PRD) — Website Du Lịch Vietjet

## 1. Mục tiêu Sản phẩm

Xây dựng website đặt vé máy bay và tour du lịch mang thương hiệu **Vietjet** bằng **HTML, CSS, JavaScript thuần** (không backend). Website mang giao diện sáng, nền trắng sạch sẽ, lấy sắc đỏ **`#ee1d23`** làm màu nhận diện chủ đạo, giúp người dùng tìm kiếm chuyến bay, lọc theo nhiều tiêu chí, so sánh hạng vé, khám phá các tour du lịch trọn gói và lưu lựa chọn vào Giỏ Hàng.

---

## 2. Phạm vi Chức năng & Luồng Người dùng (User Flows)

### Luồng 1: Trang chủ -> Tìm chuyến bay -> Chi tiết -> Giỏ hàng
1. Người dùng vào `index.html`.
2. Tại **Form tìm kiếm chuyến bay**:
   - Chọn loại vé: **Vé khứ hồi** hoặc **Vé một chiều** (khi chọn Vé một chiều, ẩn hoặc disable ô Ngày về; khi chọn Vé khứ hồi, hiện cả Ngày đi và Ngày về).
   - Chọn **Điểm xuất phát** (VD: TP. Hồ Chí Minh - SGN, Hà Nội - HAN, Đà Nẵng - DAD...).
   - Chọn **Điểm đến** (VD: Hà Nội - HAN, Phú Quốc - PQC, Singapore - SIN, Bangkok - BKK...).
   - Chọn **Ngày đi** (và **Ngày về** nếu khứ hồi).
   - Nhấn nút **Tìm Kiếm** -> Điều hướng sang `flights.html` kèm query params (`?tripType=...&from=...&to=...&departDate=...&returnDate=...`).
3. Tại `flights.html`:
   - Tự động áp dụng bộ lọc theo query params nhận được.
   - Người dùng có thể lọc/sắp xếp thêm ở cột bên trái.
   - Click **Chọn chuyến bay** trên một thẻ chuyến bay -> Điều hướng sang `flight-detail.html?id=<flightId>&tripType=...`.
4. Tại `flight-detail.html`:
   - Xem thông tin chuyến bay (điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay Boeing/Airbus...).
   - Chọn hạng vé: **Hạng Phổ Thông** hoặc **Hạng Thương Gia**.
   - Nhấn **Chọn chuyến bay / Thêm vào giỏ hàng** -> Lưu vào `localStorage` Giỏ Hàng, cập nhật badge số lượng trên Header và hiển thị thông báo kèm nút xem Giỏ Hàng.

### Luồng 2: Trang chủ -> Hãng hàng không -> Chuyến bay
1. Tại phần **Các hãng hàng không đối tác** trên `index.html`, hiển thị logo các hãng bay (VietJet Air, Vietnam Airlines, Singapore Airlines, Bamboo Airways, Pacific Airlines, Vietravel Airlines...).
2. Click vào **logo của một hãng bất kỳ** -> Điều hướng sang `flights.html?airline=<airlineCode>` và tự động tick lọc sẵn hãng hàng không đó.

### Luồng 3: Trang chủ -> Tour du lịch nổi bật -> Trang Tour -> Chi tiết Tour -> Giỏ hàng
1. Tại phần **Tour du lịch nổi bật** trên `index.html`, hiển thị **8 tour du lịch nổi bật** (thumbnail `600x400`, hãng du lịch/bay, số ngày/đêm, giá tour).
2. Click vào một tour (hoặc nút xem Tour) -> Dẫn đến trang **Tour** (`tours.html`, hoặc truyền `?highlight=<tourId>` / filter tương ứng; từ `tours.html` click chọn tour sẽ vào `tour-detail.html?id=<tourId>`).
3. Tại `tours.html`:
   - Cột trái lọc theo giá tăng/giảm dần, hãng hàng không, thời gian cất cánh (giờ).
   - Cột phải hiển thị danh sách tour du lịch.
   - Click chọn tour -> Dẫn đến `tour-detail.html?id=<tourId>`.
4. Tại `tour-detail.html`:
   - Xem thông tin chuyến bay đi kèm tour (điểm đi, điểm đến, thời gian bay, hãng bay, loại máy bay).
   - Xem **Lịch trình chuyến đi** chi tiết theo từng ngày.
   - Nhấn **Chọn tour / Đặt tour (Lưu vào Giỏ Hàng)** -> Lưu tour vào `localStorage` Giỏ Hàng.

---

## 3. Yêu cầu Phi chức năng

- **Thuần Client-Side**: Chạy mượt không cần server API hay database.
- **Trải nghiệm mượt mà**:
  - Bộ lọc bên trái cập nhật danh sách bên phải **ngay lập tức (real-time)** không cần reload trang.
  - Có nút **"Xóa bộ lọc"** khi không có kết quả phù hợp và hiển thị trạng thái Empty State rõ ràng.
  - Đổi chiều nhanh (Swap button `⇄`) giữa Điểm xuất phát và Điểm đến trên form tìm kiếm.
  - Validate form tìm kiếm cơ bản (không để trống điểm đi/đến, điểm đi khác điểm đến, ngày về >= ngày đi).
- **Giỏ Hàng bền vững (`localStorage`)**:
  - Hỗ trợ lưu cả item loại `flight` (kèm hạng vé Phổ Thông/Thương Gia) và loại `tour`.
  - Cho phép xem danh sách trong Giỏ Hàng (`cart.html`), tăng/giảm số lượng hành khách/vé, xóa từng mục, tính tổng tiền tự động và giả lập xác nhận đặt chỗ (Checkout modal không cần backend).
