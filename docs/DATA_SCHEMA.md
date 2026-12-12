# Data Schema & Cấu trúc Dữ liệu (JS Thuần)

Vì website không sử dụng backend, toàn bộ dữ liệu mẫu được khai báo trong thư mục `js/data/` (sử dụng biến global trên `window.APP_DATA` hoặc ES modules nếu chạy qua server — **khuyến nghị dùng file JS thường gắn vào `window.APP_DATA` để mở trực tiếp `index.html` bằng `file://` không bị lỗi CORS**).

---

## 1. Danh sách Hãng Hàng Không (`AIRLINES`)

| Code | Tên hiển thị | Đường dẫn Logo |
| :--- | :--- | :--- |
| `VJ` | VietJet Air | `./airlogo_Vietjet-Air.svg` |
| `VN` | Vietnam Airlines | `./airlogo_Vietnam-Airlines.svg` |
| `SQ` | Singapore Airlines | `./images/airlogo_Singapore-Airlines.svg` *(tạo mới SVG)* |
| `QH` | Bamboo Airways | `./airlogo_Bamboo-Airways.svg` |
| `BL` | Pacific Airlines | `./airlogo_Pacific-Airlines.svg` |
| `VU` | Vietravel Airlines | `./airlogo_Vietravel-Airlines.png` |

```js
// Mẫu object Airline
{
  code: "VJ",
  name: "VietJet Air",
  logo: "./airlogo_Vietjet-Air.svg",
  country: "Việt Nam"
}
```

---

## 2. Danh sách Điểm Đi / Điểm Đến (`AIRPORTS`)

Đủ cả nội địa và quốc tế để phục vụ tìm kiếm chuyến bay & tour:
- `SGN` — TP. Hồ Chí Minh (Tân Sơn Nhất)
- `HAN` — Hà Nội (Nội Bài)
- `DAD` — Đà Nẵng
- `PQC` — Phú Quốc
- `CXR` — Nha Trang (Cam Ranh)
- `DLI` — Đà Lạt (Liên Khương)
- `SIN` — Singapore (Changi)
- `BKK` — Bangkok (Suvarnabhumi)
- `ICN` — Seoul (Incheon)
- `NRT` — Tokyo (Narita)

---

## 3. Dữ liệu Chuyến Bay (`FLIGHTS`)

Cung cấp tối thiểu **12–18 chuyến bay** đa dạng hãng, khung giờ cất cánh, loại vé (khứ hồi/một chiều), hành trình (bay thẳng / nhiều thành phố), và cả hai hạng dịch vụ (Phổ thông / Thương gia) để mọi bộ lọc đều trả về dữ liệu phong phú.

```js
{
  id: "FL-VJ120",
  flightNumber: "VJ120",
  airlineCode: "VJ",
  airlineName: "VietJet Air",
  aircraft: "Airbus A321neo",       // Boeing 787-9, Airbus A350, Boeing 737-800...
  fromCode: "SGN",
  fromCity: "TP. Hồ Chí Minh",
  toCode: "HAN",
  toCity: "Hà Nội",
  departDate: "2026-12-20",
  returnDate: "2026-12-24",          // null nếu chỉ một chiều hoặc hỗ trợ cả hai
  tripTypes: ["oneway", "roundtrip"],
  stopType: "direct",                // "direct" (Bay thẳng) | "multicity" (Nhiều thành phố)
  stopsInfo: "Bay thẳng",            // hoặc "1 điểm dừng (DAD)"
  departTime: "07:30",               // Định dạng HH:mm (dùng lọc khung giờ)
  arrivalTime: "09:40",
  durationMinutes: 130,
  durationText: "2g 10p",
  services: ["Hành lý xách tay 7kg", "Đổi vé linh hoạt", "Wifi trên khoang"],
  fares: {
    economy: {
      name: "Hạng Phổ Thông",
      price: 1290000,
      baggageCarryOn: "7 kg",
      baggageChecked: "Không bao gồm (mua thêm)",
      meal: "Mua trên chuyến bay",
      changeFee: "Có phí thay đổi",
      refund: "Bảo lưu định danh có phí",
      seatSelection: "Chọn chỗ tiêu chuẩn (có phí)",
      lounge: false
    },
    business: {
      name: "Hạng Thương Gia",
      price: 3890000,
      baggageCarryOn: "14 kg",
      baggageChecked: "40 kg",
      meal: "Suất ăn nóng miễn phí & đồ uống",
      changeFee: "Miễn phí đổi ngày/giờ bay",
      refund: "Hoàn vé linh hoạt",
      seatSelection: "Miễn phí chọn ghế hàng đầu",
      lounge: true
    }
  }
}
```

---

## 4. Dữ liệu Tour Du Lịch (`TOURS`)

Tạo tối thiểu **8–10 tour du lịch** (để Trang chủ hiển thị đúng **8 tour du lịch nổi bật**, trang Tour hiển thị toàn bộ danh sách). Mỗi tour gắn với một hãng hàng không bay đi kèm và hình thumbnail chuẩn tỉ lệ **`600x400`**.

```js
{
  id: "TOUR-PQ01",
  title: "Phú Quốc - Đảo Ngọc Thiên Đường",
  featured: true,                    // Đúng 8 tour có featured: true cho Trang chủ
  thumbnail: "./images/tour-phu-quoc.svg", // Kích thước hiển thị 600x400 (3:2)
  tourOperator: "Vietjet Holidays",  // Hãng du lịch
  durationLabel: "3 Ngày 2 Đêm",     // Số ngày/đêm
  airlineCode: "VJ",
  airlineName: "VietJet Air",
  aircraft: "Airbus A321",
  fromCode: "SGN",
  fromCity: "TP. Hồ Chí Minh",
  toCode: "PQC",
  toCity: "Phú Quốc",
  departDate: "2026-12-22",
  departTime: "08:15",
  flightDuration: "1g 05p",
  price: 4590000,
  services: ["Vé máy bay khứ hồi", "Khách sạn 4 sao", "Xe đưa đón", "Ăn sáng buffet"],
  itinerary: [
    {
      day: 1,
      title: "TP.HCM – Phú Quốc – Grand World",
      description: "Đáp chuyến bay đến sân bay Phú Quốc, nhận phòng resort, tham quan thành phố không ngủ Grand World."
    },
    {
      day: 2,
      title: "Khám phá 4 Đảo – Cáp treo Hòn Thơm",
      description: "Trải nghiệm cano tham quan Hòn Mây Rút, lặn ngắm san hô và đi cáp treo vượt biển dài nhất thế giới."
    },
    {
      day: 3,
      title: "Chợ Dương Đông – Mua sắm đặc sản – Bay về",
      description: "Tham quan vườn tiêu, nhà thùng nước mắm, làm thủ tục bay về TP.HCM."
    }
  ]
}
```

---

## 5. Cấu trúc Giỏ Hàng trong `localStorage`

- **Key**: `vietjet_cart_v1`
- **Value**: Mảng các item (JSON stringified):

```js
[
  {
    cartItemId: "flight_FL-VJ120_business",
    type: "flight",                 // "flight" | "tour"
    refId: "FL-VJ120",
    title: "TP. Hồ Chí Minh (SGN) → Hà Nội (HAN)",
    subtitle: "VietJet Air • VJ120 • Airbus A321neo",
    fareClass: "business",          // "economy" | "business" (chỉ có ở flight)
    fareLabel: "Hạng Thương Gia",
    departDate: "2026-12-20",
    departTime: "07:30",
    unitPrice: 3890000,
    quantity: 1,
    airlineLogo: "./airlogo_Vietjet-Air.svg"
  },
  {
    cartItemId: "tour_TOUR-PQ01",
    type: "tour",
    refId: "TOUR-PQ01",
    title: "Phú Quốc - Đảo Ngọc Thiên Đường",
    subtitle: "Vietjet Holidays • 3 Ngày 2 Đêm • VietJet Air",
    departDate: "2026-12-22",
    departTime: "08:15",
    unitPrice: 4590000,
    quantity: 2,
    thumbnail: "./images/tour-phu-quoc.svg"
  }
]
```

---

## 6. Quy ước URL Query Parameters

- `flights.html?tripType=roundtrip&from=SGN&to=HAN&departDate=2026-12-20&returnDate=2026-12-24`
- `flights.html?airline=SQ` (khi click logo hãng hàng không ở Trang chủ)
- `flight-detail.html?id=FL-VJ120&tripType=roundtrip`
- `tours.html?highlight=TOUR-PQ01` (hoặc mở danh sách tour khi click từ Trang chủ)
- `tour-detail.html?id=TOUR-PQ01`
